// "Consultant case studies" on the Consultancy page.
//
// These describe work Provant's consultants led for other organisations, in
// earlier or concurrent roles. They are NOT Provant client engagements, and the
// section says so. Rules agreed with Gaz (20 Dec 2026): no client names, nothing
// that identifies the organisation, and no results or figures unless he supplies
// them. A defence-sector entry was left out on purpose pending clearance.
import React from 'react';
import { DISPLAY, WRAP, H2, Tick } from './parts';
import './provant.css';

const CASES = [
  {
    sector: 'Professional sport',
    title: 'Security architecture review of a data-sharing platform',
    problem: 'A professional sports club was sharing internal data through a cloud-hosted platform and wanted an independent view of how well it was protected.',
    done: 'A security architecture review of the platform, carried out by one of our consultants.',
    tags: ['Architecture review', 'Cloud platform'],
  },
  {
    sector: 'Multi-client programme',
    title: 'Twenty organisations, one scoring standard',
    problem: 'Security maturity assessments across twenty organisations, delivered by several consultants, had to give scores that could be compared with each other and year on year.',
    done: 'The programme was scheduled and run to a single scoring standard, so two consultants looking at the same evidence reach the same score.',
    tags: ['Maturity assessment', '20 organisations'],
  },
  {
    sector: 'Threat modelling',
    title: 'Attack paths mapped before a test was run',
    problem: 'An organisation wanted to see how an attacker could move through its estate, starting from its own asset and threat list and not from penetration test findings.',
    done: 'Attack path maps built from threat modelling, with each step mapped to MITRE ATT&CK, the CIS Controls and MITRE ATLAS.',
    tags: ['Threat modelling', 'MITRE ATT&CK', 'CIS', 'ATLAS'],
  },
];

const LABEL = { fontSize: '13px', fontWeight: 700, color: '#0E7490', paddingBottom: '4px' };

export default function CaseStudies() {
  return (
    <section id="case-studies" style={{ background: '#F1F5F9' }}>
      <div style={{ ...WRAP, paddingTop: '88px', paddingBottom: '96px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px 64px', alignItems: 'flex-end', justifyContent: 'space-between', paddingBottom: '44px' }}>
          <h2 style={{ ...H2, fontSize: 'clamp(40px, 5.6vw, 76px)', flex: '1 1 420px', minWidth: 0 }}>Consultant case studies.</h2>
          <p style={{ margin: 0, flex: '1 1 320px', minWidth: 0, maxWidth: '460px', color: '#33425C' }}>Work our consultants have led for other organisations. Names and identifying detail are withheld.</p>
        </div>
        <div className="sq cases">
          {CASES.map((c, i) => (
            <article key={c.title} className="case">
              <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: '12px' }}>
                <div style={{ fontWeight: 700, fontSize: '15px', color: '#0E7490' }}>{c.sector}</div>
                <div aria-hidden="true" style={{ fontFamily: DISPLAY, fontWeight: 900, fontSize: '15px', color: '#8FA1BD', fontVariantNumeric: 'tabular-nums' }}>0{i + 1}</div>
              </div>
              <h3 style={{ margin: '14px 0 22px', fontFamily: DISPLAY, fontWeight: 800, fontSize: '26px', lineHeight: 1.14, letterSpacing: '-0.02em' }}>{c.title}</h3>
              <div style={{ borderTop: '1px solid #C5D0DE', padding: '16px 0' }}>
                <div style={LABEL}>The problem</div>
                <div style={{ color: '#33425C', fontSize: '17px' }}>{c.problem}</div>
              </div>
              <div style={{ borderTop: '1px solid #C5D0DE', padding: '16px 0 20px', flex: '1 1 auto' }}>
                <div style={LABEL}>What was done</div>
                <div style={{ color: '#33425C', fontSize: '17px' }}>{c.done}</div>
              </div>
              <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {c.tags.map((t) => <li key={t} style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', background: '#0B1D3A', color: '#FFFFFF', borderRadius: '6px', padding: '5px 10px', fontSize: '14px', fontWeight: 700 }}><Tick h={10} color="#35C3DE" />{t}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
