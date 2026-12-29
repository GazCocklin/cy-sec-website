// Third-party logos and badges used on the Provant pages. The files are the ones
// the live cy-sec.co.uk site already shows (public/logos); the badges with a black or
// cut-out background have a version for navy in public/provant/badge-*.png.
import React from 'react';
import './provant.css';

// Each logo's height is tuned so they read at the same weight inside equal cells.
const CLIENTS = [
  { src: '/logos/partners/comptia.png', alt: 'CompTIA', h: 28 },
  { src: '/logos/partners/bcs.png', alt: 'BCS, The Chartered Institute for IT', h: 58 },
  { src: '/logos/partners/firebrand.png', alt: 'Firebrand Training', h: 38 },
  { src: '/logos/partners/masterschool.png', alt: 'Masterschool', h: 23 },
  { src: '/logos/partners/learning-people.png', alt: 'Learning People', h: 42 },
  { src: '/logos/partners/sudocyber.png', alt: 'SudoCyber', h: 26 },
  // From hatch-digital.com (22 Dec 2026). Their file is white lettering for a dark page; the white is
  // redrawn in navy here so it reads on a light bar. The pink is theirs, untouched.
  { src: '/logos/partners/hatch-digital.png', alt: 'Hatch Digital', h: 40 },
];

// Customer logos as one ruled bar of equal cells (seven since Hatch Digital was added), for a white or mist background.
// Grey at rest so six brand colours do not fight the page; own colours on hover.
// The heading sits tight on top of the bar so the two read as one block.
export function ClientLogos({ label = 'Clients include', style }) {
  return (
    <div style={{ width: '100%', ...style }}>
      {label && <h2 style={{ margin: '0 0 16px', fontFamily: "'Red Hat Display', system-ui, sans-serif", fontWeight: 800, fontSize: '20px', lineHeight: 1.2, letterSpacing: '-0.01em', color: '#0B1D3A' }}>{label}</h2>}
      <ul className={`cl cl-${CLIENTS.length}`}>
        {CLIENTS.map((c) => <li key={c.alt}><img src={c.src} alt={c.alt} loading="lazy" style={{ maxHeight: `${c.h}px` }} /></li>)}
      </ul>
    </div>
  );
}

// The two shields carry their own ground, so they sit straight on navy. The CompTIA shield's lettering is
// a cut-out in the supplied file (public/logos/comptia-partner-badge.webp); public/provant/badge-comptia.png
// is the same artwork with that cut-out filled white, as it shows on a white page. The CertNexus mark has
// navy lettering and no reversed version, so it keeps a small white label of its own.
const BADGES = [
  { src: '/provant/badge-comptia.png', alt: 'CompTIA Authorised Partner', k: 1 },
  { src: '/provant/badge-certnexus.png', alt: 'CertNexus Authorised Training Partner', k: 0.46, label: true },
  { src: '/provant/badge-cyber-essentials.png', alt: 'Cyber Essentials Certified', k: 1 },
];

// Partner and certification badges for a navy background, each as its owner drew it.
// `only` picks a subset by position.
export function PartnerBadges({ h = 64, only, style }) {
  const list = only ? BADGES.filter((_, i) => only.includes(i)) : BADGES;
  return (
    <div style={{ display: 'inline-flex', flexWrap: 'wrap', alignItems: 'center', gap: '14px 22px', ...style }}>
      {list.map((b) => {
        const img = <img key={b.alt} src={b.src} alt={b.alt} loading="lazy" style={{ height: `${Math.round(h * b.k)}px`, width: 'auto', display: 'block' }} />;
        return b.label
          ? <span key={b.alt} style={{ display: 'block', background: '#FFFFFF', borderRadius: '6px', padding: `${Math.round(h * 0.15)}px ${Math.round(h * 0.2)}px` }}>{img}</span>
          : img;
      })}
    </div>
  );
}

const EXAM = {
  netplus: '/logos/comptia-network-plus.svg',
  secplus: '/logos/comptia-security-plus.svg',
  cysa: '/logos/comptia-cysa-plus.svg',
  aplus_core1: '/logos/comptia-aplus.svg',
  aplus_core2: '/logos/comptia-aplus.svg',
};
const BY_NAME = [['CFR-A', '/logos/certnexus-cfr-a.png'], ['(CFR)', '/logos/certnexus-cfr.png'], ['CyberSAFE', '/logos/certnexus-cybersafe.png'], ['SecurityX', '/logos/comptia-securityx.svg'], ['PenTest+', '/logos/comptia-pentest-plus.svg'], ['Project+', '/logos/comptia-project-plus.svg'], ['Network+', '/logos/comptia-network-plus.svg'], ['Security+', '/logos/comptia-security-plus.svg'], ['CySA+', '/logos/comptia-cysa-plus.svg'], ['Cloud+', '/logos/comptia-cloud-plus.svg'], ['AI Essentials', '/logos/comptia-ai-essentials.svg'], ['A+', '/logos/comptia-aplus.svg']];

// The exam mark for a catalogue cert key, or for a course name: CompTIA roundels, and the three
// CertNexus badges (from certnexus.com, 22 Dec 2026).
// Decorative by default: the exam is always named in text beside it.
export function ExamLogo({ cert, name, size = 56, style }) {
  const src = cert ? EXAM[cert] : (BY_NAME.find(([n]) => (name || '').includes(n)) || [])[1];
  if (!src) return null;
  return <img src={src} alt="" aria-hidden="true" loading="lazy" style={{ width: `${size}px`, height: `${size}px`, objectFit: 'contain', flex: 'none', display: 'block', ...style }} />;
}
