// "Consultant case studies" on the Consultancy page.
//
// These describe work Provant's consultants led for other organisations, in
// earlier or concurrent roles. They are NOT Provant client engagements, and the
// section says so. Rules agreed with Gaz (20 Dec 2026): no client names, nothing
// that identifies the organisation, and no results or figures unless he supplies
// them. A defence-sector entry was left out on purpose pending clearance.
//
// 21 Dec 2026: Gaz supplied the NIS2 (food manufacturing), biopharmaceutical and
// aviation entries. Sector only, no dates (he said the dates in his notes were
// wrong). He confirmed the same day that all three were delivered in full: for the
// last two, both the discovery or assessment AND the 12-month retainer that
// followed ran and delivered what they set out to. The copy says so. It still
// gives no outcome figures, and says "readiness" for Cyber Essentials Plus, not
// certification, because that is all he supplied.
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
//   food-manufacturing.jpg photo-1645026362029-fa8a3a9dba21 Sina Reinartz
//   life-sciences.jpg    photo-1766297247072-93fd815afef3  Chidera Faustina Okeke
//   aviation.jpg         photo-1684778014130-92eac779d4a1  Niklas Jonasson
import React, { useEffect, useRef, useState } from 'react';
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

// 5. NIS2: three obligation areas reviewed, one gap analysis, a roadmap in priority order.
function Nis2Visual() {
  const areas = ['Governance', 'Risk management', 'Incident reporting'];
  return (
    <svg viewBox="0 0 400 200" role="img" aria-label="Diagram: NIS2 obligations on governance, risk management and incident reporting feed one gap analysis, which becomes a remediation roadmap in priority order">
      {areas.map((a, i) => (
        <g key={a}>
          <g className="cv-rise" style={{ '--d': `${i * 0.14}s` }}>
            <rect x="14" y={34 + i * 48} width="136" height="34" rx="8" fill="#071225" stroke="#2B3D5C" />
            <text x="82" y={55 + i * 48} textAnchor="middle" style={{ ...HEAD, fontSize: 12 }}>{a}</text>
          </g>
          <line className="cv-draw" style={{ '--d': `${0.45 + i * 0.12}s` }} x1="150" y1={51 + i * 48} x2="204" y2="99" stroke="#8FA1BD" strokeWidth="1.5" pathLength="1" />
        </g>
      ))}
      <g className="cv-rise" style={{ '--d': '.8s' }}>
        <circle cx="222" cy="99" r="20" fill="#071225" stroke="#35C3DE" strokeWidth="2" />
        <text x="222" y="103" textAnchor="middle" style={{ ...HEAD, fontSize: 11 }}>Gaps</text>
      </g>
      <line className="cv-draw" style={{ '--d': '1s' }} x1="242" y1="99" x2="270" y2="99" stroke="#35C3DE" strokeWidth="2" pathLength="1" />
      {[112, 84, 56].map((w, i) => (
        <g key={w}>
          <rect className="cv-fill" style={{ '--d': `${1.15 + i * 0.16}s` }} x="272" y={60 + i * 30} width={w} height="18" rx="4" />
          <text x="282" y={73 + i * 30} style={{ ...HEAD, fontSize: 11, fill: '#071225' }}>{i + 1}</text>
        </g>
      ))}
      <text x="272" y="44" style={TXT}>Roadmap, by priority</text>
    </svg>
  );
}

