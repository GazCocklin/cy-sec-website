import React, { useEffect, useRef, useState } from 'react';
import { formatPrice } from '@/lib/catalogue';
import { ProvantBuy, Tick, DISPLAY, WRAP, H2, useSeen } from './parts';
import { prefersStill } from './useProvantPage';

// The mock exam block on a cert page (Gaz, Growth chat, 31-Dec-2026: "much more visual").
// The picture is the sitting itself: one clock, five labs, then the questions, then the
// score. Every figure comes from EXAM_FORMAT, so the drawing cannot disagree with the copy.
// The two screens are captures of a real Network+ mock taken on 31-Dec-2026. The score card
// is drawn here, not captured, and says it is a sample.

const num = (v) => Number(v).toLocaleString('en-GB');
const clock = (s) => `${Math.floor(s / 3600)}:${String(Math.floor((s % 3600) / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

// Counts down a few seconds once the block is on screen, then holds, as the real clock
// does in the first moments of a sitting. The first paint is the full time, so it
// matches the prerendered page.
function useClock(run, minutes) {
  const full = minutes * 60;
  const [left, setLeft] = useState(full);
  useEffect(() => {
    if (!run || prefersStill()) return undefined;
    const timer = setInterval(() => setLeft((v) => (v > full - 599 ? v - 1 : v)), 1000);
    return () => clearInterval(timer);
  }, [run, full]);
  return left;
}

function Step({ n, title, children }) {
  return (
    <div className="mx-step">
      <span className="mx-n" aria-hidden="true">{n}</span>
      <div>
        <h3 className="mx-h3">{title}</h3>
        <p className="mx-p">{children}</p>
      </div>
    </div>
  );
}

export default function MockExamBlock({ cert, content, mock }) {
  const ref = useRef(null);
  const seen = useSeen(ref, 0.25);
  const left = useClock(seen, mock.minutes);
  const total = mock.labs + mock.mcqs;
  const isNet = cert.key === 'netplus';
  const sample = mock.sample;
  const pct = (score) => `${((score - 100) / 800) * 100}%`;
  const weakest = [...mock.domains].sort((a, b) => a.got - b.got).slice(0, 3);

  return (
    <section id="mock-exam" style={{ background: '#FFFFFF' }}>
      <div ref={ref} style={{ ...WRAP, paddingTop: '88px', paddingBottom: '88px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px 64px', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <h2 style={{ ...H2, fontSize: 'clamp(40px, 5.6vw, 76px)', flex: '1 1 520px', maxWidth: '760px' }}>A full mock exam, in the exam&#39;s own format.</h2>
          <div style={{ flex: '0 1 330px', display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'flex-start' }}>
            <p style={{ margin: 0, color: '#33425C' }}>Every mock pulls a different set from {num(content.mcqExam)} exam-only questions and {num(content.pbqExam)} exam-only labs.</p>
            <ProvantBuy productKey={cert.exam.key} tone="dark">{`Add the Exam Engine: ${formatPrice(cert.exam.price)}`}</ProvantBuy>
          </div>
        </div>

        {/* The sitting, drawn: one clock, five labs, then the questions, then the pass mark. */}
        <div className="mx-bar" role="img" aria-label={`One clock of ${mock.minutes} minutes: ${mock.labs} labs first, then ${mock.mcqs} multiple-choice questions. ${mock.pass} out of 900 to pass.`}>
          <div className="mx-clock" aria-hidden="true">
            <div className="mx-lab">Time left</div>
            <div className="mx-time">{clock(left)}</div>
          </div>
          <div className="mx-track" aria-hidden="true">
            <div className="mx-seg mx-seg-labs">
              <div className="mx-lab"><b>{mock.labs} labs</b> first</div>
              <div className="mx-cells">{Array.from({ length: mock.labs }, (_, i) => <i key={i} className={seen ? 'on' : ''} style={{ transitionDelay: `${i * 90}ms` }} />)}</div>
            </div>
            <div className="mx-seg mx-seg-qs">
              <div className="mx-lab">then <b>{mock.mcqs} questions</b></div>
              <div className="mx-cells mx-ticks">{Array.from({ length: mock.mcqs }, (_, i) => <i key={i} className={seen ? 'on' : ''} style={{ transitionDelay: `${450 + i * 12}ms` }} />)}</div>
            </div>
          </div>
          <div className="mx-pass" aria-hidden="true">
            <div className="mx-lab">To pass</div>
            <div className="mx-time" style={{ color: '#35C3DE' }}>{mock.pass}<span>/ 900</span></div>
          </div>
        </div>

        <div className="mx-grid">
          <div className="mx-col">
            <Step n="1" title={`${mock.labs} labs open the exam`}>Each is a simulated console with a fault to find. No hints, and the clock is already running.</Step>
            <div className="shot mx-shot"><img src="/screenshots/learn-mock-lab-netplus.jpg" width="960" height="720" loading="lazy" alt="A Network+ mock exam in progress: the clock reads 1:29:40 at lab 2 of 5, with a network diagram and a transceiver console to investigate" /></div>
            {!isNet && <p className="mx-note">Screens from a Network+ mock. The {cert.short} mock runs the same way.</p>}
          </div>
          <div className="mx-col">
            <Step n="2" title={`Then ${mock.mcqs} questions`}>Drawn in the proportions CompTIA publishes for {cert.code}, and different every time.</Step>
            <div className="shot mx-shot"><img src="/screenshots/learn-mock-question-netplus.jpg" width="840" height="428" loading="lazy" alt="A multiple-choice question in the same mock, with the clock still running at 1:29:16" /></div>
            <div className="mx-dom" role="img" aria-label={`Share of questions by domain: ${mock.domains.map((d) => `${d.name} ${d.share}%`).join(', ')}`}>
              <div className="mx-dombar" aria-hidden="true">{mock.domains.map((d, i) => <span key={d.name} style={{ flex: d.share, opacity: 1 - i * 0.16 }}>{d.share}%</span>)}</div>
              <ol className="mx-domlist" aria-hidden="true">{mock.domains.map((d) => <li key={d.name}>{d.name}</li>)}</ol>
            </div>

          </div>
        </div>

        <div className="mx-three">
          <Step n="3" title="A score out of 900">By domain, with a lab or a drill for each of your three weakest.</Step>
          <div className="mx-score" role="img" aria-label={`Sample report: a score of ${sample} out of 900, ${mock.pass - sample} short of the ${mock.pass} pass mark, with the three weakest domains listed`}>
            <div aria-hidden="true">
              <div className="mx-lab">Sample report</div>
              <div className="mx-big">{sample}<span>/ 900</span></div>
              <div className="mx-scale"><i style={{ width: seen ? pct(sample) : '0%' }} /><b style={{ left: pct(mock.pass) }}><em>{mock.pass} to pass</em></b></div>
            </div>
            <div aria-hidden="true">
              <div className="mx-short">{mock.pass - sample} short. Fix these first:</div>
              {weakest.map((d) => (
                <div key={d.name} className="mx-weak"><Tick h={12} color="#35C3DE" /><span>{d.name}</span><span>{d.got}%</span></div>
              ))}
            </div>
          </div>
        </div>

        <p style={{ margin: 0, paddingTop: '40px', fontSize: '15px', color: '#33425C', maxWidth: '760px' }}>The format follows what CompTIA publishes for {cert.code}. The score is our estimate, to within about 50 points, because CompTIA does not publish how it scores. Provant Learn mock exams are independently written and are not official CompTIA exam content.</p>
      </div>
    </section>
  );
}
