// ── FortifyLearn catalogue — SINGLE SOURCE OF TRUTH for certs, SKUs and prices ──
// Extracted from StorePage.jsx on 21-Aug-2026 as part of the purchase-flow rebuild.
//
// RULE 1 (project instructions) previously named StorePage.jsx as the single
// source of truth for certs. That role now belongs to THIS file. Every cert
// landing page, ExamPrepSection, the store and the basket read prices from
// here, so a price changes in exactly two places: this file and the Stripe
// PRICE_MAP in the create-checkout-session edge function.
//
// Cross-cutting facts (prices, collapse logic, cert metadata) are canonical in
// public._platform_canon — see canon.pricing.standard_ladder, canon.pricing.
// aplus_per_core, canon.pricing.aplus_mega and canon.pricing.collapse_logic.

export const BASKET_KEY = 'cysec_basket';

// ── Content inventory ────────────────────────────────────────────────────────
// Per-cert question counts. Every customer-facing count on the store, the cert
// landing pages and ExamPrepSection derives from HERE — nothing hardcodes a
// figure in JSX.
//
// Why this exists: before 21-Aug-2026 the counts were JSX literals repeated
// across catalogue.js and ExamPrepSection.jsx, so they said "2,000 MCQs · 50
// PBQs" for every cert regardless of what had actually been authored. That was
// false for CySA+ (1,561 / 51) and for both A+ Cores (0 sellable labs; Core 2
// has no exam pool at all). Deriving the copy makes a wrong number impossible
// to state in one place and right in another.
//
// KEEP IN SYNC with the live database. Verify with canon.audit.live_state_mcq_pool
// and canon.audit.live_state_pbq_pool, never from memory or from this comment.
// Figures below verified against the live database 22-Dec-2026: every cert has
// 1,000 study and 1,000 exam MCQs; both A+ Cores have ten published, for-sale
// labs; A+ Core 2 still has no exam-pool PBQs, so its Exam Mode cannot run yet.
export const CONTENT = {
  netplus:     { mcqStudy: 1000, mcqExam: 1000, pbqExam: 50, sellableLabs: 10 },
  secplus:     { mcqStudy: 1000, mcqExam: 1000, pbqExam: 50, sellableLabs: 10 },
  cysa:        { mcqStudy: 1000, mcqExam: 1000, pbqExam: 51, sellableLabs: 10 },
  aplus_core1: { mcqStudy: 1000, mcqExam: 1000, pbqExam: 50, sellableLabs: 10 },
  aplus_core2: { mcqStudy: 1000, mcqExam: 1000, pbqExam:  0, sellableLabs: 10 },
};

const num = v => Number(v).toLocaleString('en-GB');

// What one mock exam sitting is, per cert: labs first, then multiple-choice questions,
// on one clock, with the pass mark on the 100 to 900 scale. The cert pages state these
// figures in public, so a cert is listed here only once (a) the figures match the live
// mcq_banks row (exam_pbq_count, exam_question_count, exam_time_minutes,
// exam_pass_threshold) and (b) they match the format CompTIA publishes for that exam.
// Network+ and Security+ checked on both counts 30-Dec-2026 (Gaz, Growth chat). CySA+ and
// the A+ Cores are left out until someone has checked them the same way: a cert that is
// not listed shows no mock exam block.
// `domains` are the published exam objectives and their weights, the same weights the
// exam-start function uses to draw questions (DOMAIN_WEIGHTS). `sample` and each domain's
// `got` are invented figures for the sample score card on the cert page, nothing more.
export const EXAM_FORMAT = {
  netplus: {
    labs: 5, mcqs: 85, minutes: 90, pass: 720, sample: 689,
    domains: [
      { name: 'Networking Concepts', share: 23, got: 81 },
      { name: 'Network Implementation', share: 20, got: 62 },
      { name: 'Network Operations', share: 19, got: 52 },
      { name: 'Network Security', share: 14, got: 57 },
      { name: 'Network Troubleshooting', share: 24, got: 78 },
    ],
  },
  secplus: {
    labs: 5, mcqs: 85, minutes: 90, pass: 750, sample: 712,
    domains: [
      { name: 'General Security Concepts', share: 12, got: 84 },
      { name: 'Threats, Vulnerabilities and Mitigations', share: 22, got: 58 },
      { name: 'Security Architecture', share: 18, got: 61 },
      { name: 'Security Operations', share: 28, got: 77 },
      { name: 'Security Program Management and Oversight', share: 20, got: 54 },
    ],
  },
};

