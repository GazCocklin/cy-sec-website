import React, { useEffect, useState } from 'react';
import { useBasket } from '@/hooks/useBasket';
import { lookup, formatPrice } from '@/lib/catalogue';
import ProvantNav from './ProvantNav';
import { prefersStill } from './useProvantPage';
import './provant.css';

// Shared building blocks for the hand-built Provant pages (cert pages, store,
// and the band put over pages that are not rebuilt yet).

export const TICK = 'M224 0 -2 -529H174L305 -205L522.1203703703704 -742.0H698.9981096408318L382 0Z';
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
  const [e, setE] = useState(prefersStill() ? 1 : 0);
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
  const [n, setN] = useState(prefersStill() ? max : 0);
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
