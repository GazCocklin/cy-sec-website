import React, { useRef, useState } from 'react';
import Seo from './Seo';
import { Link } from 'react-router-dom';
import { hybridModules, instructorLedModules, certNexusCourses } from './trainingData';
import ProvantFooter from './ProvantFooter';
import useProvantPage from './useProvantPage';
import { Band, Tick, DISPLAY, WRAP, H2, LINK, BTN_BRIGHT, useSeen, useStepper } from './parts';
import { LayerStage, BackCard, FrontChip, useRevealAll } from './homeV2';
import { ExamLogo, PartnerBadges } from './Logos';
import TrainingCases from './TrainingCases';
import './provant.css';

// The Training page, rebuilt on 22 Dec 2026 at Gaz's request. It was a course catalogue ("Certification
// training, three ways") with the case studies two-thirds of the way down. The case studies show what
// the business does: design, build and teach programmes for organisations and other training
// providers. So the page now leads with that, puts the case studies straight under the hero, and
// keeps the courses as one compact wall of marks.
//
// Also decided on 22 Dec 2026: no prices on this page; the self-study format is gone from here,
// because studying alone is what Provant Learn sells, and the page links there instead.
//
// Every figure in the hero is one Gaz confirmed: 1,000+ people trained (already on the homepage),
// twelve cohorts on the hybrid programme, and a 2026 delegate Net Promoter Score of +45.
const FORMATS = [
  { key: 'instructor-led', label: 'Instructor-led', blurb: 'Structured live sessions with a practitioner, in the classroom or online, with questions throughout.', comptia: instructorLedModules },
  { key: 'hybrid', label: 'Hybrid', blurb: 'Self-paced study with a live instructor session every week and a tutor who keeps each learner on track.', comptia: hybridModules },
];
const FRAMEWORKS = [['DoD 8140', 'US Department of Defense directive'], ['SFIA', 'Skills Framework for the Information Age'], ['UK Cyber Security Council', 'Skills and competency framework'], ['CompTIA Authorised', 'Official partner programme']];
const STATS = [['1,000+', 'people trained'], ['12', 'cohorts on one hybrid programme'], ['+45', 'delegate NPS in 2026']];
const PROGRAMME = ['Training needs and curriculum', 'Course content built on your platform', 'An instructor for every live session', 'Progress tracked for each cohort'];

// What we do, each with the case study that shows it. The claims repeat what the case studies say.
const SERVICES = [
  { verb: 'Design it', text: 'We work out what your people need to be able to do, then write the curriculum to get them there.', points: ['Training needs analysis', 'Week-by-week curricula', 'Learning outcomes mapped to exams', 'Schemes of work and lesson plans'], seen: 'A 12-week academy curriculum' },
  { verb: 'Build it', text: 'We turn the curriculum into a course your learners can open, on your platform or ours.', points: ['Course content and labs', 'Self-paced modules', 'Built on your own platform', 'Courseware and lab review'], seen: 'A hybrid CompTIA programme built on a cyber range' },
  { verb: 'Teach it', text: 'Our instructors teach it, in a classroom, live online, or as the weekly session in a hybrid course.', points: ['Accredited instructors', 'Classroom and live online', 'Evening cohorts for people in work', 'UK and Europe'], seen: 'Accelerated ISACA and CompTIA courses' },
];

const short = (name) => name.replace('CompTIA ', '').replace('CyberSec First Responder - Advanced', 'CFR Advanced').replace(/ \(.*\)/, '');

// One course on the wall: its mark, its name, what the chosen format includes, and a way to ask.
function CourseTile({ course }) {
  return (
    <div className="ct">
      <div className="ct-mark"><ExamLogo name={course.name} size={course.name.startsWith('CompTIA') ? 64 : 50} /></div>
      <div style={{ minWidth: 0, flex: 1, display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'flex-start' }}>
        <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: '21px', lineHeight: 1.15, letterSpacing: '-0.015em' }}>{short(course.name)}</div>
        <div style={{ color: '#C9D3E2', fontSize: '16px' }}>{course.features.join(' · ')}</div>
        <Link to={`/contact?source=${course.ctaSource}`} style={{ ...LINK, color: '#FFFFFF', padding: '6px 0 0', marginTop: 'auto' }}>Enquire</Link>
      </div>
    </div>
  );
}

