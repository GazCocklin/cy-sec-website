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
import './provant.css';

const TXT = { fontFamily: "'Red Hat Text', system-ui, sans-serif", fontSize: 12, fill: '#D5DEEB' };
const HEAD = { fontFamily: "'Red Hat Display', system-ui, sans-serif", fontWeight: 800, fontSize: 13, fill: '#FFFFFF' };
const SvgTick = ({ x, y, s = 0.022, d = 0 }) => <path className="cv-pop" style={{ '--d': `${d}s` }} transform={`translate(${x},${y}) scale(${s})`} fill="#35C3DE" d={TICK} />;

// 1. Live classes: four courses, each taught as a series of live evening parts.
function LiveVisual() {
  const rows = ['A+', 'Network+', 'Security+', 'PenTest+'];
  return (
    <svg viewBox="0 0 400 200" role="img" aria-label="Diagram: four CompTIA courses, each taught as a series of live evening sessions">
      {rows.map((r, i) => (
        <g key={r}>
          <text className="cv-rise" style={{ ...HEAD, '--d': `${i * 0.12}s` }} x="22" y={50 + i * 36}>{r}</text>
          <line x1="118" y1={46 + i * 36} x2="378" y2={46 + i * 36} stroke="#2B3D5C" strokeWidth="1.5" />
          {[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} className="cv-fill" style={{ '--d': `${0.4 + i * 0.12 + k * 0.07}s` }} x={124 + k * 43} y={38 + i * 36} width="30" height="16" rx="4" />)}
        </g>
      ))}
      <text x="124" y="186" style={TXT}>Live session, each week</text>
    </svg>
  );
}

// 2. Hybrid: self-paced modules and labs running for the whole course, a live session every week.
function HybridVisual() {
  return (
    <svg viewBox="0 0 400 200" role="img" aria-label="Diagram: an eighteen-week course with self-paced modules and labs throughout and a live session every week">
      <text x="22" y="40" style={TXT}>Live session, weekly</text>
      {Array.from({ length: 18 }).map((_, i) => <rect key={i} className="cv-fill" style={{ '--d': `${0.3 + i * 0.05}s` }} x={22 + i * 20} y="52" width="12" height="22" rx="3" />)}
      <text x="22" y="110" style={TXT}>Self-paced modules and labs</text>
      <rect x="22" y="122" width="352" height="22" rx="5" fill="#071225" stroke="#2B3D5C" />
      <line className="cv-draw" style={{ '--d': '.3s', '--t': '1.6s' }} x1="30" y1="133" x2="366" y2="133" stroke="#35C3DE" strokeWidth="6" strokeLinecap="round" pathLength="1" />
      <text x="22" y="172" style={HEAD}>Week 1</text>
      <text x="374" y="172" textAnchor="end" style={HEAD}>Week 18</text>
    </svg>
  );
}

// 3. Lab review: each lab goes through two review passes and a key check.
function ReviewVisual() {
  const steps = [[58, 'Lab'], [158, 'Pass 1'], [258, 'Pass 2']];
  return (
    <svg viewBox="0 0 400 200" role="img" aria-label="Diagram: each lab goes through a first review pass, a second pass and a check of its answer key">
      {steps.map(([x, t], i) => (
        <g key={t}>
          <g className="cv-rise" style={{ '--d': `${i * 0.18}s` }}>
            <rect x={x - 40} y="72" width="80" height="52" rx="8" fill="#071225" stroke={i === 0 ? '#8FA1BD' : '#2B3D5C'} />
            <text x={x} y="103" textAnchor="middle" style={HEAD}>{t}</text>
          </g>
          <line className="cv-draw" style={{ '--d': `${0.35 + i * 0.18}s` }} x1={x + 40} y1="98" x2={x + 60} y2="98" stroke="#35C3DE" strokeWidth="2" pathLength="1" />
        </g>
      ))}
      <g className="cv-rise" style={{ '--d': '.8s' }}>
        <rect x="318" y="72" width="64" height="52" rx="8" fill="#35C3DE" />
        <path transform="translate(339,108) scale(0.03)" fill="#0B1D3A" d={TICK} />
      </g>
      <text x="350" y="146" textAnchor="middle" style={TXT}>Key checked</text>
      <text x="58" y="146" textAnchor="middle" style={TXT}>From the author</text>
      <SvgTick x={150} y={62} d={1} /><SvgTick x={250} y={62} d={1.2} />
    </svg>
  );
}

