// Visual pieces for the homepage trial (/home-v2): a moving, layered hero and
// layered visuals for the three product rows. Hand-built; there is no canvas
// design for these yet.
//
// What is real and what is drawn:
// - The packet-capture and readiness images are real Provant Learn screens
//   (public/screenshots, public/provant).
// - The homepage hero holds no screenshots: its four cards (board report, assessment
//   baseline, GRC controls, readiness score) are drawn here with example data.
// - The terminal is drawn here, typing the commands and output shown in the real
//   Linux lab screenshot (public/screenshots/fl-linux-cli.png).
// - The score and domain figures are the ones in the readiness screenshot.
// - The vCISO and questionnaire cards are illustrations of the services.
import React, { useEffect, useRef, useState } from 'react';
import ProvantNav from './ProvantNav';
import { prefersStill } from './useProvantPage';
import { TICK, DISPLAY, WRAP, BTN_BRIGHT, LINK, Tick, useSeen, useEase, useStepper } from './parts';
import { ClientLogos } from './Logos';
import './provant.css';

const MONO = "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace";
const PROMPT = 'admin@LINUX-SRV:~$ ';
const SCRIPT = [
  { cmd: 'systemctl reload sshd', out: [] },
  { cmd: 'ls /etc/ssh/', out: ['moduli  ssh_config  ssh_config.d  sshd_config', 'ssh_host_ed25519_key  ssh_host_rsa_key'] },
  { cmd: 'ss -tlnp', out: ['State   Recv-Q  Send-Q  Local Address:Port', 'LISTEN  0       128     0.0.0.0:22'] },
];
// One tick per typed character, plus a few ticks of pause after each command.
const PAUSE = 7;
const TOTAL = SCRIPT.reduce((n, s) => n + s.cmd.length + PAUSE, 0);

function terminalAt(n) {
  const rows = [];
  let left = n;
  for (const step of SCRIPT) {
    if (left <= 0) break;
    const typed = Math.min(step.cmd.length, left);
    rows.push({ prompt: true, text: step.cmd.slice(0, typed), typing: typed < step.cmd.length });
    left -= step.cmd.length;
    if (left > 2) step.out.forEach((o) => rows.push({ text: o }));
    left -= PAUSE;
  }
  return rows;
}

function Terminal({ run }) {
  const [n, setN] = useState(prefersStill() ? TOTAL : 0);
  useEffect(() => {
    if (!run || prefersStill()) return undefined;
    let v = 0;
    let timer = null;
    const go = () => {
      v += 1;
      if (v > TOTAL + 60) v = 0; // hold the finished screen, then start again
      setN(Math.min(v, TOTAL));
      timer = setTimeout(go, v === 0 ? 600 : 62);
    };
    timer = setTimeout(go, 900);
    return () => clearTimeout(timer);
  }, [run]);
  const rows = terminalAt(n);
  return (
    <div role="img" aria-label="A Provant Learn lab: a Linux server terminal where SSH is being checked and hardened" style={{ background: '#071225', border: '1px solid #2B3D5C', borderRadius: '10px', overflow: 'hidden', boxShadow: '0 34px 70px -24px rgba(1,6,16,.85)' }}>
      <div aria-hidden="true" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', padding: '12px 18px', borderBottom: '1px solid #2B3D5C', fontSize: '14px' }}>
        <div style={{ fontWeight: 700 }}>LINUX-SRV</div>
        <div style={{ color: '#B8C4D6' }}>Server, Linux</div>
      </div>
      <div aria-hidden="true" className="hv-term" style={{ fontFamily: MONO, fontSize: '12px', lineHeight: 1.8, padding: '14px 18px 16px', whiteSpace: 'pre', overflow: 'hidden', color: '#D5DEEB' }}>
        {rows.map((r, i) => (
          <div key={i}>
            {r.prompt && <span style={{ color: '#35C3DE' }}>{PROMPT}</span>}
            <span style={{ color: r.prompt ? '#FFFFFF' : '#B8C4D6' }}>{r.text}</span>
            {r.typing && i === rows.length - 1 && <span className="hv-caret" />}
          </div>
        ))}
      </div>
    </div>
  );
}

const DOMAINS = [['3.0 Network Operations', 50], ['4.0 Network Security', 57], ['2.0 Network Implementation', 60]];

