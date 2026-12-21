import React, { useEffect, useRef, useState } from 'react';
import Seo from './Seo';
import { Link } from 'react-router-dom';
import ProvantNav from './ProvantNav';
import ProvantFooter from './ProvantFooter';
import useProvantPage, { prefersStill } from './useProvantPage';
import { ConsultStage, useRevealAll } from './homeV2';
import Assessments from './Assessments';
import CaseStudies from './CaseStudies';
import './provant.css';

// Virtual CISO levels. No prices on the page: retainers are scoped and priced on enquiry.
// Two levels by Gaz's decision of 21-Dec-2026 (a half-day advisory level was dropped). Wording is a draft for Gaz to edit.
// cover and detail follow the order of `labels` in the component; cal marks days in a four-week working month (0 = first Monday).
const TIERS = [
  {
    name: 'Lead',
    typ: 'Typically two days a month',
    cal: { on: [2, 12], maybe: [] },
    cover: ['own', 'own', 'own', 'own', 'adv', 'own'],
    detail: ['Roadmap owned and kept current', 'Risk register owned', 'Policies written and maintained', 'Plan in place and rehearsed', 'Advises your team', 'A quarterly report to your board'],
    line: 'Your security programme, owned. One person accountable for where it is going.',
    items: [
      'Security roadmap and risk register, owned and kept current',
      'Policies written and maintained',
      'Incident response plan in place and rehearsed',
      'A quarterly report to your board',
    ],
  },
  {
    name: 'Embedded',
    typ: 'Typically three to four days a month',
    cal: { on: [2, 7, 12], maybe: [17] },
    cover: ['own', 'own', 'own', 'own', 'own', 'own'],
    detail: ['Roadmap owned and kept current', 'Risk register owned', 'Runs certification and regulatory programmes', 'Plan in place and rehearsed', 'Leads your team and suppliers', 'Attends your board and risk committee'],
    line: 'Part of your leadership team, in the room when the decisions are made.',
    items: [
      'Everything in Lead',
      'Attends your board and risk committee',
      'Leads your security team and suppliers',
      'Runs certification and regulatory programmes: ISO 27001, Cyber Essentials Plus, DORA, NIS2',
    ],
  },
];

// How a retainer starts: shown as a timeline under the levels.
const START = [
  { k: 'a', label: 'Assessment', short: 'Assessment' },
  { k: 'm', label: 'Month 1', short: '1' },
  { k: 'm', label: 'Month 2', short: '2' },
  { k: 'm', label: 'Month 3', short: '3' },
  { k: 'o', label: 'Ongoing', short: 'Ongoing' },
];