// True only when a cert has enough of an exam pool to run Exam Mode at all.
export function hasExamMode(certKey) {
  const c = CONTENT[certKey];
  return !!(c && c.mcqExam > 0 && c.pbqExam > 0);
}

// Exam Engine card subtitle. Degrades honestly when Exam Mode cannot run.
export function examSubLine(certKey) {
  const c = CONTENT[certKey];
  if (!c) return 'Study + Exam Mode';
  if (!hasExamMode(certKey)) return `Study Mode · ${num(c.mcqStudy)} MCQs · Exam Mode in authoring`;
  return `Study + Exam Mode · ${num(c.mcqStudy + c.mcqExam)} MCQs · ${num(c.pbqExam)} PBQs`;
}

// The MCQ/PBQ line in a cert's "what's included" list.
export function mcqIncludesLine(certKey) {
  const c = CONTENT[certKey];
  if (!c) return 'Mock exam engine';
  if (!hasExamMode(certKey)) return `${num(c.mcqStudy)} study MCQs with full reasoning · Exam Mode in authoring`;
  return `${num(c.mcqStudy + c.mcqExam)} MCQs (${num(c.mcqStudy)} study + ${num(c.mcqExam)} exam) + ${num(c.pbqExam)} PBQs`;
}

// Study Mode chip / prose on ExamPrepSection.
export function studyCountLabel(certKey) {
  return `${num(CONTENT[certKey]?.mcqStudy || 0)} Qs`;
}

// The note shown beside anything still flagged comingSoon. Today that is only
// what includes the A+ Core 2 Exam Engine. Keep it true to CONTENT above.
export const SOON_NOTE = 'Timed Exam Mode for A+ Core 2 is still being authored. Everything else here is available now, and Exam Mode unlocks on your account when it ships.';

// Labs line. Reads 0 for certs whose lab packs are still in authoring, so the
// "10 hands-on PBQ labs" claim can never render on an A+ page.
export function labsLine(certKey) {
  const n = CONTENT[certKey]?.sellableLabs || 0;
  return n > 0 ? `${n} hands-on PBQ labs` : 'Hands-on PBQ labs in authoring';
}