// Hero card for Provant GRC: the home screen's headline figure and its wall of 36
// controls, from the product mock-up (example data; the product is in development).
const WALL = 'YYPYNYYYYYYPYNYYNYYPYYNUYYPNUUYYYYUU';
function GrcCard({ run }) {
  const e = useEase(run, 1900);
  const shown = Math.round(36 * e);
  const yes = WALL.slice(0, shown).split('').filter((c) => c === 'Y').length;
  const cell = (c, i) => {
    const on = i < shown;
    const base = { width: '100%', aspectRatio: '1', borderRadius: '4px', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: on ? 1 : 0, transform: on ? 'none' : 'scale(.5)', transition: 'opacity .25s, transform .35s cubic-bezier(.2,1.4,.4,1)' };
    if (c === 'Y') return <div key={i} style={{ ...base, background: '#16305A' }}><Tick h={9} color="#35C3DE" /></div>;
    if (c === 'P') return <div key={i} style={{ ...base, background: '#16305A', border: '1.5px solid #35C3DE' }} />;
    if (c === 'N') return <div key={i} style={{ ...base, border: '1.5px solid #FFFFFF' }}><div style={{ width: '40%', height: '2px', background: '#FFFFFF' }} /></div>;
    return <div key={i} style={{ ...base, border: '1.5px dashed #5A6B88' }} />;
  };
  return (
    <div role="img" aria-label="Provant GRC: 22 of 36 controls in place today, shown as a grid of controls by area" style={{ background: '#071225', color: '#FFFFFF', border: '1px solid #2B3D5C', borderRadius: '10px', overflow: 'hidden', boxShadow: '0 34px 70px -24px rgba(1,6,16,.85)' }}>
      <div aria-hidden="true" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', padding: '12px 18px', borderBottom: '1px solid #2B3D5C', fontSize: '14px' }}>
        <div style={{ fontWeight: 700 }}>Where you stand</div>
        <div style={{ color: '#B8C4D6' }}>Provant GRC</div>
      </div>
      <div aria-hidden="true" className="hv-grc" style={{ display: 'flex', alignItems: 'center', gap: '20px', padding: '18px 18px 20px' }}>
        <div style={{ flex: '1 1 0', minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
            <div style={{ fontFamily: DISPLAY, fontWeight: 900, fontSize: 'clamp(48px, 5vw, 64px)', lineHeight: 0.9, letterSpacing: '-0.04em', fontVariantNumeric: 'tabular-nums' }}>{yes}</div>
            <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: '20px', color: '#B8C4D6', whiteSpace: 'nowrap' }}>of 36</div>
          </div>
          <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: '16px', lineHeight: 1.2, paddingTop: '8px' }}>controls in place today.</div>
        </div>
        <div style={{ flex: 'none', width: '44%', display: 'grid', gridTemplateColumns: 'repeat(6, minmax(0, 1fr))', gap: '5px' }}>{WALL.split('').map(cell)}</div>
      </div>
    </div>
  );
}

