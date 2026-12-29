import React, { useEffect, useState } from 'react';
import { useBasket } from '@/hooks/useBasket';
import { lookup, formatPrice } from '@/lib/catalogue';
import ProvantNav from './ProvantNav';
import { prefersStill } from './useProvantPage';
import './provant.css';

// Shared building blocks for the hand-built Provant pages (cert pages, store,
// and the band put over pages that are not rebuilt yet).

export const TICK = 'M224 0 -2 -529H174L305 -205L522.1203703703704 -742.0H698.9981096408318L382 0Z';
// True while pages are rendered to HTML at build time; counters then show their final figure.
const SSR = typeof window === 'undefined';
export const DISPLAY = "'Red Hat Display', system-ui, sans-serif";
export const WRAP = { maxWidth: '1200px', margin: '0 auto', padding: '0 40px', boxSizing: 'border-box' };
export const H2 = { margin: 0, fontFamily: DISPLAY, fontWeight: 900, letterSpacing: '-0.025em', lineHeight: 1.02 };
export const LINK = { fontWeight: 700, fontSize: '17px', textDecoration: 'underline', textUnderlineOffset: '6px', textDecorationThickness: '2px', padding: '10px 0', display: 'inline-block' };
const BTN = { display: 'inline-flex', alignItems: 'center', minHeight: '52px', padding: '0 26px', fontWeight: 700, fontSize: '16px', borderRadius: '8px', border: 0, cursor: 'pointer', fontFamily: "'Red Hat Text', system-ui, sans-serif" };
export const BTN_BRIGHT = { ...BTN, background: '#35C3DE', color: '#0B1D3A', textDecoration: 'none' };
export const BTN_DARK = { ...BTN, background: '#0B1D3A', color: '#FFFFFF', textDecoration: 'none' };
export const BTN_QUIET = { ...BTN, minHeight: '44px', padding: '0 18px', fontSize: '15px', background: 'transparent', color: '#0B1D3A', border: '1px solid #0B1D3A' };

export function Tick({ h = 16, color = '#0891B2', className, style }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="-2 -742 701 742" style={{ height: `${h}px`, width: 'auto', flex: 'none', display: 'block', ...style }}>
      <path fill={color} d={TICK} />
    </svg>
  );
}

// The brand's field of small ticks, fading out to the left. id must be unique per page.
export function TickField({ id }) {
  const mask = 'linear-gradient(to left, #000 10%, transparent 80%)';
  return (
    <svg className="tf" aria-hidden="true" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', WebkitMaskImage: mask, maskImage: mask }}>
      <defs>
        <pattern id={id} width="52" height="52" patternUnits="userSpaceOnUse">
          <path transform="translate(16,38) scale(0.03)" fill="#1A3359" d={TICK} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

// Navy band carrying the site header, with optional hero content beneath it.
export function Band({ id = 'pvband', children }) {
  return (
    <section className="pv" style={{ background: '#0B1D3A', color: '#FFFFFF', position: 'relative', overflow: 'hidden', fontFamily: "'Red Hat Text', system-ui, sans-serif", fontSize: '18px', lineHeight: 1.5 }}>
      <TickField id={id} />
      <ProvantNav />
      {children}
    </section>
  );
}

// Add-to-basket control in the Provant style. Same behaviour as BuyButton:
// pressing it when the item is already in the basket reopens the drawer.
export function ProvantBuy({ productKey, tone = 'bright', children }) {
  const { has, add, openDrawer } = useBasket();
  const entry = lookup(productKey);
  if (!entry) return null;
  const inBasket = has(productKey);
  const style = tone === 'dark' ? BTN_DARK : tone === 'quiet' ? BTN_QUIET : BTN_BRIGHT;
  return (
    <button type="button" style={style} onClick={() => (inBasket ? openDrawer() : add(productKey))}>
      {inBasket ? 'In your basket: view' : (children ?? `Add to basket: ${formatPrice(entry.config.price)}`)}
    </button>
  );
}

// True once the element has scrolled into view (immediately when motion is reduced).
export function useSeen(ref, threshold = 0.3) {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (prefersStill() || !('IntersectionObserver' in window) || !ref.current) { setSeen(true); return undefined; }
    const io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) { setSeen(true); io.disconnect(); }
    }, { threshold });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [ref, threshold]);
  return seen;
}

// Eases 0 to 1 once `run` is true. Used for count-ups and filling bars.
export function useEase(run, dur = 1200) {
  const [e, setE] = useState(SSR || prefersStill() ? 1 : 0);
  useEffect(() => {
    if (!run) return undefined;
    if (prefersStill()) { setE(1); return undefined; }
    let raf = null;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / dur);
      setE(1 - (1 - p) ** 3);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, dur]);
  return e;
}

