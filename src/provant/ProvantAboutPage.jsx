import React, { useRef } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import ProvantFooter from './ProvantFooter';
import useProvantPage from './useProvantPage';
import { Band, Tick, DISPLAY, WRAP, H2, LINK, BTN_BRIGHT, useSeen, useEase } from './parts';
import { AboutStage, useRevealAll } from './homeV2';
import { ClientLogos } from './Logos';
import './provant.css';

// About page. Every fact here already appears on the approved homepage.
const FACTS = [
  ['18 years', 'in security, from RAF systems architecture and MOD and NATO roles to commercial consulting.'],
  ['Six senior certifications', 'CISSP-ISSAP, CISM, CRISC, CGEIT, CCSP and AAISM.'],
  ['Accredited trainer', 'APMG-accredited for CISM and CRISC, and a BCS end-point assessor.'],
];
const DOES = [
  ['Consultancy', 'A virtual CISO for the ongoing job, and fixed-scope assessments that show where you stand.', '/consultancy'],
  ['Learn', 'Hands-on CompTIA exam preparation, with live labs and timed mock exams.', '/learn'],
  ['Training', 'CompTIA and CertNexus certifications: self-study, instructor-led or hybrid.', '/training'],
  ['GRC', 'Where a small business runs its security: assessment, risks, actions and evidence in one place.', '/grc'],
];
const NUMBERS = [[1000, '+', 'people trained'], [10, '+', 'countries'], [18, '', 'years in security']];

export default function ProvantAboutPage() {
  useProvantPage();
  useRevealAll();
  const numRef = useRef(null);
  const e = useEase(useSeen(numRef), 1400);
  return (
    <div className="pv" style={{ background: '#F1F5F9', color: '#0B1D3A', fontFamily: "'Red Hat Text', system-ui, sans-serif", fontSize: '18px', lineHeight: 1.5 }}>
      <Helmet>
        <title>About Provant</title>
        <meta name="description" content="Provant is run by a working head of security and virtual CISO: consultancy, certification training and tooling from one UK firm." />
      </Helmet>
      <Band id="tf-about">
        <div className="ch-grid" style={{ ...WRAP, position: 'relative', paddingTop: '56px', paddingBottom: '56px' }}>
        <div style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '28px', alignItems: 'flex-start' }}>
          <div style={{ fontWeight: 700, fontSize: '16px', color: '#35C3DE' }}>About</div>
          <h1 style={{ margin: 0, fontFamily: DISPLAY, fontWeight: 900, lineHeight: 0.94, letterSpacing: '-0.045em', fontSize: 'clamp(46px, 5.9vw, 86px)', maxWidth: '900px' }}>Led by someone who still does the job.</h1>
          <p style={{ margin: 0, fontSize: 'clamp(19px, 1.7vw, 23px)', lineHeight: 1.4, color: '#D5DEEB', maxWidth: '560px' }}>Provant is run by a working head of security and virtual CISO, not a sales team.</p>
        </div>
        <AboutStage />
        </div>
        <div ref={numRef} style={{ ...WRAP, position: 'relative', paddingBottom: '48px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px 64px', borderTop: '1px solid #2B3D5C', paddingTop: '26px' }}>
            {NUMBERS.map(([n, suffix, label]) => (
              <div key={label}>
                <div style={{ fontFamily: DISPLAY, fontWeight: 900, fontSize: 'clamp(48px, 5.4vw, 76px)', lineHeight: 1, letterSpacing: '-0.035em', fontVariantNumeric: 'tabular-nums' }}>{Math.round(n * e).toLocaleString('en-GB')}{suffix}</div>
                <div style={{ color: '#C9D3E2', paddingTop: '8px' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </Band>

      <section style={{ background: '#FFFFFF' }}>
        <div style={{ ...WRAP, display: 'flex', flexWrap: 'wrap', gap: '36px 64px', paddingTop: '88px', paddingBottom: '88px' }}>
          <div style={{ flex: '1 1 340px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: '32px' }}>
            <h2 style={{ ...H2, fontSize: 'clamp(36px, 4.6vw, 60px)' }}>The experience behind it.</h2>
            {/* Stock image from Unsplash (free licence), tinted navy: photo-1559163499-413811fb2344. No person shown on purpose: a photo of Gaz goes here when he supplies one. */}
            <div className="sq"><div className="ph ab-photo"><img src="/provant/photos/about.jpg" alt="" width="1200" height="680" loading="lazy" /></div></div>
          </div>
          <div className="sq" style={{ flex: '1.4 1 420px', minWidth: 0, borderBottom: '1px solid #C5D0DE' }}>
            {FACTS.map(([a, b]) => (
              <div key={a} style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 32px', borderTop: '1px solid #C5D0DE', padding: '18px 0' }}>
                <div style={{ flex: '0 0 230px', fontFamily: DISPLAY, fontWeight: 800, fontSize: '20px' }}>{a}</div>
                <div style={{ flex: '1 1 280px', minWidth: 0, color: '#33425C' }}>{b}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: '#F1F5F9' }}>
        <div style={{ ...WRAP, paddingTop: '88px', paddingBottom: '88px' }}>
          <h2 style={{ ...H2, fontSize: 'clamp(40px, 5.6vw, 76px)', maxWidth: '900px', paddingBottom: '36px' }}>One firm for the advice, the training and the tooling.</h2>
          <div className="sq" style={{ borderBottom: '1px solid #C5D0DE' }}>
            {DOES.map(([a, b, to]) => (
              <Link key={a} to={to} style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 32px', alignItems: 'baseline', borderTop: '1px solid #C5D0DE', padding: '24px 0', textDecoration: 'none', color: '#0B1D3A' }}>
                <span style={{ flex: '0 0 260px', fontFamily: DISPLAY, fontWeight: 900, fontSize: '34px', letterSpacing: '-0.025em' }}>{a}</span>
                <span style={{ flex: '1 1 320px', minWidth: 0, color: '#33425C' }}>{b}</span>
                <Tick h={18} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: '#FFFFFF' }}>
        <div style={{ ...WRAP, display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '10px 36px', paddingTop: '56px', paddingBottom: '56px' }}>
          <ClientLogos />
        </div>
      </section>

      <section style={{ background: '#0B1D3A', color: '#FFFFFF', position: 'relative', overflow: 'hidden' }}>
        <Tick h={380} color="#16305A" style={{ position: 'absolute', left: '-50px', bottom: '-80px' }} />
        <div style={{ ...WRAP, position: 'relative', display: 'flex', flexWrap: 'wrap', gap: '28px 56px', alignItems: 'center', justifyContent: 'space-between', paddingTop: '104px', paddingBottom: '104px' }}>
          <div style={{ flex: '1 1 480px', minWidth: 0, maxWidth: '780px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <h2 style={{ ...H2, fontSize: 'clamp(40px, 6vw, 84px)' }}>Tell us what you need to prove.</h2>
            <p style={{ margin: 0, color: '#D5DEEB', maxWidth: '520px' }}>An audit date, a board question or an exam. Start with a conversation.</p>
          </div>
          <Link to="/contact" style={BTN_BRIGHT}>Book a consultation</Link>
        </div>
      </section>
      <ProvantFooter />
    </div>
  );
}