export default function ProvantTrainingPage() {
  useProvantPage();
  useRevealAll();
  const [fmt, setFmt] = useState('instructor-led');
  const format = FORMATS.find((f) => f.key === fmt);
  const nexus = certNexusCourses.filter((c) => c.delivery === fmt);
  const cardRef = useRef(null);
  const seen = useSeen(cardRef);
  const ticks = useStepper(seen, PROGRAMME.length, 380, 500);

  return (
    <div className="pv" style={{ background: '#F1F5F9', color: '#0B1D3A', fontFamily: "'Red Hat Text', system-ui, sans-serif", fontSize: '18px', lineHeight: 1.5 }}>
      <Seo title="Training programmes designed, built and taught | Provant" description="Provant designs, builds and teaches cyber security training programmes for organisations and training providers. Authorised CompTIA and CertNexus partner." path="/training" />
      <Band id="tf-training">
        <div style={{ ...WRAP, position: 'relative', display: 'flex', flexWrap: 'wrap', gap: '44px 56px', alignItems: 'center', paddingTop: '56px', paddingBottom: '72px' }}>
          <div style={{ flex: '1 1 480px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: '26px', alignItems: 'flex-start' }}>
            <div style={{ fontWeight: 700, fontSize: '16px', color: '#35C3DE' }}>Training</div>
            <h1 style={{ margin: 0, fontFamily: DISPLAY, fontWeight: 900, lineHeight: 0.96, letterSpacing: '-0.04em', fontSize: 'clamp(44px, 5.6vw, 80px)' }}>Training programmes, designed, built and taught.</h1>
            <p style={{ margin: 0, fontSize: '21px', lineHeight: 1.45, color: '#D5DEEB', maxWidth: '540px' }}>For organisations and training providers. We write the curriculum, build the course and teach it, as an authorised CompTIA and CertNexus partner.</p>
            <div style={{ display: 'flex', gap: '12px 28px', flexWrap: 'wrap', alignItems: 'center' }}>
              <Link to="/contact?source=training_programme" style={BTN_BRIGHT}>Talk to us about a programme</Link>
              <a href="#case-studies" style={{ ...LINK, color: '#FFFFFF' }}>See the work</a>
            </div>
            <div className="hv-stats">
              {STATS.map(([big, small]) => (
                <div key={small}>
                  <div style={{ fontFamily: DISPLAY, fontWeight: 900, fontSize: '32px', lineHeight: 1, letterSpacing: '-0.03em' }}>{big}</div>
                  <div style={{ fontSize: '15px', color: '#B8C4D6', marginTop: '6px', maxWidth: '150px' }}>{small}</div>
                </div>
              ))}
            </div>
            <PartnerBadges h={56} only={[0, 1]} />
          </div>
          <div ref={cardRef} style={{ flex: '1 1 420px', minWidth: 0 }}>
            <LayerStage back={<BackCard label="Courses we teach" items={['CompTIA', 'CertNexus']} />} front={<FrontChip small="Authorised partner">CompTIA and CertNexus</FrontChip>}>
              <div style={{ background: '#061122', border: '1px solid #2B3D5C', borderRadius: '10px', overflow: 'hidden' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', padding: '16px 22px', borderBottom: '1px solid #2B3D5C', fontSize: '15px' }}>
                  <div style={{ fontWeight: 700 }}>A programme, end to end</div>
                  <div style={{ color: '#B8C4D6' }}>Design · Build · Teach</div>
                </div>
                <div style={{ padding: '6px 22px 10px' }}>
                  {PROGRAMME.map((line, i) => (
                    <div key={line} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', minHeight: '56px', borderTop: '1px solid #16305A' }}>
                      <div style={{ fontWeight: 500, color: i < ticks ? '#FFFFFF' : '#8FA1BD', transition: 'color .3s' }}>{line}</div>
                      <div style={{ flex: 'none', width: '26px', height: '26px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{i < ticks && <Tick className="tk" h={22} color="#35C3DE" />}</div>
                    </div>
                  ))}
                </div>
              </div>
            </LayerStage>
          </div>
        </div>
      </Band>

      <TrainingCases />

      <section id="what-we-do" style={{ background: '#FFFFFF' }}>
        <div style={{ ...WRAP, paddingTop: '88px', paddingBottom: '88px' }}>
          <h2 style={{ ...H2, fontSize: 'clamp(40px, 5.6vw, 76px)', maxWidth: '900px' }}>Design it. Build it. Teach it.</h2>
          <p style={{ margin: 0, padding: '22px 0 40px', color: '#33425C', maxWidth: '620px' }}>Take all three, or the one you are missing. Some clients hand us a blank page; others have the platform and need the course, or have the course and need the instructors.</p>
          <div className="sv sq">
            {SERVICES.map((s, i) => (
              <div key={s.verb} className="sv-col">
                <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: '12px' }}>
                  <h3 style={{ margin: 0, fontFamily: DISPLAY, fontWeight: 900, fontSize: '34px', lineHeight: 1.05, letterSpacing: '-0.03em' }}>{s.verb}</h3>
                  <div aria-hidden="true" style={{ fontFamily: DISPLAY, fontWeight: 900, fontSize: '15px', color: '#8FA1BD', fontVariantNumeric: 'tabular-nums' }}>0{i + 1}</div>
                </div>
                <p style={{ margin: '14px 0 20px', color: '#33425C' }}>{s.text}</p>
                <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                  {s.points.map((p) => <li key={p} style={{ display: 'flex', gap: '12px', alignItems: 'center', borderTop: '1px solid #C5D0DE', padding: '12px 0', fontWeight: 500 }}><Tick h={14} color="#0891B2" style={{ flex: 'none' }} />{p}</li>)}
                </ul>
                <a href="#case-studies" className="sv-seen"><span style={{ color: '#0E7490', fontWeight: 700, fontSize: '13px', display: 'block', paddingBottom: '2px' }}>Case study</span>{s.seen}</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="courses" style={{ background: '#0B1D3A', color: '#FFFFFF', position: 'relative', overflow: 'hidden' }}>
        {/* Stock image from Unsplash (free licence), lightly graded: photo-1776512377708-6b4eb702505e by maks_d. */}
        <div className="pf pf-r pf-top" aria-hidden="true"><img src="/provant/photos/field-room.webp" alt="" width="2400" height="1056" loading="lazy" decoding="async" /></div>
        <div style={{ ...WRAP, position: 'relative', paddingTop: '88px', paddingBottom: '96px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px 56px', alignItems: 'flex-end', justifyContent: 'space-between' }}>
            <div style={{ flex: '1.2 1 420px', minWidth: 0 }}>
              <h2 style={{ ...H2, fontSize: 'clamp(40px, 5.6vw, 76px)' }}>Courses we teach.</h2>
              <p style={{ margin: 0, padding: '20px 0 0', color: '#D5DEEB', maxWidth: '560px' }}>{format.blurb}</p>
            </div>
            <div role="tablist" aria-label="Training format" style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {FORMATS.map((f) => {
                const on = f.key === fmt;
                return (
                  <button key={f.key} type="button" role="tab" aria-selected={on} onClick={() => setFmt(f.key)}
                    style={{ minHeight: '48px', padding: '0 20px', borderRadius: '8px', cursor: 'pointer', fontFamily: DISPLAY, fontWeight: 800, fontSize: '18px', border: `1px solid ${on ? '#35C3DE' : '#8FA1BD'}`, background: on ? '#35C3DE' : 'transparent', color: on ? '#0B1D3A' : '#FFFFFF' }}>
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>
          <div key={fmt} className="sq-on-load">
            <div className="ct-group">CompTIA</div>
            <div className="ct-grid">{format.comptia.map((c) => <CourseTile key={c.ctaSource} course={c} />)}</div>
            <div className="ct-group">CertNexus</div>
            <div className="ct-grid ct-grid-3">{nexus.map((c) => <CourseTile key={c.ctaSource} course={c} />)}</div>
          </div>
          <div className="ct-more">
            <div style={{ flex: '1 1 380px', minWidth: 0 }}>
              <h3 style={{ margin: 0, fontFamily: DISPLAY, fontWeight: 900, fontSize: '30px', lineHeight: 1.1, letterSpacing: '-0.025em' }}>Need a course that is not listed?</h3>
              <p style={{ margin: '10px 0 0', color: '#D5DEEB', maxWidth: '560px' }}>We add courses as clients ask for them. Tell us the certification, the number of people and when you need it.</p>
            </div>
            <Link to="/contact?source=training_course_request" style={BTN_BRIGHT}>Tell us what you need</Link>
          </div>
          <p style={{ margin: '28px 0 0', color: '#C9D3E2' }}>Studying on your own? That is <Link to="/learn" style={{ color: '#FFFFFF', fontWeight: 700 }}>Provant Learn</Link>: labs, an exam engine and a projected score.</p>
        </div>
      </section>

      <section style={{ background: '#FFFFFF' }}>
        <div style={{ ...WRAP, display: 'flex', flexWrap: 'wrap', gap: '36px 64px', paddingTop: '88px', paddingBottom: '88px' }}>
          <div style={{ flex: '1 1 340px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: '20px', alignItems: 'flex-start' }}>
            <h2 style={{ ...H2, fontSize: 'clamp(36px, 4.6vw, 60px)' }}>Mapped to the frameworks employers use.</h2>
            <p style={{ margin: 0, color: '#33425C', maxWidth: '440px' }}>Roles and courses can be mapped to UK Cyber Security Council job roles.</p>
          </div>
          <div className="sq" style={{ flex: '1.4 1 420px', minWidth: 0, borderBottom: '1px solid #C5D0DE' }}>
            {FRAMEWORKS.map(([a, b]) => (
              <div key={a} style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 32px', borderTop: '1px solid #C5D0DE', padding: '18px 0' }}>
                <div style={{ flex: '0 0 250px', fontFamily: DISPLAY, fontWeight: 800, fontSize: '20px' }}>{a}</div>
                <div style={{ flex: '1 1 240px', minWidth: 0, color: '#33425C' }}>{b}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: '#0B1D3A', color: '#FFFFFF', position: 'relative', overflow: 'hidden', borderBottom: '1px solid #2B3D5C' }}>
        <Tick h={300} color="#16305A" style={{ position: 'absolute', left: '-40px', bottom: '-70px' }} />
        <div style={{ ...WRAP, position: 'relative', display: 'flex', flexWrap: 'wrap', gap: '28px 56px', alignItems: 'center', justifyContent: 'space-between', paddingTop: '80px', paddingBottom: '80px' }}>
          <h2 style={{ ...H2, fontSize: 'clamp(36px, 4.6vw, 60px)', flex: '1 1 420px', minWidth: 0 }}>Tell us who you need to train.</h2>
          <Link to="/contact?source=training_programme" style={BTN_BRIGHT}>Talk to us about a programme</Link>
        </div>
      </section>
      <ProvantFooter />
    </div>
  );
}