// Counts 0 to max, one step every `gap` ms, once `run` is true.
export function useStepper(run, max, gap = 450, first = 700) {
  const [n, setN] = useState(SSR || prefersStill() ? max : 0);
  useEffect(() => {
    if (!run) return undefined;
    if (prefersStill()) { setN(max); return undefined; }
    let v = 0;
    let timer = setTimeout(function go() {
      if (v >= max) return;
      v += 1;
      setN(v);
      timer = setTimeout(go, gap);
    }, first);
    return () => clearTimeout(timer);
  }, [run, max, gap, first]);
  return n;
}

// The Provant wordmark (same outline as the site header). `ink` colours the letters;
// the tick keeps its own colour.
export function Wordmark({ ink = '#0B1D3A', tick = '#0891B2', h = 22, style }) {
  return (
    <svg aria-hidden="true" viewBox="40 -752 3793 966" style={{ height: `${h}px`, width: 'auto', display: 'block', flex: 'none', ...style }}>
      <path fill={ink} d="M50 204V-529H210V-490Q273 -536 352 -536Q428 -536 489.0 -499.5Q550 -463 586.0 -401.5Q622 -340 622 -264Q622 -188 585.5 -126.5Q549 -65 486.5 -29.0Q424 7 347 7Q310 7 276.0 -2.0Q242 -11 212 -28V204ZM324 -130Q364 -130 395.0 -147.5Q426 -165 444.5 -195.5Q463 -226 463 -264Q463 -302 444.5 -332.5Q426 -363 394.5 -380.5Q363 -398 324 -398Q290 -398 262.0 -387.5Q234 -377 212 -356V-171Q233 -152 262.0 -141.0Q291 -130 324 -130ZM676 0V-529H838V-476Q864 -508 899.0 -524.5Q934 -541 977 -541Q1020 -540 1038 -528V-387Q1022 -395 1002.0 -399.0Q982 -403 961 -403Q923 -403 890.5 -385.5Q858 -368 838 -336V0ZM1341 10Q1260 10 1195.0 -26.5Q1130 -63 1092.0 -125.0Q1054 -187 1054 -264Q1054 -341 1092.0 -403.5Q1130 -466 1195.0 -502.5Q1260 -539 1341 -539Q1422 -539 1487.0 -502.5Q1552 -466 1590.0 -403.5Q1628 -341 1628 -264Q1628 -187 1590.0 -125.0Q1552 -63 1487.0 -26.5Q1422 10 1341 10ZM1341 -130Q1378 -130 1407.0 -148.0Q1436 -166 1453.0 -196.5Q1470 -227 1470 -264Q1470 -302 1453.0 -332.5Q1436 -363 1406.5 -381.0Q1377 -399 1341 -399Q1305 -399 1275.5 -381.0Q1246 -363 1229.0 -332.5Q1212 -302 1212 -264Q1212 -227 1229.0 -196.5Q1246 -166 1275.5 -148.0Q1305 -130 1341 -130ZM2473 9Q2417 9 2373.5 -12.0Q2330 -33 2305.5 -70.0Q2281 -107 2281 -155Q2281 -231 2338.5 -272.5Q2396 -314 2499 -314Q2561 -314 2619 -299V-325Q2619 -365 2593.5 -384.5Q2568 -404 2518 -404Q2487 -404 2448.5 -394.0Q2410 -384 2358 -362L2300 -481Q2365 -510 2425.5 -524.5Q2486 -539 2547 -539Q2657 -539 2718.0 -486.5Q2779 -434 2779 -339V0H2619V-32Q2587 -10 2551.5 -0.5Q2516 9 2473 9ZM2435 -158Q2435 -133 2457.0 -119.0Q2479 -105 2518 -105Q2547 -105 2572.5 -111.0Q2598 -117 2619 -130V-198Q2596 -204 2572.0 -207.0Q2548 -210 2523 -210Q2481 -210 2458.0 -196.5Q2435 -183 2435 -158ZM2849 0V-529H3011V-493Q3071 -539 3153 -539Q3215 -539 3262.5 -512.0Q3310 -485 3337.0 -437.0Q3364 -389 3364 -326V0H3202V-304Q3202 -348 3176.0 -374.0Q3150 -400 3106 -400Q3075 -400 3051.5 -389.0Q3028 -378 3011 -358V0ZM3705 7Q3610 7 3561.5 -35.5Q3513 -78 3513 -161V-394H3406V-529H3513V-665L3675 -700V-529H3823V-394H3675V-193Q3675 -158 3690.5 -143.5Q3706 -129 3745 -129Q3765 -129 3781.5 -131.5Q3798 -134 3818 -140V-9Q3796 -2 3762.0 2.5Q3728 7 3705 7Z" />
      <path fill={tick} d="M1842 0 1616 -529H1792L1923 -205L2140.1203703703704 -742.0H2316.998109640832L2000 0Z" />
    </svg>
  );
}
