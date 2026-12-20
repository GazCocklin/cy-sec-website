// "Consultant case studies" on the Consultancy page.
//
// These describe work Provant's consultants led for other organisations, in
// earlier or concurrent roles. They are NOT Provant client engagements, and the
// section says so. Rules agreed with Gaz (20 Dec 2026): no client names, nothing
// that identifies the organisation, and no results or figures unless he supplies
// them. A defence-sector entry was left out on purpose pending clearance.
//
// The diagrams show the method of each piece of work, not its findings. They hold
// no client data, and the section says they are illustrative. Do not turn them
// into charts with numbers unless Gaz supplies real figures.
//
// The photographs are stock images from Unsplash (free licence), cropped and
// tinted navy by /home/claude/tools/duo.py at build time of this change. They are
// generic on purpose: no identifiable ground, building or office, so a photo can
// never point at a client. The section says they are stock. Sources:
//   sport.jpg            photo-1659617929571-98383e4baf82  Steve DiMatteo
//   government.jpg       photo-1594025598468-f2ac06104cb6  Darryl Low
//   private-equity.jpg   photo-1431540015161-0bf868a2d407  Benjamin Child
//   threat-modelling.jpg photo-1544197150-b99a580bb7a8     Jordan Harrison
import React from 'react';
import { DISPLAY, WRAP, H2, Tick, TICK } from './parts';
import './provant.css';

const TXT = { fontFamily: "'Red Hat Text', system-ui, sans-serif", fontSize: 12, fill: '#D5DEEB' };
const HEAD = { fontFamily: "'Red Hat Display', system-ui, sans-serif", fontWeight: 800, fontSize: 13, fill: '#FFFFFF' };
const SvgTick = ({ x, y, s = 0.022, d = 0 }) => <path className="cv-pop" style={{ '--d': `${d}s` }} transform={`translate(${x},${y}) scale(${s})`} fill="#35C3DE" d={TICK} />;

// 1. Architecture review: users, platform and data, with the two trust boundaries checked.
function ArchVisual() {
  const box = (x, label, i) => (
    <g className="cv-rise" style={{ '--d': `${i * 0.15}s` }}>
      <rect x={x} y="66" width="96" height="68" rx="8" fill="#071225" stroke="#2B3D5C" />
      <text x={x + 48} y="105" textAnchor="middle" style={HEAD}>{label}</text>
    </g>
  );
  return (
    <svg viewBox="0 0 400 200" role="img" aria-label="Diagram: users, platform and data stores, with the two trust boundaries between them reviewed">
      {box(22, 'Users', 0)}{box(152, 'Platform', 1)}{box(282, 'Data', 2)}
      <line className="cv-draw" style={{ '--d': '.5s' }} x1="118" y1="100" x2="152" y2="100" stroke="#35C3DE" strokeWidth="2" pathLength="1" />
      <line className="cv-draw" style={{ '--d': '.8s' }} x1="248" y1="100" x2="282" y2="100" stroke="#35C3DE" strokeWidth="2" pathLength="1" />
      <line x1="135" y1="36" x2="135" y2="164" stroke="#8FA1BD" strokeWidth="1" strokeDasharray="4 5" />
      <line x1="265" y1="36" x2="265" y2="164" stroke="#8FA1BD" strokeWidth="1" strokeDasharray="4 5" />
      <text x="135" y="28" textAnchor="middle" style={TXT}>Trust boundary</text>
      <text x="265" y="28" textAnchor="middle" style={TXT}>Trust boundary</text>
      <SvgTick x={127} y={186} d={1.1} /><SvgTick x={257} y={186} d={1.4} />
    </svg>
  );
}