function ScoreCard({ run }) {
  const e = useEase(run, 1700);
  return (
    <div role="img" aria-label="Readiness projection: 746 out of 900, a pass, with the three weakest domains listed" style={{ background: '#FFFFFF', color: '#0B1D3A', borderRadius: '10px', padding: '20px 22px 22px', boxShadow: '0 34px 70px -24px rgba(1,6,16,.85)' }}>
      <div aria-hidden="true">
        <div style={{ fontSize: '13px', fontWeight: 700, color: '#33425C' }}>Readiness projection</div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', flexWrap: 'wrap' }}>
          <div style={{ fontFamily: DISPLAY, fontWeight: 900, fontSize: '64px', lineHeight: 1, letterSpacing: '-0.04em', fontVariantNumeric: 'tabular-nums' }}>{Math.round(746 * e)}</div>
          <div style={{ color: '#33425C', fontSize: '17px' }}>/ 900</div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', border: '1px solid #0B1D3A', borderRadius: '6px', padding: '2px 9px', fontWeight: 700, fontSize: '14px', opacity: e > 0.93 ? 1 : 0, transition: 'opacity .3s' }}><Tick h={11} />Pass</div>
        </div>
        <div style={{ marginTop: '14px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {DOMAINS.map(([name, pct]) => (
            <div key={name}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px', fontSize: '13px', fontWeight: 600 }}><span>{name}</span><span style={{ color: '#33425C', fontVariantNumeric: 'tabular-nums' }}>{Math.round(pct * e)}%</span></div>
              <div style={{ height: '6px', background: '#DCE4EE', marginTop: '4px' }}><div style={{ height: '6px', width: `${pct * e}%`, background: '#0B1D3A' }} /></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Hero card for the consultancy line: what an assessment hands back. Four of the six
// areas, each with where the organisation is now and the target. Example figures.
const BASE = [['Govern', 46, 78], ['Protect', 54, 86], ['Detect', 34, 72], ['Respond', 42, 80]];
function BaselineCard({ run }) {
  const e = useEase(run, 1500);
  return (
    <div role="img" aria-label="An assessment baseline: where you stand now against target in four areas. Example figures." style={{ background: '#FFFFFF', color: '#0B1D3A', borderRadius: '10px', padding: '14px 16px 14px', boxShadow: '0 28px 60px -22px rgba(1,6,16,.85)' }}>
      <div aria-hidden="true">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '10px', paddingBottom: '10px' }}>
          <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: '16px', whiteSpace: 'nowrap' }}>Assessment</div>
          <div style={{ fontSize: '12px', color: '#33425C', whiteSpace: 'nowrap' }}>Now and target</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {BASE.map(([name, now, target]) => (
            <div key={name} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ flex: '0 0 54px', fontSize: '12px', color: '#33425C' }}>{name}</div>
              <div style={{ flex: '1 1 0', position: 'relative', height: '7px', borderRadius: '4px', background: '#E8EDF3' }}>
                <div style={{ height: '7px', borderRadius: '4px', width: `${now * e}%`, background: '#0891B2' }} />
                <div style={{ position: 'absolute', top: '-4px', left: `${target}%`, width: '2px', height: '15px', background: '#0B1D3A', opacity: e > 0.9 ? 1 : 0, transition: 'opacity .3s' }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Hero centrepiece: a report to the board, the thing a client ends up holding. The trend
// ends on the same 22 of 36 the GRC card shows. Example data, drawn here; not a product screen.
const TREND = [['Q4', 14], ['Q1', 17], ['Q2', 19], ['Q3', 22]];
const BOARD = [['High risks open', '3', 'down from 7'], ['Audit actions closed', '18', 'of 21'], ['Team certified', '4', 'of 5']];
function BoardCard({ run }) {
  const e = useEase(run, 2000);
  const px = (i) => 26 + i * 90;
  const py = (v) => 132 - ((v - 10) / 16) * 108;
  const line = TREND.map(([, v], i) => `${i ? 'L' : 'M'}${px(i)} ${py(v)}`).join(' ');
  return (
    <div role="img" aria-label="A security report to the board: controls in place rising over four quarters to 22 of 36, high risks open down from 7 to 3, 18 of 21 audit actions closed, 4 of 5 of the team certified. Example data." style={{ background: '#FFFFFF', color: '#0B1D3A', borderRadius: '10px', overflow: 'hidden', boxShadow: '0 34px 70px -24px rgba(1,6,16,.85)' }}>
      <div aria-hidden="true">
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px', padding: '14px 22px', borderBottom: '1px solid #DCE4EE' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px', minWidth: 0 }}><Tick h={14} color="#0891B2" /><div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: '17px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Report to the board</div></div>
          <div style={{ fontSize: '13px', color: '#5B6B84', whiteSpace: 'nowrap' }}>Example</div>
        </div>
        <div className="hv-board" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 26px', padding: '18px 22px 96px' }}>
          <div style={{ flex: '1.5 1 190px', minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
              <div style={{ fontFamily: DISPLAY, fontWeight: 900, fontSize: 'clamp(40px, 4.2vw, 54px)', lineHeight: 0.95, letterSpacing: '-0.04em', fontVariantNumeric: 'tabular-nums' }}>{Math.round(14 + 8 * e)}</div>
              <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: '17px', color: '#33425C' }}>of 36 controls in place</div>
            </div>
            <svg viewBox="0 0 320 162" style={{ display: 'block', width: '100%', height: 'auto', marginTop: '6px', overflow: 'visible' }}>
              {[24, 78, 132].map((y) => (<path key={y} d={`M0 ${y}H320`} stroke="#E8EDF3" strokeWidth="1" />))}
              <path d={line} fill="none" stroke="#0891B2" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - e} />
              {TREND.map(([q, v], i) => (
                <g key={q}>
                  <circle cx={px(i)} cy={py(v)} r="5.5" fill="#FFFFFF" stroke="#0891B2" strokeWidth="3" opacity={e >= i / 3 - 0.02 ? 1 : 0} />
                  <text x={px(i)} y="156" textAnchor="middle" fontSize="12" fill="#5B6B84" fontFamily="'Red Hat Text', system-ui, sans-serif">{q}</text>
                </g>
              ))}
            </svg>
          </div>
          <div style={{ flex: '1 1 124px', minWidth: 0 }}>
            {BOARD.map(([name, big, small], i) => (
              <div key={name} style={{ borderTop: i ? '1px solid #DCE4EE' : 0, padding: i ? '10px 0' : '0 0 10px', opacity: e > 0.3 + i * 0.2 ? 1 : 0, transform: e > 0.3 + i * 0.2 ? 'none' : 'translateY(8px)', transition: 'opacity .4s, transform .5s cubic-bezier(.2,.8,.2,1)' }}>
                <div style={{ fontSize: '13px', fontWeight: 600, color: '#33425C' }}>{name}</div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '7px' }}>
                  <div style={{ fontFamily: DISPLAY, fontWeight: 900, fontSize: '30px', lineHeight: 1.05, letterSpacing: '-0.03em' }}>{big}</div>
                  <div style={{ fontSize: '14px', color: '#33425C' }}>{small}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// True shortly after mount, so entrance transitions run. A timer backs up the
// animation frame because a tab opened in the background gets no frames.
export function useArrive() {
  const [on, setOn] = useState(prefersStill());
  useEffect(() => {
    const id = requestAnimationFrame(() => setOn(true));
    const timer = setTimeout(() => setOn(true), 150);
    return () => { cancelAnimationFrame(id); clearTimeout(timer); };
  }, []);
  return on;
}

// Sets --mx, --my and --sy on the element from the pointer and scroll position.
// Children with class hv-l move by their own --d, so nearer layers move more.
export function useDrift(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersStill()) return undefined;
    let raf = null;
    let mx = 0;
    let my = 0;
    const apply = () => {
      raf = null;
      const r = el.getBoundingClientRect();
      const mid = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
      el.style.setProperty('--mx', mx.toFixed(3));
      el.style.setProperty('--my', my.toFixed(3));
      el.style.setProperty('--sy', Math.max(-1.5, Math.min(1.5, -mid)).toFixed(3));
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(apply); };
    const move = (ev) => {
      mx = ev.clientX / window.innerWidth - 0.5;
      my = ev.clientY / window.innerHeight - 0.5;
      queue();
    };
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('scroll', queue, { passive: true });
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('scroll', queue);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [ref]);
}

// The hero. Layers drift a little with the pointer and with scroll; each layer's
// --d sets how far it moves, so nearer layers move more.
export function HeroV2() {
  const stage = useRef(null);
  const on = useArrive();
  useDrift(stage);
  const [go, setGo] = useState(prefersStill());
  useEffect(() => {
    const timer = setTimeout(() => setGo(true), 1100);
    return () => clearTimeout(timer);
  }, []);
  const mask = 'linear-gradient(to left, #000 10%, transparent 80%)';
  return (
    <section className={`hv${on ? ' hv-on' : ''}`} style={{ background: '#0B1D3A', color: '#FFFFFF', position: 'relative', zIndex: 2 }}>
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
        <svg className="tf" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', WebkitMaskImage: mask, maskImage: mask }}>
          <defs><pattern id="tf-hv" width="52" height="52" patternUnits="userSpaceOnUse"><path transform="translate(16,38) scale(0.03)" fill="#1A3359" d={TICK} /></pattern></defs>
          <rect width="100%" height="100%" fill="url(#tf-hv)" />
        </svg>
      </div>
      <ProvantNav />
      <div className="hv-grid" style={{ ...WRAP, position: 'relative' }}>
        <div className="hv-copy">
          <h1 style={{ margin: 0, fontFamily: DISPLAY, fontWeight: 900, lineHeight: 0.92, letterSpacing: '-0.045em', fontSize: 'clamp(54px, 6.9vw, 104px)' }}>
            <span className="hv-word" style={{ '--i': 0 }}>Security</span>{' '}
            <span className="hv-word" style={{ '--i': 1 }}>you can</span>{' '}
            <span className="hv-word" style={{ '--i': 2, color: '#35C3DE' }}>prove.</span>
          </h1>
          <p className="hv-fade" style={{ '--i': 3, margin: 0, fontSize: 'clamp(19px, 1.6vw, 22px)', lineHeight: 1.4, color: '#D5DEEB', maxWidth: '500px' }}>Security consultancy, certification training and a GRC platform from one UK firm.</p>
          <div className="hv-fade" style={{ '--i': 4, display: 'flex', gap: '12px 28px', flexWrap: 'wrap', alignItems: 'center' }}>
            <a href="#contact" style={{ ...BTN_BRIGHT }}>Book a consultation</a>
            <a href="#advisory" style={{ ...LINK, color: '#FFFFFF' }}>See what we do</a>
          </div>
          <div className="hv-fade hv-stats" style={{ '--i': 5 }}>
            {[['1,000+', 'people trained'], ['10+', 'countries'], ['18', 'years in security']].map(([big, small]) => (
              <div key={small}>
                <div style={{ fontFamily: DISPLAY, fontWeight: 900, fontSize: '32px', lineHeight: 1, letterSpacing: '-0.03em' }}>{big}</div>
                <div style={{ fontSize: '15px', color: '#B8C4D6', marginTop: '6px' }}>{small}</div>
              </div>
            ))}
          </div>
          <div className="hv-fade" style={{ '--i': 6, fontSize: '15px', color: '#B8C4D6' }}>Authorised CompTIA and CertNexus partner.</div>
        </div>

        <div className="hv-stage" ref={stage}>
          <div className="hv-in hv-tickwrap" style={{ '--i': 1 }}><div className="hv-l" style={{ '--d': 10 }}>
            <svg aria-hidden="true" viewBox="-2 -742 701 742" style={{ display: 'block', width: '100%', height: 'auto' }}><path fill="#35C3DE" d={TICK} /></svg>
          </div></div>
          <div className="hv-in hv-a" style={{ '--i': 2 }}><div className="hv-l" style={{ '--d': 18 }}><BoardCard run={go} /></div></div>
          <div className="hv-in hv-d" style={{ '--i': 5 }}><div className="hv-l" style={{ '--d': 46 }}><BaselineCard run={go} /></div></div>
          <div className="hv-in hv-b" style={{ '--i': 3 }}><div className="hv-l" style={{ '--d': 32 }}><GrcCard run={go} /></div></div>
          <div className="hv-in hv-c" style={{ '--i': 4 }}><div className="hv-l" style={{ '--d': 54 }}><ScoreCard run={go} /></div></div>
        </div>
      </div>
    </section>
  );
}

export function ClientsV2() {
  return (
    <section style={{ background: '#FFFFFF' }}>
      <div className="hv-clients" style={{ ...WRAP }}>
        <ClientLogos />
      </div>
    </section>
  );
}

// Fades and lifts its children in the first time they scroll into view.
export function Reveal({ children, className = '', style }) {
  const ref = useRef(null);
  const seen = useSeen(ref, 0.2);
  return <div ref={ref} className={`rv${seen ? ' rv-on' : ''} ${className}`} style={style}>{children}</div>;
}

const OWNS = ['Security strategy and roadmap', 'Risk assessment and management', 'Compliance and governance', 'Board-level reporting'];

export function ConsultVisual() {
  const ref = useRef(null);
  const seen = useSeen(ref, 0.35);
  const n = useStepper(seen, OWNS.length, 380, 500);
  return (
    <div ref={ref} className={`lv lv-consult${seen ? ' lv-on' : ''}`}>
      <div className="lv-base" style={{ background: '#0B1D3A', color: '#FFFFFF', padding: '48px 44px 168px', boxSizing: 'border-box', position: 'relative', overflow: 'hidden' }}>
        <svg aria-hidden="true" viewBox="-2 -742 701 742" style={{ position: 'absolute', right: '-30px', bottom: '-40px', height: '300px', width: 'auto' }}><path fill="#16305A" d={TICK} /></svg>
        <div style={{ position: 'relative', fontFamily: DISPLAY, fontWeight: 900, fontSize: 'clamp(30px, 3.4vw, 48px)', lineHeight: 1.08, letterSpacing: '-0.025em', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div>Strategy.</div><div>Governance.</div><div>Risk ownership.</div><div style={{ color: '#35C3DE' }}>Without a full-time hire.</div>
        </div>
      </div>
      <div className="lv-over lv-over-br" role="img" aria-label="What your virtual CISO owns: security strategy and roadmap, risk assessment and management, compliance and governance, board-level reporting">
        <div aria-hidden="true" style={{ background: '#FFFFFF', color: '#0B1D3A', borderRadius: '10px', padding: '18px 22px 8px', boxShadow: '0 30px 60px -24px rgba(11,29,58,.55)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', alignItems: 'baseline', paddingBottom: '10px' }}>
            <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: '17px' }}>What your vCISO owns</div>
            <div style={{ fontSize: '14px', color: '#33425C', fontVariantNumeric: 'tabular-nums' }}>{n} of {OWNS.length}</div>
          </div>
          {OWNS.map((o, i) => (
            <div key={o} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '14px', borderTop: '1px solid #DCE4EE', padding: '11px 0', fontSize: '16px', fontWeight: 500 }}>
              <span>{o}</span>
              <Tick h={15} style={{ clipPath: i < n ? 'inset(0 0 0 0)' : 'inset(0 100% 0 0)', transition: 'clip-path .4s cubic-bezier(.2,.7,.2,1)' }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function LearnVisual() {
  const ref = useRef(null);
  const seen = useSeen(ref, 0.35);
  const e = useEase(seen, 1600);
  return (
    <div ref={ref} className={`lv lv-learn${seen ? ' lv-on' : ''}`}>
      <img className="lv-base" src="/provant/learn-readiness.jpg" alt="Provant Learn readiness report showing a projected score of 746 out of 900 and the three weakest domains" style={{ width: '100%', height: 'auto', display: 'block', borderRadius: '10px', border: '1px solid #C5D0DE', boxShadow: '0 30px 60px -28px rgba(11,29,58,.45)' }} />
      <div className="lv-over lv-over-bl">
        <img src="/screenshots/fl-netcap.png" width="914" height="589" loading="lazy" alt="A Provant Learn lab: a packet-capture tool tracing traffic that bypasses the firewall" style={{ width: '100%', height: 'auto', display: 'block', borderRadius: '10px', boxShadow: '0 30px 60px -22px rgba(11,29,58,.6)' }} />
      </div>
      <div className="lv-over lv-over-tr" role="img" aria-label="Projected score 746 out of 900">
        <div aria-hidden="true" style={{ background: '#0B1D3A', color: '#FFFFFF', borderRadius: '10px', padding: '16px 22px 18px', boxShadow: '0 30px 60px -22px rgba(11,29,58,.6)' }}>
          <div style={{ fontSize: '13px', fontWeight: 700, color: '#B8C4D6' }}>Projected score</div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
            <div style={{ fontFamily: DISPLAY, fontWeight: 900, fontSize: '56px', lineHeight: 1, letterSpacing: '-0.04em', fontVariantNumeric: 'tabular-nums' }}>{Math.round(746 * e)}</div>
            <div style={{ color: '#B8C4D6' }}>/ 900</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Homepage GRC visual: the home screen of the Provant GRC mock-up with its fix-first
// list in front. Mock-up captures with example data (see GrcSections.jsx); the
// product is in development.
export function GrcVisual() {
  const ref = useRef(null);
  const seen = useSeen(ref, 0.35);
  return (
    <div ref={ref} className={`lv lv-grc${seen ? ' lv-on' : ''}`}>
      <img className="lv-base gshot gshot-light" src="/provant/grc/home.webp" width="2880" height="1366" loading="lazy" alt="Provant GRC home screen: 22 of 36 controls in place today, with each control shown by area" />
      <div className="lv-over lv-over-br" style={{ width: 'min(46%, 250px)' }}>
        <img className="gshot gshot-light" src="/provant/grc/fix-first.webp" width="950" height="976" loading="lazy" alt="Fix first: three actions in priority order, each with an owner and a due date" />
      </div>
    </div>
  );
}

const SHADOW_DARK = '0 34px 70px -24px rgba(1,6,16,.85)';

// Learn hero: the page's own typing terminal (children) in front of two real lab screens.
export function LearnStage({ children }) {
  const ref = useRef(null);
  const on = useArrive();
  useDrift(ref);
  return (
    <div ref={ref} className={`ls${on ? ' hv-on' : ''}`}>
      <div className="hv-in ls-a" style={{ '--i': 1 }}><div className="hv-l" style={{ '--d': 14 }}>
        <img src="/screenshots/fl-fortiguard.png" width="919" height="595" alt="A Provant Learn lab: a firewall policy auditor listing nine rules and their hit counts" style={{ display: 'block', width: '100%', height: 'auto', borderRadius: '10px', boxShadow: SHADOW_DARK }} />
      </div></div>
      <div className="hv-in ls-b" style={{ '--i': 2 }}><div className="hv-l" style={{ '--d': 26, boxShadow: SHADOW_DARK, borderRadius: '10px' }}>{children}</div></div>
      <div className="hv-in ls-c" style={{ '--i': 3 }}><div className="hv-l" style={{ '--d': 42 }}>
        <img src="/screenshots/fl-netcap.png" width="914" height="589" alt="A Provant Learn lab: a packet-capture tool tracing traffic that bypasses the firewall" style={{ display: 'block', width: '100%', height: 'auto', borderRadius: '10px', boxShadow: SHADOW_DARK }} />
      </div></div>
    </div>
  );
}

// A running exam clock, starting from the time shown in the Exam Mode screenshot.
export function ExamTimer() {
  const ref = useRef(null);
  const seen = useSeen(ref, 0.4);
  const [left, setLeft] = useState(89 * 60 + 35);
  useEffect(() => {
    if (!seen || prefersStill()) return undefined;
    const timer = setInterval(() => setLeft((v) => (v > 0 ? v - 1 : 89 * 60 + 35)), 1000);
    return () => clearInterval(timer);
  }, [seen]);
  const mm = String(Math.floor((left % 3600) / 60)).padStart(2, '0');
  const ss = String(left % 60).padStart(2, '0');
  return (
    <div ref={ref} className={`lv-over lv-chip-tr${seen ? ' lv-show' : ''}`} role="img" aria-label="Exam clock counting down from one hour twenty-nine minutes">
      <div aria-hidden="true" style={{ background: '#0B1D3A', color: '#FFFFFF', borderRadius: '10px', padding: '12px 18px 14px', boxShadow: '0 30px 60px -22px rgba(11,29,58,.6)' }}>
        <div style={{ fontSize: '13px', fontWeight: 700, color: '#B8C4D6' }}>Time left</div>
        <div style={{ fontFamily: DISPLAY, fontWeight: 900, fontSize: '38px', lineHeight: 1.05, letterSpacing: '-0.03em', fontVariantNumeric: 'tabular-nums' }}>{Math.floor(left / 3600)}:{mm}:{ss}</div>
      </div>
    </div>
  );
}

// What the readiness report sends you to next, taken from the real report's "PBQ Lab" buttons.
export function NextUpChip() {
  const ref = useRef(null);
  const seen = useSeen(ref, 0.6);
  return (
    <div ref={ref} className={`lv-over lv-chip-br${seen ? ' lv-show' : ''}`} style={{ transitionDelay: '1.3s' }}>
      <div style={{ background: '#35C3DE', color: '#0B1D3A', borderRadius: '10px', padding: '14px 18px', boxShadow: SHADOW_DARK, display: 'flex', gap: '12px', alignItems: 'center' }}>
        <Tick h={18} color="#0B1D3A" />
        <div><div style={{ fontSize: '13px', fontWeight: 700 }}>Next up</div><div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: '17px', lineHeight: 1.2 }}>PBQ lab: 3.0 Network Operations</div></div>
      </div>
    </div>
  );
}

// Adds class sq-on to every .sq block on the page the first time it scrolls into
// view; provant.css staggers the block's children in. Call once per page.
export function useRevealAll() {
  useEffect(() => {
    const blocks = Array.from(document.querySelectorAll('.sq'));
    if (!blocks.length) return undefined;
    if (prefersStill() || !('IntersectionObserver' in window)) {
      blocks.forEach((b) => b.classList.add('sq-on'));
      return undefined;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        // Also reveal anything already above the screen, e.g. after arriving on a #section link.
        if (en.isIntersecting || en.boundingClientRect.bottom < 0) { en.target.classList.add('sq-on'); io.unobserve(en.target); }
      });
    // Reveal as soon as the block's top edge is a little way into the screen. A
    // share-of-the-block threshold never fires for a block several screens tall
    // (seven case studies on a phone), which left it invisible.
    }, { threshold: 0, rootMargin: '0px 0px -12% 0px' });
    blocks.forEach((b) => io.observe(b));
    return () => io.disconnect();
  }, []);
}

const PHASES = [['Step 1', 'Scope agreed'], ['Step 2', 'Evidence and interviews'], ['Step 3', 'Findings ranked'], ['Step 4', 'Prioritised plan']];

// Consultancy hero: an assessment's four steps ticking through, the NIS2 reporting
// clock running, and one deliverable. All wording is from the page below it.
export function ConsultStage() {
  const ref = useRef(null);
  const on = useArrive();
  useDrift(ref);
  const [phase, setPhase] = useState(prefersStill() ? 2 : 0);
  const [left, setLeft] = useState(24 * 3600 - 48);
  useEffect(() => {
    if (prefersStill()) return undefined;
    const a = setInterval(() => setPhase((v) => (v + 1) % (PHASES.length + 1)), 1700);
    const b = setInterval(() => setLeft((v) => (v > 0 ? v - 1 : 24 * 3600)), 1000);
    return () => { clearInterval(a); clearInterval(b); };
  }, []);
  const hh = String(Math.floor(left / 3600)).padStart(2, '0');
  const mm = String(Math.floor((left % 3600) / 60)).padStart(2, '0');
  const ss = String(left % 60).padStart(2, '0');
  return (
    <div ref={ref} className={`cs${on ? ' hv-on' : ''}`}>
      <div className="hv-in cs-a" style={{ '--i': 1 }}><div className="hv-l" style={{ '--d': 20 }}>
        <div role="img" aria-label="An assessment in four steps: scope agreed, evidence and interviews, findings ranked, prioritised plan" style={{ background: '#FFFFFF', color: '#0B1D3A', borderRadius: '10px', padding: '20px 22px 8px', boxShadow: SHADOW_DARK }}>
          <div aria-hidden="true">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '12px', paddingBottom: '12px' }}>
              <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: '18px' }}>Assessment</div>
              <div style={{ fontSize: '14px', color: '#33425C' }}>Scoped to you</div>
            </div>
            {PHASES.map(([when, what], i) => (
              <div key={what} style={{ display: 'flex', alignItems: 'center', gap: '14px', borderTop: '1px solid #DCE4EE', padding: '11px 0' }}>
                <div style={{ flex: 'none', width: '10px', height: '10px', background: i <= phase ? '#0891B2' : '#DCE4EE', transition: 'background .35s' }} />
                <div style={{ flex: '1 1 0', minWidth: 0 }}>
                  <div style={{ fontSize: '13px', color: '#33425C' }}>{when}</div>
                  <div style={{ fontWeight: 700, fontSize: '16px', lineHeight: 1.25 }}>{what}</div>
                </div>
                <Tick h={14} style={{ flex: 'none', clipPath: i < phase ? 'inset(0 0 0 0)' : 'inset(0 100% 0 0)', transition: 'clip-path .4s cubic-bezier(.2,.7,.2,1)' }} />
              </div>
            ))}
          </div>
        </div>
      </div></div>
      <div className="hv-in cs-b" style={{ '--i': 2 }}><div className="hv-l" style={{ '--d': 38 }}>
        <div role="img" aria-label="NIS2 reporting clock: early warning within 24 hours, incident notification within 72 hours, final report within one month" style={{ background: '#071225', color: '#FFFFFF', border: '1px solid #2B3D5C', borderRadius: '10px', padding: '18px 22px 20px', boxShadow: SHADOW_DARK }}>
          <div aria-hidden="true">
            <div style={{ fontSize: '13px', fontWeight: 700, color: '#B8C4D6' }}>NIS2 early warning due in</div>
            <div style={{ fontFamily: DISPLAY, fontWeight: 900, fontSize: '46px', lineHeight: 1.05, letterSpacing: '-0.03em', fontVariantNumeric: 'tabular-nums' }}>{hh}:{mm}:{ss}</div>
            <div style={{ height: '6px', background: '#16305A', marginTop: '10px' }}><div style={{ height: '6px', background: '#35C3DE', width: `${(left / (24 * 3600)) * 100}%` }} /></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', fontSize: '14px', color: '#B8C4D6', paddingTop: '12px' }}><span>Incident notification</span><span>72 hours</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', fontSize: '14px', color: '#B8C4D6', paddingTop: '4px' }}><span>Final report</span><span>One month</span></div>
          </div>
        </div>
      </div></div>
      <div className="hv-in cs-c" style={{ '--i': 3 }}><div className="hv-l" style={{ '--d': 54 }}>
        <div style={{ background: '#35C3DE', color: '#0B1D3A', borderRadius: '10px', padding: '14px 18px', boxShadow: SHADOW_DARK, display: 'flex', gap: '12px', alignItems: 'center' }}>
          <Tick h={18} color="#0B1D3A" style={{ flex: 'none' }} />
          <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: '16px', lineHeight: 1.25 }}>Written, prioritised remediation roadmap</div>
        </div>
      </div></div>
    </div>
  );
}

