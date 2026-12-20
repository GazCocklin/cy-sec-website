import React, { useEffect, useRef, useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import ProvantNav from './ProvantNav';
import ProvantFooter from './ProvantFooter';
import useProvantPage, { prefersStill } from './useProvantPage';
import { ConsultStage, useRevealAll } from './homeV2';
import CaseStudies from './CaseStudies';
import './provant.css';

// Markup follows the approved design canvas (Provant brand directions).
export default function ProvantConsultancyPage() {
  useProvantPage();
  useRevealAll();
  // n: vCISO ticks shown; e1: tier prices; e2: DORA bar and NIS2 price; c: reporting-clock bars.
  const [st, setSt] = useState({ n: 6, e1: 1, e2: 1, c: 3 });
  useEffect(() => {
    if (prefersStill() || !('IntersectionObserver' in window)) return undefined;
    setSt({ n: 0, e1: 0, e2: 0, c: 0 });
    const timers = [];
    const rafs = {};
    const seen = {};
    const stepper = (key, max, first, gap) => {
      let v = 0;
      const go = () => { if (v >= max) return; v += 1; setSt((s) => ({ ...s, [key]: v })); timers.push(setTimeout(go, gap)); };
      timers.push(setTimeout(go, first));
    };
    const ease = (key, dur) => {
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min(1, (now - start) / dur);
        setSt((s) => ({ ...s, [key]: 1 - (1 - p) ** 3 }));
        if (p < 1) rafs[key] = requestAnimationFrame(tick);
      };
      rafs[key] = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        const id = en.target.id;
        if (!en.isIntersecting || seen[id]) return;
        seen[id] = true;
        if (id === 'own') stepper('n', 6, 300, 480);
        if (id === 'tiers') ease('e1', 1200);
        if (id === 'ready') { ease('e2', 1500); stepper('c', 3, 500, 600); }
      });
    }, { threshold: 0.25 });
    ['own', 'tiers', 'ready'].forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => { timers.forEach(clearTimeout); Object.values(rafs).forEach(cancelAnimationFrame); io.disconnect(); };
  }, []);
  const labels = ['Security strategy and roadmap', 'Risk assessment and management', 'Compliance and governance', 'Incident response planning', 'Security team leadership', 'Board-level reporting'];
  const gbp = (v, e) => Math.round(v * e).toLocaleString('en-GB');
  const rows = labels.map((label, i) => ({ label, on: i < st.n, color: i < st.n ? '#FFFFFF' : '#8FA1BD' }));
  const done = st.n;
  const p1 = gbp(995, st.e1);
  const p2 = gbp(2250, st.e1);
  const p3 = gbp(4500, st.e1);
  const bar = `${100 * st.e2}%`;
  const price = gbp(2500, st.e2);
  const c1 = st.c >= 1 ? '12%' : '0%';
  const c2 = st.c >= 2 ? '32%' : '0%';
  const c3 = st.c >= 3 ? '100%' : '0%';

  return (
    <div className="pv">
      <Helmet>
        <title>Consultancy: virtual CISO, DORA and NIS2 readiness | Provant</title>
        <meta name="description" content="A virtual CISO for the ongoing job, and fixed-scope readiness work for DORA and NIS2." />
      </Helmet>
      <div style={{"background": "#F1F5F9", "color": "#0B1D3A", "fontFamily": "'Red Hat Text', system-ui, sans-serif", "fontSize": "18px", "lineHeight": "1.5"}}>

<section style={{"background": "#0B1D3A", "color": "#FFFFFF", "position": "relative", "overflow": "hidden"}}>
<svg className="tf" aria-hidden="true" style={{"position": "absolute", "inset": "0", "width": "100%", "height": "100%", "WebkitMaskImage": "linear-gradient(to left, #000 10%, transparent 80%)", "maskImage": "linear-gradient(to left, #000 10%, transparent 80%)"}}><defs><pattern id="tickfieldc" width="52" height="52" patternUnits="userSpaceOnUse"><path transform="translate(16,38) scale(0.03)" fill="#1A3359" d="M224 0 -2 -529H174L305 -205L522.1203703703704 -742.0H698.9981096408318L382 0Z"></path></pattern></defs><rect width="100%" height="100%" fill="url(#tickfieldc)"></rect></svg>
<svg className="bigtick" aria-hidden="true" viewBox="-2 -742 701 742" style={{"position": "absolute", "right": "-70px", "top": "96px", "height": "clamp(160px, 30vw, 420px)", "width": "auto"}}><path fill="#35C3DE" d="M224 0 -2 -529H174L305 -205L522.1203703703704 -742.0H698.9981096408318L382 0Z"></path></svg>
<ProvantNav />
<div className="ch-grid" style={{"maxWidth": "1200px", "margin": "0 auto", "padding": "0 40px", "boxSizing": "border-box", "position": "relative", "paddingTop": "56px", "paddingBottom": "72px"}}>
<div style={{"minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "28px", "alignItems": "flex-start"}}>
<h1 style={{"margin": "0", "fontFamily": "'Red Hat Display', system-ui, sans-serif", "fontWeight": "900", "lineHeight": "0.94", "letterSpacing": "-0.045em", "fontSize": "clamp(46px, 5.7vw, 82px)", "maxWidth": "780px"}}>Someone to run security. Proof that it works.</h1>
<p style={{"margin": "0", "fontSize": "clamp(19px, 1.7vw, 23px)", "lineHeight": "1.4", "color": "#D5DEEB", "maxWidth": "560px"}}>A virtual CISO for the ongoing job, and fixed-scope readiness work for DORA and NIS2.</p>
<div style={{"width": "100%", "maxWidth": "820px", "borderBottom": "1px solid #2B3D5C"}}>
<a href="#vciso" style={{"display": "flex", "flexWrap": "wrap", "alignItems": "baseline", "gap": "4px 20px", "borderTop": "1px solid #2B3D5C", "padding": "18px 0", "color": "#FFFFFF", "textDecoration": "none"}}><span style={{"flex": "0 0 96px", "color": "#35C3DE", "fontWeight": "700", "fontSize": "15px"}}>Ongoing</span><span style={{"flex": "1 1 200px", "minWidth": "0", "fontFamily": "'Red Hat Display', system-ui, sans-serif", "fontWeight": "800", "fontSize": "clamp(24px, 2.3vw, 30px)", "lineHeight": "1.1", "letterSpacing": "-0.02em"}}>Virtual CISO</span><span style={{"color": "#D5DEEB", "fontSize": "18px"}}>from &pound;995 a month</span></a>
<a href="#dora" style={{"display": "flex", "flexWrap": "wrap", "alignItems": "baseline", "gap": "4px 20px", "borderTop": "1px solid #2B3D5C", "padding": "18px 0", "color": "#FFFFFF", "textDecoration": "none"}}><span style={{"flex": "0 0 96px", "color": "#35C3DE", "fontWeight": "700", "fontSize": "15px"}}>Fixed scope</span><span style={{"flex": "1 1 200px", "minWidth": "0", "fontFamily": "'Red Hat Display', system-ui, sans-serif", "fontWeight": "800", "fontSize": "clamp(24px, 2.3vw, 30px)", "lineHeight": "1.1", "letterSpacing": "-0.02em"}}>DORA sprint</span><span style={{"color": "#D5DEEB", "fontSize": "18px"}}>eight weeks</span></a>
<a href="#nis2" style={{"display": "flex", "flexWrap": "wrap", "alignItems": "baseline", "gap": "4px 20px", "borderTop": "1px solid #2B3D5C", "padding": "18px 0", "color": "#FFFFFF", "textDecoration": "none"}}><span style={{"flex": "0 0 96px", "color": "#35C3DE", "fontWeight": "700", "fontSize": "15px"}}>Fixed scope</span><span style={{"flex": "1 1 200px", "minWidth": "0", "fontFamily": "'Red Hat Display', system-ui, sans-serif", "fontWeight": "800", "fontSize": "clamp(24px, 2.3vw, 30px)", "lineHeight": "1.1", "letterSpacing": "-0.02em"}}>NIS2 readiness review</span><span style={{"color": "#D5DEEB", "fontSize": "18px"}}>&pound;2,500</span></a>
</div>
</div>
<ConsultStage />
</div>
</section>

<section id="vciso" style={{"background": "#F1F5F9"}}><div style={{"maxWidth": "1200px", "margin": "0 auto", "padding": "0 40px", "boxSizing": "border-box", "paddingTop": "88px", "paddingBottom": "88px"}}>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "44px 64px", "alignItems": "center"}}>
<div style={{"flex": "1 1 400px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "20px", "alignItems": "flex-start"}}>
<div style={{"color": "#0E7490", "fontWeight": "700", "fontSize": "16px"}}>Ongoing leadership</div>
<h2 style={{"margin": "0", "fontFamily": "'Red Hat Display', system-ui, sans-serif", "fontWeight": "900", "letterSpacing": "-0.025em", "lineHeight": "1.02", "fontSize": "clamp(44px, 6vw, 84px)"}}>Virtual CISO</h2>
<p style={{"margin": "0", "color": "#33425C", "maxWidth": "480px"}}>Executive-level security leadership without the cost and commitment of a full-time hire. We act as your security executive: strategy, governance and hands-on support across your security programme.</p>
<a href="#contact" style={{"color": "#0B1D3A", "fontWeight": "700", "fontSize": "17px", "textDecoration": "underline", "textUnderlineOffset": "6px", "textDecorationThickness": "2px", "padding": "10px 0", "display": "inline-block"}}>Talk to us about a virtual CISO</a>
</div>
<div id="own" style={{"flex": "1 1 400px", "minWidth": "0"}}>
<div role="img" aria-label="The six things a Provant virtual CISO owns, each ticked off in turn" style={{"background": "#0B1D3A", "color": "#FFFFFF", "overflow": "hidden", "borderRadius": "10px", "boxShadow": "0 34px 70px -28px rgba(11,29,58,.6)"}}>
<div style={{"display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "12px", "padding": "18px 26px", "fontSize": "15px"}}><div style={{"fontWeight": "700"}}>What your vCISO owns</div><div style={{"color": "#B8C4D6", "fontVariantNumeric": "tabular-nums"}}>{done} of 6</div></div>
<div aria-hidden="true" style={{"padding": "0 26px 12px"}}>
{rows.map((r, i) => (<React.Fragment key={i}><div style={{"display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "16px", "minHeight": "56px", "borderTop": "1px solid #2B3D5C"}}><div style={{"fontWeight": "500", "fontSize": "18px", "color": r.color, "transition": "color .3s"}}>{r.label}</div><div style={{"flex": "none", "width": "26px", "height": "26px", "display": "flex", "alignItems": "center", "justifyContent": "center"}}>{r.on && (<><svg className="tk" viewBox="-2 -742 701 742" style={{"height": "22px", "width": "auto", "display": "block"}}><path fill="#35C3DE" d="M224 0 -2 -529H174L305 -205L522.1203703703704 -742.0H698.9981096408318L382 0Z"></path></svg></>)}</div></div></React.Fragment>))}
</div>
</div>
</div>
</div>
<div id="tiers" className="sq" style={{"display": "flex", "flexWrap": "wrap", "gap": "36px 48px", "paddingTop": "64px"}}>
<div style={{"flex": "1 1 260px", "minWidth": "0", "borderTop": "3px solid #0891B2", "paddingTop": "18px", "display": "flex", "flexDirection": "column", "gap": "8px"}}><div style={{"fontFamily": "'Red Hat Display', system-ui, sans-serif", "fontWeight": "800", "fontSize": "20px"}}>Bronze</div><div style={{"display": "flex", "alignItems": "baseline", "gap": "10px", "flexWrap": "wrap"}}><div style={{"fontFamily": "'Red Hat Display', system-ui, sans-serif", "fontWeight": "900", "fontSize": "clamp(44px, 4.6vw, 64px)", "lineHeight": "1", "letterSpacing": "-0.035em", "fontVariantNumeric": "tabular-nums", "minWidth": "4.6ch"}}>&pound;{p1}</div><div style={{"color": "#33425C", "fontSize": "16px"}}>a month</div></div><div style={{"color": "#33425C", "fontSize": "15px", "maxWidth": "300px"}}>[BRONZE: DAYS A MONTH AND WHAT IS COVERED]</div></div>
<div style={{"flex": "1 1 260px", "minWidth": "0", "borderTop": "3px solid #0891B2", "paddingTop": "18px", "display": "flex", "flexDirection": "column", "gap": "8px"}}><div style={{"fontFamily": "'Red Hat Display', system-ui, sans-serif", "fontWeight": "800", "fontSize": "20px"}}>Silver</div><div style={{"display": "flex", "alignItems": "baseline", "gap": "10px", "flexWrap": "wrap"}}><div style={{"fontFamily": "'Red Hat Display', system-ui, sans-serif", "fontWeight": "900", "fontSize": "clamp(44px, 4.6vw, 64px)", "lineHeight": "1", "letterSpacing": "-0.035em", "fontVariantNumeric": "tabular-nums", "minWidth": "4.6ch"}}>&pound;{p2}</div><div style={{"color": "#33425C", "fontSize": "16px"}}>a month</div></div><div style={{"color": "#33425C", "fontSize": "15px", "maxWidth": "300px"}}>[SILVER: DAYS A MONTH AND WHAT IS COVERED]</div></div>
<div style={{"flex": "1 1 260px", "minWidth": "0", "borderTop": "3px solid #0891B2", "paddingTop": "18px", "display": "flex", "flexDirection": "column", "gap": "8px"}}><div style={{"fontFamily": "'Red Hat Display', system-ui, sans-serif", "fontWeight": "800", "fontSize": "20px"}}>Gold</div><div style={{"display": "flex", "alignItems": "baseline", "gap": "10px", "flexWrap": "wrap"}}><div style={{"fontFamily": "'Red Hat Display', system-ui, sans-serif", "fontWeight": "900", "fontSize": "clamp(44px, 4.6vw, 64px)", "lineHeight": "1", "letterSpacing": "-0.035em", "fontVariantNumeric": "tabular-nums", "minWidth": "4.6ch"}}>&pound;{p3}</div><div style={{"color": "#33425C", "fontSize": "16px"}}>a month</div></div><div style={{"color": "#33425C", "fontSize": "15px", "maxWidth": "300px"}}>[GOLD: DAYS A MONTH AND WHAT IS COVERED]</div></div>
</div>
</div></section>

<section id="ready" style={{"background": "#0B1D3A", "color": "#FFFFFF"}}><div style={{"maxWidth": "1200px", "margin": "0 auto", "padding": "0 40px", "boxSizing": "border-box", "paddingTop": "88px", "paddingBottom": "96px"}}>
<div style={{"color": "#35C3DE", "fontWeight": "700", "fontSize": "16px"}}>Fixed-scope readiness</div>
<h2 style={{"margin": "0", "fontFamily": "'Red Hat Display', system-ui, sans-serif", "fontWeight": "900", "letterSpacing": "-0.025em", "lineHeight": "1.02", "fontSize": "clamp(40px, 5.6vw, 76px)", "maxWidth": "900px", "padding": "14px 0 56px"}}>Find out where you stand, by a date.</h2>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "64px 72px", "alignItems": "flex-start"}}>
<div id="dora" style={{"flex": "1 1 420px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "24px", "alignItems": "flex-start"}}>
<div style={{"display": "flex", "flexDirection": "column", "gap": "6px"}}><div style={{"fontFamily": "'Red Hat Display', system-ui, sans-serif", "fontWeight": "800", "fontSize": "26px"}}>DORA compliance sprint</div><div style={{"fontFamily": "'Red Hat Display', system-ui, sans-serif", "fontWeight": "900", "fontSize": "clamp(64px, 7.4vw, 104px)", "lineHeight": "0.92", "letterSpacing": "-0.04em"}}>8 weeks</div></div>
<p style={{"margin": "0", "color": "#D5DEEB", "maxWidth": "480px"}}>A phased assessment and remediation plan for financial entities and their ICT providers. DORA has applied since 17 January 2025.</p>
<div role="img" aria-label="The eight-week sprint in four phases" style={{"width": "100%"}}><div aria-hidden="true" style={{"position": "relative", "height": "12px", "background": "#16305A"}}><div style={{"position": "absolute", "left": "0", "top": "0", "height": "12px", "background": "#35C3DE", "width": bar}}></div><div style={{"position": "absolute", "inset": "0", "display": "flex"}}><div style={{"flex": "2 1 0", "borderRight": "4px solid #0B1D3A"}}></div><div style={{"flex": "3 1 0", "borderRight": "4px solid #0B1D3A"}}></div><div style={{"flex": "2 1 0", "borderRight": "4px solid #0B1D3A"}}></div><div style={{"flex": "1 1 0", "borderRight": "4px solid #0B1D3A"}}></div></div></div><div aria-hidden="true" style={{"paddingTop": "14px", "borderBottom": "1px solid #2B3D5C"}}><div style={{"display": "flex", "gap": "6px 20px", "flexWrap": "wrap", "alignItems": "baseline", "borderTop": "1px solid #2B3D5C", "padding": "11px 0"}}><div style={{"flex": "0 0 130px", "color": "#B8C4D6", "fontSize": "15px"}}>Weeks 1 to 2</div><div style={{"fontWeight": "700", "flex": "1 1 200px"}}>Discovery and scoping</div></div><div style={{"display": "flex", "gap": "6px 20px", "flexWrap": "wrap", "alignItems": "baseline", "borderTop": "1px solid #2B3D5C", "padding": "11px 0"}}><div style={{"flex": "0 0 130px", "color": "#B8C4D6", "fontSize": "15px"}}>Weeks 3 to 5</div><div style={{"fontWeight": "700", "flex": "1 1 200px"}}>Gap assessment</div></div><div style={{"display": "flex", "gap": "6px 20px", "flexWrap": "wrap", "alignItems": "baseline", "borderTop": "1px solid #2B3D5C", "padding": "11px 0"}}><div style={{"flex": "0 0 130px", "color": "#B8C4D6", "fontSize": "15px"}}>Weeks 6 to 7</div><div style={{"fontWeight": "700", "flex": "1 1 200px"}}>Remediation strategy</div></div><div style={{"display": "flex", "gap": "6px 20px", "flexWrap": "wrap", "alignItems": "baseline", "borderTop": "1px solid #2B3D5C", "padding": "11px 0"}}><div style={{"flex": "0 0 130px", "color": "#B8C4D6", "fontSize": "15px"}}>Week 8 onward</div><div style={{"fontWeight": "700", "flex": "1 1 200px"}}>Implementation support</div></div></div></div>
<ul style={{"listStyle": "none", "margin": "0", "padding": "0", "display": "flex", "flexDirection": "column", "gap": "10px", "fontSize": "17px"}}><li style={{"display": "flex", "gap": "12px", "alignItems": "flex-start"}}><svg aria-hidden="true" viewBox="-2 -742 701 742" style={{"height": "16px", "width": "auto", "flex": "none", "marginTop": "6px"}}><path fill="#35C3DE" d="M224 0 -2 -529H174L305 -205L522.1203703703704 -742.0H698.9981096408318L382 0Z"></path></svg><span>Gap analysis against DORA</span></li><li style={{"display": "flex", "gap": "12px", "alignItems": "flex-start"}}><svg aria-hidden="true" viewBox="-2 -742 701 742" style={{"height": "16px", "width": "auto", "flex": "none", "marginTop": "6px"}}><path fill="#35C3DE" d="M224 0 -2 -529H174L305 -205L522.1203703703704 -742.0H698.9981096408318L382 0Z"></path></svg><span>Incident reporting readiness</span></li><li style={{"display": "flex", "gap": "12px", "alignItems": "flex-start"}}><svg aria-hidden="true" viewBox="-2 -742 701 742" style={{"height": "16px", "width": "auto", "flex": "none", "marginTop": "6px"}}><path fill="#35C3DE" d="M224 0 -2 -529H174L305 -205L522.1203703703704 -742.0H698.9981096408318L382 0Z"></path></svg><span>Third-party risk management</span></li><li style={{"display": "flex", "gap": "12px", "alignItems": "flex-start"}}><svg aria-hidden="true" viewBox="-2 -742 701 742" style={{"height": "16px", "width": "auto", "flex": "none", "marginTop": "6px"}}><path fill="#35C3DE" d="M224 0 -2 -529H174L305 -205L522.1203703703704 -742.0H698.9981096408318L382 0Z"></path></svg><span>Resilience testing strategy</span></li><li style={{"display": "flex", "gap": "12px", "alignItems": "flex-start"}}><svg aria-hidden="true" viewBox="-2 -742 701 742" style={{"height": "16px", "width": "auto", "flex": "none", "marginTop": "6px"}}><path fill="#35C3DE" d="M224 0 -2 -529H174L305 -205L522.1203703703704 -742.0H698.9981096408318L382 0Z"></path></svg><span>Prioritised remediation plan</span></li><li style={{"display": "flex", "gap": "12px", "alignItems": "flex-start"}}><svg aria-hidden="true" viewBox="-2 -742 701 742" style={{"height": "16px", "width": "auto", "flex": "none", "marginTop": "6px"}}><path fill="#35C3DE" d="M224 0 -2 -529H174L305 -205L522.1203703703704 -742.0H698.9981096408318L382 0Z"></path></svg><span>Documentation toolkit aligned with the RTS and ITS</span></li></ul>
<a href="#contact" style={{"display": "inline-flex", "alignItems": "center", "height": "52px", "padding": "0 26px", "background": "#35C3DE", "color": "#0B1D3A", "fontWeight": "700", "fontSize": "16px", "textDecoration": "none", "borderRadius": "8px"}}>Book a sprint assessment</a>
</div>
<div id="nis2" style={{"flex": "1 1 420px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "24px", "alignItems": "flex-start"}}>
<div style={{"display": "flex", "flexDirection": "column", "gap": "6px"}}><div style={{"fontFamily": "'Red Hat Display', system-ui, sans-serif", "fontWeight": "800", "fontSize": "26px"}}>NIS2 readiness review</div><div style={{"fontFamily": "'Red Hat Display', system-ui, sans-serif", "fontWeight": "900", "fontSize": "clamp(64px, 7.4vw, 104px)", "lineHeight": "0.92", "letterSpacing": "-0.04em", "fontVariantNumeric": "tabular-nums", "minWidth": "4.4ch"}}>&pound;{price}</div></div>
<p style={{"margin": "0", "color": "#D5DEEB", "maxWidth": "480px"}}>Your scope, your gaps and a prioritised plan, delivered in two to three weeks.</p>
<div role="img" aria-label="The NIS2 reporting deadlines you will be measured against: 24 hours, 72 hours and one month" style={{"width": "100%", "display": "flex", "flexDirection": "column", "gap": "16px"}}><div aria-hidden="true" style={{"color": "#B8C4D6", "fontSize": "15px"}}>The reporting clock you will be measured against</div><div aria-hidden="true" style={{"display": "flex", "flexDirection": "column", "gap": "16px"}}><div style={{"display": "flex", "flexDirection": "column", "gap": "6px"}}><div style={{"display": "flex", "justifyContent": "space-between", "gap": "16px", "fontSize": "16px"}}><div style={{"fontWeight": "700"}}>Early warning</div><div style={{"color": "#B8C4D6"}}>24 hours</div></div><div style={{"height": "10px", "background": "#16305A"}}><div style={{"height": "10px", "background": "#35C3DE", "width": c1, "transition": "width .7s cubic-bezier(.2,.7,.2,1)"}}></div></div></div><div style={{"display": "flex", "flexDirection": "column", "gap": "6px"}}><div style={{"display": "flex", "justifyContent": "space-between", "gap": "16px", "fontSize": "16px"}}><div style={{"fontWeight": "700"}}>Incident notification</div><div style={{"color": "#B8C4D6"}}>72 hours</div></div><div style={{"height": "10px", "background": "#16305A"}}><div style={{"height": "10px", "background": "#35C3DE", "width": c2, "transition": "width .7s cubic-bezier(.2,.7,.2,1)"}}></div></div></div><div style={{"display": "flex", "flexDirection": "column", "gap": "6px"}}><div style={{"display": "flex", "justifyContent": "space-between", "gap": "16px", "fontSize": "16px"}}><div style={{"fontWeight": "700"}}>Final report</div><div style={{"color": "#B8C4D6"}}>One month</div></div><div style={{"height": "10px", "background": "#16305A"}}><div style={{"height": "10px", "background": "#35C3DE", "width": c3, "transition": "width .7s cubic-bezier(.2,.7,.2,1)"}}></div></div></div></div></div>
<ul style={{"listStyle": "none", "margin": "0", "padding": "0", "display": "flex", "flexDirection": "column", "gap": "10px", "fontSize": "17px"}}><li style={{"display": "flex", "gap": "12px", "alignItems": "flex-start"}}><svg aria-hidden="true" viewBox="-2 -742 701 742" style={{"height": "16px", "width": "auto", "flex": "none", "marginTop": "6px"}}><path fill="#35C3DE" d="M224 0 -2 -529H174L305 -205L522.1203703703704 -742.0H698.9981096408318L382 0Z"></path></svg><span>NIS2 gap analysis</span></li><li style={{"display": "flex", "gap": "12px", "alignItems": "flex-start"}}><svg aria-hidden="true" viewBox="-2 -742 701 742" style={{"height": "16px", "width": "auto", "flex": "none", "marginTop": "6px"}}><path fill="#35C3DE" d="M224 0 -2 -529H174L305 -205L522.1203703703704 -742.0H698.9981096408318L382 0Z"></path></svg><span>Entity applicability and scope assessment</span></li><li style={{"display": "flex", "gap": "12px", "alignItems": "flex-start"}}><svg aria-hidden="true" viewBox="-2 -742 701 742" style={{"height": "16px", "width": "auto", "flex": "none", "marginTop": "6px"}}><path fill="#35C3DE" d="M224 0 -2 -529H174L305 -205L522.1203703703704 -742.0H698.9981096408318L382 0Z"></path></svg><span>Supply chain and third-party risk review</span></li><li style={{"display": "flex", "gap": "12px", "alignItems": "flex-start"}}><svg aria-hidden="true" viewBox="-2 -742 701 742" style={{"height": "16px", "width": "auto", "flex": "none", "marginTop": "6px"}}><path fill="#35C3DE" d="M224 0 -2 -529H174L305 -205L522.1203703703704 -742.0H698.9981096408318L382 0Z"></path></svg><span>Written, prioritised remediation roadmap</span></li><li style={{"display": "flex", "gap": "12px", "alignItems": "flex-start"}}><svg aria-hidden="true" viewBox="-2 -742 701 742" style={{"height": "16px", "width": "auto", "flex": "none", "marginTop": "6px"}}><path fill="#35C3DE" d="M224 0 -2 -529H174L305 -205L522.1203703703704 -742.0H698.9981096408318L382 0Z"></path></svg><span>Two-hour executive leadership debrief</span></li></ul>
<a href="#contact" style={{"display": "inline-flex", "alignItems": "center", "height": "52px", "padding": "0 26px", "background": "#35C3DE", "color": "#0B1D3A", "fontWeight": "700", "fontSize": "16px", "textDecoration": "none", "borderRadius": "8px"}}>Book your NIS2 review</a>
</div>
</div>
</div></section>

<CaseStudies />

<section style={{"background": "#FFFFFF"}}><div style={{"maxWidth": "1200px", "margin": "0 auto", "padding": "0 40px", "boxSizing": "border-box", "paddingTop": "88px", "paddingBottom": "88px"}}>
<h2 style={{"margin": "0", "fontFamily": "'Red Hat Display', system-ui, sans-serif", "fontWeight": "900", "letterSpacing": "-0.025em", "lineHeight": "1.02", "fontSize": "clamp(36px, 4.6vw, 60px)", "paddingBottom": "36px"}}>Which one do you need?</h2>
<div className="sq" style={{"borderBottom": "1px solid #C5D0DE"}}>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "6px 32px", "alignItems": "baseline", "borderTop": "1px solid #C5D0DE", "padding": "20px 0"}}><div style={{"flex": "1.4 1 340px", "minWidth": "0", "fontSize": "20px"}}>A financial entity in the EU, or an ICT provider to one</div><a href="#dora" style={{"flex": "1 1 240px", "minWidth": "0", "padding": "4px 0", "color": "#0B1D3A", "fontFamily": "'Red Hat Display', system-ui, sans-serif", "fontWeight": "800", "fontSize": "24px", "letterSpacing": "-0.015em", "textUnderlineOffset": "6px", "textDecorationThickness": "2px"}}>DORA sprint</a></div>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "6px 32px", "alignItems": "baseline", "borderTop": "1px solid #C5D0DE", "padding": "20px 0"}}><div style={{"flex": "1.4 1 340px", "minWidth": "0", "fontSize": "20px"}}>In a critical sector, or supplying a business that is</div><a href="#nis2" style={{"flex": "1 1 240px", "minWidth": "0", "padding": "4px 0", "color": "#0B1D3A", "fontFamily": "'Red Hat Display', system-ui, sans-serif", "fontWeight": "800", "fontSize": "24px", "letterSpacing": "-0.015em", "textUnderlineOffset": "6px", "textDecorationThickness": "2px"}}>NIS2 readiness review</a></div>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "6px 32px", "alignItems": "baseline", "borderTop": "1px solid #C5D0DE", "padding": "20px 0"}}><div style={{"flex": "1.4 1 340px", "minWidth": "0", "fontSize": "20px"}}>Need someone to own security month to month</div><a href="#vciso" style={{"flex": "1 1 240px", "minWidth": "0", "padding": "4px 0", "color": "#0B1D3A", "fontFamily": "'Red Hat Display', system-ui, sans-serif", "fontWeight": "800", "fontSize": "24px", "letterSpacing": "-0.015em", "textUnderlineOffset": "6px", "textDecorationThickness": "2px"}}>Virtual CISO</a></div>
</div>
</div></section>

<section id="about" style={{"background": "#F1F5F9"}}><div style={{"maxWidth": "1200px", "margin": "0 auto", "padding": "0 40px", "boxSizing": "border-box", "display": "flex", "flexWrap": "wrap", "gap": "28px 64px", "alignItems": "center", "paddingTop": "80px", "paddingBottom": "80px"}}>
<h2 style={{"margin": "0", "fontFamily": "'Red Hat Display', system-ui, sans-serif", "fontWeight": "900", "letterSpacing": "-0.025em", "lineHeight": "1.02", "fontSize": "clamp(34px, 4.2vw, 54px)", "flex": "1 1 380px", "minWidth": "0"}}>Led by someone who still does the job.</h2>
<p style={{"margin": "0", "color": "#33425C", "flex": "1 1 380px", "minWidth": "0", "maxWidth": "520px"}}>The work is done by a working head of security with 18 years in the field, from RAF systems architecture and MOD and NATO roles to commercial consulting. CISSP-ISSAP, CISM, CRISC, CGEIT, CCSP and AAISM.</p>
</div></section>
<section id="contact" style={{"background": "#0B1D3A", "color": "#FFFFFF", "position": "relative", "overflow": "hidden"}}>
<svg aria-hidden="true" style={{"position": "absolute", "inset": "0", "width": "100%", "height": "100%", "WebkitMaskImage": "linear-gradient(to right, #000 10%, transparent 80%)", "maskImage": "linear-gradient(to right, #000 10%, transparent 80%)"}}><defs><pattern id="tickfieldclosec" width="52" height="52" patternUnits="userSpaceOnUse"><path transform="translate(16,38) scale(0.03)" fill="#1A3359" d="M224 0 -2 -529H174L305 -205L522.1203703703704 -742.0H698.9981096408318L382 0Z"></path></pattern></defs><rect width="100%" height="100%" fill="url(#tickfieldclosec)"></rect></svg>
<svg aria-hidden="true" viewBox="-2 -742 701 742" style={{"position": "absolute", "left": "-50px", "bottom": "-80px", "height": "380px", "width": "auto"}}><path fill="#16305A" d="M224 0 -2 -529H174L305 -205L522.1203703703704 -742.0H698.9981096408318L382 0Z"></path></svg>
<div style={{"maxWidth": "1200px", "margin": "0 auto", "padding": "0 40px", "boxSizing": "border-box", "position": "relative", "display": "flex", "flexWrap": "wrap", "gap": "28px 56px", "alignItems": "center", "justifyContent": "space-between", "paddingTop": "104px", "paddingBottom": "104px"}}>
<div style={{"flex": "1 1 480px", "minWidth": "0", "maxWidth": "780px", "display": "flex", "flexDirection": "column", "gap": "18px"}}><h2 style={{"margin": "0", "fontFamily": "'Red Hat Display', system-ui, sans-serif", "fontWeight": "900", "letterSpacing": "-0.025em", "lineHeight": "1.02", "fontSize": "clamp(40px, 6vw, 84px)"}}>Tell us what you need to prove.</h2><p style={{"margin": "0", "color": "#D5DEEB", "maxWidth": "520px"}}>An audit date, a board question or an exam. Start with a conversation.</p></div>
<Link to="/contact" style={{"display": "inline-flex", "alignItems": "center", "height": "52px", "padding": "0 26px", "background": "#35C3DE", "color": "#0B1D3A", "fontWeight": "700", "fontSize": "16px", "textDecoration": "none", "borderRadius": "8px"}}>Book a consultation</Link>
</div>
</section>
<ProvantFooter />
</div>
    </div>
  );
}
