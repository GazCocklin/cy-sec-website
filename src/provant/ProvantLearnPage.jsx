import React, { useEffect, useRef, useState } from 'react';
import Seo from './Seo';
import { Link } from 'react-router-dom';
import ProvantNav from './ProvantNav';
import ProvantFooter from './ProvantFooter';
import useProvantPage, { prefersStill } from './useProvantPage';
import { LearnStage, ExamTimer, NextUpChip } from './homeV2';
import { ExamLogo } from './Logos';
import { ProvantBuy } from './parts';
import './provant.css';
import { CERTS, CONTENT, formatPrice, labsLine, lookup, priceOf, savingOf } from '@/lib/catalogue';
import { LEARN_URL } from '@/lib/learnUrl';

// Markup follows the approved design canvas (Provant brand directions).
export default function ProvantLearnPage() {
  useProvantPage();
  // Prices come from the catalogue (single source of truth), never from literals.
  const bundle = lookup('secplus_prep_bundle');
  const pr = {
    pack1: formatPrice(priceOf('secplus_pack')),
    pack2: formatPrice(priceOf('secplus_pack_2')),
    exam: formatPrice(priceOf('secplus_exam')),
    bundle: formatPrice(priceOf('secplus_prep_bundle')),
    rrp: formatPrice(bundle?.config.rrp || 0),
    saving: formatPrice(savingOf('secplus_prep_bundle')),
  };
  const SCRIPT = [
    { p: true, t: 'systemctl reload sshd' },
    { p: true, t: 'ls /etc/ssh/' },
    { p: false, t: 'moduli  ssh_config  ssh_config.d  sshd_config  sshd_config.d' },
    { p: false, t: 'ssh_host_ecdsa_key  ssh_host_ed25519_key  ssh_host_rsa_key' },
    { p: true, t: 'ss -tlnp' },
    { p: false, t: 'State   Recv-Q  Send-Q  Local Address:Port  Peer Address:Port' },
    { p: false, t: 'LISTEN  0  128  0.0.0.0:22  0.0.0.0:*  users:(("sshd",pid=812,fd=3))' },
    { p: false, t: 'LISTEN  0  128  [::]:22  [::]:*  users:(("sshd",pid=812,fd=4))' },
  ];
  // li/ci: terminal line and character reached; e: readiness-card progress.
  const [st, setSt] = useState({ li: 99, ci: 0, e: 1 });
  useEffect(() => {
    if (prefersStill()) return undefined;
    let li = 0;
    let ci = 0;
    let timer = null;
    let raf = null;
    setSt((s) => ({ ...s, li: 0, ci: 0 }));
    const step = () => {
      if (li >= SCRIPT.length) return;
      const line = SCRIPT[li];
      let wait = 40;
      if (line.p && ci < line.t.length) { ci += 1; } else {
        li += 1; ci = 0; wait = line.p ? 380 : 110;
        if (li < SCRIPT.length && SCRIPT[li].p) wait = 650;
      }
      setSt((s) => ({ ...s, li, ci }));
      timer = setTimeout(step, wait);
    };
    timer = setTimeout(step, 700);
    let io = null;
    const card = document.getElementById('readycard');
    if (card && 'IntersectionObserver' in window) {
      let counted = false;
      io = new IntersectionObserver((entries) => {
        if (!entries[0].isIntersecting || counted) return;
        counted = true;
        const start = performance.now();
        const tick = (now) => {
          const p = Math.min(1, (now - start) / 1400);
          setSt((s) => ({ ...s, e: 1 - (1 - p) ** 3 }));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        setSt((s) => ({ ...s, e: 0 }));
        raf = requestAnimationFrame(tick);
      }, { threshold: 0.35 });
      io.observe(card);
    }
    return () => { clearTimeout(timer); if (raf) cancelAnimationFrame(raf); if (io) io.disconnect(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const PROMPT = 'admin@LINUX-SRV:~$ ';
  const shown = Math.min(st.li, SCRIPT.length);
  const lines = SCRIPT.slice(0, shown).map((l) => ({ prompt: l.p ? PROMPT : '', text: l.t, color: l.p ? '#FFFFFF' : '#B8C4D6', cur: false }));
  if (shown < SCRIPT.length) {
    if (SCRIPT[shown].p) lines.push({ prompt: PROMPT, text: SCRIPT[shown].t.slice(0, st.ci), color: '#FFFFFF', cur: true });
  } else lines.push({ prompt: PROMPT, text: '', color: '#FFFFFF', cur: true });
  const score = Math.round(746 * st.e);
  const b1 = `${50 * st.e}%`;
  const b2 = `${57 * st.e}%`;
  const b3 = `${60 * st.e}%`;

  return (
    <div className="pv">
      <Seo title="Provant Learn: hands-on CompTIA exam preparation" description="Practise performance-based questions in simulated Cisco IOS-style and Linux labs, then sit full, timed mock exams with a score by domain." path="/learn" />
      <div style={{"background": "#F1F5F9", "color": "#0B1D3A", "fontFamily": "'Red Hat Text', system-ui, sans-serif", "fontSize": "18px", "lineHeight": "1.5"}}>

<section id="labs" style={{"background": "#0B1D3A", "color": "#FFFFFF", "position": "relative", "overflow": "hidden"}}>
<svg className="tf" aria-hidden="true" style={{"position": "absolute", "inset": "0", "width": "100%", "height": "100%", "WebkitMaskImage": "linear-gradient(to left, #000 10%, transparent 80%)", "maskImage": "linear-gradient(to left, #000 10%, transparent 80%)"}}><defs><pattern id="tickfieldlearn" width="52" height="52" patternUnits="userSpaceOnUse"><path transform="translate(16,38) scale(0.03)" fill="#1A3359" d="M224 0 -2 -529H174L305 -205L522.1203703703704 -742.0H698.9981096408318L382 0Z"></path></pattern></defs><rect width="100%" height="100%" fill="url(#tickfieldlearn)"></rect></svg>
<div style={{"maxWidth": "1200px", "margin": "0 auto", "padding": "0 40px", "boxSizing": "border-box", "position": "relative", "display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "20px 32px", "flexWrap": "wrap", "paddingTop": "24px", "paddingBottom": "24px"}}>
<Link to="/" style={{"display": "block"}}><svg role="img" aria-label="Provant Learn" viewBox="40 -752 6073 966" style={{"width": "250px", "height": "auto", "display": "block", "flex": "none"}}><path fill="#FFFFFF" d="M50 204V-529H210V-490Q273 -536 352 -536Q428 -536 489.0 -499.5Q550 -463 586.0 -401.5Q622 -340 622 -264Q622 -188 585.5 -126.5Q549 -65 486.5 -29.0Q424 7 347 7Q310 7 276.0 -2.0Q242 -11 212 -28V204ZM324 -130Q364 -130 395.0 -147.5Q426 -165 444.5 -195.5Q463 -226 463 -264Q463 -302 444.5 -332.5Q426 -363 394.5 -380.5Q363 -398 324 -398Q290 -398 262.0 -387.5Q234 -377 212 -356V-171Q233 -152 262.0 -141.0Q291 -130 324 -130ZM676 0V-529H838V-476Q864 -508 899.0 -524.5Q934 -541 977 -541Q1020 -540 1038 -528V-387Q1022 -395 1002.0 -399.0Q982 -403 961 -403Q923 -403 890.5 -385.5Q858 -368 838 -336V0ZM1341 10Q1260 10 1195.0 -26.5Q1130 -63 1092.0 -125.0Q1054 -187 1054 -264Q1054 -341 1092.0 -403.5Q1130 -466 1195.0 -502.5Q1260 -539 1341 -539Q1422 -539 1487.0 -502.5Q1552 -466 1590.0 -403.5Q1628 -341 1628 -264Q1628 -187 1590.0 -125.0Q1552 -63 1487.0 -26.5Q1422 10 1341 10ZM1341 -130Q1378 -130 1407.0 -148.0Q1436 -166 1453.0 -196.5Q1470 -227 1470 -264Q1470 -302 1453.0 -332.5Q1436 -363 1406.5 -381.0Q1377 -399 1341 -399Q1305 -399 1275.5 -381.0Q1246 -363 1229.0 -332.5Q1212 -302 1212 -264Q1212 -227 1229.0 -196.5Q1246 -166 1275.5 -148.0Q1305 -130 1341 -130ZM2473 9Q2417 9 2373.5 -12.0Q2330 -33 2305.5 -70.0Q2281 -107 2281 -155Q2281 -231 2338.5 -272.5Q2396 -314 2499 -314Q2561 -314 2619 -299V-325Q2619 -365 2593.5 -384.5Q2568 -404 2518 -404Q2487 -404 2448.5 -394.0Q2410 -384 2358 -362L2300 -481Q2365 -510 2425.5 -524.5Q2486 -539 2547 -539Q2657 -539 2718.0 -486.5Q2779 -434 2779 -339V0H2619V-32Q2587 -10 2551.5 -0.5Q2516 9 2473 9ZM2435 -158Q2435 -133 2457.0 -119.0Q2479 -105 2518 -105Q2547 -105 2572.5 -111.0Q2598 -117 2619 -130V-198Q2596 -204 2572.0 -207.0Q2548 -210 2523 -210Q2481 -210 2458.0 -196.5Q2435 -183 2435 -158ZM2849 0V-529H3011V-493Q3071 -539 3153 -539Q3215 -539 3262.5 -512.0Q3310 -485 3337.0 -437.0Q3364 -389 3364 -326V0H3202V-304Q3202 -348 3176.0 -374.0Q3150 -400 3106 -400Q3075 -400 3051.5 -389.0Q3028 -378 3011 -358V0ZM3705 7Q3610 7 3561.5 -35.5Q3513 -78 3513 -161V-394H3406V-529H3513V-665L3675 -700V-529H3823V-394H3675V-193Q3675 -158 3690.5 -143.5Q3706 -129 3745 -129Q3765 -129 3781.5 -131.5Q3798 -134 3818 -140V-9Q3796 -2 3762.0 2.5Q3728 7 3705 7Z"></path><path fill="#35C3DE" d="M1842 0 1616 -529H1792L1923 -205L2140.1203703703704 -742.0H2316.998109640832L2000 0Z"></path><path fill="#FFFFFF" d="M4025 0V-700L4111 -718V0ZM4468 9Q4395 9 4335.5 -25.5Q4276 -60 4241.0 -119.5Q4206 -179 4206 -253Q4206 -325 4239.5 -384.0Q4273 -443 4330.0 -478.0Q4387 -513 4457 -513Q4526 -513 4580.0 -478.0Q4634 -443 4666.0 -383.5Q4698 -324 4698 -251V-225H4292Q4298 -180 4323.0 -143.5Q4348 -107 4386.5 -86.0Q4425 -65 4472 -65Q4510 -65 4545.5 -77.0Q4581 -89 4606 -111L4660 -55Q4617 -23 4570.5 -7.0Q4524 9 4468 9ZM4293 -292H4613Q4606 -334 4583.5 -367.5Q4561 -401 4528.0 -420.0Q4495 -439 4455 -439Q4414 -439 4380.0 -420.5Q4346 -402 4323.0 -368.5Q4300 -335 4293 -292ZM4953 9Q4898 9 4856.0 -10.5Q4814 -30 4790.5 -64.0Q4767 -98 4767 -144Q4767 -215 4821.5 -256.5Q4876 -298 4969 -298Q5048 -298 5113 -266V-327Q5113 -384 5080.0 -413.0Q5047 -442 4984 -442Q4948 -442 4910.0 -431.5Q4872 -421 4826 -398L4794 -464Q4850 -490 4898.0 -502.5Q4946 -515 4994 -515Q5091 -515 5144.0 -469.0Q5197 -423 5197 -337V0H5113V-47Q5079 -19 5039.0 -5.0Q4999 9 4953 9ZM4849 -146Q4849 -106 4882.5 -81.5Q4916 -57 4970 -57Q5013 -57 5048.5 -69.5Q5084 -82 5113 -110V-201Q5083 -220 5049.5 -228.5Q5016 -237 4974 -237Q4917 -237 4883.0 -212.0Q4849 -187 4849 -146ZM5312 0V-505H5398V-436Q5422 -474 5457.0 -495.0Q5492 -516 5538 -516Q5566 -516 5587 -508V-430Q5574 -436 5560.0 -438.0Q5546 -440 5532 -440Q5487 -440 5452.5 -415.0Q5418 -390 5398 -342V0ZM5666 0V-505H5752V-449Q5811 -515 5908 -515Q5966 -515 6010.0 -490.0Q6054 -465 6078.5 -421.0Q6103 -377 6103 -318V0H6018V-302Q6018 -366 5982.0 -403.0Q5946 -440 5884 -440Q5841 -440 5807.5 -421.0Q5774 -402 5752 -368V0Z"></path></svg></Link>
<nav style={{"display": "flex", "alignItems": "center", "gap": "8px 30px", "flexWrap": "wrap"}}><a href="#labs" style={{"color": "#FFFFFF", "textDecoration": "none", "fontWeight": "500", "fontSize": "16px", "padding": "12px 0"}}>Labs</a><a href="#engine" style={{"color": "#FFFFFF", "textDecoration": "none", "fontWeight": "500", "fontSize": "16px", "padding": "12px 0"}}>Exam engine</a><a href="#pricing" style={{"color": "#FFFFFF", "textDecoration": "none", "fontWeight": "500", "fontSize": "16px", "padding": "12px 0"}}>Pricing</a><Link to="/login/learn" style={{"color": "#FFFFFF", "textDecoration": "none", "fontWeight": "500", "fontSize": "16px", "padding": "12px 0"}}>Sign in</Link><a href={LEARN_URL} style={{"display": "inline-flex", "alignItems": "center", "height": "52px", "padding": "0 26px", "background": "#35C3DE", "color": "#0B1D3A", "fontWeight": "700", "fontSize": "16px", "textDecoration": "none", "borderRadius": "8px"}}>Start free</a></nav>
</div>
<div style={{"maxWidth": "1200px", "margin": "0 auto", "padding": "0 40px", "boxSizing": "border-box", "position": "relative", "display": "flex", "flexWrap": "wrap", "gap": "44px 56px", "alignItems": "center", "paddingTop": "56px", "paddingBottom": "64px"}}>
<div style={{"flex": "1 1 480px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "26px", "alignItems": "flex-start"}}>
<h1 style={{"margin": "0", "fontFamily": "'Red Hat Display', system-ui, sans-serif", "fontWeight": "900", "letterSpacing": "-0.025em", "lineHeight": "1.02", "fontSize": "clamp(44px, 5.4vw, 74px)", "lineHeight": "0.98", "letterSpacing": "-0.04em"}}>Up to 30% of your CompTIA exam can&#39;t be guessed.</h1>
<p style={{"margin": "0", "fontSize": "21px", "lineHeight": "1.45", "color": "#D5DEEB", "maxWidth": "520px"}}>Performance-based questions put a system in front of you and ask you to fix it. Practise in simulated Cisco IOS-style and Linux command lines on a working topology, then sit full, timed mock exams.</p>
<div style={{"display": "flex", "gap": "12px 28px", "flexWrap": "wrap", "alignItems": "center"}}><a href={LEARN_URL} style={{"display": "inline-flex", "alignItems": "center", "height": "52px", "padding": "0 26px", "background": "#35C3DE", "color": "#0B1D3A", "fontWeight": "700", "fontSize": "16px", "textDecoration": "none", "borderRadius": "8px"}}>Start free taster labs</a><a href="#pricing" style={{"color": "#FFFFFF", "fontWeight": "700", "fontSize": "17px", "textDecoration": "underline", "textUnderlineOffset": "6px", "textDecorationThickness": "2px", "padding": "10px 0", "display": "inline-block"}}>See pricing</a></div>
<div style={{"fontSize": "16px", "color": "#B8C4D6"}}>Free taster labs. No card needed.</div>
</div>
<div style={{"flex": "1.1 1 460px", "minWidth": "0"}}><LearnStage>
<div role="img" aria-label="A Provant Learn lab: commands typed into a Linux server terminal to check the SSH service" style={{"background": "#061122", "border": "1px solid #2B3D5C", "borderRadius": "10px", "overflow": "hidden"}}>
<div style={{"display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "12px", "padding": "14px 20px", "borderBottom": "1px solid #2B3D5C", "fontSize": "15px"}}><div style={{"fontWeight": "700"}}>LINUX-SRV</div><div style={{"color": "#B8C4D6"}}>Server, Linux</div></div>
<div aria-hidden="true" style={{"height": "330px", "boxSizing": "border-box", "padding": "20px", "fontFamily": "'JetBrains Mono', ui-monospace, monospace", "fontSize": "13.5px", "lineHeight": "1.75", "whiteSpace": "pre-wrap", "overflowWrap": "anywhere", "overflow": "hidden"}}>
{lines.map((ln, i) => (<React.Fragment key={i}><div><span style={{"color": "#35C3DE"}}>{ln.prompt}</span><span style={{"color": ln.color}}>{ln.text}</span>{ln.cur && (<><span className="cur" style={{"display": "inline-block", "width": "8px", "height": "16px", "background": "#35C3DE", "verticalAlign": "-3px", "marginLeft": "2px"}}></span></>)}</div></React.Fragment>))}
</div>
</div>
</LearnStage></div>
</div>
<div style={{"maxWidth": "1200px", "margin": "0 auto", "padding": "0 40px", "boxSizing": "border-box", "position": "relative", "paddingBottom": "44px"}}><div style={{"display": "flex", "flexWrap": "wrap", "gap": "18px 28px", "borderTop": "1px solid #2B3D5C", "paddingTop": "22px"}}><div style={{"flex": "1 1 170px", "minWidth": "0", "display": "flex", "alignItems": "center", "gap": "12px"}}><ExamLogo cert="aplus_core1" size={46} /><div><div style={{"fontFamily": "'Red Hat Display', system-ui, sans-serif", "fontWeight": "800", "fontSize": "21px"}}>A+ Core 1</div><div style={{"fontSize": "15px", "color": "#B8C4D6"}}>220-1201</div></div></div><div style={{"flex": "1 1 170px", "minWidth": "0", "display": "flex", "alignItems": "center", "gap": "12px"}}><ExamLogo cert="aplus_core2" size={46} /><div><div style={{"fontFamily": "'Red Hat Display', system-ui, sans-serif", "fontWeight": "800", "fontSize": "21px"}}>A+ Core 2</div><div style={{"fontSize": "15px", "color": "#B8C4D6"}}>220-1202</div></div></div><div style={{"flex": "1 1 170px", "minWidth": "0", "display": "flex", "alignItems": "center", "gap": "12px"}}><ExamLogo cert="netplus" size={46} /><div><div style={{"fontFamily": "'Red Hat Display', system-ui, sans-serif", "fontWeight": "800", "fontSize": "21px"}}>Network+</div><div style={{"fontSize": "15px", "color": "#B8C4D6"}}>N10-009</div></div></div><div style={{"flex": "1 1 170px", "minWidth": "0", "display": "flex", "alignItems": "center", "gap": "12px"}}><ExamLogo cert="secplus" size={46} /><div><div style={{"fontFamily": "'Red Hat Display', system-ui, sans-serif", "fontWeight": "800", "fontSize": "21px"}}>Security+</div><div style={{"fontSize": "15px", "color": "#B8C4D6"}}>SY0-701</div></div></div><div style={{"flex": "1 1 170px", "minWidth": "0", "display": "flex", "alignItems": "center", "gap": "12px"}}><ExamLogo cert="cysa" size={46} /><div><div style={{"fontFamily": "'Red Hat Display', system-ui, sans-serif", "fontWeight": "800", "fontSize": "21px"}}>CySA+</div><div style={{"fontSize": "15px", "color": "#B8C4D6"}}>CS0-004</div></div></div></div></div>
</section>
<section style={{"background": "#FFFFFF"}}><div style={{"maxWidth": "1200px", "margin": "0 auto", "padding": "0 40px", "boxSizing": "border-box", "display": "flex", "flexWrap": "wrap", "gap": "36px 36px", "paddingTop": "72px", "paddingBottom": "72px"}}>
<div style={{"flex": "1 1 210px", "minWidth": "0", "borderTop": "3px solid #0891B2", "paddingTop": "18px"}}><div style={{"fontFamily": "'Red Hat Display', system-ui, sans-serif", "fontWeight": "900", "fontSize": "clamp(40px, 4.4vw, 60px)", "lineHeight": "1", "letterSpacing": "-0.035em", "whiteSpace": "nowrap"}}>~30%</div><div style={{"color": "#33425C", "fontSize": "17px", "paddingTop": "10px", "maxWidth": "230px"}}>of your exam is performance-based questions</div></div><div style={{"flex": "1 1 210px", "minWidth": "0", "borderTop": "3px solid #0891B2", "paddingTop": "18px"}}><div style={{"fontFamily": "'Red Hat Display', system-ui, sans-serif", "fontWeight": "900", "fontSize": "clamp(40px, 4.4vw, 60px)", "lineHeight": "1", "letterSpacing": "-0.035em", "whiteSpace": "nowrap"}}>1,000</div><div style={{"color": "#33425C", "fontSize": "17px", "paddingTop": "10px", "maxWidth": "230px"}}>multiple-choice questions per cert, with reasoning</div></div><div style={{"flex": "1 1 210px", "minWidth": "0", "borderTop": "3px solid #0891B2", "paddingTop": "18px"}}><div style={{"fontFamily": "'Red Hat Display', system-ui, sans-serif", "fontWeight": "900", "fontSize": "clamp(40px, 4.4vw, 60px)", "lineHeight": "1", "letterSpacing": "-0.035em", "whiteSpace": "nowrap"}}>100&ndash;900</div><div style={{"color": "#33425C", "fontSize": "17px", "paddingTop": "10px", "maxWidth": "230px"}}>scaled mock-exam score</div></div><div style={{"flex": "1 1 210px", "minWidth": "0", "borderTop": "3px solid #0891B2", "paddingTop": "18px"}}><div style={{"fontFamily": "'Red Hat Display', system-ui, sans-serif", "fontWeight": "900", "fontSize": "clamp(40px, 4.4vw, 60px)", "lineHeight": "1", "letterSpacing": "-0.035em", "whiteSpace": "nowrap"}}>Free</div><div style={{"color": "#33425C", "fontSize": "17px", "paddingTop": "10px", "maxWidth": "230px"}}>taster labs, no card</div></div>
</div></section>
<section id="exams" style={{"background": "#FFFFFF"}}><div style={{"maxWidth": "1200px", "margin": "0 auto", "padding": "0 40px", "boxSizing": "border-box", "paddingBottom": "88px"}}>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "16px 48px", "alignItems": "flex-end", "justifyContent": "space-between", "paddingBottom": "28px"}}><h2 style={{"margin": "0", "fontFamily": "'Red Hat Display', system-ui, sans-serif", "fontWeight": "900", "letterSpacing": "-0.025em", "lineHeight": "1.02", "fontSize": "clamp(34px, 4.2vw, 56px)"}}>Which exam are you sitting?</h2>
<Link to="/what-is-a-comptia-pbq" style={{"fontWeight": "700", "fontSize": "17px", "color": "#0B1D3A", "textDecoration": "underline", "textUnderlineOffset": "6px", "textDecorationThickness": "2px", "padding": "10px 0"}}>New to performance-based questions? Read the guide</Link></div>
<div className="lx-exams">
{CERTS.map((c) => (
<Link key={c.key} to={c.landingPage} className="lx-exam"><ExamLogo cert={c.key} size={52} /><span className="lx-exam-name">{c.title}</span><span className="lx-exam-code">{c.code}</span><span className="lx-exam-labs">{labsLine(c.key)}</span><span className="lx-exam-go">{(CONTENT[c.key]?.sellableLabs || 0) > 0 ? 'See the labs' : "See what's included"}<svg aria-hidden="true" viewBox="0 0 20 12" width="20" height="12"><path d="M0 6h17M12 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" /></svg></span></Link>
))}
</div>
</div></section>
<section className="pb pb-tf" id="engine" style={{"background": "#F1F5F9"}}><div style={{"maxWidth": "1200px", "margin": "0 auto", "padding": "0 40px", "boxSizing": "border-box", "paddingTop": "88px", "paddingBottom": "88px"}}>
<h2 style={{"margin": "0", "fontFamily": "'Red Hat Display', system-ui, sans-serif", "fontWeight": "900", "letterSpacing": "-0.025em", "lineHeight": "1.02", "fontSize": "clamp(40px, 5.6vw, 76px)", "maxWidth": "860px"}}>One exam engine. Two ways to use it.</h2>
<p style={{"margin": "0", "padding": "22px 0 52px", "color": "#33425C", "maxWidth": "640px"}}>Practise at your own pace in Study Mode, then sit a full mock in the exam&#39;s own format. One purchase covers both.</p>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "48px 56px", "alignItems": "flex-start"}}>
<div style={{"flex": "1 1 400px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "18px"}}>
<div className="shot" style={{"aspectRatio": "16 / 10", "overflow": "hidden", "borderRadius": "10px", "border": "1px solid #C5D0DE", "background": "#FFFFFF"}}><img src="/screenshots/fl-mcq-reasoning.png" alt="Study Mode question with the correct answer highlighted and full reasoning" style={{"width": "100%", "height": "100%", "objectFit": "cover", "objectPosition": "top left", "display": "block"}} /></div>
<h3 style={{"margin": "0", "fontFamily": "'Red Hat Display', system-ui, sans-serif", "fontWeight": "900", "letterSpacing": "-0.025em", "lineHeight": "1.02", "fontSize": "34px"}}>Study Mode</h3>
<p style={{"margin": "0", "color": "#33425C"}}>1,000 multiple-choice questions for Security+ with full reasoning on every answer, and on every wrong option.</p>
<ul style={{"listStyle": "none", "margin": "0", "padding": "0", "display": "flex", "flexDirection": "column", "gap": "10px", "fontSize": "17px"}}><li style={{"display": "flex", "gap": "12px", "alignItems": "flex-start"}}><svg aria-hidden="true" viewBox="-2 -742 701 742" style={{"height": "16px", "width": "auto", "flex": "none", "marginTop": "6px"}}><path fill="#0891B2" d="M224 0 -2 -529H174L305 -205L522.1203703703704 -742.0H698.9981096408318L382 0Z"></path></svg><span>Instant feedback after each answer</span></li><li style={{"display": "flex", "gap": "12px", "alignItems": "flex-start"}}><svg aria-hidden="true" viewBox="-2 -742 701 742" style={{"height": "16px", "width": "auto", "flex": "none", "marginTop": "6px"}}><path fill="#0891B2" d="M224 0 -2 -529H174L305 -205L522.1203703703704 -742.0H698.9981096408318L382 0Z"></path></svg><span>Why each wrong option is wrong</span></li><li style={{"display": "flex", "gap": "12px", "alignItems": "flex-start"}}><svg aria-hidden="true" viewBox="-2 -742 701 742" style={{"height": "16px", "width": "auto", "flex": "none", "marginTop": "6px"}}><path fill="#0891B2" d="M224 0 -2 -529H174L305 -205L522.1203703703704 -742.0H698.9981096408318L382 0Z"></path></svg><span>Objective tags, so you can drill weak domains</span></li><li style={{"display": "flex", "gap": "12px", "alignItems": "flex-start"}}><svg aria-hidden="true" viewBox="-2 -742 701 742" style={{"height": "16px", "width": "auto", "flex": "none", "marginTop": "6px"}}><path fill="#0891B2" d="M224 0 -2 -529H174L305 -205L522.1203703703704 -742.0H698.9981096408318L382 0Z"></path></svg><span>Self-paced, with no timer</span></li></ul>
</div>
<div className="lv-drop" style={{"flex": "1 1 400px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "18px"}}>
<div className="lv-rel"><div className="shot" style={{"aspectRatio": "16 / 10", "overflow": "hidden", "borderRadius": "10px", "border": "1px solid #C5D0DE", "background": "#FFFFFF"}}><img src="/screenshots/fl-exam-question.png" alt="Exam Mode question in progress with a countdown timer" style={{"width": "100%", "height": "100%", "objectFit": "cover", "objectPosition": "top left", "display": "block"}} /></div><ExamTimer /></div>
<h3 style={{"margin": "0", "fontFamily": "'Red Hat Display', system-ui, sans-serif", "fontWeight": "900", "letterSpacing": "-0.025em", "lineHeight": "1.02", "fontSize": "34px"}}>Exam Mode</h3>
<p style={{"margin": "0", "color": "#33425C"}}>A full mock that mirrors the real exam, drawn from a separate pool of 1,000 questions and 50 PBQs.</p>
<ul style={{"listStyle": "none", "margin": "0", "padding": "0", "display": "flex", "flexDirection": "column", "gap": "10px", "fontSize": "17px"}}><li style={{"display": "flex", "gap": "12px", "alignItems": "flex-start"}}><svg aria-hidden="true" viewBox="-2 -742 701 742" style={{"height": "16px", "width": "auto", "flex": "none", "marginTop": "6px"}}><path fill="#0891B2" d="M224 0 -2 -529H174L305 -205L522.1203703703704 -742.0H698.9981096408318L382 0Z"></path></svg><span>Labs first, then questions, on one clock. No hints.</span></li><li style={{"display": "flex", "gap": "12px", "alignItems": "flex-start"}}><svg aria-hidden="true" viewBox="-2 -742 701 742" style={{"height": "16px", "width": "auto", "flex": "none", "marginTop": "6px"}}><path fill="#0891B2" d="M224 0 -2 -529H174L305 -205L522.1203703703704 -742.0H698.9981096408318L382 0Z"></path></svg><span>The exam&#39;s own length and pass mark. For Network+ that is 90 questions, 90 minutes and 720 to pass.</span></li><li style={{"display": "flex", "gap": "12px", "alignItems": "flex-start"}}><svg aria-hidden="true" viewBox="-2 -742 701 742" style={{"height": "16px", "width": "auto", "flex": "none", "marginTop": "6px"}}><path fill="#0891B2" d="M224 0 -2 -529H174L305 -205L522.1203703703704 -742.0H698.9981096408318L382 0Z"></path></svg><span>Questions drawn in the published domain proportions, different every time.</span></li><li style={{"display": "flex", "gap": "12px", "alignItems": "flex-start"}}><svg aria-hidden="true" viewBox="-2 -742 701 742" style={{"height": "16px", "width": "auto", "flex": "none", "marginTop": "6px"}}><path fill="#0891B2" d="M224 0 -2 -529H174L305 -205L522.1203703703704 -742.0H698.9981096408318L382 0Z"></path></svg><span>A score out of 900 by domain, with your three weakest ranked.</span></li></ul>
</div>
</div>
</div></section>
<section style={{"background": "#0B1D3A", "color": "#FFFFFF", "position": "relative", "overflow": "hidden"}}>
<svg aria-hidden="true" viewBox="-2 -742 701 742" style={{"position": "absolute", "left": "-60px", "bottom": "-70px", "height": "420px", "width": "auto"}}><path fill="#16305A" d="M224 0 -2 -529H174L305 -205L522.1203703703704 -742.0H698.9981096408318L382 0Z"></path></svg>
<div style={{"maxWidth": "1200px", "margin": "0 auto", "padding": "0 40px", "boxSizing": "border-box", "position": "relative", "display": "flex", "flexWrap": "wrap", "gap": "40px 56px", "alignItems": "center", "paddingTop": "88px", "paddingBottom": "88px"}}>
<div style={{"flex": "1 1 360px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "22px"}}><h2 style={{"margin": "0", "fontFamily": "'Red Hat Display', system-ui, sans-serif", "fontWeight": "900", "letterSpacing": "-0.025em", "lineHeight": "1.02", "fontSize": "clamp(38px, 4.6vw, 62px)"}}>Your mock score, and the three domains to fix first.</h2><p style={{"margin": "0", "color": "#D5DEEB", "maxWidth": "460px"}}>After each mock exam you get your scaled score, your weakest domains, and a lab or drill for each one.</p></div>
<div className="lv-rel" style={{"flex": "1.4 1 440px", "minWidth": "0"}}>
<div id="readycard" style={{"background": "#FFFFFF", "color": "#0B1D3A", "borderRadius": "10px", "boxShadow": "0 34px 70px -24px rgba(1,6,16,.85)", "padding": "28px", "boxSizing": "border-box", "display": "flex", "flexDirection": "column", "gap": "24px"}}>
<div style={{"display": "flex", "alignItems": "baseline", "gap": "12px", "flexWrap": "wrap"}}><div style={{"fontFamily": "'Red Hat Display', system-ui, sans-serif", "fontWeight": "800", "fontSize": "22px"}}>CompTIA Network+</div><div style={{"color": "#33425C", "fontSize": "16px"}}>N10-009</div></div>
<div style={{"background": "#0B1D3A", "color": "#FFFFFF", "padding": "28px", "display": "flex", "flexDirection": "column", "gap": "10px"}}>
<div style={{"color": "#C9D3E2", "fontSize": "16px"}}>Mock exam score</div>
<div style={{"display": "flex", "alignItems": "baseline", "gap": "14px", "flexWrap": "wrap"}}><div style={{"fontFamily": "'Red Hat Display', system-ui, sans-serif", "fontWeight": "900", "fontSize": "clamp(72px, 9vw, 120px)", "lineHeight": "0.9", "letterSpacing": "-0.04em", "fontVariantNumeric": "tabular-nums", "minWidth": "2.9ch"}}>{score}</div><div style={{"fontSize": "24px", "color": "#C9D3E2"}}>/ 900</div>
<div style={{"display": "inline-flex", "alignItems": "center", "gap": "8px", "border": "1px solid #8FA1BD", "borderRadius": "8px", "padding": "6px 12px", "fontWeight": "700", "fontSize": "16px"}}><svg aria-hidden="true" viewBox="-2 -742 701 742" style={{"height": "14px", "width": "auto", "display": "block"}}><path fill="#35C3DE" d="M224 0 -2 -529H174L305 -205L522.1203703703704 -742.0H698.9981096408318L382 0Z"></path></svg>Mock pass</div></div>
<div style={{"color": "#C9D3E2", "fontSize": "15px"}}>A practice result, not a prediction. Your real CompTIA score can differ.</div>
</div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "18px"}}><div style={{"fontFamily": "'Red Hat Display', system-ui, sans-serif", "fontWeight": "800", "fontSize": "20px"}}>Your three weakest domains</div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "8px"}}><div style={{"display": "flex", "justifyContent": "space-between", "gap": "16px", "fontSize": "16px"}}><div style={{"fontWeight": "700"}}>3.0 Network Operations</div><div style={{"color": "#33425C"}}>50% <span style={{"fontSize": "14px"}}>(15/30)</span></div></div><div style={{"height": "10px", "background": "#E2E9F1"}}><div style={{"height": "10px", "background": "#0B1D3A", "width": b1}}></div></div></div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "8px"}}><div style={{"display": "flex", "justifyContent": "space-between", "gap": "16px", "fontSize": "16px"}}><div style={{"fontWeight": "700"}}>4.0 Network Security</div><div style={{"color": "#33425C"}}>57% <span style={{"fontSize": "14px"}}>(39/68)</span></div></div><div style={{"height": "10px", "background": "#E2E9F1"}}><div style={{"height": "10px", "background": "#0B1D3A", "width": b2}}></div></div></div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "8px"}}><div style={{"display": "flex", "justifyContent": "space-between", "gap": "16px", "fontSize": "16px"}}><div style={{"fontWeight": "700"}}>2.0 Network Implementation</div><div style={{"color": "#33425C"}}>60% <span style={{"fontSize": "14px"}}>(28/47)</span></div></div><div style={{"height": "10px", "background": "#E2E9F1"}}><div style={{"height": "10px", "background": "#0B1D3A", "width": b3}}></div></div></div>
</div>
</div>
<NextUpChip /></div>
</div></section>
<section className="pb pb-tf" id="pricing" style={{"background": "#F1F5F9"}}><div style={{"maxWidth": "1200px", "margin": "0 auto", "padding": "0 40px", "boxSizing": "border-box", "paddingTop": "88px", "paddingBottom": "96px"}}>
<h2 style={{"margin": "0", "fontFamily": "'Red Hat Display', system-ui, sans-serif", "fontWeight": "900", "letterSpacing": "-0.025em", "lineHeight": "1.02", "fontSize": "clamp(40px, 5.6vw, 76px)", "paddingBottom": "44px"}}>Security+ pricing</h2>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "40px 56px", "alignItems": "stretch"}}>
<div style={{"flex": "1.3 1 420px", "minWidth": "0", "borderBottom": "1px solid #C5D0DE"}}>
<div style={{"display": "flex", "justifyContent": "space-between", "gap": "8px 24px", "flexWrap": "wrap", "alignItems": "baseline", "borderTop": "1px solid #C5D0DE", "padding": "20px 0"}}><div><div style={{"fontWeight": "700"}}>Foundation Labs</div><div style={{"fontSize": "16px", "color": "#33425C"}}>5 PBQ scenarios</div></div><div style={{"fontFamily": "'Red Hat Display', system-ui, sans-serif", "fontWeight": "900", "fontSize": "28px"}}>{pr.pack1}</div></div><div style={{"display": "flex", "justifyContent": "space-between", "gap": "8px 24px", "flexWrap": "wrap", "alignItems": "baseline", "borderTop": "1px solid #C5D0DE", "padding": "20px 0"}}><div><div style={{"fontWeight": "700"}}>Advanced Labs</div><div style={{"fontSize": "16px", "color": "#33425C"}}>5 PBQ scenarios with visual tools</div></div><div style={{"fontFamily": "'Red Hat Display', system-ui, sans-serif", "fontWeight": "900", "fontSize": "28px"}}>{pr.pack2}</div></div><div style={{"display": "flex", "justifyContent": "space-between", "gap": "8px 24px", "flexWrap": "wrap", "alignItems": "baseline", "borderTop": "1px solid #C5D0DE", "padding": "20px 0"}}><div><div style={{"fontWeight": "700"}}>Exam Engine</div><div style={{"fontSize": "16px", "color": "#33425C"}}>Study Mode and Exam Mode</div></div><div style={{"fontFamily": "'Red Hat Display', system-ui, sans-serif", "fontWeight": "900", "fontSize": "28px"}}>{pr.exam}</div></div>
</div>
<div style={{"flex": "1 1 340px", "minWidth": "0", "background": "#0B1D3A", "color": "#FFFFFF", "boxShadow": "0 30px 60px -28px rgba(11,29,58,.55)", "padding": "40px", "boxSizing": "border-box", "display": "flex", "flexDirection": "column", "gap": "16px", "alignItems": "flex-start", "position": "relative", "overflow": "hidden"}}>
<svg aria-hidden="true" viewBox="-2 -742 701 742" style={{"position": "absolute", "right": "-24px", "top": "-20px", "height": "190px", "width": "auto"}}><path fill="#16305A" d="M224 0 -2 -529H174L305 -205L522.1203703703704 -742.0H698.9981096408318L382 0Z"></path></svg>
<div style={{"position": "relative", "fontWeight": "700"}}>Prep bundle: all three</div>
<div style={{"position": "relative", "display": "flex", "alignItems": "baseline", "gap": "16px", "flexWrap": "wrap"}}><div style={{"fontFamily": "'Red Hat Display', system-ui, sans-serif", "fontWeight": "900", "fontSize": "clamp(56px, 16vw, 84px)", "lineHeight": "1", "letterSpacing": "-0.035em"}}>{pr.bundle}</div><div style={{"color": "#C9D3E2", "textDecoration": "line-through"}}>{pr.rrp}</div></div>
<div style={{"position": "relative", "color": "#C9D3E2"}}>You save {pr.saving}. Lifetime access.</div>
<div style={{"position": "relative"}}><ProvantBuy productKey="secplus_prep_bundle">Add the prep bundle</ProvantBuy></div>
</div>
</div>
</div></section>
<ProvantFooter />
</div>
    </div>
  );
}