// 4. Accelerated courses: the three ISACA courses (Gaz confirmed CISM on 22 Dec 2026), one accredited instructor, three delivery regions.
function AcceleratedVisual() {
  const left = ['CISM', 'CRISC', 'AAISM'];
  const y0 = 38 + (3 - left.length) * 23;
  const right = ['United Kingdom', 'Germany', 'Benelux'];
  return (
    <svg viewBox="0 0 400 200" role="img" aria-label="Diagram: CISM, CRISC and AAISM courses delivered by an accredited instructor in the United Kingdom, Germany and the Benelux">
      {left.map((t, i) => (
        <g key={t}>
          <g className="cv-rise" style={{ '--d': `${i * 0.12}s` }}>
            <rect x="16" y={y0 + i * 46} width="84" height="30" rx="15" fill="#071225" stroke="#8FA1BD" />
            <text x="58" y={y0 + 20 + i * 46} textAnchor="middle" style={HEAD}>{t}</text>
          </g>
          <line className="cv-draw" style={{ '--d': `${0.4 + i * 0.1}s` }} x1="100" y1={y0 + 15 + i * 46} x2="150" y2="99" stroke="#8FA1BD" strokeWidth="1.5" pathLength="1" />
        </g>
      ))}
      <g className="cv-rise" style={{ '--d': '.7s' }}>
        <rect x="150" y="76" width="100" height="46" rx="8" fill="#35C3DE" />
        <text x="200" y="96" textAnchor="middle" style={{ ...HEAD, fontSize: 12, fill: '#0B1D3A' }}>Accredited</text>
        <text x="200" y="112" textAnchor="middle" style={{ ...HEAD, fontSize: 12, fill: '#0B1D3A' }}>instructor</text>
      </g>
      {right.map((t, i) => (
        <g key={t}>
          <line className="cv-draw" style={{ '--d': `${1 + i * 0.1}s` }} x1="250" y1="99" x2="282" y2={53 + i * 46} stroke="#35C3DE" strokeWidth="2" pathLength="1" />
          <text className="cv-rise" style={{ ...TXT, fontSize: 13, '--d': `${1.15 + i * 0.12}s` }} x="290" y={58 + i * 46}>{t}</text>
        </g>
      ))}
    </svg>
  );
}

// 5. Curriculum: twelve weeks, each module's outcomes mapped to three exams. Weeks one to six are
// IT support, seven to twelve networking; which exam a given outcome maps to varies topic by topic,
// so the pattern drawn is illustrative.
function CurriculumVisual() {
  const maps = [['CCST IT Support', [1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0]], ['CCST Networking', [0, 1, 1, 0, 0, 0, 1, 1, 1, 1, 1, 1]], ['CCNA', [0, 1, 0, 0, 0, 0, 1, 1, 0, 1, 1, 1]]];
  return (
    <svg viewBox="0 0 400 200" role="img" aria-label="Diagram: a twelve-week curriculum with each week's learning outcomes mapped to three Cisco exams">
      {Array.from({ length: 12 }).map((_, i) => (
        <g key={i} className="cv-rise" style={{ '--d': `${i * 0.05}s` }}>
          <rect x={132 + i * 21} y="24" width="17" height="26" rx="4" fill="#071225" stroke="#8FA1BD" />
          <text x={140.5 + i * 21} y="41" textAnchor="middle" style={{ ...HEAD, fontSize: 10 }}>{i + 1}</text>
        </g>
      ))}
      <text x="22" y="41" style={TXT}>Week</text>
      {maps.map(([name, on], r) => (
        <g key={name}>
          <text x="22" y={88 + r * 34} style={{ ...HEAD, fontSize: 12 }}>{name}</text>
          <line x1="132" y1={84 + r * 34} x2="380" y2={84 + r * 34} stroke="#2B3D5C" strokeWidth="1" />
          {on.map((v, i) => (v ? <circle key={i} className="cv-fill" style={{ '--d': `${0.7 + r * 0.15 + i * 0.04}s` }} cx={140.5 + i * 21} cy={84 + r * 34} r="6" /> : null))}
        </g>
      ))}
      <text x="386" y="186" textAnchor="end" style={TXT}>Outcomes mapped to exams</text>
    </svg>
  );
}

