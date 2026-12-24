// "Training case studies" on the Training page, in the manner of the consultant case
// studies on Consultancy (CaseStudies.jsx). Asked for by Gaz, 22 Dec 2026: "not by name".
//
// Every statement below comes from Gaz's own records, read on 22 Dec 2026 (his email, and
// the proposal, schedule and curriculum files on his Desktop). Rules kept from the
// consultant case studies: no client names, nothing that names the end customer, and no
// results or figures beyond the shape of the work (weeks, cohort size, course names).
// Prices and pass-rate targets in those records are left out on purpose.
//
// Confirmed by Gaz, 22 Dec 2026: every one of these was contracted with Cy-Sec (so the copy says
// "we" and "our own clients", unlike the consultant case studies); twelve cohorts ran on the hybrid
// programme; for the accelerated-training company he teaches CISM, CRISC and AAISM, and CompTIA
// Security+, CySA+ and SecurityX, and wrote the AAISM lesson plan; and his 2026 delegate Net Promoter
// Score (+45.36, from that company's year-end summary to him) may be used. The company's own overall
// score, in the same summary, is not shown.
//
//   Live evening classes     an online training provider, 2021 to 2023
//   Hybrid programme         a cyber range company and a regional training provider, 2025
//   Courseware lab review    a certification body, 2023
//   Accelerated courses      an accelerated-learning training company, ongoing
//   Academy curriculum       a talent academy provider, 2025 (curriculum design, not delivery)
//
//   Authored course          a training provider, 2026 (written, built and taught; Gaz confirmed delivery)
//
//   In-house academy         a defence organisation (added 22 Dec 2026 from Gaz's CV at his request; not
//                            Cy-Sec's work, and the card and the section intro both say so)
//
// The diagrams show how each piece of work was put together, not its results, and the
// section says they are illustrative. No photographs here on purpose (22 Dec 2026: fewer,
// larger photos; the page's one photograph is behind the CertNexus band).
import React, { useEffect } from 'react';
import { useRow, RowControls } from './Row';
import { DISPLAY, WRAP, H2, Tick, TICK } from './parts';
import { ExamLogo } from './Logos';
import { MAP } from './trainingMap';
import './provant.css';

const TXT = { fontFamily: "'Red Hat Text', system-ui, sans-serif", fontSize: 12, fill: '#D5DEEB' };
const HEAD = { fontFamily: "'Red Hat Display', system-ui, sans-serif", fontWeight: 800, fontSize: 13, fill: '#FFFFFF' };

// The seven graphics were redrawn on 22 Dec 2026 because Gaz found them too alike (all teal bars and
// dots on navy). Each now has its own form: a big figure, a grid, a screen, a map, a calendar, a
// marked-up page and a two-tier pyramid. Everything shown is in the card's own text or the records
// behind it; where a detail is not known (which evening, which lesson) it is not drawn.

// 1. Hybrid programme: one large figure on a bright panel, with the three facts that shape the course.
function CohortsVisual() {
  return (
    <div className="cvn">
      <div className="cvn-big cv-rise">12</div>
      <div className="cvn-what cv-rise" style={{ '--d': '.12s' }}>cohorts taught</div>
      <ul className="cvn-facts">
        {[['18', 'weeks a course'], ['15', 'learners at most'], ['2 hrs', 'live every week']].map(([n, t], i) => (
          <li key={t} className="cv-rise" style={{ '--d': `${0.25 + i * 0.1}s` }}><b>{n}</b>{t}</li>
        ))}
      </ul>
    </div>
  );
}