// GRC hero: the page's questionnaire card (children) with the frameworks one answer
// is counted against behind it and the first fix in front. Wording is from the page.
export function GrcStage({ children }) {
  const ref = useRef(null);
  const on = useArrive();
  useDrift(ref);
  return (
    <div ref={ref} className={`gs${on ? ' hv-on' : ''}`}>
      <div className="hv-in gs-a" style={{ '--i': 1 }}><div className="hv-l" style={{ '--d': 14 }}>
        <div style={{ background: '#16305A', color: '#FFFFFF', borderRadius: '10px', padding: '14px 18px 120px', boxShadow: SHADOW_DARK }}>
          <div style={{ fontSize: '13px', fontWeight: 700, color: '#B8C4D6' }}>One answer, counted against</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 16px', fontWeight: 700, fontSize: '14px', paddingTop: '4px' }}>
            {['ISO 27001:2022', 'NIST CSF 2.0', 'Cyber Essentials'].map((f) => <span key={f} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', whiteSpace: 'nowrap' }}><Tick h={11} color="#35C3DE" />{f}</span>)}
          </div>
        </div>
      </div></div>
      <div className="hv-in gs-b" style={{ '--i': 2 }}><div className="hv-l" style={{ '--d': 26, boxShadow: SHADOW_DARK, borderRadius: '10px' }}>{children}</div></div>
      <div className="hv-in gs-c" style={{ '--i': 4 }}><div className="hv-l" style={{ '--d': 44 }}>
        <div style={{ background: '#35C3DE', color: '#0B1D3A', borderRadius: '10px', padding: '16px 20px', boxShadow: SHADOW_DARK, display: 'flex', gap: '14px', alignItems: 'baseline' }}>
          <div style={{ fontFamily: DISPLAY, fontWeight: 900, fontSize: '30px', lineHeight: 1 }}>1</div>
          <div><div style={{ fontSize: '13px', fontWeight: 700 }}>Fix first</div><div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: '17px', lineHeight: 1.2 }}>Turn on two-step sign-in for the shared mailboxes</div><div style={{ fontSize: '14px', paddingTop: '3px' }}>Changes 6 answers from No to Yes</div></div>
        </div>
      </div></div>
    </div>
  );
}