// ── Cert catalogue ───────────────────────────────────────────────────────────
// Five SKUs per cert (Foundation Labs, Advanced Labs, Complete, Exam Engine, Prep Bundle).
// kind field classifies the card for the products grid (bundle / labs / mock / study).
// badgeText is what we show on metadata chips where marketplaces typically show
// rating/sold counts — using honest product metadata instead of fabricated numbers.
export const CERTS = [
  {
    key: 'netplus',
    title: 'CompTIA Network+',
    short: 'Network+',
    code: 'N10-009',
    badge: '/logos/comptia-network-plus.svg',
    landingPage: '/comptia-network-plus-labs',
    includes: [
      '10 hands-on CLI simulation labs',
      'Mock exam engine — Study Mode + Exam Mode',
      mcqIncludesLine('netplus'),
      'Lifetime access',
    ],
    pack1: {
      key: 'netplus_pack', label: 'Foundation Labs', sub: 'First 5 labs · foundations', price: 19.99, thumbnail: '/screenshots/lab-netplus-1.jpg',
      kind: 'labs', meta: '5 PBQ labs',
      highlights: [
        'No External Connectivity from a Workstation',
        'Name Resolution Fault Triage',
        'DMZ Access Troubleshooting',
        'Multi-VLAN Routing Failure',
        'Enterprise Multi-Fault Recovery',
      ],
    },
    pack2: {
      key: 'netplus_pack_2', label: 'Advanced Labs', sub: 'Next 5 labs · advanced', price: 19.99, thumbnail: '/screenshots/lab-netplus-2.jpg', isNew: true,
      kind: 'labs', meta: '5 PBQ labs',
      highlights: [
        'New Staff Cannot Get an IP Address',
        'Replacement Laptop Cannot Connect',
        'Finance Network Isolation',
        'Slow HTTPS Investigation via Packet Capture',
        'SNMP Multi-Site Bandwidth and Interface Fault Triage',
      ],
    },
    complete:  { key: 'netplus_complete',     label: 'Complete labs',    sub: 'All 10 labs · Foundation + Advanced',        price: 32.99, rrp: 39.98, saving: 6.99, kind: 'labs',   meta: 'Best value labs',   thumbnail: '/screenshots/lab-netplus-2.jpg' },
    exam:      { key: 'netplus_exam',         label: 'Exam Engine',      sub: examSubLine('netplus'),   price: 24.99,                            kind: 'mock',   meta: 'Mock exam + study', thumbnail: '/screenshots/fl-exam-netplus.png' },
    prepBundle:{ key: 'netplus_prep_bundle',  label: 'Exam Prep Bundle', sub: 'Labs + Exam Engine',    price: 39.99, rrp: 64.97, saving: 24.98, kind: 'bundle', meta: 'Most popular',      thumbnail: null },
  },
  {
    key: 'secplus',
    title: 'CompTIA Security+',
    short: 'Security+',
    code: 'SY0-701',
    badge: '/logos/comptia-security-plus.svg',
    landingPage: '/comptia-security-plus-labs',
    includes: [
      '10 hands-on security labs',
      'Mock exam engine — Study Mode + Exam Mode',
      mcqIncludesLine('secplus'),
      'Lifetime access',
    ],
    pack1: {
      key: 'secplus_pack', label: 'Foundation Labs', sub: 'First 5 labs · foundations', price: 19.99, thumbnail: '/screenshots/lab-secplus-1.jpg',
      kind: 'labs', meta: '5 PBQ labs',
      highlights: [
        'Exposed Configuration File',
        'Sensitive Data Egress: DLP Policy Triage',
        'Insecure Legacy Services',
        'Privilege Escalation and Audit Failure: Two-Server Remediation',
        'Post-Pentest Remediation: Which Finding First',
      ],
    },
    pack2: {
      key: 'secplus_pack_2', label: 'Advanced Labs', sub: 'Next 5 labs · advanced', price: 19.99, thumbnail: '/screenshots/lab-secplus-2.jpg', isNew: true,
      kind: 'labs', meta: '5 PBQ labs',
      highlights: [
        'Unauthorised Service Account: Privilege Audit and Remediation',
        'Offboarded Contractor Access Revocation',
        'MFA Enforcement: TOTP on Production Bastion SSH',
        'Firewall Policy Audit and Remediation',
        'Certificate Authority Compromise: PKI Rotation',
      ],
    },
    complete:  { key: 'secplus_complete',     label: 'Complete labs',    sub: 'All 10 labs · Foundation + Advanced',        price: 32.99, rrp: 39.98, saving: 6.99, kind: 'labs',   meta: 'Best value labs',   thumbnail: '/screenshots/lab-secplus-2.jpg' },
    exam:      { key: 'secplus_exam',         label: 'Exam Engine',      sub: examSubLine('secplus'),   price: 24.99,                            kind: 'mock',   meta: 'Mock exam + study', thumbnail: null },
    prepBundle:{ key: 'secplus_prep_bundle',  label: 'Exam Prep Bundle', sub: 'Labs + Exam Engine',    price: 39.99, rrp: 64.97, saving: 24.98, kind: 'bundle', meta: 'Most popular',      thumbnail: null },
  },
  {
    key: 'cysa',
    title: 'CompTIA CySA+',
    short: 'CySA+',
    code: 'CS0-004',
    badge: '/logos/comptia-cysa-plus.svg',
    landingPage: '/comptia-cysa-plus-labs',
    includes: [
      '10 SOC analyst labs',
      'Mock exam engine — Study Mode + Exam Mode',
      mcqIncludesLine('cysa'),
      'Lifetime access',
    ],
    pack1: {
      key: 'cysa_pack', label: 'Foundation Labs', sub: 'First 5 labs · foundations', price: 19.99, thumbnail: '/screenshots/lab-cysa-1.jpg',
      kind: 'labs', meta: '5 PBQ labs',
      highlights: [
        'Suspicious Process and Outbound Connection Investigation',
        'Web Application Account Lockout Investigation',
        'SSH Authentication Alert Investigation',
        'Endpoint Detections Across Four Hosts',
        'APT Campaign: Multi-Stage Threat Hunt and Firewall Containment',
      ],
    },
    pack2: {
      key: 'cysa_pack_2', label: 'Advanced Labs', sub: 'Next 5 labs · advanced', price: 19.99, thumbnail: '/screenshots/lab-cysa-2.jpg', isNew: true,
      kind: 'labs', meta: '5 PBQ labs',
      highlights: [
        'Persistence on a Linux Authentication Server',
        'Unusual Internal Connections and Host Containment',
        'SIEM Log Correlation and Incident Triage',
        'Vulnerability Assessment and Remediation Triage',
        'Two-Server Intrusion Hunt and Eradication',
      ],
    },
    complete:  { key: 'cysa_complete',        label: 'Complete labs',    sub: 'All 10 labs · Foundation + Advanced',        price: 32.99, rrp: 39.98, saving: 6.99, kind: 'labs',   meta: 'Best value labs',   thumbnail: '/screenshots/lab-cysa-2.jpg' },
    exam:      { key: 'cysa_exam',            label: 'Exam Engine',      sub: examSubLine('cysa'),   price: 24.99,                            kind: 'mock',   meta: 'Mock exam + study', thumbnail: null },
    prepBundle:{ key: 'cysa_prep_bundle',     label: 'Exam Prep Bundle', sub: 'Labs + Exam Engine',    price: 39.99, rrp: 64.97, saving: 24.98, kind: 'bundle', meta: 'Most popular',      thumbnail: null },
  },
  // ── A+ Core 1 (220-1201) ───────────────────────────────────────────────────
  // Wired 25-Apr-2026. Updated 25-Apr-2026 to current CompTIA exam codes
  // (220-1201/-1202 superseded the 1101/1102 cycle). Stripe prices live; webhook
  // PACK_LABELS + PREP_BUNDLE_EXPANSION already cover both Cores.
  // 22-Dec-2026: the ten labs on each Core are published and for sale, so the
  // four lab packs and everything on Core 1 are no longer comingSoon. What
  // stays flagged is anything that includes the Core 2 Exam Engine (its own
  // SKU, the Core 2 Prep Bundle and A+ Complete): Core 2 has exam MCQs but no
  // exam-pool PBQs, so Exam Mode cannot run there yet. No per-Core
  // Complete Labs SKU (the £64.99 dual-core mega bundle below covers all-in).
  // Dedicated landing page: /comptia-aplus-core1-labs.
  {
    key: 'aplus_core1',
    title: 'CompTIA A+ Core 1',
    short: 'A+ Core 1',
    code: '220-1201',
    badge: '/logos/comptia-aplus.svg',
    landingPage: '/comptia-aplus-core1-labs',
    includes: [
      'Hardware, networking, mobile devices',
      'Virtualisation & cloud, troubleshooting',
      'Mock exam engine — Study Mode + Exam Mode',
      'Lifetime access',
    ],
    pack1: {
      key: 'aplus_core1_pack', label: 'Foundation Labs', sub: 'First 5 labs · foundations', price: 19.99, thumbnail: '/screenshots/lab-aplus-core1-1.jpg',
      kind: 'labs', meta: '5 PBQ labs',
      highlights: [
        'Workstation Slows Down Under Load',
        'Laptop Mobile Data Connection Triage',
        'Printer Fleet Outage on the Second Floor',
        'No Network Address After a Desk Move',
        'One Workstation, Four Symptoms: Fault Isolation',
      ],
    },
    pack2: {
      key: 'aplus_core1_pack_2', label: 'Advanced Labs', sub: 'Next 5 labs · advanced', price: 19.99, thumbnail: '/screenshots/lab-aplus-core1-2.jpg',
      kind: 'labs', meta: '5 PBQ labs', isNew: true,
      highlights: [
        'Office Wi-Fi Dead Zone',
        'Workstation Not Reaching Windows',
        'Intermittent Shutdown and POST-Code Isolation',
        'VDI Host Contention and Client Provisioning',
        'Degraded Array That Keeps Failing',
      ],
    },
    exam:      { key: 'aplus_core1_exam',         label: 'Exam Engine',      sub: examSubLine('aplus_core1'),   price: 24.99,                            kind: 'mock',   meta: 'Mock exam + study', thumbnail: null },
    prepBundle:{ key: 'aplus_core1_prep_bundle',  label: 'Exam Prep Bundle', sub: 'Labs + Exam Engine',    price: 39.99, rrp: 64.97, saving: 24.98, kind: 'bundle', meta: 'Most popular',      thumbnail: null },
  },
  // ── A+ Core 2 (220-1202) ───────────────────────────────────────────────────
  // Dedicated landing page: /comptia-aplus-core2-labs.
  {
    key: 'aplus_core2',
    title: 'CompTIA A+ Core 2',
    short: 'A+ Core 2',
    code: '220-1202',
    badge: '/logos/comptia-aplus.svg',
    landingPage: '/comptia-aplus-core2-labs',
    includes: [
      'Operating systems, Windows admin',
      'Security, software troubleshooting',
      'Exam engine: Study Mode now, Exam Mode still being authored',
      'Lifetime access',
    ],
    pack1: {
      key: 'aplus_core2_pack', label: 'Foundation Labs', sub: 'First 5 labs · foundations', price: 19.99, thumbnail: '/screenshots/lab-aplus-core2-1.jpg',
      kind: 'labs', meta: '5 PBQ labs',
      highlights: [
        'Disk Management: Missing Data Volume',
        'Ticket Triage, Prioritisation and Documentation Quality',
        'Workstation Hardening Baseline: Firewall, Defender and Password Policy',
        'Boot Failure Recovery in WinRE',
        'Malware Removal: Seven-Step Remediation Under Quarantine',
      ],
    },
    pack2: {
      key: 'aplus_core2_pack_2', label: 'Advanced Labs', sub: 'Next 5 labs · advanced', price: 19.99, thumbnail: '/screenshots/lab-aplus-core2-2.jpg',
      kind: 'labs', meta: '5 PBQ labs', isNew: true,
      highlights: [
        'Slow Boot Triage',
        'Local Users, Groups and UAC Elevation Repair',
        'Backup Verification and Change-Controlled Restore',
        'Shared Folder Opens but Will Not Save',
        'Temporary Profiles After an Image Restore',
      ],
    },
    exam:      { key: 'aplus_core2_exam',         label: 'Exam Engine',      sub: examSubLine('aplus_core2'),   price: 24.99,                            kind: 'mock',   meta: 'Mock exam + study', thumbnail: null, comingSoon: true },
    prepBundle:{ key: 'aplus_core2_prep_bundle',  label: 'Exam Prep Bundle', sub: 'Labs + Exam Engine',    price: 39.99, rrp: 64.97, saving: 24.98, kind: 'bundle', meta: 'Most popular',      thumbnail: null, comingSoon: true },
  },
];