// 2. Programme: several consultants, one scoring standard, twenty organisations (a private equity firm's).
function ProgrammeVisual() {
  const dots = [];
  for (let r = 0; r < 4; r += 1) for (let c = 0; c < 5; c += 1) dots.push([286 + c * 22, 58 + r * 28, r * 5 + c]);
  return (
    <svg viewBox="0 0 400 200" role="img" aria-label="Diagram: three consultants working to one scoring standard across a private equity firm's twenty portfolio companies">
      {[56, 100, 144].map((y, i) => (
        <g key={y}>
          <circle className="cv-rise" style={{ '--d': `${i * 0.12}s` }} cx="40" cy={y} r="13" fill="#071225" stroke="#8FA1BD" />
          <line className="cv-draw" style={{ '--d': `${0.4 + i * 0.1}s` }} x1="53" y1={y} x2="140" y2="100" stroke="#8FA1BD" strokeWidth="1.5" pathLength="1" />
        </g>
      ))}
      <g className="cv-rise" style={{ '--d': '.7s' }}>
        <rect x="140" y="78" width="104" height="44" rx="8" fill="#35C3DE" />
        <text x="192" y="105" textAnchor="middle" style={{ ...HEAD, fill: '#0B1D3A' }}>One standard</text>
      </g>
      <line className="cv-draw" style={{ '--d': '1s' }} x1="244" y1="100" x2="274" y2="100" stroke="#35C3DE" strokeWidth="2" pathLength="1" />
      {dots.map(([x, y, i]) => <circle key={i} className="cv-fill" style={{ '--d': `${1.2 + i * 0.05}s` }} cx={x} cy={y} r="7" />)}
      <text x="40" y="178" textAnchor="middle" style={TXT}>Consultants</text>
      <text x="330" y="178" textAnchor="middle" style={TXT}>20 portfolio companies</text>
    </svg>
  );
}

// 3. Attack path: one route through the estate, labelled with real ATT&CK tactic names.
function PathVisual() {
  const nodes = [[40, 60], [110, 130], [130, 50], [200, 100], [260, 44], [280, 150], [352, 96]];
  const edges = [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [3, 5], [4, 6], [5, 6], [2, 4]];
  const route = [0, 2, 3, 5, 6];
  const pts = route.map((n) => nodes[n].join(',')).join(' ');
  const labels = [[22, 86, 'Initial access', 'start'], [130, 30, 'Privilege escalation', 'middle'], [216, 105, 'Lateral movement', 'start'], [392, 76, 'Exfiltration', 'end']];
  return (
    <svg viewBox="0 0 400 200" role="img" aria-label="Diagram: one attack path through a network, from initial access through privilege escalation and lateral movement to exfiltration">
      {edges.map(([a, b]) => <line key={`${a}-${b}`} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke="#2B3D5C" strokeWidth="1.5" />)}
      <polyline className="cv-draw" style={{ '--d': '.3s', '--t': '1.6s' }} points={pts} fill="none" stroke="#35C3DE" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" pathLength="1" />
      {nodes.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="8" fill={route.includes(i) ? '#35C3DE' : '#071225'} stroke={route.includes(i) ? '#35C3DE' : '#8FA1BD'} className={route.includes(i) ? 'cv-pop' : undefined} style={{ '--d': `${0.3 + route.indexOf(i) * 0.38}s` }} />)}
      {labels.map(([x, y, t, anchor], i) => <text key={t} className="cv-rise" style={{ ...TXT, '--d': `${0.5 + i * 0.4}s` }} x={x} y={y} textAnchor={anchor}>{t}</text>)}
    </svg>
  );
}

// 4. CAF: the framework's four objectives and their fourteen principles (4, 6, 2 and 2).
function CafVisual() {
  const cols = [['A', 4], ['B', 6], ['C', 2], ['D', 2]];
  let k = 0;
  return (
    <svg viewBox="0 0 400 200" role="img" aria-label="Diagram: the NCSC Cyber Assessment Framework's four objectives, A to D, and their fourteen principles">
      {cols.map(([letter, n], c) => {
        const x = 44 + c * 86;
        return (
          <g key={letter}>
            {Array.from({ length: n }).map((_, r) => { const i = k; k += 1; return <rect key={r} className="cv-fill" style={{ '--d': `${0.2 + i * 0.09}s` }} x={x} y={142 - r * 20} width="54" height="14" rx="3" />; })}
            <text x={x + 27} y="178" textAnchor="middle" style={{ ...HEAD, fontSize: 15 }}>{letter}</text>
          </g>
        );
      })}
      <text x="386" y="30" textAnchor="end" style={TXT}>4 objectives · 14 principles</text>
    </svg>
  );
}

