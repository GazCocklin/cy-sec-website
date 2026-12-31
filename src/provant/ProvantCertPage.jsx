import React, { useEffect, useRef, useState } from 'react';
import Seo, { ORG, SITE } from './Seo';
import { Link } from 'react-router-dom';
import { CERTS, CONTENT, EXAM_FORMAT, SOON_NOTE, formatPrice, hasExamMode } from '@/lib/catalogue';
import { LEARN_URL } from '@/lib/learnUrl';
import { cameFromCampaign } from '@/lib/campaign';
import { CERT_PAGES } from './certData';
import ProvantFooter from './ProvantFooter';
import useProvantPage from './useProvantPage';
import { Band, Tick, ProvantBuy, BTN_BRIGHT, DISPLAY, WRAP, H2, LINK, useSeen, useEase, useStepper } from './parts';
import { ShotStage, useRevealAll } from './homeV2';
import { ExamLogo } from './Logos';
import './provant.css';

// One template for all five certification pages. Products and prices come from
// src/lib/catalogue.js; lab lists and FAQ come from certData.js.
const SOON = SOON_NOTE;
const num = (v) => Number(v).toLocaleString('en-GB');

// A free taster's own address on Provant Learn (learnPath in certData.js; lab ids checked
// against the labs table 24 Dec 2026). Learn keeps the address through sign-in or a new
// account, so the visitor lands on the lab they picked. Without one the link opens Learn's
// front door.
const tasterUrl = (lab) => `${LEARN_URL}${lab.learnPath || ''}`;

