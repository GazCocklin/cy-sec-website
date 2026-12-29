// Shown for any address the site does not have. Pre-rendered to 404.html, which
// Vercel serves with a 404 status; also the router's catch-all for in-app links.
import React from 'react';
import { Link } from 'react-router-dom';
import Seo from './Seo';
import ProvantFooter from './ProvantFooter';
import { Band, DISPLAY, WRAP, LINK, BTN_BRIGHT } from './parts';
import './provant.css';

const PLACES = [
  ['/consultancy', 'Consultancy', 'Virtual CISO and assessments'],
  ['/learn', 'Provant Learn', 'CompTIA exam practice'],
  ['/grc', 'Provant GRC', 'Run your security and prove it'],
  ['/training', 'Training', 'Programmes designed, built and taught'],
];

export default function ProvantNotFoundPage() {
  return (
    <div className="pv" style={{ background: '#F1F5F9', color: '#0B1D3A', fontFamily: "'Red Hat Text', system-ui, sans-serif", fontSize: '18px', lineHeight: 1.5 }}>
      <Seo title="Page not found | Provant" description="That page does not exist on provant.co.uk." path="/404" noindex />
      <Band id="tf-notfound">
        <div style={{ ...WRAP, position: 'relative', paddingTop: '56px', paddingBottom: '80px', display: 'flex', flexDirection: 'column', gap: '24px', alignItems: 'flex-start' }}>
          <div style={{ fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: '16px', color: '#35C3DE' }}>404</div>
          <h1 style={{ margin: 0, fontFamily: DISPLAY, fontWeight: 900, lineHeight: 0.94, letterSpacing: '-0.045em', fontSize: 'clamp(46px, 6.6vw, 96px)', maxWidth: '900px' }}>We can&rsquo;t prove that page exists.</h1>
          <p style={{ margin: 0, fontSize: 'clamp(19px, 1.7vw, 23px)', lineHeight: 1.4, color: '#D5DEEB', maxWidth: '560px' }}>The address may be old or mistyped. These are the places people usually want.</p>
          <Link to="/" style={BTN_BRIGHT}>Go to the homepage</Link>
        </div>
      </Band>
      <section style={{ background: '#F1F5F9' }}>
        <div style={{ ...WRAP, paddingTop: '56px', paddingBottom: '88px' }}>
          <div style={{ borderTop: '2px solid #0B1D3A' }}>
            {PLACES.map(([to, name, line]) => (
              <Link key={to} to={to} style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 24px', alignItems: 'baseline', justifyContent: 'space-between', padding: '20px 0', borderBottom: '1px solid #C5D0DE', color: '#0B1D3A', textDecoration: 'none' }}>
                <span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: '24px', letterSpacing: '-0.015em' }}>{name}</span>
                <span style={{ color: '#33425C', fontSize: '17px' }}>{line}</span>
              </Link>
            ))}
          </div>
          <div style={{ paddingTop: '28px' }}><Link to="/contact" style={{ ...LINK, color: '#0B1D3A' }}>Or tell us what you were looking for</Link></div>
        </div>
      </section>
      <ProvantFooter />
    </div>
  );
}