// 2. Curriculum: a twelve-week grid, each week's outcomes mapped to three exams. Weeks one to six are
// IT support, seven to twelve networking; which exam a given outcome maps to varies topic by topic,
// so the pattern drawn is illustrative.
function CurriculumVisual() {
  const maps = [['CCST IT Support', [1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0]], ['CCST Networking', [0, 1, 1, 0, 0, 0, 1, 1, 1, 1, 1, 1]], ['CCNA', [0, 1, 0, 0, 0, 0, 1, 1, 0, 1, 1, 1]]];
  const x0 = 22; const cw = 29.6;
  return (
    <svg viewBox="0 0 400 290" role="img" aria-label="Diagram: a twelve-week curriculum with each week's learning outcomes mapped to three Cisco exams">
      <text x={x0} y="22" style={TXT}>Week</text>
      {Array.from({ length: 12 }).map((_, i) => <text key={i} className="cv-rise" style={{ ...HEAD, fontSize: 13, '--d': `${i * 0.04}s` }} x={x0 + i * cw + 13} y="50" textAnchor="middle">{i + 1}</text>)}
      <text x={x0 + 3 * cw - 2} y="22" textAnchor="middle" style={{ ...TXT, fill: '#8FA1BD' }}>IT support</text>
      <text x={x0 + 9 * cw - 2} y="22" textAnchor="middle" style={{ ...TXT, fill: '#8FA1BD' }}>Networking</text>
      <line x1={x0 + 6 * cw - 2} y1="10" x2={x0 + 6 * cw - 2} y2="268" stroke="#2B3D5C" strokeDasharray="3 4" />
      {maps.map(([name, on], r) => (
        <g key={name}>
          <text x={x0} y={82 + r * 70} style={{ ...HEAD, fontSize: 13 }}>{name}</text>
          {on.map((v, i) => (v
            ? <rect key={i} className="cv-fill" style={{ '--d': `${0.5 + r * 0.15 + i * 0.04}s` }} x={x0 + i * cw} y={92 + r * 70} width="26" height="30" rx="5" />
            : <rect key={i} x={x0 + i * cw} y={92 + r * 70} width="26" height="30" rx="5" fill="none" stroke="#2B3D5C" />))}
        </g>
      ))}
      <text x={x0} y="284" style={TXT}>Each week's outcomes mapped to the exams they prepare for</text>
    </svg>
  );
}

// 3. Authored course: the course as a learner sees it, redrawn (not a screenshot). Three modules with
// the lesson counts the platform holds (5, 7 and 7 on 22 Dec 2026). The provider's name is a blank
// plate, since the card withholds it.
function ScreenVisual() {
  const mods = [['Day 1', 'Foundations and the threat landscape', 5], ['Day 2', 'Best practices and the human factor', 7], ['Day 3', 'Incident response and risk culture', 7]];
  return (
    <div className="cvs cv-rise" role="img" aria-label="Illustration: the course on the learning platform, with three modules of five, seven and seven lessons under the provider's own name">
      <div className="cvs-bar"><i /><i /><i /><span>The provider's own name</span></div>
      <div className="cvs-in">
        <div className="cvs-k">Your course</div>
        <div className="cvs-t">Security fundamentals and best practices</div>
        {mods.map(([d, t, n], i) => (
          <div key={d} className="cvs-m cv-rise" style={{ '--d': `${0.25 + i * 0.12}s` }}>
            <b>{d}</b>
            <div><span>{t}</span><em>{Array.from({ length: n }).map((_, k) => <u key={k} />)}</em></div>
            <strong>{n} lessons</strong>
          </div>
        ))}
        <div className="cvs-c">{['Readings', 'Scenarios', 'Knowledge checks'].map((c) => <span key={c}>{c}</span>)}</div>
      </div>
    </div>
  );
}

// 4. Accelerated courses: where the ISACA courses run, and the delegates' score. Outlines in trainingMap.js.
function MapVisual() {
  const label = { fontFamily: "'Red Hat Display', system-ui, sans-serif", fontWeight: 800, fontSize: 9.5, fill: '#0B1D3A' };
  return (
    <div className="cvm">
      <svg viewBox="0 0 230 250" role="img" aria-label="Map: the United Kingdom, Germany and the Benelux highlighted">
        <path d={MAP.ctx} fill="#12284B" stroke="#2B3D5C" strokeWidth=".6" />
        {['uk', 'bx', 'de'].map((k, i) => <path key={k} className="cv-fill" style={{ '--d': `${0.2 + i * 0.25}s` }} d={MAP[k]} stroke="#0B1D3A" strokeWidth=".8" />)}
        <text className="cv-pop" style={{ ...label, '--d': '.5s' }} x={MAP.ukc[0] + 12} y={MAP.ukc[1] + 30} textAnchor="middle">UK</text>
        <text className="cv-pop" style={{ ...label, '--d': '1s' }} x={MAP.dec[0] + 4} y={MAP.dec[1] + 6} textAnchor="middle">Germany</text>
        <text className="cv-pop" style={{ ...TXT, fontSize: 9.5, fill: '#FFFFFF', '--d': '.75s' }} x={MAP.bxc[0] - 34} y={MAP.bxc[1] + 34} textAnchor="middle">Benelux</text>
      </svg>
      <div className="cvm-n cv-rise" style={{ '--d': '.9s' }}><b>+45</b><span>Delegate Net Promoter Score, 2026</span></div>
    </div>
  );
}