const CASES = [
  {
    sector: 'Professional sport', Visual: ArchVisual, photo: 'sport',
    title: 'Security architecture review of a data-sharing platform',
    problem: 'A professional sports club was sharing internal data through a cloud-hosted platform and wanted an independent view of how well it was protected.',
    done: 'A security architecture review of the platform, carried out by one of our consultants.',
    tags: ['Architecture review', 'Cloud platform'],
  },
  {
    sector: "Arm's-length government body", Visual: CafVisual, photo: 'government',
    title: 'Assessment against the NCSC Cyber Assessment Framework',
    problem: "An arm's-length government body needed its security assessed against the NCSC Cyber Assessment Framework.",
    done: "A CAF assessment across the framework's four objectives and fourteen principles, led by one of our consultants.",
    tags: ['NCSC CAF', 'Public sector'],
  },
  {
    sector: 'Private equity', Visual: ProgrammeVisual, photo: 'private-equity',
    title: 'One security standard across a private equity portfolio',
    problem: 'A private equity firm wanted to know how security compared across the twenty companies in its portfolio. With several consultants assessing them, the scores had to be comparable company to company and year on year.',
    done: 'Security maturity assessments of all twenty, scheduled and run to a single scoring standard. Two consultants looking at the same evidence reach the same score, so the firm can read its whole portfolio on one scale.',
    tags: ['Maturity assessment', 'Private equity', '20 portfolio companies'],
  },
  {
    sector: 'Threat modelling', Visual: PathVisual, photo: 'threat-modelling',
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
          <p style={{ margin: 0, flex: '1 1 320px', minWidth: 0, maxWidth: '460px', color: '#33425C' }}>Work our consultants have led for other organisations. Names and identifying detail are withheld. The photographs are stock images and the diagrams are illustrative.</p>
        </div>
        <div className="sq cases">
          {CASES.map((c, i) => (
            <article key={c.title} className="case">
              <div className="case-photo"><img src={`/provant/cases/${c.photo}.jpg`} alt="" width="1280" height="480" loading="lazy" decoding="async" /></div>
              <div className="case-vis"><c.Visual /></div>
              <div className="case-body">
                <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: '12px' }}>
                  <div style={{ fontWeight: 700, fontSize: '15px', color: '#0E7490' }}>{c.sector}</div>
                  <div aria-hidden="true" style={{ fontFamily: DISPLAY, fontWeight: 900, fontSize: '15px', color: '#8FA1BD', fontVariantNumeric: 'tabular-nums' }}>0{i + 1}</div>
                </div>
                <h3 style={{ margin: '12px 0 20px', fontFamily: DISPLAY, fontWeight: 800, fontSize: '26px', lineHeight: 1.14, letterSpacing: '-0.02em' }}>{c.title}</h3>
                <div className="case-cols">
                  <div style={{ borderTop: '1px solid #C5D0DE', padding: '14px 0' }}>
                    <div style={LABEL}>The problem</div>
                    <div style={{ color: '#33425C', fontSize: '17px' }}>{c.problem}</div>
                  </div>
                  <div style={{ borderTop: '1px solid #C5D0DE', padding: '14px 0' }}>
                    <div style={LABEL}>What was done</div>
                    <div style={{ color: '#33425C', fontSize: '17px' }}>{c.done}</div>
                  </div>
                </div>
                <ul style={{ listStyle: 'none', margin: 'auto 0 0', padding: '8px 0 0', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {c.tags.map((t) => <li key={t} style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', background: '#0B1D3A', color: '#FFFFFF', borderRadius: '6px', padding: '5px 10px', fontSize: '14px', fontWeight: 700 }}><Tick h={10} color="#35C3DE" />{t}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
