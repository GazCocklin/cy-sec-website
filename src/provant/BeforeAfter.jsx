// Before-and-after hero for the Provant GRC page. It plays once when it comes into view:
// the "before" clutter lands, one wipe takes the desk to "after", the customer's email
// arrives, and only then does a handle appear to drag back and compare.
// With reduced motion the "after" state is shown with the handle. The stage stays hidden
// until the script has sized it, so the prerendered page never shows it at the wrong scale.
//
// The right-hand screen is the real "Ready to send" view (public/provant/grc/send.webp and
// home.webp) set into the photograph. The spreadsheet, the messages, the sticky notes and
// the customer's email are invented for Tessel Group, the example company on this page,
// and the stage carries an "Illustrative example" label: the product is in development and
// GrcSections.jsx says not to present it as shipped.
// Photograph: stock image from Unsplash (free licence), graded twice.
import React, { useEffect, useRef } from 'react';
import { prefersStill } from './useProvantPage';
import './grc-before-after.css';

const STAGE = `<div class="gb-cv">
<div class="gb-L"><img decoding="async" src="/provant/grc/before-after/before.webp" alt="">
<div class="gb-cap gb-b"><div class="gb-k"><i></i>17:40</div><div class="gb-h">62 questions.<br>6 answered.<br>Due tomorrow.</div></div>
<div class="gb-toast gb-t1"><div class="gb-f"><b>Tessel Group Procurement</b><span>16:52</span></div><div class="gb-s">Supplier security questionnaire</div><div class="gb-t">Please return all 62 answers by tomorrow. The contract depends on it.</div></div>
<div class="gb-toast gb-t2"><div class="gb-f"><b>IT provider</b><span>17:21</span></div><div class="gb-s">RE: RE: pen test report</div><div class="gb-t">Not sure we have the latest one. Who commissioned it?</div></div>
<div class="gb-toast gb-t3"><div class="gb-f"><b>Sales</b><span>17:38</span></div><div class="gb-s">Any update for Tessel?</div><div class="gb-t">No answers, no contract.</div></div>
<div class="gb-note gb-n1">shared mailbox sign-in??</div><div class="gb-note gb-n2">backup test &ndash; when?!</div><div class="gb-note gb-n3">ask IT (again)</div><div class="gb-note gb-n4">same Qs as last time&hellip;</div>
</div>
<div class="gb-aw"><div class="gb-ai"><div class="gb-L"><img decoding="async" src="/provant/grc/before-after/after.webp" alt="">
<div class="gb-cap gb-a"><div class="gb-k">With</div><svg aria-hidden="true" class="gb-lg" viewBox="40 -752 5374 976"><path fill="#0B1D3A" d="M50 204V-529H210V-490Q273 -536 352 -536Q428 -536 489.0 -499.5Q550 -463 586.0 -401.5Q622 -340 622 -264Q622 -188 585.5 -126.5Q549 -65 486.5 -29.0Q424 7 347 7Q310 7 276.0 -2.0Q242 -11 212 -28V204ZM324 -130Q364 -130 395.0 -147.5Q426 -165 444.5 -195.5Q463 -226 463 -264Q463 -302 444.5 -332.5Q426 -363 394.5 -380.5Q363 -398 324 -398Q290 -398 262.0 -387.5Q234 -377 212 -356V-171Q233 -152 262.0 -141.0Q291 -130 324 -130ZM676 0V-529H838V-476Q864 -508 899.0 -524.5Q934 -541 977 -541Q1020 -540 1038 -528V-387Q1022 -395 1002.0 -399.0Q982 -403 961 -403Q923 -403 890.5 -385.5Q858 -368 838 -336V0ZM1341 10Q1260 10 1195.0 -26.5Q1130 -63 1092.0 -125.0Q1054 -187 1054 -264Q1054 -341 1092.0 -403.5Q1130 -466 1195.0 -502.5Q1260 -539 1341 -539Q1422 -539 1487.0 -502.5Q1552 -466 1590.0 -403.5Q1628 -341 1628 -264Q1628 -187 1590.0 -125.0Q1552 -63 1487.0 -26.5Q1422 10 1341 10ZM1341 -130Q1378 -130 1407.0 -148.0Q1436 -166 1453.0 -196.5Q1470 -227 1470 -264Q1470 -302 1453.0 -332.5Q1436 -363 1406.5 -381.0Q1377 -399 1341 -399Q1305 -399 1275.5 -381.0Q1246 -363 1229.0 -332.5Q1212 -302 1212 -264Q1212 -227 1229.0 -196.5Q1246 -166 1275.5 -148.0Q1305 -130 1341 -130ZM2473 9Q2417 9 2373.5 -12.0Q2330 -33 2305.5 -70.0Q2281 -107 2281 -155Q2281 -231 2338.5 -272.5Q2396 -314 2499 -314Q2561 -314 2619 -299V-325Q2619 -365 2593.5 -384.5Q2568 -404 2518 -404Q2487 -404 2448.5 -394.0Q2410 -384 2358 -362L2300 -481Q2365 -510 2425.5 -524.5Q2486 -539 2547 -539Q2657 -539 2718.0 -486.5Q2779 -434 2779 -339V0H2619V-32Q2587 -10 2551.5 -0.5Q2516 9 2473 9ZM2435 -158Q2435 -133 2457.0 -119.0Q2479 -105 2518 -105Q2547 -105 2572.5 -111.0Q2598 -117 2619 -130V-198Q2596 -204 2572.0 -207.0Q2548 -210 2523 -210Q2481 -210 2458.0 -196.5Q2435 -183 2435 -158ZM2849 0V-529H3011V-493Q3071 -539 3153 -539Q3215 -539 3262.5 -512.0Q3310 -485 3337.0 -437.0Q3364 -389 3364 -326V0H3202V-304Q3202 -348 3176.0 -374.0Q3150 -400 3106 -400Q3075 -400 3051.5 -389.0Q3028 -378 3011 -358V0ZM3705 7Q3610 7 3561.5 -35.5Q3513 -78 3513 -161V-394H3406V-529H3513V-665L3675 -700V-529H3823V-394H3675V-193Q3675 -158 3690.5 -143.5Q3706 -129 3745 -129Q3765 -129 3781.5 -131.5Q3798 -134 3818 -140V-9Q3796 -2 3762.0 2.5Q3728 7 3705 7Z"></path><path fill="#35C3DE" d="M1842 0 1616 -529H1792L1923 -205L2140.1203703703704 -742.0H2316.998109640832L2000 0Z"></path><path fill="#0B1D3A" d="M4273 214Q4219 214 4167.0 200.5Q4115 187 4073 163L4108 96Q4152 119 4191.0 130.0Q4230 141 4270 141Q4339 141 4375.0 108.5Q4411 76 4411 12V-52Q4343 4 4255 4Q4185 4 4127.5 -30.5Q4070 -65 4036.0 -124.0Q4002 -183 4002 -255Q4002 -327 4036.0 -386.0Q4070 -445 4127.5 -479.5Q4185 -514 4257 -514Q4299 -514 4339.0 -499.5Q4379 -485 4412 -458V-505H4497V12Q4497 109 4439.0 161.5Q4381 214 4273 214ZM4264 -71Q4310 -71 4348.0 -88.0Q4386 -105 4411 -136V-374Q4386 -404 4347.5 -421.0Q4309 -438 4264 -438Q4214 -438 4173.5 -414.0Q4133 -390 4110.0 -348.5Q4087 -307 4087 -255Q4087 -203 4110.5 -161.5Q4134 -120 4174.0 -95.5Q4214 -71 4264 -71ZM4615 0V-505H4701V-436Q4725 -474 4760.0 -495.0Q4795 -516 4841 -516Q4869 -516 4890 -508V-430Q4877 -436 4863.0 -438.0Q4849 -440 4835 -440Q4790 -440 4755.5 -415.0Q4721 -390 4701 -342V0ZM5204 9Q5132 9 5073.5 -25.5Q5015 -60 4980.5 -119.5Q4946 -179 4946 -253Q4946 -326 4980.5 -385.0Q5015 -444 5073.5 -479.5Q5132 -515 5204 -515Q5261 -515 5313.0 -493.5Q5365 -472 5404 -433L5350 -373Q5321 -405 5283.5 -421.0Q5246 -437 5206 -437Q5157 -437 5117.5 -412.5Q5078 -388 5054.5 -346.5Q5031 -305 5031 -253Q5031 -201 5054.5 -159.0Q5078 -117 5118.0 -92.5Q5158 -68 5207 -68Q5247 -68 5282.5 -83.5Q5318 -99 5349 -130L5402 -73Q5362 -34 5311.0 -12.5Q5260 9 5204 9Z"></path></svg>
<div class="gb-h"><em>58 of 62</em> answered from your controls.</div></div>
<div class="gb-mail"><div class="gb-mb"><span></span><span></span><span></span><em>Inbox</em></div>
<div class="gb-mh"><div class="gb-av">TG</div><div><div class="gb-fr">Tessel Group Procurement</div><div class="gb-to">to you</div></div><div class="gb-nw">New</div></div>
<div class="gb-sj">Security review passed. Contract attached.</div>
<p>Thank you for the quick return. Your answers and evidence cover everything our security team asked for.</p>
<p class="gb-p2">The supplier agreement is attached for signature.</p>
<div class="gb-at"><svg viewBox="0 0 24 24" fill="none"><path d="M6 2.8h8.2L19 7.6v13.6H6z" fill="#fff" stroke="#C4372B" stroke-width="1.5" stroke-linejoin="round"/><path d="M14 3v5h5" stroke="#C4372B" stroke-width="1.5" stroke-linejoin="round"/><rect x="3" y="12" width="13" height="6.4" rx="1.2" fill="#C4372B"/><text x="9.5" y="17" text-anchor="middle" font-family="Arial,sans-serif" font-size="4.6" font-weight="700" fill="#fff">PDF</text></svg><div><b>Supplier agreement.pdf</b><span>For signature</span></div></div>
</div>
</div></div></div>
</div>
<div class="gb-rule"></div>
<button class="gb-knob" role="slider" aria-label="Reveal: before on the left, after on the right" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50"><svg viewBox="0 0 24 24" fill="none" stroke="#0B1D3A" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l-6 6 6 6"/><path d="M15 6l6 6-6 6"/></svg></button>
<div class="gb-hint">Drag to see before</div>
<div class="gb-ill">Illustrative example</div><div class="gb-lab gb-b">Before</div><div class="gb-lab gb-a">After</div>
`;
const UNDER = `<div><div class="gb-k">Before</div><div class="gb-h">62 questions. 6 answered. Due tomorrow.</div></div><div><div class="gb-k">With Provant GRC</div><div class="gb-h">58 of 62 answered. Contract on its way.</div></div></div>
`;
const LABEL = "Before and after. Before: a customer's 62-question security questionnaire open in a spreadsheet, 6 answered, due tomorrow, with the contract depending on it. After: the same questionnaire in Provant GRC with 58 of 62 answered from your controls, and an email from the customer saying the security review passed with the contract attached.";

