// Consultancy hero: one piece of work as a journey. Client, then scoping, then delivery.
// Gaz asked (22-Dec-2026) for this to stop looking like the homepage's stacked proof
// cards and to read as a route instead. A line runs through three numbered stops and
// fills as the work moves along; each stop lights when the line reaches it.
// Every phrase is taken from this page or the homepage. Nothing here is a new claim.
import React, { useEffect, useRef, useState } from 'react';
import { Tick } from './parts';
import { prefersStill } from './useProvantPage';
import { useArrive } from './homeV2';

const SSR = typeof window === 'undefined';
const ASKS = ['The board asks: are we secure?', 'An audit date is set.', 'A customer sends a security questionnaire.', 'DORA or NIS2 now applies to you.'];
const SCOPE = [['Work', 'Assessment or virtual CISO'], ['Level', 'Lead or Embedded'], ['Days', 'Set to your organisation']];
const DONE = ['Findings ranked', 'Prioritised plan', 'Progress reported to your board'];
// How far down the route the line has filled at each stage, as a share of its height.
const FILL = [0.12, 0.5, 0.84, 1];

export default function ConsultJourney() {
  const on = useArrive();
  const still = SSR || prefersStill();
  const [stage, setStage] = useState(still ? 3 : 0); // 0 client, 1 scoping, 2 delivery, 3 done
  const [sub, setSub] = useState(still ? 3 : 0);      // rows shown inside the current stop
  const [ask, setAsk] = useState(0);
  const timer = useRef(null);

  useEffect(() => {
    if (still) return undefined;
    // One beat every 650ms. A stop takes four beats: arrive, then three rows.
    let beat = 0;
    timer.current = setInterval(() => {
      beat += 1;
      if (beat <= 2) { setStage(0); setSub(0); }            // the client's question
      else if (beat <= 6) { setStage(1); setSub(beat - 3); } // scoping fills in
      else if (beat <= 10) { setStage(2); setSub(beat - 7); } // delivery ticks off
      else if (beat <= 15) { setStage(3); setSub(3); }        // hold on the finished route
      else { beat = 0; setStage(0); setSub(0); setAsk((v) => (v + 1) % ASKS.length); }
    }, 650);
    return () => clearInterval(timer.current);
  }, [still]);

  const scopeN = stage > 1 ? 3 : stage === 1 ? sub : 0;
  const doneN = stage > 2 ? 3 : stage === 2 ? sub : 0;
  const lit = (i) => (stage >= i ? ' cj-lit' : '');

  return (
    <div className={`cj${on ? ' cj-on' : ''}${stage === 3 ? ' cj-done' : ''}`} role="img" aria-label="How the work runs. One: the client brings a question, such as the board asking whether you are secure. Two: scoping agrees the work, the level and the days. Three: delivery ranks the findings, sets a prioritised plan and reports progress to your board.">
      <div aria-hidden="true">
        <svg className="cj-route" viewBox="0 0 100 600" preserveAspectRatio="none">
          <path d="M9 66 C 9 176, 91 160, 91 270 S 9 382, 9 492" />
        </svg>
        <svg className="cj-route cj-fill" viewBox="0 0 100 600" preserveAspectRatio="none" style={{ clipPath: `inset(0 0 ${(1 - FILL[stage]) * 100}% 0)` }}>
          <path d="M9 66 C 9 176, 91 160, 91 270 S 9 382, 9 492" />
        </svg>

        <div className={`cj-stop cj-1${lit(0)}`}>
          <div className="cj-node">1</div>
          <div className="cj-card cj-white">
            <div className="cj-k">Client</div>
            <div className="cj-ask" key={ask}>{ASKS[ask]}</div>
            <div className="cj-note">It starts with what you have to prove.</div>
          </div>
        </div>

        <div className={`cj-stop cj-2${lit(1)}`}>
          <div className="cj-node">2</div>
          <div className="cj-card cj-dark">
            <div className="cj-k">Scoping</div>
            {SCOPE.map(([k, v], i) => (
              <div key={k} className={`cj-row${i < scopeN ? ' in' : ''}`}><span>{k}</span><b>{v}</b></div>
            ))}
          </div>
        </div>

        <div className={`cj-stop cj-3${lit(2)}`}>
          <div className="cj-node">{stage === 3 ? <Tick h={15} color="#0B1D3A" /> : '3'}</div>
          <div className="cj-card cj-white">
            <div className="cj-k">Delivery</div>
            {DONE.map((d, i) => (
              <div key={d} className={`cj-row cj-tick${i < doneN ? ' in' : ''}`}><b>{d}</b><Tick h={14} /></div>
            ))}
            <div className="cj-proof"><Tick h={13} color="#0B1D3A" />Proof you can show</div>
          </div>
        </div>
      </div>
    </div>
  );
}
