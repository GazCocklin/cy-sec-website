// Homepage, third pass (22 Dec 2026): a photographic hero whose window bays light in turn,
// a type-led index of the four lines of work, the experience as one strip, and the drawings
// used for the three proofs in the explainer. Approved by Gaz from the mock-up
// "Provant homepage: office windows hero".
//
// Photographs are free-licence Unsplash images, regraded (desaturated, navy shadows, grain):
//   hero-office.webp   Bruno BD, images.unsplash.com/photo-1772059409102-86d89782265b (extended into a dark wall above and below)
//   explainer-room.webp Nastuh Abootalebi, images.unsplash.com/photo-1497366858526-0766cadbe8fa (shows faintly through the explainer's navy)
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { TICK, WRAP, Wordmark } from './parts';
import { prefersStill } from './useProvantPage';
import ProvantNav from './ProvantNav';
import { SOCIALS } from './socials';
import './provant.css';

// Each lit bay of the hero photograph, in the photograph's own coordinates. A soft dark
// patch sits over each and fades away in turn, so the lights appear to come on.
const LAMPS = [[-30, 221, 1313, 387], [1349, 225, 1281, 384], [-30, 694, 1313, 435], [1351, 729, 1279, 375]];

export function HeroV3() {
  const ph = useRef(null);
  useEffect(() => {
    if (prefersStill()) return undefined;
    let queued = false;
    const frame = () => { queued = false; if (ph.current) ph.current.style.transform = `translateY(${Math.min(window.scrollY, window.innerHeight) * 0.22}px)`; };
    const onScroll = () => { if (!queued) { queued = true; requestAnimationFrame(frame); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <header className="hv3">
      <div className="hv3-nav"><ProvantNav /></div>
      <svg ref={ph} className="hv3-ph" viewBox="0 70 2600 1690" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
        <defs><filter id="hv3soft" x="-25%" y="-25%" width="150%" height="150%"><feGaussianBlur stdDeviation="30" /></filter></defs>
        <g className="hv3-push">
          <image href="/provant/photos/hero-office.webp" width="2600" height="1760" />
          {LAMPS.map(([x, y, w, h], i) => <rect key={`${x}-${y}`} className="hv3-lamp" x={x} y={y} width={w} height={h} fill="#051121" filter="url(#hv3soft)" style={{ animationDelay: `${0.45 + i * 0.6}s` }} />)}
        </g>
      </svg>
      <div className="hv3-in"><div style={{ ...WRAP, maxWidth: '1280px' }}>
        <div className="hv3-wm" role="img" aria-label="Provant"><Wordmark ink="#FFFFFF" tick="#35C3DE" style={{ height: 'clamp(30px, 3.6vw, 54px)' }} /></div>
        <h1>Security you can <em>prove.</em></h1>
        <div className="hv3-row">
          <div><p>Security consultancy, training and a GRC platform from one UK firm.</p><small>Authorised CompTIA and CertNexus partner.</small>
            <nav className="hv3-socs" aria-label="Provant on social media">{SOCIALS.map(({ label, href, Icon }) => <a key={label} className="hv3-soc" href={href} target="_blank" rel="noopener noreferrer" aria-label={`Provant on ${label}`}><Icon size={22} strokeWidth={1.75} aria-hidden="true" /></a>)}</nav></div>
          <div className="hv3-cta"><Link className="hv3-btn hv3-teal" to="/contact">Request a consultation</Link><a className="hv3-btn hv3-line" href="#advisory">See what we do</a></div>
        </div>
      </div></div>
    </header>
  );
}

const ARROW = <svg viewBox="0 0 24 24" fill="none" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
// Example figures, the same ones the previous homepage's assessment card used.
const BASE = [['Govern', 46, 78], ['Protect', 54, 86], ['Detect', 34, 72], ['Respond', 42, 80]];
const ROWS = [
  ['/consultancy', 'Consultancy', null, 'A virtual CISO for the ongoing job, and assessments that show where you stand, from DORA, NIS2 and CAF to how you are using AI.'],
  ['/training', 'Training', null, 'Training programmes for organisations and training providers. We write the curriculum, build the course and teach it.'],
  ['/learn', 'Provant Learn', 'learn', 'CompTIA exam preparation with PBQ simulations, hands-on labs and timed mock exams. You get a score and the three domains to fix first.'],
  ['/grc', 'Provant GRC', 'grc', 'Where a small business runs its security: see where you stand, fix what matters first, and prove it.', 'In development'],
];

// The four lines of work as ruled rows, names set large. A fifth entry in a row is its status
// (Provant GRC is not built yet, and the panel that says so is hidden on narrow screens). On a wide screen one panel beside
// them shows the row under the pointer or with focus; narrower screens get the rows alone.
export function WhatWeDo() {
  const [on, setOn] = useState(0);
  return (
    <section className="ix" id="advisory" aria-label="What we do"><div className="ix-wrap" style={{ ...WRAP, maxWidth: '1280px' }}>
      <div className="ix-rows">
        {ROWS.map(([to, name, product, line, state], i) => (
          <Link key={to} to={to} onPointerEnter={() => setOn(i)} onFocus={() => setOn(i)}>
            {product
              ? <h3 className="ix-lock" aria-label={name}><Wordmark ink="currentColor" style={{ height: '.93em', alignSelf: 'center', marginTop: '.06em' }} /><span aria-hidden="true">{product}</span></h3>
              : <h3>{name}</h3>}
            <p>{state && <span className="ix-state">{state}</span>}{line}</p>
            <span className="ix-go" aria-hidden="true">{ARROW}</span>
          </Link>
        ))}
      </div>
      <div className="ix-panel" data-on={on} aria-hidden="true">
        <div>
          <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" fontFamily="'Red Hat Display', system-ui, sans-serif">
            <rect x="28" y="30" width="344" height="240" rx="12" fill="#fff" />
            <text x="46" y="62" fontSize="11" fontWeight="700" letterSpacing="1.6" fill="#0891B2">ASSESSMENT</text>
            <text x="354" y="62" fontSize="10" fontWeight="700" letterSpacing="1.2" fill="#8FA1BD" textAnchor="end">EXAMPLE</text>
            <text x="46" y="88" fontSize="21" fontWeight="900" fill="#0B1D3A" letterSpacing="-.4">Now and target</text>
            {BASE.map(([n, now, target], i) => (
              <g key={n}>
                <text x="46" y={128 + i * 38} fontSize="15" fontWeight="700" fill="#0B1D3A">{n}</text>
                <rect x="130" y={118 + i * 38} width="190" height="10" rx="5" fill="#E2E9F1" />
                <rect x="130" y={118 + i * 38} width={(190 * now) / 100} height="10" rx="5" fill="#0891B2" />
                <rect x={130 + (190 * target) / 100} y={113 + i * 38} width="3" height="20" fill="#0B1D3A" />
                <text x="354" y={128 + i * 38} fontSize="14" fontWeight="800" fill="#0B1D3A" textAnchor="end">{now}</text>
              </g>
            ))}
          </svg>
        </div>
        <div className="ix-nums"><div><b>1,000+</b><span>people trained</span></div><div><b>12</b><span>cohorts on one hybrid programme</span></div><div><b>+45</b><span>delegate NPS in 2026</span></div></div>
        <div><img className="ix-peek" src="/provant/learn-readiness.jpg" alt="" loading="lazy" /></div>
        <div style={{ background: '#16305A' }}><img className="ix-peek ix-wide" src="/provant/grc/home.webp" alt="" loading="lazy" /><span className="ix-eg">Design mock-up</span></div>
      </div>
    </div></section>
  );
}

export function ExperienceStrip() {
  return (
    <section className="st3" id="experience"><div className="st3-wrap" style={{ ...WRAP, maxWidth: '1280px' }}>
      <h2>The expertise behind Provant.</h2>
      <div><b>20+ years</b><p>in security, across finance, critical infrastructure and the public sector.</p></div>
      <div><b>Architecture to AI governance</b><p>Certified at each level: CISSP-ISSAP, CISM, CRISC, CGEIT, CCSP and AAISM.</p></div>
      <div><b>Accredited trainers</b><p>APMG-accredited for CISM and CRISC, BCS end-point assessors, and writers of exam content for CompTIA PenTest+ and CySA+.</p></div>
    </div></section>
  );
}

// The three proofs in the explainer, drawn as the documents themselves: an evidence file,
// a board report, a certificate. Used by the desktop scene and by ExplainerPhone.
export const PROOF_ART = [
  <svg viewBox="0 0 78 88" aria-hidden="true"><path d="M4 20h24l7 8h39v54H4z" fill="#0B1D3A"/><rect x="11" y="10" width="50" height="60" rx="3" fill="#fff" stroke="#0B1D3A" strokeWidth="2"/><rect x="11" y="10" width="50" height="11" rx="3" fill="#0891B2"/><rect x="17" y="28" width="8" height="8" rx="2" fill="#EAF0F6"/><path transform="translate(17.6,34.6) scale(0.012)" fill="#0891B2" d="M224 0 -2 -529H174L305 -205L522.1203703703704 -742.0H698.9981096408318L382 0Z"/><path d="M30 32h24" stroke="#8FA1BD" strokeWidth="2.4" strokeLinecap="round"/><rect x="17" y="40" width="8" height="8" rx="2" fill="#EAF0F6"/><path transform="translate(17.6,46.6) scale(0.012)" fill="#0891B2" d="M224 0 -2 -529H174L305 -205L522.1203703703704 -742.0H698.9981096408318L382 0Z"/><path d="M30 44h18" stroke="#8FA1BD" strokeWidth="2.4" strokeLinecap="round"/><rect x="17" y="52" width="8" height="8" rx="2" fill="#EAF0F6"/><path transform="translate(17.6,58.6) scale(0.012)" fill="#0891B2" d="M224 0 -2 -529H174L305 -205L522.1203703703704 -742.0H698.9981096408318L382 0Z"/><path d="M30 56h21" stroke="#8FA1BD" strokeWidth="2.4" strokeLinecap="round"/><path d="M4 46h70v36H4z" fill="#0891B2"/><path d="M4 46h70" stroke="#35C3DE" strokeWidth="2.5"/><rect x="28" y="58" width="22" height="9" rx="2" fill="#fff" opacity=".9"/></svg>,
  <svg viewBox="0 0 78 88" aria-hidden="true"><path d="M9 5h43l17 17v61H9z" fill="#fff" stroke="#0B1D3A" strokeWidth="2" strokeLinejoin="round"/><path d="M52 5v17h17" fill="#DCE4EE" stroke="#0B1D3A" strokeWidth="2" strokeLinejoin="round"/><rect x="16" y="13" width="26" height="5" rx="2" fill="#0B1D3A"/><path d="M16 25h30M16 31h22" stroke="#8FA1BD" strokeWidth="2.2" strokeLinecap="round"/><rect x="16" y="39" width="46" height="36" rx="3" fill="#F1F5F9"/><rect x="21" y="60" width="7" height="11" fill="#8FA1BD"/><rect x="32" y="54" width="7" height="17" fill="#0891B2"/><rect x="43" y="47" width="7" height="24" fill="#0B1D3A"/><path d="M21 56l11-6 11-7 13-2" fill="none" stroke="#35C3DE" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="56" cy="41" r="2.6" fill="#35C3DE"/></svg>,
  <svg viewBox="0 0 78 88" aria-hidden="true"><rect x="4" y="10" width="70" height="54" rx="4" fill="#fff" stroke="#0B1D3A" strokeWidth="2"/><rect x="9" y="15" width="60" height="44" rx="2" fill="none" stroke="#DCE4EE" strokeWidth="1.5"/><rect x="24" y="21" width="30" height="5" rx="2" fill="#0B1D3A"/><circle cx="18" cy="35" r="3.2" fill="#0891B2"/><path d="M25 35h20" stroke="#8FA1BD" strokeWidth="2.2" strokeLinecap="round"/><circle cx="18" cy="43" r="3.2" fill="#0891B2"/><path d="M25 43h16" stroke="#8FA1BD" strokeWidth="2.2" strokeLinecap="round"/><circle cx="18" cy="51" r="3.2" fill="#0891B2"/><path d="M25 51h18" stroke="#8FA1BD" strokeWidth="2.2" strokeLinecap="round"/><path d="M50 58l-5 24 11-6 11 6-5-24z" fill="#0891B2"/><circle cx="56" cy="48" r="13" fill="#0B1D3A"/><circle cx="56" cy="48" r="8" fill="#35C3DE"/></svg>,
];
export const CHIPS = [['Virtual CISO', 'Assessments', 'DORA and NIS2 readiness'], ['Curriculum design', 'Course build', 'Courses taught', 'Exam practice'], ['Assessment and frameworks', 'Risks and actions', 'Customer questionnaires']];
export const proofStamp = () => <span className="pa-stamp"><svg className="otk" viewBox="-2 -742 701 742" style={{ height: '13px', width: 'auto', display: 'block' }}><path fill="#35C3DE" d={TICK} /></svg></span>;