// A card (children) in front of one or two lab screens from the price catalogue.
// With no children, the two screens stand on their own.
export function ShotStage({ back, front, backAlt, frontAlt, children }) {
  const ref = useRef(null);
  const on = useArrive();
  useDrift(ref);
  const img = (src, alt) => <img src={src} alt={alt} loading="lazy" style={{ display: 'block', width: '100%', height: 'auto', borderRadius: '10px', boxShadow: SHADOW_DARK }} />;
  return (
    <div ref={ref} className={`ls${children ? ' ls-card' : ' ls-solo'}${on ? ' hv-on' : ''}`}>
      {back && <div className="hv-in ls-a" style={{ '--i': 1 }}><div className="hv-l" style={{ '--d': 14 }}>{img(back, backAlt)}</div></div>}
      {children && <div className="hv-in ls-b" style={{ '--i': 2 }}><div className="hv-l" style={{ '--d': 26, boxShadow: SHADOW_DARK, borderRadius: '10px' }}>{children}</div></div>}
      {front && front !== back && <div className="hv-in ls-c" style={{ '--i': 3 }}><div className="hv-l" style={{ '--d': 42 }}>{img(front, frontAlt)}</div></div>}
    </div>
  );
}

// A card (children) between a back layer and a front layer, any content.
export function LayerStage({ back, front, children }) {
  const ref = useRef(null);
  const on = useArrive();
  useDrift(ref);
  return (
    <div ref={ref} className={`gs${on ? ' hv-on' : ''}`}>
      {back && <div className="hv-in gs-a" style={{ '--i': 1 }}><div className="hv-l" style={{ '--d': 14 }}>{back}</div></div>}
      <div className="hv-in gs-b" style={{ '--i': 2 }}><div className="hv-l" style={{ '--d': 26, boxShadow: SHADOW_DARK, borderRadius: '10px' }}>{children}</div></div>
      {front && <div className="hv-in gs-c" style={{ '--i': 4 }}><div className="hv-l" style={{ '--d': 44 }}>{front}</div></div>}
    </div>
  );
}

