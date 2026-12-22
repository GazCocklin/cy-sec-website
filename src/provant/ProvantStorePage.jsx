import React, { useEffect, useState } from 'react';
import Seo from './Seo';
import { Link, useSearchParams } from 'react-router-dom';
import { useBasket } from '@/hooks/useBasket';
import { STORE_CERT_TABS, featuredFor, individualFor, formatPrice, CERTS, SOON_NOTE } from '@/lib/catalogue';
import ProvantFooter from './ProvantFooter';
import useProvantPage from './useProvantPage';
import { Band, Tick, ProvantBuy, DISPLAY, WRAP, H2, LINK, BTN_BRIGHT } from './parts';
import { ShotStage } from './homeV2';
import { ExamLogo } from './Logos';
import './provant.css';

// /store in the Provant identity. Same jobs and same logic as the legacy
// StorePage: review a basket, and house the cross-certification A+ Complete
// bundle. /store?cert=<key> opens that certification directly.
export default function ProvantStorePage() {
  useProvantPage();
  const [searchParams, setSearchParams] = useSearchParams();
  const rawCert = searchParams.get('cert');
  const paramCert = STORE_CERT_TABS.some((t) => t.key === rawCert) ? rawCert : null;
  const [activeCert, setActiveCert] = useState(paramCert || 'netplus');
  useEffect(() => { if (paramCert) setActiveCert(paramCert); }, [paramCert]);
  // Choosing a tab writes it to the address, so a refresh or a copied link
  // opens the same certification.
  const chooseCert = (key) => {
    setActiveCert(key);
    const next = new URLSearchParams(searchParams);
    next.set('cert', key);
    setSearchParams(next, { replace: true, preventScrollReset: true });
  };
  const { openDrawer, count } = useBasket();
  const cert = CERTS.find((c) => c.key === activeCert);
  const featured = featuredFor(activeCert);
  const individual = individualFor(activeCert);

  return (
    <div className="pv" style={{ background: '#F1F5F9', color: '#0B1D3A', fontFamily: "'Red Hat Text', system-ui, sans-serif", fontSize: '18px', lineHeight: 1.5 }}>
      <Seo title="Provant Learn store: CompTIA lab packs and exam engines" description="Buy Provant Learn CompTIA lab packs, exam engines and prep bundles. Hands-on performance-based question practice for Network+, Security+, CySA+ and A+. One-off payment, lifetime access." path="/store" />
      <Band id="tf-store">
        <div style={{ ...WRAP, position: 'relative', paddingTop: '48px', paddingBottom: '64px', display: 'flex', flexWrap: 'wrap', gap: '36px 56px', alignItems: 'center' }}>
        <div style={{ flex: '1.2 1 460px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: '22px', alignItems: 'flex-start' }}>
          <div style={{ fontWeight: 700, fontSize: '16px', color: '#35C3DE' }}>Provant Learn store</div>
          <h1 style={{ margin: 0, fontFamily: DISPLAY, fontWeight: 900, lineHeight: 0.96, letterSpacing: '-0.04em', fontSize: 'clamp(44px, 6vw, 84px)', maxWidth: '820px' }}>CompTIA lab packs and exam engines.</h1>
          <p style={{ margin: 0, fontSize: '20px', lineHeight: 1.45, color: '#D5DEEB', maxWidth: '560px' }}>Review your basket and check out. Every pack is a one-off payment with lifetime access. If you arrived from a certification page, your basket is already waiting.</p>
          {count > 0 && <button type="button" onClick={openDrawer} style={BTN_BRIGHT}>View basket ({count})</button>}
        </div>
        {cert?.pack1?.thumbnail && (
          <div style={{ flex: '1 1 360px', minWidth: 0 }}>
            <ShotStage key={activeCert} back={cert.pack1.thumbnail} front={cert.pack2?.thumbnail} backAlt={`A Provant Learn lab screen from ${cert.short} ${cert.pack1.label}`} frontAlt={`A Provant Learn lab screen from ${cert.short} ${cert.pack2?.label}`} />
          </div>
        )}
        </div>
      </Band>

      <section style={{ background: '#FFFFFF' }}>
        <div style={{ ...WRAP, paddingTop: '40px', paddingBottom: '40px' }}>
          <div role="tablist" aria-label="Certification" style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            {STORE_CERT_TABS.map((t) => {
              const active = t.key === activeCert;
              return (
                <button key={t.key} type="button" role="tab" aria-selected={active} onClick={() => chooseCert(t.key)}
                  style={{ minHeight: '52px', padding: '0 18px 0 12px', display: 'inline-flex', alignItems: 'center', gap: '10px', borderRadius: '8px', cursor: 'pointer', fontFamily: DISPLAY, fontWeight: 800, fontSize: '18px', background: active ? '#0B1D3A' : 'transparent', color: active ? '#FFFFFF' : '#0B1D3A', border: '1px solid #0B1D3A' }}>
                  <ExamLogo cert={t.key} size={30} />{t.short}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="pb pb-tf" style={{ background: '#F1F5F9' }}>
        <div style={{ ...WRAP, display: 'flex', flexWrap: 'wrap', gap: '48px 64px', alignItems: 'stretch', paddingTop: '64px', paddingBottom: '88px' }}>
          {featured && (
            <div key={activeCert} className="pop" style={{ flex: '1 1 400px', minWidth: 0, background: '#0B1D3A', color: '#FFFFFF', borderRadius: '10px', boxShadow: '0 34px 70px -28px rgba(11,29,58,.6)', padding: '44px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'flex-start', position: 'relative', overflow: 'hidden' }}>
              <Tick h={200} color="#16305A" style={{ position: 'absolute', right: '-24px', top: '-20px' }} />
              <div style={{ position: 'relative', color: '#35C3DE', fontWeight: 700, fontSize: '16px' }}>{featured.comingSoon ? 'Exam Mode to follow' : 'Recommended'}</div>
              <h2 style={{ ...H2, position: 'relative', fontSize: 'clamp(32px, 3.6vw, 46px)' }}>{featured.cardTitle || `${cert?.short} ${featured.label}`}</h2>
              <div style={{ position: 'relative', color: '#D5DEEB' }}>{featured.sub}</div>
              <div style={{ position: 'relative', display: 'flex', alignItems: 'baseline', gap: '16px', flexWrap: 'wrap' }}>
                <div style={{ fontFamily: DISPLAY, fontWeight: 900, fontSize: 'clamp(64px, 7vw, 92px)', lineHeight: 1, letterSpacing: '-0.035em' }}>{formatPrice(featured.price)}</div>
                {featured.rrp && <div style={{ color: '#C9D3E2', textDecoration: 'line-through' }}>{formatPrice(featured.rrp)}</div>}
              </div>
              {featured.comingSoon && <div style={{ position: 'relative', color: '#C9D3E2', maxWidth: '460px', fontSize: '16px' }}>{SOON_NOTE}</div>}
              <div style={{ position: 'relative' }}><ProvantBuy productKey={featured.key} /></div>
            </div>
          )}
          <div style={{ flex: '1.2 1 440px', minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: '8px 24px', flexWrap: 'wrap', paddingBottom: '14px' }}>
              <h2 style={{ ...H2, fontSize: '30px' }}>{cert?.title}: buy individually</h2>
              {cert?.landingPage && <Link to={cert.landingPage} style={{ ...LINK, color: '#0B1D3A', padding: '9px 0' }}>See what is in each pack</Link>}
            </div>
            <div key={activeCert} className="sq-on-load" style={{ borderBottom: '1px solid #C5D0DE' }}>
              {individual.map(({ config, note }) => (
                <div key={config.key} style={{ display: 'flex', flexWrap: 'wrap', gap: '10px 24px', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid #C5D0DE', padding: '18px 0' }}>
                  <div style={{ flex: '1 1 260px', minWidth: 0 }}>
                    <div style={{ fontWeight: 700 }}>{config.label}</div>
                    <div style={{ fontSize: '15px', color: '#33425C' }}>{config.sub} · {note}</div>
                  </div>
                  <ProvantBuy productKey={config.key} tone="dark" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <ProvantFooter />
    </div>
  );
}