// ── A+ Complete (Core 1 + Core 2 mega-bundle) ──────────────────────────────
// NOT a member of CERTS (different shape — spans two Cores, no per-Core SKUs).
// Rendered in the featured bundles row alongside the 5 cert prep bundles.
// Webhook PREP_BUNDLE_EXPANSION expands aplus_complete -> 6 entitlements
// (4 packs + 2 exam engines across both Cores).
export const APLUS_MEGA = {
  key: 'aplus_complete_virtual_cert',
  title: 'CompTIA A+ Complete',
  short: 'A+ Complete',
  code: '220-1201 + 220-1202',
  badge: '/logos/comptia-aplus.svg',
  landingPage: '/store',
  prepBundle: {
    key: 'aplus_complete',
    label: 'A+ Complete (Core 1 + Core 2)',
    cardTitle: 'A+ Complete (both Cores)',
    sub: 'Both Cores · 20 labs + 2 Exam Engines (Core 2 timed Exam Mode to follow)',
    countChip: '20 labs · 2 Exam Engines',
    price: 64.99,
    rrp: 129.94,
    saving: 64.95,
    kind: 'bundle',
    meta: 'Full A+ certification',
    thumbnail: null,
    comingSoon: true,
  },
};

// Map each product key back to its cert + config (used by basket bar, recently viewed, etc.)
export const KEY_LOOKUP = (() => {
  const out = {};
  for (const cert of CERTS) {
    for (const opt of ['pack1','pack2','complete','exam','prepBundle']) {
      // A+ Cores have no per-Core Complete Labs SKU; skip cleanly.
      if (!cert[opt]) continue;
      out[cert[opt].key] = { cert, option: opt, config: cert[opt] };
    }
  }
  // Cross-cert A+ mega bundle (not in CERTS — different shape, spans both Cores)
  out[APLUS_MEGA.prepBundle.key] = { cert: APLUS_MEGA, option: 'prepBundle', config: APLUS_MEGA.prepBundle };
  return out;
})();