// 6. Workforce academy: two programmes feeding two levels of course. Drawn from the CV only; no
// course list, numbers or dates are known, so none are shown.
function AcademyVisual() {
  const left = [[62, 'CompTIA academy'], [128, 'ISACA-aligned']];
  const right = [[62, 'Practitioner courses'], [128, 'Leadership courses']];
  return (
    <svg viewBox="0 0 400 200" role="img" aria-label="Diagram: a CompTIA academy and ISACA-aligned programmes feeding practitioner and leadership courses for one workforce">
      {left.map(([y, t], i) => (
        <g key={t}>
          <g className="cv-rise" style={{ '--d': `${i * 0.15}s` }}>
            <rect x="14" y={y - 18} width="128" height="36" rx="8" fill="#071225" stroke="#8FA1BD" />
            <text x="78" y={y + 5} textAnchor="middle" style={{ ...HEAD, fontSize: 12 }}>{t}</text>
          </g>
          <line className="cv-draw" style={{ '--d': `${0.4 + i * 0.12}s` }} x1="142" y1={y} x2="178" y2="95" stroke="#8FA1BD" strokeWidth="1.5" pathLength="1" />
        </g>
      ))}
      <g className="cv-rise" style={{ '--d': '.7s' }}>
        <rect x="178" y="72" width="62" height="46" rx="8" fill="#35C3DE" />
        <text x="209" y="92" textAnchor="middle" style={{ ...HEAD, fontSize: 11, fill: '#0B1D3A' }}>One</text>
        <text x="209" y="107" textAnchor="middle" style={{ ...HEAD, fontSize: 11, fill: '#0B1D3A' }}>workforce</text>
      </g>
      {right.map(([y, t], i) => (
        <g key={t}>
          <line className="cv-draw" style={{ '--d': `${1 + i * 0.12}s` }} x1="240" y1="95" x2="268" y2={y} stroke="#35C3DE" strokeWidth="2" pathLength="1" />
          <text className="cv-rise" style={{ ...TXT, fontSize: 12.5, '--d': `${1.15 + i * 0.12}s` }} x="274" y={y + 4}>{t}</text>
        </g>
      ))}
      <text x="14" y="184" style={TXT}>Run in-house</text>
    </svg>
  );
}

