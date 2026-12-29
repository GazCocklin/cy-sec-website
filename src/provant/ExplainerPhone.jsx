// Phone version of the homepage explainer (shown at 720px and below, where the
// 1,200px desktop scene cannot fit). Rebuilt 20 Dec 2026 after Gaz's feedback that
// the first version was poor: it was a plain list and left most of its box empty
// while it played. This one is a fixed-height stage that is full in every scene.
//
// Same three beats and the same step counter `t` as the desktop scene:
//   t 1-8   the eight asks drop in, tilted and floating
//   t 10    the asks are swept up; "Provant steps in"
//   t 11-14 the Provant card arrives and its three lines switch on
//   t 15-16 the three proofs land and are ticked
// With reduced motion t starts at 16, so the finished scene is shown.
import React, { forwardRef } from 'react';
import { DISPLAY, TICK, Wordmark } from './parts';
import { PROOF_ART, CHIPS } from './homeV3';

const ASKS = [
  ['Auditor', 'Evidence by the audit date'], ['The board', 'Are we secure?'],
  ['Regulator', 'DORA and NIS2'], ['Customers', 'Security questionnaire'],
  ['Insurer', 'Cyber cover renewal'], ['Procurement', 'Supplier assurance'],
  ['Exam board', 'Certified staff'], ['Your team', 'What do we fix first?'],
];
// left %, top px, tilt deg, drop-in offset (x px, y px)
const POS = [[0, 0, -3, -40, -60], [50, 22, 2.5, 50, -70], [3, 104, 2, -60, -30], [47, 132, -2.5, 60, -40], [-1, 210, -2, -50, 40], [51, 238, 3, 60, 30], [4, 316, 2.5, -40, 70], [46, 344, -3, 50, 80]];
const LINES = [['Consultancy', 'vCISO and assessments'], ['Training', 'Programmes and exam practice'], ['GRC', 'Risk and compliance']];
const OUTS = [['Audit ready', 'Evidence in place before the date'], ['A board report', 'Risk in plain language'], ['A certified team', 'Passed, not just trained']];
const SPRING = 'cubic-bezier(.2,1.4,.4,1)';

const ExplainerPhone = forwardRef(function ExplainerPhone({ t }, ref) {
  const gone = t >= 10;
  const head = t < 10 ? ['Everyone wants', 'proof.'] : t < 15 ? ['Provant steps', 'in.'] : ['Security you can', 'prove.'];
  return (
    <div ref={ref} className="exm" role="img" aria-label="How Provant works. Demands for proof arrive from every direction: the auditor, the board, the regulator, customers, the insurer, procurement, the exam board and your own team. Provant steps in with Consultancy, Training and GRC. The result is proof you can show: audit ready, a board report, and a certified team.">
      <div aria-hidden="true" className="exm-stage">
        <svg className="exm-tick" viewBox="-2 -742 701 742"><path fill="#16305A" d={TICK} /></svg>
        <div key={head[1]} className="exm-head" style={{ fontFamily: DISPLAY }}>{head[0]} <span style={{ color: '#35C3DE' }}>{head[1]}</span></div>

        {ASKS.map(([name, note], i) => {
          const [l, top, rot, dx, dy] = POS[i];
          const shown = t > i && !gone;
          const tf = gone ? `translate(${(50 - l - 24) * 1.2}%, ${150 - top}px) scale(.2) rotate(${rot * 4}deg)` : shown ? `rotate(${rot}deg)` : `translate(${dx}px, ${dy}px) scale(.7) rotate(${rot * 3}deg)`;
          return (
            <div key={name} className="exm-ask" style={{ left: `${l}%`, top: `${84 + top}px`, opacity: shown ? 1 : 0, transform: tf, transition: gone ? `opacity .45s ${i * 0.04}s, transform .6s ${i * 0.04}s cubic-bezier(.6,0,.8,.4)` : `opacity .3s, transform .55s ${SPRING}` }}>
              <div className={shown ? 'exm-fl' : undefined} style={{ animationDelay: `${-i * 0.7}s` }}>
                <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: '16px', lineHeight: 1.15 }}>{name}</div>
                <div style={{ fontSize: '13px', lineHeight: 1.3, color: '#33425C', paddingTop: '2px' }}>{note}</div>
              </div>
            </div>
          );
        })}

        <div className="exm-card" style={{ opacity: t >= 11 ? 1 : 0, transform: t >= 11 ? 'none' : 'translateY(40px) scale(.9)', transition: `opacity .45s, transform .65s ${SPRING}` }}>
          <Wordmark h={22} style={{ margin: '4px 0 12px' }} />
          {LINES.map(([name, note], i) => {
            const on = t >= 12 + i;
            return (
              <div key={name} style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0 12px', borderTop: '1px solid #DCE4EE', padding: '11px 0' }}>
                <div><div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: '18px', lineHeight: 1.15 }}>{name}</div><div style={{ fontSize: '14px', color: '#33425C' }}>{note}</div></div>
                <div style={{ flex: 'none', width: '46px', height: '26px', borderRadius: '13px', position: 'relative', background: on ? '#0891B2' : '#C5D0DE', transition: 'background .3s' }}><div style={{ position: 'absolute', left: '3px', top: '3px', width: '20px', height: '20px', borderRadius: '50%', background: '#FFFFFF', transform: on ? 'translateX(20px)' : 'none', transition: `transform .3s ${SPRING}` }} /></div>
                <div className={`m-sub${on ? ' on' : ''}`}>{CHIPS[i].map((c) => <span key={c}>{c}</span>)}</div>
              </div>
            );
          })}
        </div>

        <div className="exm-outs">
          {OUTS.map(([name, note], i) => (
            <div key={name} className="exm-out" style={{ opacity: t >= 15 ? 1 : 0, transform: t >= 15 ? 'none' : 'translateX(46px)', transition: `opacity .45s ${i * 0.14}s, transform .6s ${i * 0.14}s ${SPRING}` }}>
              <div className="pa">{PROOF_ART[i]}<span className="pa-stamp"><svg viewBox="-2 -742 701 742" style={{ height: '13px', width: 'auto', clipPath: t >= 16 ? 'inset(0 0 0 0)' : 'inset(0 100% 0 0)', transition: `clip-path .45s ${0.1 + i * 0.18}s cubic-bezier(.2,.7,.2,1)` }}><path fill="#35C3DE" d={TICK} /></svg></span></div>
              <div><div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: '17px', lineHeight: 1.15 }}>{name}</div><div style={{ fontSize: '13.5px', color: '#33425C' }}>{note}</div></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
});

export default ExplainerPhone;