function LabList({ labs, code }) {
  return (
    <ul className="sq" style={{ listStyle: 'none', margin: 0, padding: 0, borderBottom: '1px solid #C5D0DE' }}>
      {labs.map((lab) => (
        <li key={lab.title} style={{ borderTop: '1px solid #C5D0DE', padding: '14px 0', display: 'flex', gap: '6px 20px', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between' }}>
          <div style={{ flex: '1 1 300px', minWidth: 0 }}>
            <div style={{ fontWeight: 700 }}>{lab.title}</div>
            <div style={{ fontSize: '15px', color: '#33425C' }}>
              {[lab.free ? 'Free taster' : null, `${code} ${lab.obj}`, lab.time ? `${lab.time} min` : null, lab.tool].filter(Boolean).join(' · ')}
            </div>
          </div>
          {lab.free
            ? <a href={tasterUrl(lab)} aria-label={`Try the free taster lab: ${lab.title}. Opens Provant Learn, where a free account starts it.`} style={{ flex: 'none', fontSize: '15px', fontWeight: 700, color: '#0E7490', textDecoration: 'underline', textUnderlineOffset: '4px', padding: '10px 0' }}>Try it free</a>
            : <div style={{ flex: 'none', fontSize: '15px', fontWeight: 700, color: '#0E7490' }}>{lab.diff}</div>}
        </li>
      ))}
    </ul>
  );
}

function Pack({ pack, labs, code }) {
  return (
    <div style={{ flex: '1 1 440px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: '18px', alignItems: 'flex-start' }}>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: '8px 24px', flexWrap: 'wrap', width: '100%' }}>
        <h3 style={{ ...H2, fontSize: '34px' }}>{pack.label}</h3>
        <div style={{ fontFamily: DISPLAY, fontWeight: 900, fontSize: '30px' }}>{formatPrice(pack.price)}</div>
      </div>
      <div style={{ width: '100%' }}><LabList labs={labs} code={code} /></div>
      {pack.comingSoon && <p style={{ margin: 0, fontSize: '15px', color: '#33425C' }}>{SOON}</p>}
      <ProvantBuy productKey={pack.key} tone="dark" />
    </div>
  );
}

// Structured data for what this page sells. Names and prices come from the
// catalogue, so they cannot drift from what the page shows. Only products the
// page offers for sale today are listed; anything marked launching soon is left out.
function productData(cert, page) {
  const skus = [cert.prepBundle, cert.pack1, cert.pack2, cert.complete, cert.exam].filter((s) => s && s.price > 0 && !s.comingSoon);
  if (!skus.length) return [];
  const prices = skus.map((s) => s.price);
  return [{
    '@type': 'Product',
    name: `Provant Learn ${cert.title} ${cert.code} exam practice`,
    description: page.description,
    brand: { '@type': 'Brand', name: 'Provant Learn' },
    category: 'Certification exam preparation',
    image: `${SITE}${cert.pack1?.thumbnail || '/provant/share.png'}`,
    url: `${SITE}${cert.landingPage}`,
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'GBP',
      lowPrice: Math.min(...prices).toFixed(2),
      highPrice: Math.max(...prices).toFixed(2),
      offerCount: skus.length,
      availability: 'https://schema.org/InStock',
      seller: { '@id': ORG['@id'] },
      offers: skus.map((s) => ({ '@type': 'Offer', name: `${cert.short} ${s.label}`, price: s.price.toFixed(2), priceCurrency: 'GBP', availability: 'https://schema.org/InStock', url: `${SITE}${cert.landingPage}` })),
    },
  }];
}

export default function ProvantCertPage({ certKey }) {
  useProvantPage();
  useRevealAll();
  const cert = CERTS.find((c) => c.key === certKey);
  const page = CERT_PAGES[certKey];
  const content = CONTENT[certKey] || {};
  const bundle = cert.prepBundle;
  const heroLabs = page.pack1Labs.filter((l) => !l.free).slice(0, 5);
  // A visitor who arrived from an advert sees the free taster first, not the paid bundle
  // (Gaz, Growth chat, 29-Dec-2026). Set after the page loads: the page is prerendered
  // with no address to read, and the first paint must match it.
  const freeLab = page.pack1Labs.find((l) => l.free && l.learnPath);
  const [tasterFirst, setTasterFirst] = useState(false);
  useEffect(() => { setTasterFirst(cameFromCampaign() && !!freeLab); }, [freeLab]);

  const cardRef = useRef(null);
  const statsRef = useRef(null);
  const offerRef = useRef(null);
  const ticks = useStepper(useSeen(cardRef), heroLabs.length);
  const statE = useEase(useSeen(statsRef), 1300);

  const stats = [
    [content.sellableLabs, 'hands-on labs', 'Labs in authoring'],
    [content.mcqStudy, 'study questions, with reasoning', 'Study questions in authoring'],
    [content.mcqExam, 'questions in the exam pool', 'Exam pool in authoring'],
    [content.pbqExam, 'exam-mode PBQs', 'Exam PBQs in authoring'],
  ];
  const others = [cert.complete, cert.exam].filter(Boolean);
  // The mock exam block (Gaz, Growth chat, 30-Dec-2026). Shown only for a cert whose
  // sitting is listed in EXAM_FORMAT and whose Exam Mode can run.
  const mock = hasExamMode(certKey) && cert.exam ? EXAM_FORMAT[certKey] : null;
  const mockFigures = mock ? [
    [mock.labs + mock.mcqs, 'questions'],
    [mock.minutes, 'minutes, on one clock'],
    [mock.pass, 'to pass, out of 900'],
  ] : [];

  return (
    <div className="pv" style={{ background: '#F1F5F9', color: '#0B1D3A', fontFamily: "'Red Hat Text', system-ui, sans-serif", fontSize: '18px', lineHeight: 1.5 }}>
      <Seo
        title={page.title}
        description={page.description}
        path={cert.landingPage}
        type="product"
        jsonLd={[
          ...productData(cert, page),
          { '@type': 'BreadcrumbList', itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Provant Learn', item: `${SITE}/learn` },
            { '@type': 'ListItem', position: 2, name: `${cert.title} labs`, item: `${SITE}${cert.landingPage}` },
          ] },
          { '@type': 'FAQPage', mainEntity: page.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
        ]}
      />

      <Band id={`tf-${certKey}`}>
        <div style={{ ...WRAP, position: 'relative', display: 'flex', flexWrap: 'wrap', gap: '44px 56px', alignItems: 'center', paddingTop: '56px', paddingBottom: '72px' }}>
          <div style={{ flex: '1 1 480px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: '26px', alignItems: 'flex-start' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', fontWeight: 700, fontSize: '16px', color: '#35C3DE' }}><ExamLogo cert={certKey} size={60} />Provant Learn · {cert.title} {cert.code}</div>
            <h1 style={{ margin: 0, fontFamily: DISPLAY, fontWeight: 900, lineHeight: 0.96, letterSpacing: '-0.04em', fontSize: 'clamp(44px, 5.6vw, 78px)' }}>{cert.short} labs for the questions you can&#39;t guess.</h1>
            <p style={{ margin: 0, fontSize: '20px', lineHeight: 1.45, color: '#D5DEEB', maxWidth: '540px' }}>{page.description}</p>
            <div style={{ display: 'flex', gap: '12px 28px', flexWrap: 'wrap', alignItems: 'center' }}>
              {tasterFirst
                ? <a href={tasterUrl(freeLab)} style={BTN_BRIGHT} aria-label={`Start a free taster lab: ${freeLab.title}. Opens Provant Learn, where a free account starts it.`}>Start a free taster lab</a>
                : <ProvantBuy productKey={bundle.key}>{`Add the prep bundle: ${formatPrice(bundle.price)}`}</ProvantBuy>}
              <a href="#labs" style={{ ...LINK, color: '#FFFFFF' }}>{tasterFirst ? 'See the labs and prices' : 'See the labs'}</a>
            </div>
            {bundle.comingSoon && <div style={{ fontSize: '16px', color: '#B8C4D6', maxWidth: '520px' }}>{SOON}</div>}
          </div>
          <div ref={cardRef} style={{ flex: '1 1 420px', minWidth: 0 }}>
            <ShotStage key={certKey} back={cert.pack1.thumbnail} front={cert.pack2.thumbnail} backAlt={`A Provant Learn lab screen from ${cert.short} ${cert.pack1.label}`} frontAlt={`A Provant Learn lab screen from ${cert.short} ${cert.pack2.label}`}>
            <div role="img" aria-label={`The five ${cert.short} Foundation Labs, each ticked off in turn`} style={{ background: '#061122', border: '1px solid #2B3D5C', borderRadius: '10px', overflow: 'hidden' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', padding: '16px 22px', borderBottom: '1px solid #2B3D5C', fontSize: '15px' }}>
                <div style={{ fontWeight: 700 }}>{cert.pack1.label}</div>
                <div style={{ color: '#B8C4D6', fontVariantNumeric: 'tabular-nums' }}>{ticks} of {heroLabs.length}</div>
              </div>
              <div aria-hidden="true" style={{ padding: '6px 22px 10px' }}>
                {heroLabs.map((lab, i) => (
                  <div key={lab.title} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', minHeight: '64px', borderTop: '1px solid #16305A' }}>
                    <div style={{ minWidth: 0, padding: '8px 0' }}>
                      <div style={{ fontWeight: 500, fontSize: '17px', lineHeight: 1.25, color: i < ticks ? '#FFFFFF' : '#8FA1BD', transition: 'color .3s' }}>{lab.title}</div>
                      <div style={{ fontSize: '14px', color: '#8FA1BD' }}>{lab.diff}{lab.time ? ` · ${lab.time} min` : ''}</div>
                    </div>
                    <div style={{ flex: 'none', width: '26px', height: '26px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      {i < ticks && <Tick className="tk" h={22} color="#35C3DE" />}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            </ShotStage>
          </div>
        </div>
      </Band>

      <section style={{ background: '#FFFFFF' }}>
        <div ref={statsRef} style={{ ...WRAP, display: 'flex', flexWrap: 'wrap', gap: '36px', paddingTop: '72px', paddingBottom: '72px' }}>
          {stats.map(([value, label, none]) => (
            <div key={label} style={{ flex: '1 1 210px', minWidth: 0, borderTop: '3px solid #0891B2', paddingTop: '18px' }}>
              <div style={{ fontFamily: DISPLAY, fontWeight: 900, fontSize: 'clamp(40px, 4.4vw, 60px)', lineHeight: 1, letterSpacing: '-0.035em', fontVariantNumeric: 'tabular-nums' }}>{value > 0 ? num(Math.round(value * statE)) : '0'}</div>
              <div style={{ color: '#33425C', fontSize: '17px', paddingTop: '10px', maxWidth: '230px' }}>{value > 0 ? label : none}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="pb pb-tf" id="labs" style={{ background: '#F1F5F9' }}>
        <div style={{ ...WRAP, paddingTop: '88px', paddingBottom: '88px' }}>
          <h2 style={{ ...H2, fontSize: 'clamp(40px, 5.6vw, 76px)', maxWidth: '860px' }}>Two packs, from easy to expert.</h2>
          <p style={{ margin: 0, padding: '22px 0 52px', color: '#33425C', maxWidth: '640px' }}>Each lab puts you in a simulated system with a brief, a problem and a scoring checklist, mapped to {cert.code} objectives.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '56px', alignItems: 'flex-start' }}>
            <Pack pack={cert.pack1} labs={page.pack1Labs} code={cert.code} />
            <Pack pack={cert.pack2} labs={page.pack2Labs} code={cert.code} />
          </div>
        </div>
      </section>

      {mock && (
        <section id="mock-exam" style={{ background: '#FFFFFF' }}>
          <div style={{ ...WRAP, display: 'flex', flexWrap: 'wrap', gap: '48px 72px', alignItems: 'flex-start', paddingTop: '88px', paddingBottom: '88px' }}>
            <div style={{ flex: '1 1 480px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: '22px', alignItems: 'flex-start' }}>
              <h2 style={{ ...H2, fontSize: 'clamp(38px, 4.6vw, 62px)', maxWidth: '620px' }}>A full mock exam, in the exam&#39;s own format.</h2>
              <p style={{ margin: 0, color: '#33425C', maxWidth: '600px' }}>On one clock: {mock.labs} labs, then {mock.mcqs} multiple-choice questions. No hints. Questions are drawn in the exam&#39;s published domain proportions, and every mock pulls a different set from {num(content.mcqExam)} exam-only questions and {num(content.pbqExam)} exam-only labs.</p>
              <p style={{ margin: 0, color: '#33425C', maxWidth: '600px' }}>You finish with a score out of 900, a breakdown by domain, and a lab or drill for each of your three weakest.</p>
              <ProvantBuy productKey={cert.exam.key} tone="dark">{`Add the Exam Engine: ${formatPrice(cert.exam.price)}`}</ProvantBuy>
              <p style={{ margin: 0, fontSize: '15px', color: '#33425C', maxWidth: '600px' }}>The format follows what CompTIA publishes for {cert.code}. The score is our estimate, to within about 50 points, because CompTIA does not publish how it scores. Provant Learn mock exams are independently written and are not official CompTIA exam content.</p>
            </div>
            <div style={{ flex: '1 1 300px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: '28px' }}>
              {mockFigures.map(([value, label]) => (
                <div key={label} style={{ borderTop: '3px solid #0891B2', paddingTop: '16px', display: 'flex', alignItems: 'baseline', gap: '8px 18px', flexWrap: 'wrap' }}>
                  <div style={{ fontFamily: DISPLAY, fontWeight: 900, fontSize: 'clamp(52px, 6vw, 84px)', lineHeight: 0.95, letterSpacing: '-0.04em', fontVariantNumeric: 'tabular-nums' }}>{num(value)}</div>
                  <div style={{ color: '#33425C', fontSize: '18px' }}>{label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="bundle" style={{ background: '#0B1D3A', color: '#FFFFFF', position: 'relative', overflow: 'hidden' }}>
        <Tick h={400} color="#16305A" style={{ position: 'absolute', right: '-50px', bottom: '-70px' }} />
        <div ref={offerRef} style={{ ...WRAP, position: 'relative', display: 'flex', flexWrap: 'wrap', gap: '48px 64px', alignItems: 'flex-start', paddingTop: '88px', paddingBottom: '96px' }}>
          <div style={{ flex: '1 1 400px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: '18px', alignItems: 'flex-start' }}>
            <div style={{ color: '#35C3DE', fontWeight: 700, fontSize: '16px' }}>{bundle.comingSoon ? 'Exam Mode to follow' : 'Best value'}</div>
            <h2 style={{ ...H2, fontSize: 'clamp(38px, 4.6vw, 62px)' }}>{cert.short} {bundle.label}</h2>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '16px', flexWrap: 'wrap' }}>
              <div style={{ fontFamily: DISPLAY, fontWeight: 900, fontSize: 'clamp(72px, 9vw, 120px)', lineHeight: 0.9, letterSpacing: '-0.04em', fontVariantNumeric: 'tabular-nums', minWidth: '4.6ch' }}>{formatPrice(bundle.price)}</div>
              {bundle.rrp && <div style={{ color: '#C9D3E2', textDecoration: 'line-through' }}>{formatPrice(bundle.rrp)}</div>}
            </div>
            {bundle.saving && <div style={{ color: '#C9D3E2' }}>You save {formatPrice(bundle.saving)}. One-off payment, lifetime access.</div>}
            {bundle.comingSoon && <div style={{ color: '#C9D3E2', maxWidth: '480px' }}>{SOON}</div>}
            <ProvantBuy productKey={bundle.key}>Add the prep bundle</ProvantBuy>
          </div>
          <div style={{ flex: '1 1 400px', minWidth: 0 }}>
            <ul className="sq" style={{ listStyle: 'none', margin: 0, padding: 0, borderBottom: '1px solid #2B3D5C' }}>
              {cert.includes.map((line) => (
                <li key={line} style={{ display: 'flex', gap: '14px', alignItems: 'flex-start', borderTop: '1px solid #2B3D5C', padding: '14px 0' }}><Tick color="#35C3DE" style={{ marginTop: '6px' }} /><span>{line}</span></li>
              ))}
            </ul>
            {others.length > 0 && (
              <div style={{ paddingTop: '36px' }}>
                <div style={{ color: '#C9D3E2', fontSize: '16px', paddingBottom: '10px' }}>Or buy separately</div>
                {others.map((sku) => (
                  <div key={sku.key} style={{ display: 'flex', flexWrap: 'wrap', gap: '10px 20px', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid #2B3D5C', padding: '16px 0' }}>
                    <div style={{ flex: '1 1 240px', minWidth: 0 }}>
                      <div style={{ fontWeight: 700 }}>{sku.label}{sku.comingSoon ? ' (Exam Mode to follow)' : ''}</div>
                      <div style={{ fontSize: '15px', color: '#C9D3E2' }}>{sku.sub}</div>
                    </div>
                    <ProvantBuy productKey={sku.key} />
                  </div>
                ))}
                {!hasExamMode(certKey) && <div style={{ fontSize: '15px', color: '#C9D3E2', paddingTop: '10px' }}>Exam Mode for this certification is still being authored.</div>}
              </div>
            )}
          </div>
        </div>
      </section>

      <section style={{ background: '#FFFFFF' }}>
        <div style={{ ...WRAP, display: 'flex', flexWrap: 'wrap', gap: '36px 64px', paddingTop: '88px', paddingBottom: '88px' }}>
          <h2 style={{ ...H2, fontSize: 'clamp(36px, 4.6vw, 60px)', flex: '1 1 300px', minWidth: 0 }}>Questions people ask first.</h2>
          <div style={{ flex: '2 1 520px', minWidth: 0, borderBottom: '1px solid #C5D0DE' }}>
            {page.faq.map((f) => (
              <details key={f.q} className="pvfaq" style={{ borderTop: '1px solid #C5D0DE' }}>
                <summary style={{ cursor: 'pointer', padding: '18px 0', fontFamily: DISPLAY, fontWeight: 800, fontSize: '20px', lineHeight: 1.25 }}>{f.q}</summary>
                <p style={{ margin: 0, padding: '0 0 20px', color: '#33425C', maxWidth: '720px' }}>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="pb pb-tf" style={{ background: '#F1F5F9' }}>
        <div style={{ ...WRAP, display: 'flex', flexWrap: 'wrap', gap: '20px 48px', alignItems: 'center', justifyContent: 'space-between', paddingTop: '64px', paddingBottom: '64px' }}>
          <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: '28px', letterSpacing: '-0.015em' }}>Studying for a different exam?</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 28px' }}>
            {CERTS.filter((c) => c.key !== certKey).map((c) => <Link key={c.key} to={c.landingPage} style={{ ...LINK, color: '#0B1D3A' }}>{c.short}</Link>)}
            <Link to="/what-is-a-comptia-pbq" style={{ ...LINK, color: '#0B1D3A' }}>What is a PBQ?</Link>
          </div>
        </div>
      </section>
      <ProvantFooter />
    </div>
  );
}
