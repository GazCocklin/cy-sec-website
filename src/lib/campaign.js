// The campaign a visitor arrived from: the utm_ tags on the address they landed on.
// Read once when the site starts and held in memory only. Nothing is written to the
// device, so it needs no cookie consent; it is lost on a reload, which is acceptable.
// Two uses:
//   - a link out to Provant Learn carries the same tags, so Learn can record which
//     campaign a new free account came from (fortify-learn src/lib/arrival.js);
//   - a certification page puts the free taster first for a visitor who came from an
//     advert, instead of the paid bundle (ProvantCertPage).
import { LEARN_URL } from '@/lib/learnUrl';

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
const tidy = (v) => String(v ?? '').trim().slice(0, 80).replace(/[^\w .:+/-]/g, '');

// Pure, so it can be tested: a search string -> the tags worth keeping.
export function readCampaign(search) {
  const out = {};
  let params;
  try { params = new URLSearchParams(search || ''); } catch { params = new URLSearchParams(''); }
  for (const key of UTM_KEYS) {
    const value = tidy(params.get(key));
    if (value) out[key] = value;
  }
  return out;
}

const campaign = typeof window === 'undefined' ? {} : readCampaign(window.location.search);

export const cameFromCampaign = () => Object.keys(campaign).length > 0;

// The site a visitor came from when the address carries no tags: the other site's host.
// Pure, so it can be tested. own is true when they came from one of our own sites, which
// is moving about, not arriving.
const OWN_SITE = /(^|\.)(provant\.co\.uk|cy-sec\.co\.uk|fortifylearn\.co\.uk)$/;
export function readReferrer(referrer) {
  try {
    const host = new URL(referrer).hostname.toLowerCase();
    return OWN_SITE.test(host) ? { host: '', own: true } : { host: tidy(host), own: false };
  } catch { return { host: '', own: false }; }
}

const referrer = typeof document === 'undefined' ? { host: '', own: false } : readReferrer(document.referrer);

// What a link to Provant Learn carries: the campaign tags, or, with none, the site the
// visitor came from, so a new account can still say "facebook" after an untagged post.
export function handOn(tags = campaign, from = referrer.host) {
  if (Object.keys(tags).length > 0) return tags;
  return from ? { utm_source: from, utm_medium: 'referral' } : {};
}

// One short line for a saved enquiry: "facebook / paid_social / secplus-jan", or the
// referring site, or nothing when the visitor came straight here.
export function cameFromLabel(tags = campaign, from = referrer.host) {
  const parts = [tags.utm_source, tags.utm_medium, tags.utm_campaign].filter(Boolean);
  const label = parts.length ? parts.join(' / ') : from ? `${from} / referral` : '';
  return label.slice(0, 160);
}

// The facts counted once per arrival (src/lib/track.js, database function site_arrival).
// null means this page load is not an arrival: a reload, a step back, or a move from one
// of our own sites. Nothing here identifies a person or a device.
export function arrivalFacts({ path, navigation = 'navigate', tags = campaign, from = referrer } = {}) {
  if (navigation === 'reload' || navigation === 'back_forward') return null;
  if (from.own && Object.keys(tags).length === 0) return null;
  return {
    p_site: 'provant.co.uk',
    p_path: String(path || '/').slice(0, 200),
    p_source: tags.utm_source || '',
    p_medium: tags.utm_medium || '',
    p_campaign: tags.utm_campaign || '',
    p_content: tags.utm_content || '',
    p_referrer: from.host || '',
  };
}

// Adds the tags to an address on Provant Learn. Any other address, and any tag the
// address already has, is left alone. tags is passed in only by tests.
export function withCampaign(url, tags = handOn()) {
  if (!url || Object.keys(tags).length === 0) return url;
  try {
    const u = new URL(url);
    if (u.origin !== new URL(LEARN_URL).origin) return url;
    for (const [key, value] of Object.entries(tags)) if (!u.searchParams.has(key)) u.searchParams.set(key, value);
    return u.toString();
  } catch { return url; }
}