export default function BeforeAfter() {
  const box = useRef(null);
  useEffect(() => {
    const ba = box.current;
    if (!ba) return undefined;
    const q = (c) => ba.querySelector(`.gb-${c}`);
    const cv = q('cv'); const aw = q('aw'); const ai = q('ai'); const rule = q('rule'); const knob = q('knob'); const hint = q('hint');
    const lb = ba.querySelector('.gb-lab.gb-b'); const la = ba.querySelector('.gb-lab.gb-a');
    const cl = ba.classList;
    let k = 1; let ox = 0; let w = 1200; let p = 0; let raf = 0; let anim = 0; let tm = 0; let drag = false;
    const draw = () => {
      const x = p * w; const xc = (x - ox) / k;
      aw.style.transform = `translateX(${xc}px)`; ai.style.transform = `translateX(${-xc}px)`;
      rule.style.transform = `translateX(${x}px)`; knob.style.transform = `translateX(${x}px)`;
      hint.style.transform = `translateX(${Math.max(x, 70)}px) translateX(-50%)`;
      knob.setAttribute('aria-valuenow', Math.round(p * 100));
      la.style.visibility = p > 0.9 ? 'hidden' : 'visible'; lb.style.visibility = p < 0.12 ? 'hidden' : 'visible';
    };
    const fit = () => {
      w = ba.clientWidth; if (!w) return;
      cl.toggle('gb-nar', w < 640);
      k = Math.max(w / 1200, ba.clientHeight / 680); ox = (w - 1200 * k) / 2;
      cv.style.transform = `translateX(${ox - w / 2}px) scale(${k})`; draw();
    };
    const set = (v) => { p = Math.min(1, Math.max(0, v)); if (!raf) raf = requestAnimationFrame(() => { raf = 0; draw(); }); };
    const stop = () => { cancelAnimationFrame(anim); anim = 0; clearTimeout(tm); };
    const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - ((-2 * t + 2) ** 3) / 2);
    const to = (v, ms, then) => {
      const a = p; const t0 = performance.now();
      const f = (now) => { const t = Math.min(1, (now - t0) / ms); p = a + (v - a) * ease(t); draw(); if (t < 1) anim = requestAnimationFrame(f); else { anim = 0; if (then) then(); } };
      anim = requestAnimationFrame(f);
    };
    const rest = () => Math.max(0.05, 36 / w);
    const play = () => {
      stop(); cl.remove('gb-go', 'gb-used', 'gb-live', 'gb-wipe', 'gb-won-on'); p = 1; draw();
      void ba.offsetWidth; cl.add('gb-go');
      tm = setTimeout(() => {
        cl.add('gb-wipe');
        to(0, 2000, () => {
          cl.remove('gb-wipe'); cl.add('gb-won-on');
          tm = setTimeout(() => { cl.add('gb-wipe'); to(rest(), 700, () => cl.add('gb-live')); }, 3900);
        });
      }, 3200);
    };
    const at = (e) => { const r = ba.getBoundingClientRect(); return (e.clientX - r.left) / r.width; };
    const down = (e) => { if (!cl.contains('gb-live')) return; stop(); drag = true; cl.add('gb-used'); try { ba.setPointerCapture(e.pointerId); } catch (_) { /* older browsers */ } set(at(e)); };
    const move = (e) => { if (drag) set(at(e)); };
    const up = () => { drag = false; };
    const key = (e) => {
      const d = { ArrowLeft: -0.04, ArrowRight: 0.04, Home: -1, End: 1 }[e.key];
      if (d && cl.contains('gb-live')) { e.preventDefault(); stop(); cl.add('gb-used'); set(p + d); }
    };
    ba.addEventListener('pointerdown', down); ba.addEventListener('pointermove', move);
    ba.addEventListener('pointerup', up); ba.addEventListener('pointercancel', up); knob.addEventListener('keydown', key);
    const ro = 'ResizeObserver' in window ? new ResizeObserver(fit) : null;
    if (ro) ro.observe(ba);
    window.addEventListener('resize', fit);
    fit();
    cl.add('gb-rdy');
    let io = null;
    if (prefersStill() || !('IntersectionObserver' in window)) { cl.add('gb-go', 'gb-live', 'gb-won-on'); p = rest(); draw(); } else {
      p = 1; draw();
      let done = false;
      io = new IntersectionObserver((es) => { if (!done && es.some((x) => x.isIntersecting)) { done = true; play(); } }, { threshold: 0.45 });
      io.observe(ba);
    }
    return () => {
      stop(); cancelAnimationFrame(raf); if (io) io.disconnect(); if (ro) ro.disconnect(); window.removeEventListener('resize', fit);
      ba.removeEventListener('pointerdown', down); ba.removeEventListener('pointermove', move);
      ba.removeEventListener('pointerup', up); ba.removeEventListener('pointercancel', up); knob.removeEventListener('keydown', key);
    };
  }, []);
  return (
    <div className="gb-wrap">
      <div ref={box} className="gb-ba" role="group" aria-label={LABEL} dangerouslySetInnerHTML={{ __html: STAGE }} />
      <div className="gb-under" dangerouslySetInnerHTML={{ __html: UNDER }} />
    </div>
  );
}
