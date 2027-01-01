// One place for measurement. Every event goes to:
//   - Google Analytics / Google Ads through gtag, which honours the cookie choice
//     (index.html sets consent to denied until the visitor accepts);
//   - Vercel Web Analytics, which uses no cookies and counts every visit;
//   - our own daily count of arrivals by source (countArrival below), also cookieless;
//   - the LinkedIn Insight Tag and the Meta Pixel, but only once the visitor has
//     accepted cookies, because index.html does not load either before then.
// Never pass a name, email address or anything typed into a form.
import { inject, track as vercelTrack } from '@vercel/analytics';
import { lookup, basketTotal } from '@/lib/catalogue';
import { withCampaign, arrivalFacts } from '@/lib/campaign';
import { supabaseUrl, supabaseAnonKey } from '@/lib/customSupabaseClient';

// index.html sets window.__pvQuiet for any address that is not the live site and for a
// device marked as the team's own (/api/count-me). A quiet visit is not measured at all.
export const isQuiet = () => typeof window === 'undefined' || !!window.__pvQuiet;

// Software that reads pages is not a visitor.
const ROBOT = /bot|crawl|spider|slurp|headless|lighthouse|pagespeed|preview|monitor/i;

// Counts this arrival by where it came from: one call to the database function
// site_arrival, which keeps a daily count and nothing about the visitor. The visit count
// itself stays with Vercel Web Analytics; this adds the source, which Vercel charges for.
function countArrival() {
  try {
    if (ROBOT.test(navigator.userAgent || '') || navigator.webdriver) return;
    if (/^\/(admin|login)(\/|$)/.test(window.location.pathname)) return;
    const nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
    const facts = arrivalFacts({ path: window.location.pathname, navigation: nav ? nav.type : 'navigate' });
    if (!facts) return;
    fetch(`${supabaseUrl}/rest/v1/rpc/site_arrival`, {
      method: 'POST', keepalive: true,
      headers: { 'Content-Type': 'application/json', apikey: supabaseAnonKey, Authorization: `Bearer ${supabaseAnonKey}` },
      body: JSON.stringify(facts),
    }).catch(() => { /* a missed count must never show */ });
  } catch { /* as above */ }
}

// LinkedIn counts a conversion by the ID of a conversion rule made in Campaign
// Manager (Measure > Conversion tracking). null means that event is not sent.
// 33308586 = "Enquiry sent", 33308594 = "Checkout started" in ad account 514895049.
const LINKEDIN_CONVERSIONS = { generate_lead: 33308586, begin_checkout: 33308594, add_to_cart: null, learn_click: null };

// Meta's standard event for each of ours; learn_click has none, so it goes as a custom event.
const META_EVENTS = { add_to_cart: 'AddToCart', begin_checkout: 'InitiateCheckout', generate_lead: 'Lead' };

let started = false;

// Called once from main.jsx, in the browser only.
export function startAnalytics() {
  if (started || typeof window === 'undefined') return;
  started = true;
  if (!isQuiet()) { inject(); countArrival(); }
  // Any link out to Provant Learn (Start free, a taster, sign in) is the hand-off
  // to the product, so count it wherever it sits on the site.
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[href*="fortifylearn.co.uk"], a[href*="learn.provant.co.uk"]');
    if (!a) return;
    // Hand the campaign tags on, so Learn can say which campaign a new account came from.
    try { const tagged = withCampaign(a.href); if (tagged !== a.href) a.href = tagged; } catch { /* the link still works untagged */ }
    track('learn_click', { label: (a.textContent || '').trim().slice(0, 60), page: window.location.pathname });
  }, { capture: true });
}

// name: a GA4 event name. ga: the GA4 parameters. flat: the same facts as plain
// values, because Vercel accepts only strings, numbers and booleans.
export function track(name, flat = {}, ga = flat) {
  if (isQuiet()) return;
  try { if (typeof window.gtag === 'function') window.gtag('event', name, ga); } catch { /* measurement must never break the page */ }
  try { vercelTrack(name, flat); } catch { /* as above */ }
  // window.lintrk and window.fbq exist only after the visitor accepts cookies.
  try { if (LINKEDIN_CONVERSIONS[name] && typeof window.lintrk === 'function') window.lintrk('track', { conversion_id: LINKEDIN_CONVERSIONS[name] }); } catch { /* as above */ }
  try {
    if (typeof window.fbq === 'function') {
      const money = typeof flat.value === 'number' ? { value: flat.value, currency: 'GBP' } : {};
      if (META_EVENTS[name]) window.fbq('track', META_EVENTS[name], money);
      else window.fbq('trackCustom', name, {});
    }
  } catch { /* as above */ }
}

function gaItems(keys) {
  return keys.map((k) => {
    const item = lookup(k);
    return { item_id: k, item_name: item ? `${item.cert.short} ${item.config.label}` : k, price: item ? item.config.price : 0, quantity: 1 };
  });
}

export function trackAddToBasket(key) {
  const item = lookup(key);
  const value = item ? item.config.price : 0;
  track('add_to_cart', { item: key, value }, { currency: 'GBP', value, items: gaItems([key]) });
}

// value is what the buyer will be charged, after bundle pricing.
export function trackBeginCheckout(keys, { guest }) {
  const value = basketTotal(keys);
  track('begin_checkout', { items: keys.join(','), value, guest: !!guest }, { currency: 'GBP', value, items: gaItems(keys) });
}

// Only fixed values reach here: the topic chip, whether "Regarding" was pre-filled or
// edited, and the name of the site link that led to the form. The contact page works
// those out; this function refuses anything else, so typed text cannot be sent by mistake.
const TOPICS = ['vciso', 'assessment', 'dora', 'nis2', 'training', 'fortifyone', 'fortifylearn', 'other'];
const REGARDING = ['none', 'prefilled', 'edited'];
export function trackEnquiry({ topic, regarding, source }) {
  const facts = {
    topic: TOPICS.includes(topic) ? topic : 'none',
    regarding: REGARDING.includes(regarding) ? regarding : 'none',
    source: /^[a-z0-9_]{1,48}$/.test(source || '') ? source : 'other',
  };
  track('generate_lead', facts);
}