// 5. Live evening classes: a week, with the evening of each weekday lit. Which course ran on which
// evening is not in the records, so the evenings carry no course names.
function WeekVisual() {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  const x0 = 96; const cw = 58;
  return (
    <svg viewBox="0 0 400 270" role="img" aria-label="Diagram: a working week, self-paced study in the day and a live class on weekday evenings, with a recording of each">
      {days.map((d, i) => <text key={d} x={x0 + i * cw + 25} y="26" textAnchor="middle" style={{ ...HEAD, fontSize: 13 }}>{d}</text>)}
      {[['Morning', 44], ['Afternoon', 100]].map(([t, y]) => (
        <g key={t}>
          <text x="16" y={y + 28} style={TXT}>{t}</text>
          {days.map((d, i) => <rect key={d} x={x0 + i * cw} y={y} width="50" height="48" rx="6" fill="#0F2445" stroke="#2B3D5C" />)}
        </g>
      ))}
      <text x="16" y="182" style={{ ...HEAD, fontSize: 13 }}>Evening</text>
      {days.map((d, i) => (
        <g key={d}>
          <rect className="cv-fill" style={{ '--d': `${0.3 + i * 0.12}s` }} x={x0 + i * cw} y="156" width="50" height="48" rx="6" />
          <path className="cv-pop" style={{ '--d': `${0.5 + i * 0.12}s` }} transform={`translate(${x0 + i * cw + 15},188) scale(0.03)`} fill="#0B1D3A" d={TICK} />
        </g>
      ))}
      <rect x="16" y="232" width="14" height="14" rx="3" fill="#0F2445" stroke="#2B3D5C" /><text x="38" y="244" style={TXT}>Self-paced study</text>
      <rect x="160" y="232" width="14" height="14" rx="3" fill="#35C3DE" /><text x="182" y="244" style={TXT}>Live class, with a recording</text>
    </svg>
  );
}

// 6. Lab review: a lab sheet marked up in two passes, with its answer key checked.
function PageVisual() {
  const lines = [150, 120, 138, 96, 144, 110, 132, 84];
  return (
    <svg viewBox="0 0 400 290" role="img" aria-label="Illustration: a lab sheet with review notes from a first and a second pass, and its answer key checked">
      <g className="cv-rise" transform="rotate(-3 150 150)">
        <rect x="46" y="22" width="206" height="252" rx="6" fill="#FFFFFF" />
        <rect x="64" y="42" width="84" height="10" rx="3" fill="#0B1D3A" />
        {lines.map((w, i) => <rect key={i} x="64" y={70 + i * 22} width={w} height="7" rx="3" fill="#C5D0DE" />)}
        <rect x="60" y="109" width="146" height="17" rx="4" fill="none" stroke="#0891B2" strokeWidth="2" />
        <rect x="60" y="197" width="140" height="17" rx="4" fill="none" stroke="#0891B2" strokeWidth="2" />
        <rect x="64" y="248" width="60" height="10" rx="3" fill="#0B1D3A" />
      </g>
      {[['Pass 1', 96, 0.4], ['Pass 2', 184, 0.65]].map(([t, y, d]) => (
        <g key={t}>
          <line className="cv-draw" style={{ '--d': `${d}s` }} x1="214" y1={y + 14} x2="282" y2={y + 14} stroke="#35C3DE" strokeWidth="2" pathLength="1" />
          <g className="cv-rise" style={{ '--d': `${d + 0.15}s` }}>
            <rect x="282" y={y - 3} width="96" height="34" rx="17" fill="#071225" stroke="#35C3DE" />
            <text x="330" y={y + 19} textAnchor="middle" style={HEAD}>{t}</text>
          </g>
        </g>
      ))}
      <g className="cv-rise" style={{ '--d': '1s' }} transform="rotate(-6 308 246)">
        <rect x="244" y="226" width="130" height="42" rx="8" fill="#35C3DE" />
        <path transform="translate(256,256) scale(0.026)" fill="#0B1D3A" d={TICK} />
        <text x="282" y="252" style={{ ...HEAD, fill: '#0B1D3A' }}>Key checked</text>
      </g>
    </svg>
  );
}

