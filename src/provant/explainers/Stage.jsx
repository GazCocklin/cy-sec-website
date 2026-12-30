// Plays one of the photographic explainers (markup.js, explainers.css): home, consultancy or ai.
// The stage is drawn at 1200 by 640 and scaled to its box. It starts the first time
// it is 40% in view and plays once; "Play again" restarts it. With reduced motion, or
// without JavaScript, the closing frame is shown and nothing moves.
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { prefersStill } from '../useProvantPage';
import { homeHtml, consultancyHtml, aiHtml } from './markup';
import './explainers.css';

const SHOWS = {
  home: {
    cls: 'fx v-hb', html: homeHtml, last: 18, docStart: 14,
    waits: [700, 360, 360, 360, 360, 360, 360, 360, 360, 1500, 1700, 1700, 1300, 1300, 2400, 3600, 3600, 3600, 1600],
  },
  consultancy: {
    cls: 'fx v-con v-conb', html: consultancyHtml, last: 14, docStart: 99,
    waits: [600, 600, 600, 600, 600, 2500, 1800, 1700, 1400, 1500, 2600, 1700, 2700, 2700, 3800],
  },
  // Four stations: the pan to the fourth is step 14 and the closing frame is step 18.
  ai: {
    cls: 'fx v-con v-conb v-ai', html: aiHtml, last: 18, docStart: 99,
    waits: [600, 600, 600, 600, 600, 2500, 1800, 1700, 1400, 2600, 3200, 1700, 2700, 2700, 3600, 1600, 1300, 1300, 3800],
  },
};

// cta, when given, is { to, label }: a button under the stage that appears with the closing frame.
export default function Stage({ show, label, dark = false, className = '', id, cta = null }) {
  const S = SHOWS[show];
  const box = useRef(null);
  const stage = useRef(null);
  const timer = useRef(null);
  const [t, setT] = useState(S.last);
  const [rs, setRs] = useState(false);
  const [k, setK] = useState(0.9333);
  const [canPlay, setCanPlay] = useState(false);
  const inner = useMemo(() => ({ __html: S.html() }), [S]);

  const play = useCallback(() => {
    clearTimeout(timer.current);
    let step = -1;
    const go = () => {
      if (step >= S.last) return;
      step += 1;
      setT(step);
      timer.current = setTimeout(go, S.waits[step + 1] || 600);
    };
    setT(-1);
    setRs(true);
    // Two frames with transitions off, so the reset is drawn before anything moves.
    timer.current = setTimeout(() => { setRs(false); timer.current = setTimeout(go, S.waits[0]); }, 80);
  }, [S]);

  useEffect(() => {
    const el = box.current;
    if (!el) return undefined;
    const fit = () => { if (el.clientWidth) setK(el.clientWidth / 1200); };
    fit();
    const ro = 'ResizeObserver' in window ? new ResizeObserver(fit) : null;
    if (ro) ro.observe(el);
    if (prefersStill() || !('IntersectionObserver' in window)) return () => { if (ro) ro.disconnect(); };
    setCanPlay(true);
    setT(-1);
    setRs(true);
    let played = false;
    const io = new IntersectionObserver((entries) => {
      if (entries.some((en) => en.isIntersecting) && !played) { played = true; play(); }
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { clearTimeout(timer.current); io.disconnect(); if (ro) ro.disconnect(); };
  }, [play]);

  // The proof sheets on the homepage are held up, then laid down, one step apart.
  useEffect(() => {
    if (!stage.current) return;
    stage.current.querySelectorAll('.fd').forEach((d, i) => {
      d.classList.toggle('up', t >= S.docStart + i);
      d.classList.toggle('gone', t >= S.docStart + 1 + i);
    });
  }, [t, S]);

  let cls = 'xp';
  for (let i = 0; i <= t; i += 1) cls += ` on-${i}`;
  if (rs) cls += ' rs';

  return (
    <div className={className} id={id}>
      <div ref={box} className={`xpw ${S.cls}`} role="img" aria-label={label}>
        <div ref={stage} aria-hidden="true" className={cls} style={{ transform: `scale(${k})` }} dangerouslySetInnerHTML={inner} />
      </div>
      <div className={`xpbar${dark ? ' dk' : ''}`}>
        {cta ? <Link to={cta.to} className={`xpcta${t >= S.last ? ' on' : ''}`} tabIndex={t >= S.last ? 0 : -1}>{cta.label}</Link> : <span />}
        <button type="button" className={canPlay && t >= S.last ? 'on' : ''} tabIndex={canPlay && t >= S.last ? 0 : -1} onClick={play}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.6-5.9" /><path d="M4 4v5h5" /></svg>
          Play again
        </button>
      </div>
    </div>
  );
}