// Flat product list for the main grid (excludes prep bundles — those get their
// own featured section). Ordered: Complete, Exam, Foundation Labs, Advanced Labs per cert.
// .filter(Boolean) drops undefined entries (A+ Cores have no per-Core Complete SKU).
export const GRID_PRODUCTS = CERTS.flatMap(cert => [
  cert.complete && { cert, config: cert.complete },
  cert.exam     && { cert, config: cert.exam },
  cert.pack1    && { cert, config: cert.pack1 },
  cert.pack2    && { cert, config: cert.pack2 },
].filter(Boolean));


// ── Basket persistence ───────────────────────────────────────────────────────
// Same localStorage key as the pre-rebuild StorePage, so baskets that exist in
// a live browser survive this deploy rather than silently emptying.
export function loadBasket() {
  try { return JSON.parse(localStorage.getItem(BASKET_KEY) || '[]'); } catch { return []; }
}
export function saveBasket(items) {
  try { localStorage.setItem(BASKET_KEY, JSON.stringify(items)); } catch { /* private mode */ }
}
export function clearStoredBasket() {
  try { localStorage.removeItem(BASKET_KEY); } catch { /* private mode */ }
}
// Drop any key that no longer exists in the catalogue (retired SKUs, old carts).
export function sanitiseBasket(items) {
  return (items || []).filter(k => KEY_LOOKUP[k]);
}