// 7. Workforce academy: two tiers, practitioners below and the people leading them above. Drawn
// from the CV only; no numbers or dates are known, so none are shown. Which programme served
// which tier is not in the CV, so the two programmes are named beside the whole shape.
function TiersVisual() {
  return (
    <svg viewBox="0 0 400 280" role="img" aria-label="Diagram: one workforce in two tiers, practitioner courses below and leadership courses above, served by an in-house CompTIA academy and ISACA-aligned programmes">
      <g className="cv-rise" style={{ '--d': '.1s' }}>
        <path d="M40 232 L360 232 L296 136 L104 136 Z" fill="#16305A" stroke="#2B3D5C" />
        <text x="200" y="182" textAnchor="middle" style={{ ...HEAD, fontSize: 16 }}>Practitioner courses</text>
        <text x="200" y="204" textAnchor="middle" style={TXT}>New and working practitioners</text>
      </g>
      <g className="cv-rise" style={{ '--d': '.45s' }}>
        <path d="M110 126 L290 126 L200 14 Z" fill="#35C3DE" />
        <text x="200" y="92" textAnchor="middle" style={{ ...HEAD, fontSize: 14, fill: '#0B1D3A' }}>Leadership</text>
        <text x="200" y="110" textAnchor="middle" style={{ ...HEAD, fontSize: 14, fill: '#0B1D3A' }}>courses</text>
      </g>
      <text className="cv-pop" style={{ ...TXT, '--d': '.9s' }} x="200" y="262" textAnchor="middle">In-house CompTIA academy and ISACA-aligned programmes</text>
    </svg>
  );
}

// The courses a card covers, shown above its diagram: the official CompTIA exam roundel where the
// site holds one (public/logos), and the course name on a pill where it does not. Project+, PenTest+
// and SecurityX were added on 22 Dec 2026 from Gaz's own CompTIA logo pack (6 April 2026), the same set
// the other roundels come from. The ISACA and Cisco marks are listed in OTHER_MARK below. The certification body's card shows none at all, because the
// course mark there is the client's own brand and the card withholds the name.
const HAS_MARK = ['A+', 'Network+', 'Security+', 'CySA+', 'Cloud+', 'Project+', 'PenTest+', 'SecurityX'];
// Certification marks from the bodies' own sites, fetched 22 Dec 2026 on Gaz's say that he has
// authority to use them: ISACA's certification icons (isaca.org) and Cisco's certification badges
// (Cisco's pages on credly.com). All are drawn for a light page, so each sits on a white disc the same
// size as a CompTIA roundel: the marks then read as one set, and none of them is recoloured.
export const OTHER_MARK = {
  CISM: ['/logos/isaca-cism.svg', 'ISACA CISM'],
  CRISC: ['/logos/isaca-crisc.svg', 'ISACA CRISC'],
  AAISM: ['/logos/isaca-aaism.svg', 'ISACA AAISM'],
  'CCST IT Support': ['/logos/cisco-ccst-it-support.png', 'Cisco CCST IT Support'],
  'CCST Networking': ['/logos/cisco-ccst-networking.png', 'Cisco CCST Networking'],
  CCNA: ['/logos/cisco-ccna.png', 'Cisco CCNA'],
};
function Courses({ list }) {
  if (!list) return null;
  return (
    <ul className={`cc${list.length === 6 ? ' cc-6' : ''}`} aria-label="Courses covered">
      {list.map((c) => (HAS_MARK.includes(c)
        ? <li key={c} className="cc-mark"><ExamLogo name={c} size={58} /><span className="cc-sr">CompTIA {c}</span></li>
        : OTHER_MARK[c]
          ? <li key={c} className="cc-plate"><img src={OTHER_MARK[c][0]} alt={OTHER_MARK[c][1]} loading="lazy" /></li>
          : <li key={c} className="cc-pill">{c}</li>))}
    </ul>
  );
}

