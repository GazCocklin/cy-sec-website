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

// Adds the tags to an address on Provant Learn. Any other address, and any tag the
// address already has, is left alone. tags is passed in only by tests.
export function withCampaign(url, tags = campaign) {
  if (!url || Object.keys(tags).length === 0) return url;
  try {
    const u = new URL(url);
    if (u.origin !== new URL(LEARN_URL).origin) return url;
    for (const [key, value] of Object.entries(tags)) if (!u.searchParams.has(key)) u.searchParams.set(key, value);
    return u.toString();
  } catch { return url; }
}