// ── Derived values ───────────────────────────────────────────────────────────
export function priceOf(key) {
  return KEY_LOOKUP[key]?.config.price || 0;
}
// Headline saving for a bundle/complete SKU. Pairs with priceOf so page copy
// and FAQ bodies (which feed the FAQPage JSON-LD) never hardcode a discount.
export function savingOf(key) {
  return KEY_LOOKUP[key]?.config.saving || 0;
}
// ── What the buyer actually pays ─────────────────────────────────────────────
// create-checkout-session swaps parts for the cheaper bundle before it charges
// (canon.pricing.collapse_logic). These three tables are a copy of that
// function's COMPLETE_COLLAPSE, PREP_BUNDLE_COLLAPSE and APLUS_MEGA_COLLAPSE,
// used ONLY to show the buyer the amount they will be charged. The basket
// still posts raw keys and the server still decides. If the server tables
// change, change these in the same piece of work.
const COMPLETE_COLLAPSE = {
  netplus_complete: ['netplus_pack', 'netplus_pack_2'],
  secplus_complete: ['secplus_pack', 'secplus_pack_2'],
  cysa_complete:    ['cysa_pack',    'cysa_pack_2'],
};
const PREP_BUNDLE_COLLAPSE = {
  netplus_prep_bundle: ['netplus_complete', 'netplus_exam'],
  secplus_prep_bundle: ['secplus_complete', 'secplus_exam'],
  cysa_prep_bundle:    ['cysa_complete',    'cysa_exam'],
  aplus_core1_prep_bundle: ['aplus_core1_pack', 'aplus_core1_pack_2', 'aplus_core1_exam'],
  aplus_core2_prep_bundle: ['aplus_core2_pack', 'aplus_core2_pack_2', 'aplus_core2_exam'],
};
const APLUS_MEGA_COLLAPSE = [
  ['aplus_core1_pack', 'aplus_core1_pack_2', 'aplus_core1_exam', 'aplus_core2_pack', 'aplus_core2_pack_2', 'aplus_core2_exam'],
  ['aplus_core1_prep_bundle', 'aplus_core2_prep_bundle'],
];

// The keys the buyer is charged for, after the same three passes the server runs.
export function chargedKeys(items) {
  let keys = [...new Set(items || [])];
  for (const table of [COMPLETE_COLLAPSE, PREP_BUNDLE_COLLAPSE]) {
    for (const [whole, parts] of Object.entries(table)) {
      if (parts.every(k => keys.includes(k)) && !keys.includes(whole)) {
        keys = keys.filter(k => !parts.includes(k));
        keys.push(whole);
      }
    }
  }
  if (!keys.includes('aplus_complete')) {
    for (const pattern of APLUS_MEGA_COLLAPSE) {
      if (pattern.every(k => keys.includes(k))) {
        keys = keys.filter(k => !pattern.includes(k));
        keys.push('aplus_complete');
        break;
      }
    }
  }
  return keys;
}
// Sum of the prices as listed, before any bundle price is applied.
export function listTotal(items) {
  return (items || []).reduce((t, k) => t + priceOf(k), 0);
}
// The amount the buyer pays at checkout.
export function basketTotal(items) {
  return listTotal(chargedKeys(items));
}
// How much the bundle price takes off the listed prices (0 when nothing applies).
export function bundleDiscount(items) {
  return Math.max(0, Math.round((listTotal(items) - basketTotal(items)) * 100) / 100);
}
export function formatPrice(n) {
  return `£${Number(n).toFixed(2)}`;
}
export function lookup(key) {
  return KEY_LOOKUP[key] || null;
}

