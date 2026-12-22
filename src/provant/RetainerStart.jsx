// "How a retainer starts" on the Consultancy page: a three-part scene in the manner of the
// homepage explainer (cards arrive in sequence, dashed lines flow between them). It is laid
// out in normal flow so it stacks on phones without a second version.
// The baseline figures and the month notes are illustrative. Wording is a draft for Gaz.
import React, { useEffect, useRef, useState } from 'react';
import { prefersStill } from './useProvantPage';

const TICK = 'M224 0 -2 -529H174L305 -205L522.1203703703704 -742.0H698.9981096408318L382 0Z';
const LAST = 13;
// Pause before each step, in milliseconds.
const WAITS = [300, 500, 900, 500, 450, 380, 380, 380, 500, 420, 320, 320, 420, 500];
// Baseline bars: where the organisation is now (w) and where the plan takes it (t), as a share of the track.
const BARS = [['Govern', 46, 78], ['Identify', 62, 82], ['Protect', 54, 86], ['Detect', 34, 72], ['Respond', 42, 80], ['Recover', 28, 66]];
const SCOPE = [['Level', 'Lead or Embedded'], ['Days a month', 'Set to your organisation'], ['Price', 'On enquiry']];
const MONTHS = [['Month 1', 'Plan agreed'], ['Month 2', 'Work under way'], ['Month 3', 'Progress reported']];

function Flow({ n }) {
  return (
    <div className={`vx-l vx-l${n}`} aria-hidden="true">
      <svg className="h" viewBox="0 0 84 4" preserveAspectRatio="none"><path d="M0 2H84" fill="none" stroke="#35C3DE" strokeWidth="2" strokeDasharray="6 8"></path></svg>
      <svg className="v" viewBox="0 0 4 44" preserveAspectRatio="none"><path d="M2 0V44" fill="none" stroke="#35C3DE" strokeWidth="2" strokeDasharray="6 8"></path></svg>
    </div>
  );
}

export default function RetainerStart() {
  const ref = useRef(null);
  const [t, setT] = useState(LAST);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersStill() || !('IntersectionObserver' in window)) return undefined;
    let timer = null;
    let played = false;
    setT(-1);
    const play = () => {
      let step = -1;
      const go = () => {
        if (step >= LAST) return;
        step += 1;
        setT(step);
        timer = setTimeout(go, WAITS[step + 1] || 400);
      };
      timer = setTimeout(go, WAITS[0]);
    };
    const io = new IntersectionObserver((entries) => {
      if (entries.some((en) => en.isIntersecting) && !played) { played = true; play(); }
    }, { threshold: 0.2 });
    io.observe(el);
    return () => { clearTimeout(timer); io.disconnect(); };
  }, []);
  let cls = 'vx';
  for (let i = 0; i <= t; i += 1) cls += ` on-${i}`;

  return (
    <div ref={ref} className={cls}>
      <div className="vx-v vx-v1" role="img" aria-label="An assessment sets the baseline: where you stand now against where the plan takes you. Figures are illustrative.">
        <div className="vx-tilt"><div className="vx-fl"><div className="vx-card" aria-hidden="true">
          <div className="vx-kick">Baseline</div>
          <div className="vx-title">Where you stand</div>
          <div className="vx-bars">
            {BARS.map(([label, w, tg], i) => (
              <div key={label} className="vx-bar"><span>{label}</span><div><i style={{ width: `${w}%`, transitionDelay: `${i * 90}ms` }}></i><b style={{ left: `${tg}%`, transitionDelay: `${500 + i * 90}ms` }}></b></div></div>
            ))}
          </div>
          <div className="vx-key"><span className="now">Now</span><span className="tgt">Target</span><span className="ill">Illustrative</span></div>
        </div></div></div>
      </div>
      <Flow n={1} />
      <div className="vx-v vx-v2" role="img" aria-label="The scope is then set to you: the level, the days a month and the price.">
        <div className="vx-card vx-hub" aria-hidden="true">
          <div className="vx-kick">Your scope</div>
          <div className="vx-title">Set to you</div>
          {SCOPE.map(([name, sub], i) => (
            <div key={name} className={`vx-row r${i + 1}`}><div><div className="vx-rn">{name}</div><div className="vx-rs">{sub}</div></div><div className="vx-trk"><div className="vx-knob"></div></div></div>
          ))}
        </div>
      </div>
      <Flow n={2} />
      <div className="vx-v vx-v3" role="img" aria-label="The retainer runs for a minimum of three months and continues from there.">
        <div aria-hidden="true">
          <div className="vx-min">Minimum term</div>
          {MONTHS.map(([m, sub], i) => (
            <div key={m} className={`vx-out m${i + 1}`}><div className="vx-dot"><svg viewBox="-2 -742 701 742"><path fill="#35C3DE" d={TICK}></path></svg></div><div><div className="vx-rn">{m}</div><div className="vx-rs">{sub}</div></div></div>
          ))}
          <div className="vx-out vx-on">Ongoing</div>
        </div>
      </div>
      <div className="vx-cap vx-c1"><div className="vx-n">01</div><div className="vx-t">Assessment first</div><p>We measure where you stand, so the work begins from a baseline and not a guess. <a href="#assessments">See assessments</a></p></div>
      <div className="vx-cap vx-c2"><div className="vx-n">02</div><div className="vx-t">Scoped to you</div><p>The level and the days are set to your organisation, and so is the price.</p></div>
      <div className="vx-cap vx-c3"><div className="vx-n">03</div><div className="vx-t">Three months minimum</div><p>Long enough for the plan to show progress before anyone decides what comes next.</p></div>
    </div>
  );
}