export function BackCard({ label, items }) {
  return (
    <div style={{ background: '#16305A', color: '#FFFFFF', borderRadius: '10px', padding: '14px 18px 120px', boxShadow: SHADOW_DARK }}>
      <div style={{ fontSize: '13px', fontWeight: 700, color: '#B8C4D6' }}>{label}</div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 16px', fontWeight: 700, fontSize: '14px', paddingTop: '4px' }}>
        {items.map((f) => <span key={f} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', whiteSpace: 'nowrap' }}><Tick h={11} color="#35C3DE" />{f}</span>)}
      </div>
    </div>
  );
}

export function FrontChip({ small, children }) {
  return (
    <div style={{ background: '#35C3DE', color: '#0B1D3A', borderRadius: '10px', padding: '14px 18px', boxShadow: SHADOW_DARK, display: 'flex', gap: '12px', alignItems: 'center' }}>
      <Tick h={18} color="#0B1D3A" style={{ flex: 'none' }} />
      <div>{small && <div style={{ fontSize: '13px', fontWeight: 700 }}>{small}</div>}<div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: '17px', lineHeight: 1.2 }}>{children}</div></div>
    </div>
  );
}

const CAREER = ['RAF systems architecture', 'MOD and NATO roles', 'Commercial consulting'];
const CERTS6 = ['CISSP-ISSAP', 'CISM', 'CRISC', 'CGEIT', 'CCSP', 'AAISM'];