// 6. Discovery: three open questions settled into one twelve-month plan, then delivered.
function PlanVisual() {
  const inputs = [[70, 'Maturity', 'assessment'], [200, 'ISO 27001', 'certify or align'], [330, 'Operating', 'model']];
  return (
    <svg viewBox="0 0 400 200" role="img" aria-label="Diagram: a maturity assessment, the ISO 27001 direction and the operating model settled into one twelve-month security plan that was then delivered">
      {inputs.map(([x, a, b], i) => (
        <g key={a}>
          <g className="cv-rise" style={{ '--d': `${i * 0.14}s` }}>
            <rect x={x - 56} y="20" width="112" height="44" rx="8" fill="#071225" stroke="#2B3D5C" />
            <text x={x} y="39" textAnchor="middle" style={{ ...HEAD, fontSize: 12 }}>{a}</text>
            <text x={x} y="55" textAnchor="middle" style={{ ...TXT, fontSize: 11 }}>{b}</text>
          </g>
          <line className="cv-draw" style={{ '--d': `${0.45 + i * 0.12}s` }} x1={x} y1="64" x2="200" y2="118" stroke="#8FA1BD" strokeWidth="1.5" pathLength="1" />
        </g>
      ))}
      {Array.from({ length: 12 }).map((_, i) => <rect key={i} className="cv-fill" style={{ '--d': `${0.9 + i * 0.07}s` }} x={32 + i * 28.4} y="124" width="24" height="22" rx="4" />)}
      <text x="32" y="170" style={TXT}>Month 1</text>
      <text x="368" y="170" textAnchor="end" style={TXT}>Month 12</text>
      <text x="200" y="186" textAnchor="middle" style={{ ...HEAD, fontSize: 12 }}>One security plan, delivered</text>
    </svg>
  );
}

// 7. NIST CSF 2.0: Govern in the middle, the other five functions around it.
function CsfVisual() {
  const fns = ['Identify', 'Protect', 'Detect', 'Respond', 'Recover'];
  const pos = fns.map((_, i) => { const a = (-90 + i * 72) * Math.PI / 180; return [200 + 138 * Math.cos(a), 102 + 70 * Math.sin(a)]; });
  return (
    <svg viewBox="0 0 400 200" role="img" aria-label="Diagram: the six functions of NIST CSF 2.0, with Govern at the centre and Identify, Protect, Detect, Respond and Recover around it">
      <ellipse className="cv-draw" style={{ '--d': '.2s', '--t': '1.4s' }} cx="200" cy="102" rx="138" ry="70" fill="none" stroke="#2B3D5C" strokeWidth="1.5" pathLength="1" />
      {pos.map(([x, y], i) => <line key={i} className="cv-draw" style={{ '--d': `${0.5 + i * 0.1}s` }} x1="200" y1="102" x2={x} y2={y} stroke="#8FA1BD" strokeWidth="1" strokeDasharray="3 4" pathLength="1" />)}
      {pos.map(([x, y], i) => (
        <g key={fns[i]} className="cv-rise" style={{ '--d': `${0.6 + i * 0.12}s` }}>
          <rect x={x - 38} y={y - 13} width="76" height="26" rx="13" fill="#071225" stroke="#8FA1BD" />
          <text x={x} y={y + 4} textAnchor="middle" style={{ ...HEAD, fontSize: 12 }}>{fns[i]}</text>
        </g>
      ))}
      <g className="cv-pop" style={{ '--d': '.3s' }}>
        <circle cx="200" cy="102" r="30" fill="#35C3DE" />
        <text x="200" y="106" textAnchor="middle" style={{ ...HEAD, fontSize: 12, fill: '#071225' }}>Govern</text>
      </g>
    </svg>
  );
}