// Markup follows the approved design canvas (Provant brand directions).
export default function ProvantConsultancyPage() {
  useProvantPage();
  useRevealAll();
  // n: vCISO ticks shown; e2: DORA bar and NIS2 price; c: reporting-clock bars.
  const [st, setSt] = useState({ n: 6, e2: 1, c: 3 });
  useEffect(() => {
    if (prefersStill() || !('IntersectionObserver' in window)) return undefined;
    setSt({ n: 0, e2: 0, c: 0 });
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
        if (id === 'ready') { ease('e2', 1500); stepper('c', 3, 500, 600); }
      });
    }, { threshold: 0.25 });
    ['own', 'ready'].forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => { timers.forEach(clearTimeout); Object.values(rafs).forEach(cancelAnimationFrame); io.disconnect(); };
  }, []);
  const labels = ['Security strategy and roadmap', 'Risk assessment and management', 'Compliance and governance', 'Incident response planning', 'Security team leadership', 'Board-level reporting'];
  const gbp = (v, e) => Math.round(v * e).toLocaleString('en-GB');
  // Level shown in the coverage card (index into TIERS). Rows reveal one by one on first view (st.n), then follow the chosen level.
  const [lvl, setLvl] = useState(0);
  const cover = TIERS[lvl].cover;
  // more: this row's wording at this level differs from Lead's, so it is picked out.
  const rows = labels.map((label, i) => ({ label, state: i < st.n ? cover[i] : 'wait', detail: TIERS[lvl].detail[i], more: lvl > 0 && TIERS[lvl].detail[i] !== TIERS[0].detail[i] }));
  const summary = `Owns ${cover.filter((c) => c === 'own').length} of 6`;
  const bar = `${100 * st.e2}%`;
  const price = gbp(2500, st.e2);
  const c1 = st.c >= 1 ? '12%' : '0%';
  const c2 = st.c >= 2 ? '32%' : '0%';
  const c3 = st.c >= 3 ? '100%' : '0%';

  return (
    <div className="pv">
      <Seo title="Consultancy: virtual CISO and security assessments | Provant" description="A virtual CISO for the ongoing job, and fixed-scope assessments that show where you stand." path="/consultancy" />
      <div style={{"background": "#F1F5F9", "color": "#0B1D3A", "fontFamily": "'Red Hat Text', system-ui, sans-serif", "fontSize": "18px", "lineHeight": "1.5"}}>

<section style={{"background": "#0B1D3A", "color": "#FFFFFF", "position": "relative", "overflow": "hidden"}}>
<svg className="tf" aria-hidden="true" style={{"position": "absolute", "inset": "0", "width": "100%", "height": "100%", "WebkitMaskImage": "linear-gradient(to left, #000 10%, transparent 80%)", "maskImage": "linear-gradient(to left, #000 10%, transparent 80%)"}}><defs><pattern id="tickfieldc" width="52" height="52" patternUnits="userSpaceOnUse"><path transform="translate(16,38) scale(0.03)" fill="#1A3359" d="M224 0 -2 -529H174L305 -205L522.1203703703704 -742.0H698.9981096408318L382 0Z"></path></pattern></defs><rect width="100%" height="100%" fill="url(#tickfieldc)"></rect></svg>
<svg className="bigtick" aria-hidden="true" viewBox="-2 -742 701 742" style={{"position": "absolute", "right": "-70px", "top": "96px", "height": "clamp(160px, 30vw, 420px)", "width": "auto"}}><path fill="#35C3DE" d="M224 0 -2 -529H174L305 -205L522.1203703703704 -742.0H698.9981096408318L382 0Z"></path></svg>
<ProvantNav />
<div className="ch-grid" style={{"maxWidth": "1200px", "margin": "0 auto", "padding": "0 40px", "boxSizing": "border-box", "position": "relative", "paddingTop": "56px", "paddingBottom": "72px"}}>
<div style={{"minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "28px", "alignItems": "flex-start"}}>
<h1 style={{"margin": "0", "fontFamily": "'Red Hat Display', system-ui, sans-serif", "fontWeight": "900", "lineHeight": "0.94", "letterSpacing": "-0.045em", "fontSize": "clamp(46px, 5.7vw, 82px)", "maxWidth": "780px"}}>Someone to run security. Proof that it works.</h1>
<p style={{"margin": "0", "fontSize": "clamp(19px, 1.7vw, 23px)", "lineHeight": "1.4", "color": "#D5DEEB", "maxWidth": "560px"}}>A virtual CISO for the ongoing job, and fixed-scope assessments that show where you stand.</p>
<div style={{"width": "100%", "maxWidth": "820px", "borderBottom": "1px solid #2B3D5C"}}>
<a href="#vciso" style={{"display": "flex", "flexWrap": "wrap", "alignItems": "baseline", "gap": "4px 20px", "borderTop": "1px solid #2B3D5C", "padding": "18px 0", "color": "#FFFFFF", "textDecoration": "none"}}><span style={{"flex": "0 0 96px", "color": "#35C3DE", "fontWeight": "700", "fontSize": "15px"}}>Ongoing</span><span style={{"flex": "1 1 200px", "minWidth": "0", "fontFamily": "'Red Hat Display', system-ui, sans-serif", "fontWeight": "800", "fontSize": "clamp(24px, 2.3vw, 30px)", "lineHeight": "1.1", "letterSpacing": "-0.02em"}}>Virtual CISO</span><span style={{"color": "#D5DEEB", "fontSize": "18px"}}>two levels of involvement</span></a>
<a href="#assessments" style={{"display": "flex", "flexWrap": "wrap", "alignItems": "baseline", "gap": "4px 20px", "borderTop": "1px solid #2B3D5C", "padding": "18px 0", "color": "#FFFFFF", "textDecoration": "none"}}><span style={{"flex": "0 0 96px", "color": "#35C3DE", "fontWeight": "700", "fontSize": "15px"}}>Fixed scope</span><span style={{"flex": "1 1 200px", "minWidth": "0", "fontFamily": "'Red Hat Display', system-ui, sans-serif", "fontWeight": "800", "fontSize": "clamp(24px, 2.3vw, 30px)", "lineHeight": "1.1", "letterSpacing": "-0.02em"}}>Assessments</span><span style={{"color": "#D5DEEB", "fontSize": "18px"}}>scoped to you</span></a>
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
{/* Stock image from Unsplash (free licence), cropped and tinted navy: photo-1567176019727-21d0a58f24e9 by Jud Mackrill. */}
<div className="sq"><div className="ph vc-photo"><img src="/provant/photos/vciso.jpg" alt="" width="1200" height="640" loading="lazy" /></div></div>
<div className="vc-card" style={{"background": "#0B1D3A", "color": "#FFFFFF", "overflow": "hidden", "borderRadius": "10px", "boxShadow": "0 34px 70px -28px rgba(11,29,58,.6)"}}>
<div style={{"display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "12px", "padding": "18px 26px 14px", "fontSize": "15px"}}><div style={{"fontWeight": "700"}}>What a vCISO covers</div><div aria-live="polite" style={{"color": "#B8C4D6", "fontVariantNumeric": "tabular-nums"}}>{summary}</div></div>
<div className="vl-seg" role="group" aria-label="Choose a level to see what it covers">
{TIERS.map((t, i) => (<button key={t.name} type="button" aria-pressed={lvl === i} className={lvl === i ? 'on' : ''} onClick={() => setLvl(i)}>{t.name}</button>))}
</div>
<ul className="vl-rows">
{rows.map((r) => (<li key={r.label} className={`vl-${r.state}${r.more ? ' vl-more' : ''}`}><span className="vl-txt"><span className="vl-lab">{r.label}</span><span className="vl-det">{r.detail}</span></span><span className="vl-st">{r.state === 'own' ? (<><svg aria-hidden="true" className="tk" viewBox="-2 -742 701 742"><path fill="#35C3DE" d="M224 0 -2 -529H174L305 -205L522.1203703703704 -742.0H698.9981096408318L382 0Z"></path></svg><span className="vl-sr">Owned</span></>) : r.state === 'adv' ? 'Advises' : ''}</span></li>))}
</ul>
</div>
</div>
</div>
<div id="tiers" className="sq vt-grid">
{TIERS.map((t, i) => (
<div key={t.name} className={`vt${lvl === i ? ' vt-on' : ''}`} onMouseEnter={() => setLvl(i)} onClick={() => setLvl(i)}>
<div className="vt-top">
<div className="vt-id"><div className="vt-typ">{t.typ}</div><h3 className="vt-name">{t.name}</h3></div>
<div className="vt-cal" role="img" aria-label={`${t.typ}, shown on a four-week working month`}>
<div className="vt-dow" aria-hidden="true">{['M', 'T', 'W', 'T', 'F'].map((d, k) => (<span key={k}>{d}</span>))}</div>
<div className="vt-days" aria-hidden="true">{Array.from({ length: 20 }, (_, d) => (<span key={d} className={t.cal.on.includes(d) ? 'f' : t.cal.maybe.includes(d) ? 'h' : ''} style={{"--d": `${Math.floor(d / 5) * 160}ms`}}></span>))}</div>
</div>
</div>
<p className="vt-line">{t.line}</p>
<ul className="vt-list">
{t.items.map((it) => (<li key={it}><svg aria-hidden="true" viewBox="-2 -742 701 742"><path fill="#0891B2" d="M224 0 -2 -529H174L305 -205L522.1203703703704 -742.0H698.9981096408318L382 0Z"></path></svg><span>{it}</span></li>))}
</ul>
</div>
))}
</div>
<div className="vs sq">
<div className="vs-head"><div className="vs-kick">How a retainer starts</div><h3 className="vs-h">Scoped to you. Priced on enquiry.</h3></div>
<div className="vs-track" role="img" aria-label="An assessment first, then a retainer that runs for at least three months and continues from there">
{START.map((x, i) => (<span key={x.label} className={`vs-seg vs-${x.k}`} style={{"--d": `${i * 220}ms`}}><i></i><b className="lg">{x.label}</b><b className="sm">{x.short}</b></span>))}
</div>
<div className="vs-min" aria-hidden="true"><span></span><span className="vs-brace"><em>Minimum term</em></span><span></span></div>
<ol className="vs-steps">
<li><div className="vs-n">01</div><div className="vs-t">Assessment first</div><p>We measure where you stand, so the work begins from a baseline and not a guess. <a href="#assessments">See assessments</a></p></li>
<li><div className="vs-n">02</div><div className="vs-t">Scoped to you</div><p>The level and the days are set to your organisation, and so is the price.</p></li>
<li><div className="vs-n">03</div><div className="vs-t">Three months minimum</div><p>Long enough for the plan to show progress before anyone decides what comes next.</p></li>
</ol>
<div><Link to="/contact?source=vciso" className="vs-cta">Tell us what you need</Link></div>
</div>
</div></section>

<Assessments />

<CaseStudies />

<section style={{"background": "#FFFFFF"}}><div style={{"maxWidth": "1200px", "margin": "0 auto", "padding": "0 40px", "boxSizing": "border-box", "paddingTop": "88px", "paddingBottom": "88px"}}>
<h2 style={{"margin": "0", "fontFamily": "'Red Hat Display', system-ui, sans-serif", "fontWeight": "900", "letterSpacing": "-0.025em", "lineHeight": "1.02", "fontSize": "clamp(36px, 4.6vw, 60px)", "paddingBottom": "36px"}}>Which one do you need?</h2>
<div className="sq" style={{"borderBottom": "1px solid #C5D0DE"}}>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "6px 32px", "alignItems": "baseline", "borderTop": "1px solid #C5D0DE", "padding": "20px 0"}}><div style={{"flex": "1.4 1 340px", "minWidth": "0", "fontSize": "20px"}}>A regulator, auditor or customer is asking for evidence</div><a href="#assessments" style={{"flex": "1 1 240px", "minWidth": "0", "padding": "4px 0", "color": "#0B1D3A", "fontFamily": "'Red Hat Display', system-ui, sans-serif", "fontWeight": "800", "fontSize": "24px", "letterSpacing": "-0.015em", "textUnderlineOffset": "6px", "textDecorationThickness": "2px"}}>An assessment</a></div>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "6px 32px", "alignItems": "baseline", "borderTop": "1px solid #C5D0DE", "padding": "20px 0"}}><div style={{"flex": "1.4 1 340px", "minWidth": "0", "fontSize": "20px"}}>A financial entity in the EU, or an ICT provider to one</div><a href="#dora" style={{"flex": "1 1 240px", "minWidth": "0", "padding": "4px 0", "color": "#0B1D3A", "fontFamily": "'Red Hat Display', system-ui, sans-serif", "fontWeight": "800", "fontSize": "24px", "letterSpacing": "-0.015em", "textUnderlineOffset": "6px", "textDecorationThickness": "2px"}}>DORA readiness</a></div>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "6px 32px", "alignItems": "baseline", "borderTop": "1px solid #C5D0DE", "padding": "20px 0"}}><div style={{"flex": "1.4 1 340px", "minWidth": "0", "fontSize": "20px"}}>In a critical sector, or supplying a business that is</div><a href="#nis2" style={{"flex": "1 1 240px", "minWidth": "0", "padding": "4px 0", "color": "#0B1D3A", "fontFamily": "'Red Hat Display', system-ui, sans-serif", "fontWeight": "800", "fontSize": "24px", "letterSpacing": "-0.015em", "textUnderlineOffset": "6px", "textDecorationThickness": "2px"}}>NIS2 readiness</a></div>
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
