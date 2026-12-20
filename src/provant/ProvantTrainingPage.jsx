import React, { useRef, useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { hybridModules, selfStudyModules, instructorLedModules, certNexusCourses } from './trainingData';
import ProvantFooter from './ProvantFooter';
import useProvantPage from './useProvantPage';
import { Band, Tick, DISPLAY, WRAP, H2, LINK, BTN_BRIGHT, useSeen, useStepper } from './parts';
import { LayerStage, BackCard, FrontChip, useRevealAll } from './homeV2';
import { ExamLogo, PartnerBadges } from './Logos';
import './provant.css';

// One training page in place of the five legacy ones. The reader picks a
// format once and every course list below follows it.
const FORMATS = [
  { key: 'self-study', label: 'Self-study', blurb: 'Study at your own pace with CompTIA CertMaster, the official eBook, practice labs and an exam voucher.', comptia: selfStudyModules, source: 'self_study_page_cta' },
  { key: 'instructor-led', label: 'Instructor-led', blurb: 'Learn directly from industry practitioners in structured, interactive live sessions, with Q&A throughout.', comptia: instructorLedModules, source: 'instructor_led_page_cta' },
  { key: 'hybrid', label: 'Hybrid', blurb: 'Self-paced study combined with weekly live instructor sessions and a dedicated tutor to keep you on track.', comptia: hybridModules, source: 'hybrid_page_cta' },
];
const FRAMEWORKS = [['DoD 8140', 'US Department of Defense directive'], ['SFIA', 'Skills Framework for the Information Age'], ['UK Cyber Security Council', 'Skills and competency framework'], ['CompTIA Authorised', 'Official partner programme']];

function CourseRow({ course, dark }) {
  const rule = dark ? '#2B3D5C' : '#C5D0DE';
  const soft = dark ? '#C9D3E2' : '#33425C';
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px 32px', alignItems: 'center', borderTop: `1px solid ${rule}`, padding: '22px 0' }}>
      <div style={{ flex: '1 1 280px', minWidth: 0, display: 'flex', alignItems: 'center', gap: '16px' }}>
        <ExamLogo name={course.name} size={52} />
        <div style={{ minWidth: 0 }}>
          <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: '24px', lineHeight: 1.15, letterSpacing: '-0.015em' }}>{course.name}</div>
          {course.price && <div style={{ color: soft, paddingTop: '4px' }}>{course.price.replace('£1200', '£1,200')}</div>}
        </div>
      </div>
      <div style={{ flex: '1.4 1 320px', minWidth: 0, color: soft, fontSize: '17px' }}>{course.features.join(' · ')}</div>
      <Link to={`/contact?source=${course.ctaSource}`} style={{ ...LINK, color: dark ? '#FFFFFF' : '#0B1D3A', padding: '9px 0' }}>Enquire</Link>
    </div>
  );
}

