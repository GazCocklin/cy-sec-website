// Hero graphic for the AI governance page: the thing a client is left with, an AI register.
// It replaces the flow chart on a desk photograph (AiHeroMap), which read as a slide and repeated
// the film underneath it. The firm, the uses, the owners and the figures are the film's own
// (explainers/markup.js: 12 uses found, 7 on nobody's list, 3 high risk, CV screening stopped,
// contract review at intake), so the hero and the film tell one story. Keep them in step.
// Provant palette only: no red, amber or green. It plays once on load; with reduced motion nothing moves.
import React, { useEffect, useState } from 'react';
import { prefersStill } from './useProvantPage';
import { TICK } from './parts';

const FIGURES = [[12, 'uses of AI found'], [7, "were on nobody's list"], [3, 'high risk'], [1, 'at intake']];
// [use, owner, high risk, decision]
const ROWS = [
  ['Office suite copilot', 'Operations director', true, 'Limit'],
  ['Website chat assistant', 'Head of support', true, 'Go'],
  ['CV screening', 'People lead', true, 'Stop'],
  ['Invoice reading workflow', 'Finance director', false, 'Go'],
  ['Log triage agent', 'Chief technology officer', false, 'Go'],
  ['Contract review assistant', 'Sales director', false, 'At intake'],
];
const KIND = { Go: 'go', Limit: 'limit', Stop: 'stop', 'At intake': 'intake' };
const Tick = ({ fill, h = 11 }) => (<svg aria-hidden="true" viewBox="-2 -742 701 742" style={{ height: `${h}px`, width: 'auto', flex: 'none' }}><path fill={fill} d={TICK} /></svg>);

export default function AiHeroRegister() {
  const still = prefersStill();
  const [e, setE] = useState(still ? 1 : 0); // 0 to 1: how far the figures have counted
  const [anim, setAnim] = useState(false);
  useEffect(() => {
    if (still) return undefined;
    setAnim(true);
    let raf = null;
    const start = performance.now() + 350;
    const tick = (now) => {
      const p = Math.min(1, Math.max(0, (now - start) / 1300));
      setE(1 - (1 - p) ** 3);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [still]);

  return (
    <div className="air-plate" role="img" aria-label="An AI register for an example firm. 12 uses of AI were found, 7 of them on nobody's list; 3 are high risk and 1 is at intake. Each use has an owner and a decision: go, limit or stop. The register is reviewed every quarter and goes to the board.">
      <div className={`air${anim ? ' anim' : ''}`} aria-hidden="true">
        <div className="air-head">
          <span className="air-mark"><Tick fill="#35C3DE" h={15} /></span>
          <div><b>AI register</b><span>Every use, its owner and the decision on it</span></div>
        </div>
        <div className="air-figs">
          {FIGURES.map(([n, label]) => (<div key={label}><b>{Math.round(n * e)}</b><span>{label}</span></div>))}
        </div>
        <div className="air-rows">
          <div className="air-r air-h"><span>Use and owner</span><span className="air-c2">Risk</span><span>Decision</span></div>
          {ROWS.map(([use, owner, high, decision], i) => (
            <div key={use} className="air-r" style={{ animationDelay: `${0.5 + i * 0.12}s` }}>
              <span><b>{use}</b><em>{owner}</em></span>
              <span className="air-c2">{high ? <i className="air-high">High</i> : <i className="air-std">Standard</i>}</span>
              <span><i className={`air-d air-${KIND[decision]}`}>{decision === 'Go' && <Tick fill="#0891B2" />}{decision}</i></span>
            </div>
          ))}
        </div>
        <div className="air-foot"><Tick fill="#0891B2" h={12} /><span>Owners confirmed it in Q3. The board has the register.</span></div>
      </div>
      <p className="air-note">Tessel Group. Illustrative example.</p>
    </div>
  );
}