// Order: the three with a delivered programme or scale first, because only the
// first two or three are on screen before the reader moves the row (Gaz, 21 Dec 2026).
const CASES = [
  {
    sector: 'Aviation advisory', Visual: CsfVisual, photo: 'aviation',
    title: 'From a NIST CSF 2.0 assessment to a governance programme',
    problem: 'An aviation consultancy and advisory firm needed its security assessed against NIST CSF 2.0, and someone to lead what came next.',
    done: 'A NIST CSF 2.0 assessment led by one of our consultants, who then served for 12 months as the firm\'s virtual CISO and named security lead. The retainer delivered the improvement plan, risk appetite, policy, supplier assurance, incident response planning, leadership reporting and Cyber Essentials Plus readiness.',
    tags: ['Virtual CISO', 'NIST CSF 2.0', 'Cyber Essentials Plus'],
  },
  {
    sector: 'Biopharmaceutical', Visual: PlanVisual, photo: 'life-sciences',
    title: 'A maturity assessment turned into a 12-month plan, and delivered',
    problem: 'A biopharmaceutical company had an independent maturity assessment and needed to decide what to do with it: which priorities were right, whether to certify to ISO 27001 or align with it, and who would own what.',
    done: 'A discovery phase led by a virtual CISO, with a GRC advisor in support, validated the priorities and settled the ISO 27001 direction, the operating model and responsibilities. A 12-month vCISO retainer then delivered the plan.',
    tags: ['Virtual CISO', 'ISO 27001', 'Life sciences'],
  },
  {
    sector: 'Private equity', Visual: ProgrammeVisual, photo: 'private-equity',
    title: 'One security standard across a private equity portfolio',
    problem: 'A private equity firm wanted to know how security compared across the twenty companies in its portfolio. With several consultants assessing them, the scores had to be comparable company to company and year on year.',
    done: 'Security maturity assessments of all twenty, scheduled and run to a single scoring standard. Two consultants looking at the same evidence reach the same score, so the firm can read its whole portfolio on one scale.',
    tags: ['Maturity assessment', 'Private equity', '20 portfolio companies'],
  },
  {
    sector: 'Food manufacturing', Visual: Nis2Visual, photo: 'food-manufacturing',
    title: 'NIS2 readiness for a multi-site food manufacturer',
    problem: 'A food manufacturing group with sites in the UK and the EU needed to know how far it was from meeting NIS2.',
    done: 'A readiness assessment against the NIS2 obligations on governance, risk management and incident reporting, led by one of our consultants. It built on an earlier technical controls assessment and written responses from senior stakeholders, and produced a gap analysis and a prioritised remediation roadmap.',
    tags: ['NIS2', 'Gap analysis', 'UK and EU'],
  },
  {
    sector: "Arm's-length government body", Visual: CafVisual, photo: 'government',
    title: 'Assessment against the NCSC Cyber Assessment Framework',
    problem: "An arm's-length government body needed its security assessed against the NCSC Cyber Assessment Framework.",
    done: "A CAF assessment across the framework's four objectives and fourteen principles, led by one of our consultants.",
    tags: ['NCSC CAF', 'Public sector'],
  },
  {
    sector: 'Professional sport', Visual: ArchVisual, photo: 'sport',
    title: 'Security architecture review of a data-sharing platform',
    problem: 'A professional sports club was sharing internal data through a cloud-hosted platform and wanted an independent view of how well it was protected.',
    done: 'A security architecture review of the platform, carried out by one of our consultants.',
    tags: ['Architecture review', 'Cloud platform'],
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

// One row the reader moves: swipe, arrow buttons or keyboard. It never moves on its
// own (each card takes time to read). Every card is in the page from the start, so
// nothing depends on the row being moved for the text to exist.
export default function CaseStudies() {
  const row = useRef(null);
  const [at, setAt] = useState(0);
  const [end, setEnd] = useState(false);

  useEffect(() => {
    const el = row.current;
    if (!el) return undefined;
    const cards = Array.from(el.querySelectorAll('.case'));
    // A card's photo settles and its diagram draws when the card comes on screen.
    const still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let io = null;
    if (still || !('IntersectionObserver' in window)) cards.forEach((c) => c.classList.add('case-on'));
    else {
      io = new IntersectionObserver((entries) => entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('case-on'); io.unobserve(en.target); }
      // No share-of-the-card threshold: a card taller than the screen would never reach it.
      // The right-hand inset keeps the card that is only peeking in from drawing early.
      }), { threshold: 0, rootMargin: '0px -22% 0px 0px' });
      cards.forEach((c) => io.observe(c));
    }
    const onScroll = () => {
      const left = el.scrollLeft + parseFloat(getComputedStyle(el).scrollPaddingLeft || 0);
      let best = 0;
      cards.forEach((c, i) => { if (Math.abs(c.offsetLeft - left) < Math.abs(cards[best].offsetLeft - left)) best = i; });
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
      setAt(atEnd ? cards.length - 1 : best); setEnd(atEnd);
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => { el.removeEventListener('scroll', onScroll); if (io) io.disconnect(); };
  }, []);

  const step = (dir) => {
    const el = row.current;
    const card = el && el.querySelector('.case');
    if (!card) return;
    el.scrollBy({ left: dir * (card.offsetWidth + 28), behavior: 'smooth' });
  };

  return (
    <section id="case-studies" className="pb pb-tf" style={{ background: '#F1F5F9' }}>
      <div style={{ ...WRAP, paddingTop: '68px', paddingBottom: '28px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px 64px', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <h2 style={{ ...H2, fontSize: 'clamp(40px, 5.6vw, 76px)', flex: '1 1 420px', minWidth: 0 }}>Consultant case studies.</h2>
          <div style={{ flex: '1 1 320px', minWidth: 0, maxWidth: '460px' }}>
            <p style={{ margin: 0, color: '#33425C' }}>Work our consultants have led for other organisations. Names and identifying detail are withheld. The photographs are stock images and the diagrams are illustrative.</p>
            <div className="crow-ctl">
              <button type="button" onClick={() => step(-1)} disabled={at === 0} aria-label="Previous case study"><svg aria-hidden="true" viewBox="0 0 20 12" width="20" height="12"><path d="M20 6H3M8 1 3 6l5 5" fill="none" stroke="currentColor" strokeWidth="2" /></svg></button>
              <button type="button" onClick={() => step(1)} disabled={end} aria-label="Next case study"><svg aria-hidden="true" viewBox="0 0 20 12" width="20" height="12"><path d="M0 6h17M12 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" /></svg></button>
              <span aria-live="polite"><b>{at + 1}</b> of {CASES.length}</span>
            </div>
          </div>
        </div>
      </div>
      <div ref={row} className="crow" tabIndex={0} role="region" aria-label="Case studies. Use the arrow keys to move along the row.">
        {CASES.map((c, i) => (
          <article key={c.title} className="case" aria-label={`${i + 1} of ${CASES.length}: ${c.title}`}>
            <div className="case-photo"><img src={`/provant/cases/${c.photo}.jpg`} alt="" width="1280" height="480" loading="lazy" decoding="async" /></div>
            <div className="case-vis"><c.Visual /></div>
            <div className="case-body">
              <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: '12px' }}>
                <div style={{ fontWeight: 700, fontSize: '15px', color: '#0E7490' }}>{c.sector}</div>
                <div aria-hidden="true" style={{ fontFamily: DISPLAY, fontWeight: 900, fontSize: '15px', color: '#8FA1BD', fontVariantNumeric: 'tabular-nums' }}>0{i + 1}</div>
              </div>
              <h3 style={{ margin: '12px 0 20px', fontFamily: DISPLAY, fontWeight: 800, fontSize: '26px', lineHeight: 1.14, letterSpacing: '-0.02em' }}>{c.title}</h3>
              <div style={{ borderTop: '1px solid #C5D0DE', padding: '14px 0' }}>
                <div style={LABEL}>The problem</div>
                <div style={{ color: '#33425C', fontSize: '17px' }}>{c.problem}</div>
              </div>
              <div style={{ borderTop: '1px solid #C5D0DE', padding: '14px 0' }}>
                <div style={LABEL}>What was done</div>
                <div style={{ color: '#33425C', fontSize: '17px' }}>{c.done}</div>
              </div>
              <ul style={{ listStyle: 'none', margin: 'auto 0 0', padding: '8px 0 0', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {c.tags.map((t) => <li key={t} style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', background: '#0B1D3A', color: '#FFFFFF', borderRadius: '6px', padding: '5px 10px', fontSize: '14px', fontWeight: 700 }}><Tick h={10} color="#35C3DE" />{t}</li>)}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
