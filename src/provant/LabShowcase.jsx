import React, { useEffect, useRef, useState } from 'react';
import { prefersStill } from './useProvantPage';

// The Learn hero picture: one real lab at a time, as a learner sees it once a device is open
// (briefing on the left, the tool on the right). The pictures are taken from the live labs on a
// local rig, so they show what is on sale today. Retake them when the lab look changes.
const LABS = [
  { key: 'firewall', tab: 'Firewall', exam: 'Security+', lab: 'Firewall Policy Audit: Remote Access',
    alt: 'A Provant Learn lab: the briefing and task beside a firewall console listing its policies' },
  { key: 'siem', tab: 'SIEM', exam: 'CySA+', lab: 'SIEM Log Correlation and Incident Triage',
    alt: 'A Provant Learn lab: the briefing beside a SIEM console with a queue of 25 open alerts' },
  { key: 'ssh', tab: 'Terminal', exam: 'Security+', lab: 'SSH Hardening: Daemon Configuration Review',
    alt: 'A Provant Learn lab: the briefing and task beside a Linux terminal on a server' },
  { key: 'servicedesk', tab: 'Service desk', exam: 'A+ Core 2', lab: 'Ticket Triage, Prioritisation and Documentation Quality',
    alt: 'A Provant Learn lab: the briefing beside a service desk queue of four open tickets' },
];
const HOLD = 5200; // ms each lab stays up while the pictures turn by themselves

export default function LabShowcase() {
  const [at, setAt] = useState(0);
  const [auto, setAuto] = useState(!prefersStill());
  const [held, setHeld] = useState(false); // pointer or keyboard focus is on the picture
  const [ready, setReady] = useState(false); // the other three pictures load after the first paint
  const tabs = useRef([]);

  useEffect(() => { setReady(true); }, []);
  useEffect(() => {
    if (!auto || held) return undefined;
    const t = setTimeout(() => setAt((i) => (i + 1) % LABS.length), HOLD);
    return () => clearTimeout(t);
  }, [at, auto, held]);

  const pick = (i) => { setAuto(false); setAt(i); };
  const onKey = (e) => {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (at + step + LABS.length) % LABS.length;
    pick(next);
    tabs.current[next]?.focus();
  };
  const now = LABS[at];

  return (
    <div className="lsx" onMouseEnter={() => setHeld(true)} onMouseLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
      <div className="lsx-frame" id="lsx-panel" role="tabpanel" aria-label={`${now.exam}: ${now.lab}`}>
        {LABS.map((l, i) => ((i === 0 || ready) ? (
          <img key={l.key} src={`/screenshots/learn-lab-${l.key}.webp`} width="1800" height="1069" alt={i === at ? l.alt : ''}
            aria-hidden={i === at ? undefined : 'true'} className={`lsx-img${i === at ? ' lsx-on' : ''}`}
            decoding="async" />
        ) : null))}
      </div>
      <div className="lsx-tabs" role="tablist" aria-label="Lab types" onKeyDown={onKey}>
        {LABS.map((l, i) => (
          <button key={l.key} type="button" role="tab" ref={(el) => { tabs.current[i] = el; }} aria-selected={i === at} aria-controls="lsx-panel"
            tabIndex={i === at ? 0 : -1} className={`lsx-tab${i === at ? ' lsx-tab-on' : ''}`} onClick={() => pick(i)}>
            <span className="lsx-bar" aria-hidden="true"><span key={`${at}-${auto}-${held}`} className={i === at && auto && !held ? 'lsx-run' : ''} style={{ animationDuration: `${HOLD}ms` }}></span></span>
            {l.tab}
          </button>
        ))}
      </div>
      <div className="lsx-cap"><strong>{now.exam}</strong><span>{now.lab}</span></div>
    </div>
  );
}
