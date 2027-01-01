// Hero graphic for the AI governance page: the work in three steps, drawn straight onto the navy.
// Every use of AI found (the ones on a list and the ones on nobody's), one register, one board.
// History: the first version was a nine-box flow chart on a desk photograph, which Gaz found too
// much (1 Jan 2027); a register table in its place read as generic. This sits between the two:
// still a map, as he asked for on 30 Dec 2026, with three stops instead of nine.
// The uses and the figures are the film's own (explainers/markup.js, TEAMS): 12 found, 7 of them
// on nobody's list. Keep the two in step. It plays once on load; with reduced motion nothing moves.
import React, { useEffect, useState } from 'react';
import { prefersStill } from './useProvantPage';
import { TICK } from './parts';

// [use, already on a list]
const USES = [
  ['Office suite copilot', true], ['Website chat assistant', false], ['Code assistant', true], ['CV screening', false],
  ['CRM email drafting', true], ['Call notes summariser', false], ['Invoice reading workflow', false], ['Reply suggestions', true],
  ['Forecast copilot', false], ['Test generator', true], ['Log triage agent', false], ['Policy Q&A bot', false],
];
const FOUND = USES.length;
const UNLISTED = USES.filter(([, known]) => !known).length;
const Tick = ({ fill, h }) => (<svg aria-hidden="true" viewBox="-2 -742 701 742" style={{ height: `${h}px`, width: 'auto', flex: 'none' }}><path fill={fill} d={TICK} /></svg>);
const d = (t) => ({ animationDelay: `${t}s` });

export default function AiHeroMap() {
  const still = prefersStill();
  const [anim, setAnim] = useState(false);
  const [n, setN] = useState(still ? FOUND : 0);
  useEffect(() => {
    if (still) return undefined;
    setAnim(true);
    // The count follows the chips as they arrive: the listed ones first, then the ones the review finds.
    const timers = USES.map((_, i) => setTimeout(() => setN(i + 1), 450 + i * 130));
    return () => timers.forEach(clearTimeout);
  }, [still]);
  // Listed uses arrive first, then the found ones, so the number climbs past what the firm thought it had.
  const order = [...USES.filter(([, k]) => k), ...USES.filter(([, k]) => !k)].map(([u]) => u);
  const after = 0.45 + FOUND * 0.13;

  return (
    <div className={`aim${anim ? ' anim' : ''}`} role="img" aria-label={`How Provant brings AI under control, in an example firm. ${FOUND} uses of AI are found, ${UNLISTED} of them on nobody's list. Every one goes on a single AI register with an owner and a decision. The board gets proof it can show.`}>
      <div aria-hidden="true">
        <div className="aim-top"><b>{n}</b><span>uses of AI found.<em>{UNLISTED} were on nobody&#39;s list.</em></span></div>
        <div className="aim-chips">
          {USES.map(([use, known]) => (
            <i key={use} className={`aim-chip ${known ? 'k' : 'n'}`} style={d(0.45 + order.indexOf(use) * 0.13)}>{known && <Tick fill="#0891B2" h={11} />}{use}</i>
          ))}
        </div>
        <div className="aim-key" style={d(after)}><span><i className="k"></i>Already on a list</span><span><i className="n"></i>Found by the review</span></div>
        <svg className="aim-join" viewBox="0 0 100 58" preserveAspectRatio="none">
          {[8, 29, 50, 71, 92].map((x, i) => (<path key={x} pathLength="1" style={d(after + 0.15 + i * 0.05)} d={`M${x} 6 C ${x} 34 50 26 50 56`} />))}
        </svg>
        <div className="aim-reg" style={d(after + 0.65)}>
          <span className="aim-mark"><Tick fill="#35C3DE" h={18} /></span>
          <div><b>One AI register</b><span>Every use gets an owner, a decision and a gate.</span></div>
        </div>
        <svg className="aim-join" viewBox="0 0 100 58" preserveAspectRatio="none" style={{ height: '40px' }}><path pathLength="1" style={d(after + 1.05)} d="M50 2 V56" /></svg>
        <div className="aim-board" style={d(after + 1.45)}>Your board<em>Proof you can show</em></div>
        <p className="aim-note">Tessel Group. Illustrative example.</p>
      </div>
    </div>
  );
}
