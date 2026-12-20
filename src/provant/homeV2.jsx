// Visual pieces for the homepage trial (/home-v2): a moving, layered hero and
// layered visuals for the three product rows. Hand-built; there is no canvas
// design for these yet.
//
// What is real and what is drawn:
// - The SIEM, packet-capture and readiness images are real Provant Learn screens
//   (public/screenshots, public/provant).
// - The terminal is drawn here, typing the commands and output shown in the real
//   Linux lab screenshot (public/screenshots/fl-linux-cli.png).
// - The score and domain figures are the ones in the readiness screenshot.
// - The sprint, vCISO and questionnaire cards are illustrations of the services.
import React, { useEffect, useRef, useState } from 'react';
import ProvantNav from './ProvantNav';
import { prefersStill } from './useProvantPage';
import { TICK, DISPLAY, WRAP, BTN_BRIGHT, LINK, Tick, useSeen, useEase, useStepper } from './parts';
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

function SprintCard({ run }) {
  const n = useStepper(run, 3, 520, 1500);
  return (
    <div role="img" aria-label="DORA compliance sprint, week 6 of 8" style={{ background: '#FFFFFF', color: '#0B1D3A', borderRadius: '10px', padding: '16px 18px 18px', boxShadow: '0 28px 60px -22px rgba(1,6,16,.85)' }}>
      <div aria-hidden="true">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '12px' }}>
          <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: '16px', whiteSpace: 'nowrap' }}>DORA sprint</div>
          <div style={{ fontSize: '13px', color: '#33425C', whiteSpace: 'nowrap' }}>Week 6 of 8</div>
        </div>
        <div style={{ display: 'flex', gap: '4px', marginTop: '12px' }}>
          {[2, 3, 2, 1].map((w, i) => (
            <div key={i} style={{ flex: `${w} 1 0`, height: '8px', background: i < n ? '#0891B2' : '#DCE4EE', transition: 'background .35s' }} />
          ))}
        </div>
      </div>
    </div>
  );
}

