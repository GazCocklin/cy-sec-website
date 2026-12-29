import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useBasket } from '@/hooks/useBasket';

// Site header for the rebuilt Provant pages. Sits inside each page's navy hero.
export default function ProvantNav() {
  const [open, setOpen] = useState(false);
  const { count, openDrawer } = useBasket();
  // Escape closes the open phone menu and hands focus back to the Menu button.
  const menuButton = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(false); if (menuButton.current) menuButton.current.focus(); } };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);
  // Sign in goes straight to the product's own screen when the page already says
  // which product the visitor is here for; otherwise to the chooser at /login.
  const { pathname } = useLocation();
  const signIn = /^\/(learn|store|comptia-|what-is-a-comptia-pbq)/.test(pathname) ? '/login/learn' : pathname.startsWith('/grc') ? '/login/grc' : '/login';
  return (
    <>
      <div className="pvnav" style={{"maxWidth": "1200px", "margin": "0 auto", "padding": "0 40px", "boxSizing": "border-box", "position": "relative", "display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "12px 32px", "flexWrap": "wrap", "paddingTop": "24px", "paddingBottom": "24px"}}>
<Link to="/" style={{"display": "block"}}><svg role="img" aria-label="Provant" viewBox="40 -752 3793 966" style={{"width": "168px", "height": "auto", "display": "block", "flex": "none"}}><path fill="#FFFFFF" d="M50 204V-529H210V-490Q273 -536 352 -536Q428 -536 489.0 -499.5Q550 -463 586.0 -401.5Q622 -340 622 -264Q622 -188 585.5 -126.5Q549 -65 486.5 -29.0Q424 7 347 7Q310 7 276.0 -2.0Q242 -11 212 -28V204ZM324 -130Q364 -130 395.0 -147.5Q426 -165 444.5 -195.5Q463 -226 463 -264Q463 -302 444.5 -332.5Q426 -363 394.5 -380.5Q363 -398 324 -398Q290 -398 262.0 -387.5Q234 -377 212 -356V-171Q233 -152 262.0 -141.0Q291 -130 324 -130ZM676 0V-529H838V-476Q864 -508 899.0 -524.5Q934 -541 977 -541Q1020 -540 1038 -528V-387Q1022 -395 1002.0 -399.0Q982 -403 961 -403Q923 -403 890.5 -385.5Q858 -368 838 -336V0ZM1341 10Q1260 10 1195.0 -26.5Q1130 -63 1092.0 -125.0Q1054 -187 1054 -264Q1054 -341 1092.0 -403.5Q1130 -466 1195.0 -502.5Q1260 -539 1341 -539Q1422 -539 1487.0 -502.5Q1552 -466 1590.0 -403.5Q1628 -341 1628 -264Q1628 -187 1590.0 -125.0Q1552 -63 1487.0 -26.5Q1422 10 1341 10ZM1341 -130Q1378 -130 1407.0 -148.0Q1436 -166 1453.0 -196.5Q1470 -227 1470 -264Q1470 -302 1453.0 -332.5Q1436 -363 1406.5 -381.0Q1377 -399 1341 -399Q1305 -399 1275.5 -381.0Q1246 -363 1229.0 -332.5Q1212 -302 1212 -264Q1212 -227 1229.0 -196.5Q1246 -166 1275.5 -148.0Q1305 -130 1341 -130ZM2473 9Q2417 9 2373.5 -12.0Q2330 -33 2305.5 -70.0Q2281 -107 2281 -155Q2281 -231 2338.5 -272.5Q2396 -314 2499 -314Q2561 -314 2619 -299V-325Q2619 -365 2593.5 -384.5Q2568 -404 2518 -404Q2487 -404 2448.5 -394.0Q2410 -384 2358 -362L2300 -481Q2365 -510 2425.5 -524.5Q2486 -539 2547 -539Q2657 -539 2718.0 -486.5Q2779 -434 2779 -339V0H2619V-32Q2587 -10 2551.5 -0.5Q2516 9 2473 9ZM2435 -158Q2435 -133 2457.0 -119.0Q2479 -105 2518 -105Q2547 -105 2572.5 -111.0Q2598 -117 2619 -130V-198Q2596 -204 2572.0 -207.0Q2548 -210 2523 -210Q2481 -210 2458.0 -196.5Q2435 -183 2435 -158ZM2849 0V-529H3011V-493Q3071 -539 3153 -539Q3215 -539 3262.5 -512.0Q3310 -485 3337.0 -437.0Q3364 -389 3364 -326V0H3202V-304Q3202 -348 3176.0 -374.0Q3150 -400 3106 -400Q3075 -400 3051.5 -389.0Q3028 -378 3011 -358V0ZM3705 7Q3610 7 3561.5 -35.5Q3513 -78 3513 -161V-394H3406V-529H3513V-665L3675 -700V-529H3823V-394H3675V-193Q3675 -158 3690.5 -143.5Q3706 -129 3745 -129Q3765 -129 3781.5 -131.5Q3798 -134 3818 -140V-9Q3796 -2 3762.0 2.5Q3728 7 3705 7Z"></path><path fill="#35C3DE" d="M1842 0 1616 -529H1792L1923 -205L2140.1203703703704 -742.0H2316.998109640832L2000 0Z"></path><path fill="#FFFFFF" d=""></path></svg></Link>
<nav className="nl" style={{"display": "flex", "alignItems": "center", "gap": "4px 28px", "flexWrap": "wrap"}}><Link to="/consultancy" style={{"color": "#FFFFFF", "textDecoration": "none", "fontWeight": "500", "fontSize": "16px", "padding": "12px 0"}}>Consultancy</Link><Link to="/training" style={{"color": "#FFFFFF", "textDecoration": "none", "fontWeight": "500", "fontSize": "16px", "padding": "12px 0"}}>Training</Link><Link to="/learn" style={{"color": "#FFFFFF", "textDecoration": "none", "fontWeight": "500", "fontSize": "16px", "padding": "12px 0"}}>Learn</Link><Link to="/grc" style={{"color": "#FFFFFF", "textDecoration": "none", "fontWeight": "500", "fontSize": "16px", "padding": "12px 0"}}>GRC</Link><Link to="/shaping-2027" style={{"color": "#FFFFFF", "textDecoration": "none", "fontWeight": "500", "fontSize": "16px", "padding": "12px 0"}}>Shaping 2027</Link><Link to={signIn} style={{"color": "#FFFFFF", "textDecoration": "none", "fontWeight": "500", "fontSize": "16px", "padding": "12px 0"}}>Sign in</Link>{count > 0 && (<button type="button" onClick={openDrawer} style={{ background: 'transparent', border: 0, color: '#FFFFFF', fontWeight: 700, fontSize: '16px', padding: '12px 0', cursor: 'pointer', fontFamily: "'Red Hat Text', system-ui, sans-serif" }}>Basket ({count})</button>)}<Link to="/contact" style={{"display": "inline-flex", "alignItems": "center", "height": "52px", "padding": "0 26px", "background": "#35C3DE", "color": "#0B1D3A", "fontWeight": "700", "fontSize": "16px", "textDecoration": "none", "borderRadius": "8px"}}>Request a consultation</Link></nav>
<button ref={menuButton} className="mb" type="button" aria-expanded={open} aria-controls="pv-menu" onClick={() => setOpen(!open)} style={{"alignItems": "center", "height": "48px", "padding": "0 20px", "background": "transparent", "color": "#FFFFFF", "border": "1px solid #8FA1BD", "borderRadius": "8px", "font": "700 16px 'Red Hat Text', system-ui, sans-serif"}}>Menu</button>
</div>
      {open && (
        <nav id="pv-menu" className="pvmenu" style={{ position: 'relative', maxWidth: '1200px', margin: '0 auto', padding: '0 40px 20px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column' }}>
          <Link to="/consultancy" onClick={() => setOpen(false)} style={{ padding: '14px 0', borderTop: '1px solid #2B3D5C', fontWeight: 500, textDecoration: 'none' }}>Consultancy</Link>
          <Link to="/training" onClick={() => setOpen(false)} style={{ padding: '14px 0', borderTop: '1px solid #2B3D5C', fontWeight: 500, textDecoration: 'none' }}>Training</Link>
          <Link to="/learn" onClick={() => setOpen(false)} style={{ padding: '14px 0', borderTop: '1px solid #2B3D5C', fontWeight: 500, textDecoration: 'none' }}>Learn</Link>
          <Link to="/grc" onClick={() => setOpen(false)} style={{ padding: '14px 0', borderTop: '1px solid #2B3D5C', fontWeight: 500, textDecoration: 'none' }}>GRC</Link>
          <Link to="/shaping-2027" onClick={() => setOpen(false)} style={{ padding: '14px 0', borderTop: '1px solid #2B3D5C', fontWeight: 500, textDecoration: 'none' }}>Shaping 2027</Link>
          <Link to={signIn} style={{ padding: '14px 0', borderTop: '1px solid #2B3D5C', fontWeight: 500, textDecoration: 'none' }}>Sign in</Link>
          {count > 0 && (<button type="button" onClick={openDrawer} style={{ textAlign: 'left', background: 'transparent', border: 0, borderTop: '1px solid #2B3D5C', color: '#FFFFFF', fontWeight: 500, fontSize: '18px', padding: '14px 0', cursor: 'pointer', fontFamily: "'Red Hat Text', system-ui, sans-serif" }}>Basket ({count})</button>)}
          <Link to="/contact" style={{ padding: '14px 0', borderTop: '1px solid #2B3D5C', fontWeight: 700, textDecoration: 'none' }}>Request a consultation</Link>
        </nav>
      )}
    </>
  );
}