// Each card has an id so a link can open that one study (the "Case study" links under
// Design it, Build it and Teach it on the Training page, and links sent to prospects).
const CASES = [
  {
    sector: 'Cyber range and training provider', Visual: CohortsVisual, panel: 'teal', courses: ['Network+', 'Security+', 'CySA+', 'Cloud+', 'Project+'],
    id: 'case-hybrid-programme', title: 'A hybrid CompTIA programme built on a cyber range',
    problem: 'A cyber range company and a regional training provider wanted to offer CompTIA certifications to adult learners studying around their jobs, on the range company\'s own platform.',
    done: 'Course content for Network+, Security+, CySA+, Cloud+ and Project+ built on the platform, and a hybrid model designed around it: self-paced modules and labs, with a two-hour live evening session every week across an 18-week course. Cohorts are capped at 15 and staggered through the week, so a learner who misses a session can join another cohort\'s. Our instructors have taught twelve cohorts.',
    tags: ['Hybrid delivery', 'Course build', '12 cohorts'],
  },
  {
    sector: 'Talent academy provider', Visual: CurriculumVisual, courses: ['CCST IT Support', 'CCST Networking', 'CCNA'],
    id: 'case-academy-curriculum', title: 'A 12-week academy curriculum for new network support engineers',
    problem: 'A company that runs talent academies had to take entry-level recruits to first-line network support engineers for an IT services client, in 12 weeks.',
    done: 'We wrote a week-by-week curriculum, with learning outcomes for every module, each mapped to the Cisco CCST IT Support, CCST Networking and CCNA exams. It runs from service desk practice and ITIL through hardware, operating systems, addressing and infrastructure to SD-WAN, and ends in a scenario-based deployment exercise. The client\'s own tools and realistic incidents are built into the weeks.',
    tags: ['Curriculum design', 'Cisco CCST and CCNA', '12 weeks'],
  },
  {
    // Added 22 Dec 2026 at Gaz's suggestion ("LGC? course creation?"). Source: the course as it stands on
    // the learning platform that day (three modules, 19 lessons of text, scenario and quiz; described
    // there as a three-day instructor-led programme) and his June 2026 email thread with the provider.
    // Gaz confirmed the same day that it was contracted with Cy-Sec and that it has been taught. The
    // platform shows no learner accounts, so the card says it was taught and gives no numbers or dates.
    // No certification, so no course marks.
    sector: 'Training provider', Visual: ScreenVisual,
    id: 'case-authored-course', title: 'A three-day security fundamentals course, written, built and taught',
    problem: 'A training provider adding cyber security to its programmes needed an instructor-led fundamentals course, with the material behind it online under the provider\'s own name.',
    done: 'We wrote the course as three days: foundations and the threat landscape, best practices and the human factor, then incident response and risk culture. Its nineteen lessons of readings, scenarios and knowledge checks are built on our learning platform, where the provider\'s learners sign in to a space that carries the provider\'s name and shows only their course and their progress. Our instructor then taught it.',
    tags: ['Course authoring', 'Instructor-led', 'Three days, 19 lessons'],
  },
  {
    sector: 'Accelerated training company', Visual: MapVisual, courses: ['Security+', 'CySA+', 'SecurityX', 'CISM', 'CRISC', 'AAISM'],
    id: 'case-accelerated-courses', title: 'Accelerated ISACA and CompTIA courses across the UK and Europe',
    problem: 'An accelerated-learning training company needed accredited instructors for its ISACA and CompTIA certification courses, including a new certification in AI security management.',
    done: 'CISM, CRISC and AAISM for ISACA, and Security+, CySA+ and SecurityX for CompTIA, taught in the classroom and online. The ISACA courses run in the UK, Germany and the Benelux. We also wrote the scheme of work and lesson plan for the two-day AAISM course, and teach it. Delegates gave our 2026 courses a Net Promoter Score of +45.',
    tags: ['Instructor-led', 'ISACA and CompTIA', 'NPS +45 in 2026'],
  },
  {
    sector: 'Online training provider', Visual: WeekVisual, courses: ['A+', 'Network+', 'Security+', 'PenTest+'],
    id: 'case-evening-classes', title: 'Live evening classes for self-paced learners',
    problem: 'An online training provider\'s learners were studying CompTIA certifications at their own pace. The provider wanted them to have live time with an instructor as well.',
    done: 'A live online classroom run on weekday evenings: each course taught as a series of sessions that follow the exam domains, with recordings for anyone who missed one. Delivered for A+, Network+, Security+ and PenTest+ between 2021 and 2023.',
    tags: ['Live online', 'Evening classes', 'Four CompTIA courses'],
  },
  {
    sector: 'Certification body', Visual: PageVisual,
    id: 'case-lab-review', title: 'Lab review for official certification courseware',
    problem: 'A certification body was releasing new official learning content for an analyst-level security certification, and needed its hands-on labs checked by a practitioner before publication.',
    done: 'An independent technical review of the labs: each lab worked through in two review passes, its answer key checked, and a report returned to the authors.',
    tags: ['Courseware', 'Lab review', 'Key checking'],
  },
  {
    // The one card that is not Provant's own client work, and it says so. Source: Gaz's CV (Nov 2026
    // and Jun 2026 versions): "launching cyber practitioner and leadership courses; directed the ...
    // CompTIA Academy and ISACA-aligned training programs". The CV has nothing on skills mapping, so
    // the card does not claim it. The organisation is not named.
    sector: 'Defence organisation', Visual: TiersVisual, courses: ['Security+', 'CySA+', 'CISM'], own: false,
    id: 'case-in-house-academy', title: 'An in-house certification academy for a defence workforce',
    problem: 'A defence organisation needed to build cyber security skills across its own workforce, from new practitioners to the people leading them, without sending everyone out to commercial courses.',
    done: 'Cyber practitioner and leadership courses launched, and an in-house academy directed for CompTIA certifications alongside ISACA-aligned programmes. Led by one of our instructors in a defence role. This one was not a Provant engagement.',
    tags: ['Workforce development', 'In-house academy', 'Practitioner to leadership'],
  },
];