export default function ProvantTrainingPage() {
  useProvantPage();
  useRevealAll();
  const [fmt, setFmt] = useState('instructor-led');
  const format = FORMATS.find((f) => f.key === fmt);
  const nexus = certNexusCourses.filter((c) => c.delivery === fmt);
  const sample = format.comptia[0].features;
  const cardRef = useRef(null);
  const seen = useSeen(cardRef);
  const ticks = useStepper(seen, sample.length, 380, 500);

  const tabs = (dark) => (
    <div role="tablist" aria-label="Training format" style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
      {FORMATS.map((f) => {
        const on = f.key === fmt;
        const edge = dark ? '#8FA1BD' : '#0B1D3A';
        return (
          <button key={f.key} type="button" role="tab" aria-selected={on} onClick={() => setFmt(f.key)}
            style={{ minHeight: '48px', padding: '0 20px', borderRadius: '8px', cursor: 'pointer', fontFamily: DISPLAY, fontWeight: 800, fontSize: '18px', border: `1px solid ${on ? (dark ? '#35C3DE' : '#0B1D3A') : edge}`, background: on ? (dark ? '#35C3DE' : '#0B1D3A') : 'transparent', color: on ? (dark ? '#0B1D3A' : '#FFFFFF') : (dark ? '#FFFFFF' : '#0B1D3A') }}>
            {f.label}
          </button>
        );
      })}
    </div>
  );

  return (
    <div className="pv" style={{ background: '#F1F5F9', color: '#0B1D3A', fontFamily: "'Red Hat Text', system-ui, sans-serif", fontSize: '18px', lineHeight: 1.5 }}>
      <Helmet>
        <title>Certification training: CompTIA and CertNexus | Provant</title>
        <meta name="description" content="Industry-recognised CompTIA and CertNexus certifications from an authorised partner. Study independently, with an instructor, or a blend of both." />
      </Helmet>
      <Band id="tf-training">
        <div style={{ ...WRAP, position: 'relative', display: 'flex', flexWrap: 'wrap', gap: '44px 56px', alignItems: 'center', paddingTop: '56px', paddingBottom: '72px' }}>
          <div style={{ flex: '1 1 480px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: '26px', alignItems: 'flex-start' }}>
            <div style={{ fontWeight: 700, fontSize: '16px', color: '#35C3DE' }}>Training</div>
            <h1 style={{ margin: 0, fontFamily: DISPLAY, fontWeight: 900, lineHeight: 0.96, letterSpacing: '-0.04em', fontSize: 'clamp(46px, 6vw, 84px)' }}>Certification training, three ways.</h1>
            <p style={{ margin: 0, fontSize: '21px', lineHeight: 1.45, color: '#D5DEEB', maxWidth: '540px' }}>Industry-recognised certifications from a CompTIA and CertNexus authorised partner. Study independently, with an instructor, or a blend of both.</p>
            {tabs(true)}
            <Link to={`/contact?source=${format.source}`} style={BTN_BRIGHT}>Enquire about a course</Link>
            <PartnerBadges h={56} only={[0, 1]} />
          </div>
          <div ref={cardRef} style={{ flex: '1 1 420px', minWidth: 0 }}>
            <LayerStage back={<BackCard label={`CompTIA, ${format.label.toLowerCase()}`} items={format.comptia.slice(0, 3).map((c) => c.name.replace('CompTIA ', '').replace(/ \(.*\)/, ''))} />} front={<FrontChip small="Authorised partner">CompTIA and CertNexus</FrontChip>}>
            <div style={{ background: '#061122', border: '1px solid #2B3D5C', borderRadius: '10px', overflow: 'hidden' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', padding: '16px 22px', borderBottom: '1px solid #2B3D5C', fontSize: '15px' }}>
                <div style={{ fontWeight: 700 }}>{format.label}: what you get</div>
                <div style={{ color: '#B8C4D6' }}>{format.comptia[0].name}</div>
              </div>
              <div style={{ padding: '6px 22px 10px' }}>
                {sample.map((line, i) => (
                  <div key={`${fmt}-${line}`} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', minHeight: '56px', borderTop: '1px solid #16305A' }}>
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

      <section style={{ background: '#F1F5F9' }}>
        <div style={{ ...WRAP, paddingTop: '88px', paddingBottom: '88px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '36px 56px', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ flex: '1.2 1 420px', minWidth: 0 }}>
              <h2 style={{ ...H2, fontSize: 'clamp(40px, 5.6vw, 76px)', maxWidth: '860px' }}>CompTIA, {format.label.toLowerCase()}.</h2>
              <p style={{ margin: 0, padding: '22px 0 28px', color: '#33425C', maxWidth: '640px' }}>{format.blurb}</p>
              {tabs(false)}
            </div>
            {/* Stock image from Unsplash (free licence), tinted navy: photo-1776512377708-6b4eb702505e by maks_d. */}
            <div style={{ flex: '1 1 320px', minWidth: 0, maxWidth: '460px' }}><div className="sq"><div className="ph tr-photo"><img src="/provant/photos/training.jpg" alt="" width="1200" height="640" loading="lazy" /></div></div></div>
          </div>
          <div key={fmt} className="sq-on-load" style={{ borderBottom: '1px solid #C5D0DE', marginTop: '36px' }}>
            {format.comptia.map((c) => <CourseRow key={c.ctaSource} course={c} />)}
          </div>
        </div>
      </section>

      <section style={{ background: '#0B1D3A', color: '#FFFFFF', position: 'relative', overflow: 'hidden' }}>
        <Tick h={380} color="#16305A" style={{ position: 'absolute', right: '-50px', bottom: '-70px' }} />
        <div style={{ ...WRAP, position: 'relative', paddingTop: '88px', paddingBottom: '96px' }}>
          <h2 style={{ ...H2, fontSize: 'clamp(38px, 4.6vw, 62px)', maxWidth: '760px' }}>CertNexus, {format.label.toLowerCase()}.</h2>
          <p style={{ margin: 0, padding: '20px 0 36px', color: '#D5DEEB', maxWidth: '600px' }}>Official CertNexus certifications in cybersecurity response and end-user security awareness.</p>
          <div key={fmt} className="sq-on-load" style={{ borderBottom: '1px solid #2B3D5C' }}>
            {nexus.map((c) => <CourseRow key={c.ctaSource} course={c} dark />)}
          </div>
        </div>
      </section>

      <section style={{ background: '#FFFFFF' }}>
        <div style={{ ...WRAP, display: 'flex', flexWrap: 'wrap', gap: '36px 64px', paddingTop: '88px', paddingBottom: '88px' }}>
          <div style={{ flex: '1 1 340px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: '20px', alignItems: 'flex-start' }}>
            <h2 style={{ ...H2, fontSize: 'clamp(36px, 4.6vw, 60px)' }}>Mapped to the frameworks employers use.</h2>
            <p style={{ margin: 0, color: '#33425C', maxWidth: '440px' }}>Roles and courses can be mapped to UK Cyber Security Council job roles.</p>
            <Link to="/learn" style={{ ...LINK, color: '#0B1D3A' }}>Preparing on your own? See Provant Learn</Link>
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
      <ProvantFooter />
    </div>
  );
}