// True shortly after mount, so entrance transitions run. A timer backs up the
// animation frame because a tab opened in the background gets no frames.
function useArrive() {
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
          <p className="hv-fade" style={{ '--i': 3, margin: 0, fontSize: 'clamp(19px, 1.6vw, 22px)', lineHeight: 1.4, color: '#D5DEEB', maxWidth: '500px' }}>Board-level security leadership, audit readiness and certification training from one UK firm.</p>
          <div className="hv-fade" style={{ '--i': 4, display: 'flex', gap: '12px 28px', flexWrap: 'wrap', alignItems: 'center' }}>
            <a href="#contact" style={{ ...BTN_BRIGHT }}>Book a consultation</a>
            <a href="#advisory" style={{ ...LINK, color: '#FFFFFF' }}>See what we do</a>
          </div>
          <div className="hv-fade hv-stats" style={{ '--i': 5 }}>
            {[['1,000+', 'people trained'], ['10+', 'countries'], ['6', 'compliance frameworks']].map(([big, small]) => (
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
          <div className="hv-in hv-a" style={{ '--i': 2 }}><div className="hv-l" style={{ '--d': 18 }}>
            <img src="/screenshots/fl-siem.png" width="1834" height="1182" alt="A Provant Learn lab: a SIEM console with three critical alerts to triage" style={{ display: 'block', width: '100%', height: 'auto', borderRadius: '10px', boxShadow: '0 34px 70px -24px rgba(1,6,16,.85)' }} />
          </div></div>
          <div className="hv-in hv-d" style={{ '--i': 5 }}><div className="hv-l" style={{ '--d': 46 }}><SprintCard run={go} /></div></div>
          <div className="hv-in hv-b" style={{ '--i': 3 }}><div className="hv-l" style={{ '--d': 32 }}><Terminal run={go} /></div></div>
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
        <div style={{ fontSize: '16px', color: '#33425C' }}>Clients include</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 34px', fontFamily: DISPLAY, fontWeight: 800, fontSize: '22px', letterSpacing: '-0.01em' }}>
          {['CompTIA', 'BCS', 'Firebrand', 'Masterschool', 'Learning People', 'SudoCyber'].map((c) => <span key={c}>{c}</span>)}
        </div>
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

export function GrcVisual() {
  const ref = useRef(null);
  const seen = useSeen(ref, 0.35);
  const n = useStepper(seen, 2, 900, 700);
  return (
    <div ref={ref} className={`lv lv-grc${seen ? ' lv-on' : ''}`}>
      <div className="lv-base" style={{ background: '#FFFFFF', border: '1px solid #C5D0DE', padding: '44px 44px 130px', boxSizing: 'border-box', display: 'flex', flexWrap: 'wrap', gap: '24px 44px', alignItems: 'center', boxShadow: '0 30px 60px -32px rgba(11,29,58,.35)' }}>
        <div style={{ fontFamily: DISPLAY, fontWeight: 900, fontSize: 'clamp(96px, 12vw, 168px)', lineHeight: 0.85, letterSpacing: '-0.05em', color: '#0B1D3A' }}>6+</div>
        <div style={{ flex: '1 1 200px', minWidth: 0, display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: '24px', lineHeight: 1.2, paddingBottom: '16px' }}>compliance frameworks in one platform</div>
          <div style={{ borderTop: '1px solid #C5D0DE', padding: '12px 0', fontWeight: 500 }}>Unlimited users</div>
          <div style={{ borderTop: '1px solid #C5D0DE', borderBottom: '1px solid #C5D0DE', padding: '12px 0', fontWeight: 500 }}>Board-ready PDF reports</div>
        </div>
      </div>
      <div className="lv-over lv-over-br" role="img" aria-label="A questionnaire answer being drafted: Is multi-factor authentication enforced for remote access? Yes, from your answer that two-step sign-in is on for every member of staff.">
        <div aria-hidden="true" style={{ background: '#0B1D3A', color: '#FFFFFF', borderRadius: '10px', padding: '20px 22px', boxShadow: '0 30px 60px -22px rgba(11,29,58,.6)' }}>
          <div style={{ fontSize: '13px', color: '#B8C4D6' }}>Supplier security questionnaire · question 12 of 62</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px', marginTop: '8px' }}>
            <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: '18px', lineHeight: 1.25 }}>Is multi-factor authentication enforced for remote access?</div>
            <div style={{ flex: 'none', display: 'inline-flex', alignItems: 'center', gap: '6px', borderRadius: '6px', padding: '4px 10px', fontWeight: 700, fontSize: '14px', background: n >= 1 ? '#35C3DE' : 'transparent', color: n >= 1 ? '#0B1D3A' : '#B8C4D6', border: `1px solid ${n >= 1 ? '#35C3DE' : '#2B3D5C'}`, transition: 'background .35s, color .35s, border-color .35s' }}>{n >= 1 ? <><Tick h={11} color="#0B1D3A" />Yes</> : 'Drafting'}</div>
          </div>
          <div style={{ fontSize: '15px', color: '#D5DEEB', marginTop: '10px', opacity: n >= 2 ? 1 : 0, transform: n >= 2 ? 'none' : 'translateY(6px)', transition: 'opacity .4s, transform .4s' }}>From your answer: two-step sign-in is on for every member of staff.</div>
        </div>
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
        if (en.isIntersecting) { en.target.classList.add('sq-on'); io.unobserve(en.target); }
      });
    }, { threshold: 0.2 });
    blocks.forEach((b) => io.observe(b));
    return () => io.disconnect();
  }, []);
}

const PHASES = [['Weeks 1 to 2', 'Discovery and scoping'], ['Weeks 3 to 5', 'Gap assessment'], ['Weeks 6 to 7', 'Remediation strategy'], ['Week 8 onward', 'Implementation support']];

// Consultancy hero: the sprint's four phases stepping through, the NIS2 reporting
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
        <div role="img" aria-label="DORA compliance sprint: eight weeks in four phases, from discovery and scoping to implementation support" style={{ background: '#FFFFFF', color: '#0B1D3A', borderRadius: '10px', padding: '20px 22px 8px', boxShadow: SHADOW_DARK }}>
          <div aria-hidden="true">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '12px', paddingBottom: '12px' }}>
              <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: '18px' }}>DORA sprint</div>
              <div style={{ fontSize: '14px', color: '#33425C' }}>8 weeks</div>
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
