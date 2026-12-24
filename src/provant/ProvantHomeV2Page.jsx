import React, { useEffect, useRef, useState } from 'react';
import Seo, { ORG, SITE } from './Seo';
import { Link } from 'react-router-dom';
import ProvantFooter from './ProvantFooter';
import useProvantPage, { prefersStill } from './useProvantPage';
import ExplainerPhone from './ExplainerPhone';
import { ClientsV2 } from './homeV2';
import { HeroV3, WhatWeDo, ExperienceStrip } from './homeV3';
import Stage from './explainers/Stage';
import './provant.css';

// 24 Dec 2026: the desktop explainer is now the photographic one Gaz chose from the mock-ups (explainers/). The phone version is unchanged.
// 22 Dec 2026: a photographic hero, a richer explainer and a type-led index replace the layered hero and the four product rows (homeV3.jsx).
// The homepage: the first Provant homepage (retired; /home-v1 now redirects to /) with a moving, layered hero and
// layered visuals in the three product rows (see homeV2.jsx). Everything else is
// the same markup as ProvantHomePage.
// The phone version of the explainer (className "exm") is hand-built here; it has no canvas design yet.
export default function ProvantHomeV2Page() {
  useProvantPage();
  // The desktop explainer is <Stage show="home" /> (explainers/Stage.jsx) and plays itself.
  // The step counter here drives only the phone version (ExplainerPhone), shown at 720px and below.
  const mobRef = useRef(null);
  const [t, setT] = useState(16);
  useEffect(() => {
    const mob = mobRef.current;
    if (!mob || prefersStill() || !('IntersectionObserver' in window)) return undefined;
    const waits = [500, 260, 260, 260, 260, 260, 260, 260, 260, 1100, 1900, 1200, 800, 1300, 1300, 1400, 1100];
    let timer = null;
    let played = false;
    setT(-1);
    const play = () => {
      let step = -1;
      const go = () => {
        if (step >= 16) return;
        step += 1;
        setT(step);
        timer = setTimeout(go, waits[step + 1] || 400);
      };
      timer = setTimeout(go, 80 + waits[0]);
    };
    const io = new IntersectionObserver((entries) => {
      if (entries.some((en) => en.isIntersecting) && !played) { played = true; play(); }
    }, { threshold: 0.4 });
    io.observe(mob);
    return () => { clearTimeout(timer); io.disconnect(); };
  }, []);

  return (
    <div className="pv">
      <Seo preloadImage="/provant/photos/hero-office.webp" title="Cyber security consultancy, training and GRC | Provant" shareTitle="Provant | Security you can prove" description="Security consultancy, training and a GRC platform from one UK firm. Virtual CISO, assessments, training programmes, CompTIA exam practice and Provant GRC." path="/" jsonLd={[ORG, { '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: 'Provant', publisher: { '@id': ORG['@id'] }, inLanguage: 'en-GB' }]} />
      <div style={{"background": "#F1F5F9", "color": "#0B1D3A", "fontFamily": "'Red Hat Text', system-ui, sans-serif", "fontSize": "18px", "lineHeight": "1.5"}}>

<HeroV3 />
<ClientsV2 />
<section id="explainer" style={{"background": "#F1F5F9"}}><div className="exsec" style={{"maxWidth": "1560px", "margin": "0 auto", "padding": "0 40px", "boxSizing": "border-box", "paddingTop": "80px", "paddingBottom": "80px"}}>
<Stage show="home" id="exwrap" className="exwrap" label="How Provant works. Demands for proof arrive from every direction: the auditor, the board, the regulator, customers, the insurer, procurement, the exam board and your own team. Provant steps in with Consultancy, Training and GRC. The result is proof you can show: audit ready, a board report, and a certified team." />
<ExplainerPhone ref={mobRef} t={t} />
</div></section>
<WhatWeDo />
<ExperienceStrip />
<section id="contact" style={{"background": "#0B1D3A", "color": "#FFFFFF", "position": "relative", "overflow": "hidden"}}>
{/* Stock image from Unsplash (free licence), lightly graded: photo-1594025598468-f2ac06104cb6 by Darryl Low. */}
<div className="pf pf-r pf-low" aria-hidden="true"><img src="/provant/photos/field-colonnade.webp" alt="" width="2400" height="1056" loading="lazy" decoding="async" /></div>
<svg aria-hidden="true" style={{"position": "absolute", "inset": "0", "width": "100%", "height": "100%", "WebkitMaskImage": "linear-gradient(to right, #000 10%, transparent 80%)", "maskImage": "linear-gradient(to right, #000 10%, transparent 80%)"}}><defs><pattern id="tickfieldclose" width="52" height="52" patternUnits="userSpaceOnUse"><path transform="translate(16,38) scale(0.03)" fill="#1A3359" d="M224 0 -2 -529H174L305 -205L522.1203703703704 -742.0H698.9981096408318L382 0Z"></path></pattern></defs><rect width="100%" height="100%" fill="url(#tickfieldclose)"></rect></svg>
<svg aria-hidden="true" viewBox="-2 -742 701 742" style={{"position": "absolute", "left": "-50px", "bottom": "-80px", "height": "380px", "width": "auto"}}><path fill="#16305A" d="M224 0 -2 -529H174L305 -205L522.1203703703704 -742.0H698.9981096408318L382 0Z"></path></svg>
<div style={{"maxWidth": "1200px", "margin": "0 auto", "padding": "0 40px", "boxSizing": "border-box", "position": "relative", "display": "flex", "flexWrap": "wrap", "gap": "28px 56px", "alignItems": "center", "justifyContent": "space-between", "paddingTop": "104px", "paddingBottom": "104px"}}>
<div style={{"flex": "1 1 480px", "minWidth": "0", "maxWidth": "780px", "display": "flex", "flexDirection": "column", "gap": "18px"}}><h2 style={{"margin": "0", "fontFamily": "'Red Hat Display', system-ui, sans-serif", "fontWeight": "900", "letterSpacing": "-0.025em", "lineHeight": "1.02", "fontSize": "clamp(40px, 6vw, 84px)"}}>Tell us what you need to prove.</h2><p style={{"margin": "0", "color": "#D5DEEB", "maxWidth": "520px"}}>An audit date, a board question, a programme to build or an exam. Start with a conversation.</p></div>
<Link to="/contact" style={{"display": "inline-flex", "alignItems": "center", "height": "52px", "padding": "0 26px", "background": "#35C3DE", "color": "#0B1D3A", "fontWeight": "700", "fontSize": "16px", "textDecoration": "none", "borderRadius": "8px"}}>Request a consultation</Link>
</div>
</section>
<ProvantFooter />
</div>
    </div>
  );
}
