// Hero graphic for the AI governance page: how a governed organisation runs AI, drawn in the
// control room's map style (boxes with an icon tile, lines that draw in, top to bottom).
// Gaz asked for "a visual map like the agent screen" (Growth chat, 30 Dec 2026).
// It plays once on load and rests in its finished state; with reduced motion nothing moves.
// The three tool names and marks are invented, the same working names as the film's Map station.
import React, { useEffect, useState } from 'react';
import { prefersStill } from './useProvantPage';
import { TICK } from './parts';

const ICON = {
  you: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4.5 21c0-4 3.5-6 7.5-6s7.5 2 7.5 6',
  register: 'M4 8l8-4 8 4-8 4-8-4zM4 12.5l8 4 8-4M4 17l8 4 8-4',
  gate: 'M5 12l5 5 9-10',
  review: 'M5 6h14v14H5zM5 10h14M9 3v4M15 3v4',
  board: 'M4 20h16M6 20V10M10 20V10M14 20V10M18 20V10M3 10l9-6 9 6z',
};
const TOOLS = [
  ['Ashcombe', 'Office copilot', '#4338CA', 'M5 19L12 5l7 14M8 14h8', 20],
  ['Brackenly', 'Website chat', '#D9480F', 'M5 6h14v9H10l-5 4z', 196],
  ['Pellow', 'Invoice reader', '#0B7A5C', 'M7 4h7l4 4v12H7zM10 12h5M10 16h5', 372],
];
// [path, seconds before it draws]
const LINES = [
  ['M280 84 V108 H104 V128', 0.5], ['M280 84 V128', 0.55], ['M280 84 V108 H456 V128', 0.6],
  ['M104 188 V240', 1.3], ['M280 188 V240', 1.35], ['M456 188 V240', 1.4],
  ['M150 360 V408', 2.1], ['M410 360 V408', 2.2],
  ['M150 476 V498 H232 V516', 2.9], ['M410 476 V498 H328 V516', 3],
];
const d = (t) => ({ animationDelay: `${t}s` });

function Box({ x, y, w, h = 64, t, you, icon, title, sub }) {
  return (
    <g className="mn" style={d(t)}>
      <rect x={x} y={y} width={w} height={h} rx="6" fill={you ? '#0B1D3A' : '#FFFFFF'} stroke="#0B1D3A" strokeWidth="1.5" />
      <rect x={x + 12} y={y + 12} width="40" height="40" rx="6" fill={you ? '#16305A' : '#F1F5F9'} stroke={you ? '#2B3D5C' : '#C5D0DE'} />
      <path d={ICON[icon]} transform={`translate(${x + 20} ${y + 20})`} fill="none" stroke={you ? '#35C3DE' : '#0B1D3A'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <text x={x + 64} y={y + 29} className="mt" fill={you ? '#FFFFFF' : '#0B1D3A'}>{title}</text>
      <text x={x + 64} y={y + 48} className="ms" fill={you ? '#C9D3E2' : '#33425C'}>{sub}</text>
    </g>
  );
}

export default function AiHeroMap() {
  const [anim, setAnim] = useState(false);
  useEffect(() => { if (!prefersStill()) setAnim(true); }, []);
  return (
    <div className="aim-plate" role="img" aria-label="How a governed organisation runs AI. Your teams ask for a tool or already use one. Every tool goes on one AI register with its owner and its risk: in this example 12 uses, 3 of them high risk and 1 waiting at intake. From the register, an approval gate decides go, limit or stop, and a quarterly review has owners confirm each use. Both feed the proof you can show your board. The example is illustrative.">
      <svg aria-hidden="true" viewBox="0 0 560 600" className={`aim${anim ? ' anim' : ''}`}>
        <defs>
          <marker id="aimarr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1 1L9 5L1 9" fill="none" stroke="#33425C" strokeWidth="1.6" /></marker>
          <pattern id="aimtf" width="34" height="34" patternUnits="userSpaceOnUse"><path d={TICK} transform="translate(11 22) scale(0.016)" fill="#E2E9F1" /></pattern>
        </defs>
        <rect x="0" y="0" width="560" height="600" fill="url(#aimtf)" />
        {LINES.map(([p, t]) => {
          const m = /^M(\d+) (\d+)/.exec(p);
          return (
            <g key={p}>
              <path className="ln" style={d(t)} d={p} pathLength="1" fill="none" stroke="#33425C" strokeWidth="1.5" strokeLinejoin="round" />
              <path className="lf" style={d(t + 0.4)} d={p} fill="none" stroke="none" markerEnd="url(#aimarr)" />
              <circle className="lf" style={d(t)} cx={m[1]} cy={m[2]} r="4" fill="#0B1D3A" />
            </g>
          );
        })}
        <Box x={145} y={20} w={270} t={0.1} you icon="you" title="Your teams" sub="Ask for a tool, or use one" />
        {TOOLS.map(([name, sub, col, glyph, x], i) => (
          <g key={name} className="mn" style={d(0.85 + i * 0.1)}>
            <rect x={x} y={132} width="168" height="56" rx="6" fill="#FFFFFF" stroke="#0B1D3A" strokeWidth="1.5" />
            <rect x={x + 10} y={142} width="36" height="36" rx="8" fill={col} />
            <path d={glyph} transform={`translate(${x + 16} 148)`} fill="none" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
            <text x={x + 56} y={156} className="mt" style={{ fontSize: '15px' }} fill="#0B1D3A">{name}</text>
            <text x={x + 56} y={174} className="ms" style={{ fontSize: '12.5px' }} fill="#33425C">{sub}</text>
          </g>
        ))}
        <g className="mn" style={d(1.7)}>
          <rect x="40" y="244" width="480" height="116" rx="6" fill="#FFFFFF" stroke="#0891B2" strokeWidth="2.5" />
          <rect x="54" y="258" width="40" height="40" rx="6" fill="#F1F5F9" stroke="#C5D0DE" />
          <path d={ICON.register} transform="translate(62 266)" fill="none" stroke="#0891B2" strokeWidth="1.8" strokeLinejoin="round" />
          <text x="106" y="276" className="mt" fill="#0B1D3A">AI register</text>
          <text x="106" y="295" className="ms" fill="#33425C">Every use, its owner and its risk</text>
          {[['12 uses', 54, 96], ['3 high risk', 160, 116], ['1 at intake', 286, 112]].map(([label, x, w]) => (
            <g key={label}>
              <rect x={x} y="314" width={w} height="30" rx="6" fill="#F1F5F9" stroke="#C5D0DE" />
              <text x={x + w / 2} y="334" className="mp" textAnchor="middle" fill="#0B1D3A">{label}</text>
            </g>
          ))}
        </g>
        <Box x={20} y={412} w={250} t={2.45} icon="gate" title="Approval gate" sub="Go, limit or stop" />
        <Box x={290} y={412} w={250} t={2.55} icon="review" title="Quarterly review" sub="Owners confirm each use" />
        <Box x={145} y={520} w={270} t={3.35} you icon="board" title="Your board" sub="Proof you can show" />
      </svg>
      <p className="aim-note">Tessel Group. Illustrative example.</p>
    </div>
  );
}