// About hero: the experience facts from the page, as three layered cards.
export function AboutStage() {
  const ref = useRef(null);
  const on = useArrive();
  useDrift(ref);
  const n = useStepper(on, CERTS6.length, 260, 1200);
  const c = useStepper(on, CAREER.length, 520, 900);
  return (
    <div ref={ref} className={`cs${on ? ' hv-on' : ''}`}>
      <div className="hv-in cs-a" style={{ '--i': 1 }}><div className="hv-l" style={{ '--d': 20 }}>
        <div role="img" aria-label="Six senior certifications: CISSP-ISSAP, CISM, CRISC, CGEIT, CCSP and AAISM" style={{ background: '#FFFFFF', color: '#0B1D3A', borderRadius: '10px', padding: '20px 22px 22px', boxShadow: SHADOW_DARK }}>
          <div aria-hidden="true">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '12px', paddingBottom: '14px' }}>
              <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: '18px' }}>Senior certifications</div>
              <div style={{ fontSize: '14px', color: '#33425C', fontVariantNumeric: 'tabular-nums' }}>{n} of {CERTS6.length}</div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              {CERTS6.map((x, i) => (
                <div key={x} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', border: '1px solid #C5D0DE', borderRadius: '6px', padding: '9px 12px', fontFamily: DISPLAY, fontWeight: 800, fontSize: '15px', background: i < n ? '#F1F5F9' : '#FFFFFF', transition: 'background .3s' }}>
                  <span>{x}</span>
                  <Tick h={12} style={{ clipPath: i < n ? 'inset(0 0 0 0)' : 'inset(0 100% 0 0)', transition: 'clip-path .35s cubic-bezier(.2,.7,.2,1)' }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div></div>
      <div className="hv-in cs-b" style={{ '--i': 2 }}><div className="hv-l" style={{ '--d': 38 }}>
        <div role="img" aria-label="18 years in security: RAF systems architecture, MOD and NATO roles, commercial consulting" style={{ background: '#071225', color: '#FFFFFF', border: '1px solid #2B3D5C', borderRadius: '10px', padding: '18px 22px 12px', boxShadow: SHADOW_DARK }}>
          <div aria-hidden="true">
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px' }}>
              <div style={{ fontFamily: DISPLAY, fontWeight: 900, fontSize: '46px', lineHeight: 1, letterSpacing: '-0.03em' }}>18</div>
              <div style={{ color: '#B8C4D6', fontSize: '15px' }}>years in security</div>
            </div>
            <div style={{ paddingTop: '12px' }}>
              {CAREER.map((x, i) => (
                <div key={x} style={{ display: 'flex', alignItems: 'center', gap: '12px', borderTop: '1px solid #16305A', padding: '9px 0', fontSize: '15px', color: i < c ? '#FFFFFF' : '#8FA1BD', transition: 'color .35s' }}>
                  <div style={{ flex: 'none', width: '8px', height: '8px', background: i < c ? '#35C3DE' : '#2B3D5C', transition: 'background .35s' }} />{x}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div></div>
      <div className="hv-in cs-c" style={{ '--i': 3 }}><div className="hv-l" style={{ '--d': 54 }}><FrontChip small="Accredited trainer">APMG for CISM and CRISC</FrontChip></div></div>
    </div>
  );
}
