// The Assessments section of the Consultancy page. Decided by Gaz, 20 Dec 2026:
// DORA and NIS2 are assessment types alongside the others, not separate packages;
// there is no fixed "eight-week sprint" and no fixed price. Every type is scoped
// on enquiry. The ids "dora" and "nis2" are kept because the old /dora-compliance
// and /nis2-compliance addresses redirect to them.
//
// 21 Dec 2026: Gaz found the two-row grid too tall, so the six cards sit in one
// row the reader moves (see Row.jsx), the same as the case studies.
//
// The photograph behind the heading is a stock image from Unsplash (free licence),
// lightly graded by tools/grade.py and run full width: photo-1454165804606-c3d57bc86b40
// by Scott Graham. (22 Dec 2026: it replaced a narrow navy-tinted strip.)
import React from 'react';
import { Link } from 'react-router-dom';
import { DISPLAY, WRAP, H2, LINK, Tick } from './parts';
import { useRow, RowControls } from './Row';
import './provant.css';

// 24 Dec 2026: after a mystery-shopper test found a buyer could not tell cost or whether
// a deadline could be met, Gaz agreed to a "from" price and typical timescales. Both are
// DRAFTS FOR GAZ TO CONFIRM before this goes live: one starting price for the section
// (pricing is his decision), and `time` on each type, from first call to written report.
// Every assessment is still scoped on enquiry.
const FROM_PRICE = '£4,500';

const TYPES = [
  {
    id: 'maturity', name: 'Security maturity assessment', time: '3 to 4 weeks',
    line: 'Where your security stands today, scored against the framework you report to.',
    gets: ['Scored against a recognised framework', 'Evidence reviewed, not just answers taken', 'Findings ranked by what to fix first'],
  },
  // Second in the row since 24 Dec 2026, so a visitor who came about AI finds it without paging.
  {
    id: 'ai', name: 'AI risk assessment', time: '2 to 3 weeks',
    line: 'A security risk assessment of one AI system or workflow before it goes live: where the data goes, what the model can do, and how each risk is treated.',
    gets: ['System boundary and data flows mapped', 'Risks to the data, the model and what it can act on', 'Each risk recorded with its treatment'],
  },
  {
    id: 'caf', name: 'NCSC CAF assessment', time: '4 to 6 weeks',
    line: 'An assessment against the NCSC Cyber Assessment Framework, for public bodies, essential services and their suppliers.',
    gets: ['All four objectives and fourteen principles', 'Each outcome judged achieved, partially achieved or not achieved', 'A plan to close the gaps'],
  },
  {
    id: 'architecture', name: 'Security architecture review', time: '2 to 3 weeks',
    line: 'An independent review of how a system or platform is designed and protected.',
    gets: ['Design reviewed against how the system is really used', 'Weak points and trust boundaries identified', 'Recommendations your engineers can act on'],
  },
  {
    id: 'threat', name: 'Threat modelling and attack paths', time: '2 to 4 weeks',
    line: 'How an attacker could move through your estate, built from your own assets and threats.',
    gets: ['Attack paths drawn from threat modelling', 'Each step mapped to MITRE ATT&CK', 'Controls that break the most paths first'],
  },
  {
    id: 'dora', name: 'DORA readiness', time: '4 to 6 weeks',
    line: 'For financial entities and their ICT providers. DORA has applied since 17 January 2025.',
    gets: ['Gap analysis against DORA', 'Incident reporting and third-party risk', 'Resilience testing strategy', 'Prioritised remediation plan'],
  },
  {
    id: 'nis2', name: 'NIS2 readiness', time: '3 to 5 weeks',
    line: 'Whether you are in scope, where the gaps are, and the reporting clock you will be measured against: 24 hours, 72 hours, one month.',
    gets: ['Applicability and scope assessment', 'NIS2 gap analysis', 'Supply chain and third-party risk review', 'Written, prioritised remediation roadmap'],
  },
];

export default function Assessments() {
  const row = useRow('.asx-card');
  return (
    <section id="assessments" style={{ background: '#0B1D3A', color: '#FFFFFF', position: 'relative', overflow: 'hidden' }}>
      {/* Stock image from Unsplash (free licence), lightly graded: photo-1454165804606-c3d57bc86b40. */}
      <div className="pf pf-r pf-top" aria-hidden="true"><img src="/provant/photos/field-desk.webp" alt="" width="2400" height="1056" loading="lazy" decoding="async" /></div>
      <div style={{ ...WRAP, position: 'relative', paddingTop: '72px' }}>
        <div style={{ color: '#35C3DE', fontWeight: 700, fontSize: '16px', paddingBottom: '14px' }}>Assessments · fixed scope</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px 64px', alignItems: 'flex-end', justifyContent: 'space-between', paddingBottom: '32px' }}>
          <h2 style={{ ...H2, fontSize: 'clamp(40px, 5.6vw, 76px)', flex: '1 1 420px', minWidth: 0 }}>Find out where you stand.</h2>
          <div style={{ flex: '1 1 320px', minWidth: 0, maxWidth: '460px' }}>
            <p style={{ margin: 0, color: '#D5DEEB' }}>Seven kinds of assessment, from <b style={{ color: '#FFFFFF', whiteSpace: 'nowrap' }}>{FROM_PRICE} plus VAT</b>. Each is scoped to your organisation before any work starts, and each ends with a prioritised plan.</p>
            <RowControls row={row} total={TYPES.length} noun="assessment" dark />
          </div>
        </div>
      </div>
      <div ref={row.ref} className="crow asx-row" tabIndex={0} role="region" aria-label="Assessments. Use the arrow keys to move along the row.">
        {TYPES.map((t, i) => (
          <article key={t.id} id={t.id} className="asx-card" aria-label={`${i + 1} of ${TYPES.length}: ${t.name}`}>
            <h3 style={{ margin: 0, fontFamily: DISPLAY, fontWeight: 800, fontSize: '25px', lineHeight: 1.14, letterSpacing: '-0.02em' }}>{t.name}</h3>
            <p style={{ margin: '12px 0 18px', color: '#D5DEEB', fontSize: '17px' }}>{t.line}</p>
            {t.id === 'ai' && <div style={{ margin: '-6px 0 16px' }}><Link to="/consultancy/ai" style={{ ...LINK, color: '#35C3DE' }}>All our AI governance work</Link></div>}
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, borderBottom: '1px solid #2B3D5C', flex: '1 1 auto' }}>
              {t.gets.map((g) => <li key={g} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', borderTop: '1px solid #2B3D5C', padding: '11px 0', fontSize: '16px' }}><Tick h={13} color="#35C3DE" style={{ marginTop: '6px', flex: 'none' }} /><span>{g}</span></li>)}
            </ul>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '8px 16px', paddingTop: '16px' }}>
              <div style={{ color: '#B8C4D6', fontSize: '15px', lineHeight: 1.35 }}><div style={{ color: '#FFFFFF', fontWeight: 700 }}>Typically {t.time}</div>Scoped on enquiry</div>
              <Link to={`/contact?source=assessment_${t.id}`} style={{ ...LINK, color: '#FFFFFF', padding: '9px 0' }}>Ask about this</Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
