// Third-party logos and badges used on the Provant pages. The files are the ones
// the live cy-sec.co.uk site already shows (public/logos); the two badges with a
// black background were given a transparent one (public/provant/badge-*.png).
import React from 'react';
import './provant.css';

// Heights follow the live site's partner strip so the six marks look the same weight.
const CLIENTS = [
  { src: '/logos/partners/comptia.png', alt: 'CompTIA', h: 26 },
  { src: '/logos/partners/bcs.png', alt: 'BCS, The Chartered Institute for IT', h: 54 },
  { src: '/logos/partners/firebrand.png', alt: 'Firebrand Training', h: 38 },
  { src: '/logos/partners/masterschool.png', alt: 'Masterschool', h: 24 },
  { src: '/logos/partners/learning-people.png', alt: 'Learning People', h: 36 },
  { src: '/logos/partners/sudocyber.png', alt: 'SudoCyber', h: 28 },
];

// Customer logos, for a white or mist background only. Shown in grey so six
// different brand colours do not fight the page; each takes its own colour on hover.
export function ClientLogos({ style }) {
  return (
    <ul className="cl" style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '18px 40px', ...style }}>
      {CLIENTS.map((c) => <li key={c.alt} style={{ display: 'flex' }}><img src={c.src} alt={c.alt} loading="lazy" style={{ height: `${c.h}px`, width: 'auto', display: 'block' }} /></li>)}
    </ul>
  );
}

const BADGES = [
  { src: '/logos/comptia-partner-badge.webp', alt: 'CompTIA Authorised Partner', k: 1 },
  { src: '/provant/badge-certnexus.png', alt: 'CertNexus Authorised Training Partner', k: 0.62 },
  { src: '/provant/badge-cyber-essentials.png', alt: 'Cyber Essentials Certified', k: 1 },
];

// Partner and certification badges, for a navy background. `only` picks a subset by position.
export function PartnerBadges({ h = 72, only, style }) {
  const list = only ? BADGES.filter((_, i) => only.includes(i)) : BADGES;
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '14px 26px', ...style }}>
      {list.map((b) => <img key={b.alt} src={b.src} alt={b.alt} loading="lazy" style={{ height: `${Math.round(h * b.k)}px`, width: 'auto', display: 'block' }} />)}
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
const BY_NAME = [['Network+', '/logos/comptia-network-plus.svg'], ['Security+', '/logos/comptia-security-plus.svg'], ['CySA+', '/logos/comptia-cysa-plus.svg'], ['Cloud+', '/logos/comptia-cloud-plus.svg'], ['AI Essentials', '/logos/comptia-ai-essentials.svg'], ['A+', '/logos/comptia-aplus.svg']];

// The CompTIA exam roundel for a catalogue cert key, or for a course name.
// Decorative by default: the exam is always named in text beside it.
export function ExamLogo({ cert, name, size = 56, style }) {
  const src = cert ? EXAM[cert] : (BY_NAME.find(([n]) => (name || '').includes(n)) || [])[1];
  if (!src) return null;
  return <img src={src} alt="" aria-hidden="true" loading="lazy" style={{ width: `${size}px`, height: `${size}px`, flex: 'none', display: 'block', ...style }} />;
}