// ── Bundle upsell ────────────────────────────────────────────────────────────
// Shown in the drawer only when the basket holds a labs SKU for a cert and
// holds neither that cert's Exam Engine nor its Prep Bundle — i.e. exactly when
// switching to the bundle would actually save the customer money.
//
// The drawer states what the switch costs on top of the basket as it stands
// (extra) as well as the saving against buying every part separately.
const LABS_OPTIONS = ['pack1', 'pack2', 'complete'];

export function bundleUpsellFor(items) {
  const keys = items || [];
  for (const key of keys) {
    const entry = KEY_LOOKUP[key];
    if (!entry || !LABS_OPTIONS.includes(entry.option)) continue;

    const cert = entry.cert;
    const bundle = cert.prepBundle;
    // A+ Complete is a cross-cert bundle with no labs SKUs of its own.
    if (!bundle || !cert.exam) continue;

    const hasExam   = keys.includes(cert.exam.key);
    const hasBundle = keys.includes(bundle.key);
    if (hasExam || hasBundle) continue;

    // Never upsell a bundle we are openly describing as not yet ready.
    if (bundle.comingSoon) continue;

    // What this cert's lines cost today, at the price the buyer would be charged.
    const certKeys = LABS_OPTIONS.map(o => cert[o]?.key).filter(k => k && keys.includes(k));
    const extra = Math.round((bundle.price - basketTotal(certKeys)) * 100) / 100;
    // Only offer the switch when it adds something for a sensible step up.
    if (extra <= 0) continue;

    return {
      certKey: cert.key,
      certShort: cert.short,
      bundleKey: bundle.key,
      bundlePrice: bundle.price,
      saving: bundle.saving,
      extra,
    };
  }
  return null;
}

// Replace every SKU belonging to that cert with the single bundle SKU,
// leaving other certs' lines in the basket untouched.
export function swapCertToBundle(items, certKey, bundleKey) {
  const cert = CERTS.find(c => c.key === certKey);
  if (!cert) return items;
  const certKeys = new Set(
    ['pack1', 'pack2', 'complete', 'exam', 'prepBundle']
      .map(o => cert[o]?.key)
      .filter(Boolean)
  );
  const rest = (items || []).filter(k => !certKeys.has(k));
  return [...rest, bundleKey];
}

// ── Store page ordering ──────────────────────────────────────────────────────
// The store is a basket, not a browse destination. Per certification it shows
// ONE featured product, then a quiet "or buy individually" list.
//
// The featured SKU is the Exam Prep Bundle for every cert except A+ Core 2,
// where it is the cross-cert A+ Complete bundle (£64.99) — that bundle spans
// both Cores and so belongs to no single cert landing page.
export function featuredFor(certKey) {
  if (certKey === 'aplus_core2') return APLUS_MEGA.prepBundle;
  const cert = CERTS.find(c => c.key === certKey);
  return cert?.prepBundle || null;
}

// Individual (non-featured) SKUs for a cert, in list order.
export function individualFor(certKey) {
  const cert = CERTS.find(c => c.key === certKey);
  if (!cert) return [];
  const rows = [
    cert.complete && { config: cert.complete, note: cert.complete.saving ? `Saves ${formatPrice(cert.complete.saving)}` : 'Lifetime access' },
    cert.pack1    && { config: cert.pack1,    note: 'Lifetime access' },
    cert.pack2    && { config: cert.pack2,    note: 'Lifetime access' },
    cert.exam     && { config: cert.exam,     note: 'Lifetime access' },
  ].filter(Boolean);

  // On A+ Core 2 the per-Core Prep Bundle is not the featured card, so it
  // still needs a home in the individual list.
  if (certKey === 'aplus_core2' && cert.prepBundle) {
    rows.push({ config: cert.prepBundle, note: `Saves ${formatPrice(cert.prepBundle.saving)}` });
  }

  return rows.map(r => ({
    ...r,
    note: r.config.comingSoon ? 'Exam Mode to follow' : r.note,
  }));
}

// Tabs across the top of the store, in display order.
export const STORE_CERT_TABS = CERTS.map(c => ({
  key: c.key, short: c.short, title: c.title, code: c.code, badge: c.badge,
}));