const LABEL = { fontSize: '13px', fontWeight: 700, color: '#0E7490', paddingBottom: '4px' };

export default function TrainingCases() {
  const row = useRow('.case');

  // A card's diagram draws when the card comes on screen (same rule as CaseStudies.jsx).
  useEffect(() => {
    const el = row.ref.current;
    if (!el) return undefined;
    const cards = Array.from(el.querySelectorAll('.case'));
    const still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (still || !('IntersectionObserver' in window)) { cards.forEach((c) => c.classList.add('case-on')); return undefined; }
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('case-on'); io.unobserve(en.target); }
    }), { threshold: 0, rootMargin: '0px -22% 0px 0px' });
    cards.forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);

  return (
    <section id="case-studies" className="pb pb-tf" style={{ background: '#F1F5F9' }}>
      <div style={{ ...WRAP, paddingTop: '80px', paddingBottom: '28px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px 64px', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <h2 style={{ ...H2, fontSize: 'clamp(40px, 5.6vw, 76px)', flex: '1 1 420px', minWidth: 0 }}>Training case studies.</h2>
          <div style={{ flex: '1 1 320px', minWidth: 0, maxWidth: '460px' }}>
            <p style={{ margin: 0, color: '#33425C' }}>Training we designed and delivered for our own clients, and one programme an instructor of ours led in a defence role. Names are withheld. The diagrams are illustrative.</p>
            <RowControls row={row} total={CASES.length} noun="case study" />
          </div>
        </div>
      </div>
      <div ref={row.ref} className="crow" tabIndex={0} role="region" aria-label="Training case studies. Use the arrow keys to move along the row.">
        {CASES.map((c, i) => (
          <article key={c.title} id={c.id} className="case" aria-label={`${i + 1} of ${CASES.length}: ${c.title}`}>
            <div className={`case-vis case-vis-fill${c.panel ? ` case-vis-${c.panel}` : ''}`}><Courses list={c.courses} /><c.Visual /></div>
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