// 7. Authored course: three days, one module a day, with the lesson counts the platform holds
// (5, 7 and 7 on 22 Dec 2026). Which lesson is a reading, a scenario or a knowledge check is not drawn.
function AuthoredVisual() {
  const days = [['Day 1', 'Foundations and threats', 5], ['Day 2', 'Practice and people', 7], ['Day 3', 'Incidents and risk', 7]];
  return (
    <svg viewBox="0 0 400 200" role="img" aria-label="Diagram: a three-day course with one module a day, of five, seven and seven lessons">
      {days.map(([d, t, n], i) => (
        <g key={d}>
          <text className="cv-rise" style={{ ...HEAD, '--d': `${i * 0.14}s` }} x="22" y={40 + i * 50}>{d}</text>
          <text className="cv-rise" style={{ ...TXT, '--d': `${i * 0.14}s` }} x="72" y={40 + i * 50}>{t}</text>
          {Array.from({ length: n }).map((_, k) => <rect key={k} className="cv-fill" style={{ '--d': `${0.4 + i * 0.14 + k * 0.06}s` }} x={22 + k * 38} y={50 + i * 50} width="28" height="14" rx="4" />)}
        </g>
      ))}
      <text x="22" y="190" style={TXT}>Readings, scenarios and knowledge checks</text>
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
const OTHER_MARK = {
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

const CASES = [
  {
    sector: 'Cyber range and training provider', Visual: HybridVisual, courses: ['Network+', 'Security+', 'CySA+', 'Cloud+', 'Project+'],
    title: 'A hybrid CompTIA programme built on a cyber range',
    problem: 'A cyber range company and a regional training provider wanted to offer CompTIA certifications to adult learners studying around their jobs, on the range company\'s own platform.',
    done: 'Course content for Network+, Security+, CySA+, Cloud+ and Project+ built on the platform, and a hybrid model designed around it: self-paced modules and labs, with a two-hour live evening session every week across an 18-week course. Cohorts are capped at 15 and staggered through the week, so a learner who misses a session can join another cohort\'s. Our instructors have taught twelve cohorts.',
    tags: ['Hybrid delivery', 'Course build', '12 cohorts'],
  },
  {
    sector: 'Talent academy provider', Visual: CurriculumVisual, courses: ['CCST IT Support', 'CCST Networking', 'CCNA'],
    title: 'A 12-week academy curriculum for new network support engineers',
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
    sector: 'Training provider', Visual: AuthoredVisual,
    title: 'A three-day security fundamentals course, written, built and taught',
    problem: 'A training provider adding cyber security to its programmes needed an instructor-led fundamentals course, with the material behind it online under the provider\'s own name.',
    done: 'We wrote the course as three days: foundations and the threat landscape, best practices and the human factor, then incident response and risk culture. Its nineteen lessons of readings, scenarios and knowledge checks are built on our learning platform, where the provider\'s learners sign in to a space that carries the provider\'s name and shows only their course and their progress. Our instructor then taught it.',
    tags: ['Course authoring', 'Instructor-led', 'Three days, 19 lessons'],
  },
  {
    sector: 'Accelerated training company', Visual: AcceleratedVisual, courses: ['Security+', 'CySA+', 'SecurityX', 'CISM', 'CRISC', 'AAISM'],
    title: 'Accelerated ISACA and CompTIA courses across the UK and Europe',
    problem: 'An accelerated-learning training company needed accredited instructors for its ISACA and CompTIA certification courses, including a new certification in AI security management.',
    done: 'CISM, CRISC and AAISM for ISACA, and Security+, CySA+ and SecurityX for CompTIA, taught in the classroom and online. The ISACA courses run in the UK, Germany and the Benelux. We also wrote the scheme of work and lesson plan for the two-day AAISM course, and teach it. Delegates gave our 2026 courses a Net Promoter Score of +45.',
    tags: ['Instructor-led', 'ISACA and CompTIA', 'NPS +45 in 2026'],
  },
  {
    sector: 'Online training provider', Visual: LiveVisual, courses: ['A+', 'Network+', 'Security+', 'PenTest+'],
    title: 'Live evening classes for self-paced learners',
    problem: 'An online training provider\'s learners were studying CompTIA certifications at their own pace. The provider wanted them to have live time with an instructor as well.',
    done: 'A live online classroom run on weekday evenings: each course taught as a series of sessions that follow the exam domains, with recordings for anyone who missed one. Delivered for A+, Network+, Security+ and PenTest+ between 2021 and 2023.',
    tags: ['Live online', 'Evening classes', 'Four CompTIA courses'],
  },
  {
    sector: 'Certification body', Visual: ReviewVisual,
    title: 'Lab review for official certification courseware',
    problem: 'A certification body was releasing new official learning content for an analyst-level security certification, and needed its hands-on labs checked by a practitioner before publication.',
    done: 'An independent technical review of the labs: each lab worked through in two review passes, its answer key checked, and a report returned to the authors.',
    tags: ['Courseware', 'Lab review', 'Key checking'],
  },
  {
    // The one card that is not Provant's own client work, and it says so. Source: Gaz's CV (Nov 2026
    // and Jun 2026 versions): "launching cyber practitioner and leadership courses; directed the ...
    // CompTIA Academy and ISACA-aligned training programs". The CV has nothing on skills mapping, so
    // the card does not claim it. The organisation is not named.
    sector: 'Defence organisation', Visual: AcademyVisual, courses: ['Security+', 'CySA+', 'CISM'], own: false,
    title: 'An in-house certification academy for a defence workforce',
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
          <article key={c.title} className="case" aria-label={`${i + 1} of ${CASES.length}: ${c.title}`}>
            <div className="case-vis case-vis-fill"><Courses list={c.courses} /><c.Visual /></div>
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
