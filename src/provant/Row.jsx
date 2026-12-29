// A row of cards the reader moves sideways: swipe, arrow buttons or keyboard. It
// never moves on its own. Used by the case studies and the assessments on the
// Consultancy page. Every card is in the page from the start.
import React, { useEffect, useRef, useState } from 'react';

// item: CSS selector for the cards inside the row.
export function useRow(item) {
  const ref = useRef(null);
  const [at, setAt] = useState(0);
  const [end, setEnd] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const cards = Array.from(el.querySelectorAll(item));
    const onScroll = () => {
      const left = el.scrollLeft + parseFloat(getComputedStyle(el).scrollPaddingLeft || 0);
      let best = 0;
      cards.forEach((c, i) => { if (Math.abs(c.offsetLeft - left) < Math.abs(cards[best].offsetLeft - left)) best = i; });
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
      setAt(atEnd ? cards.length - 1 : best); setEnd(atEnd);
    };
    onScroll();
    // Arriving on a link to one card (for example /consultancy#nis2): bring that card to
    // the start of the row. The page-level jump only handles the up-and-down part.
    const toHash = () => {
      const id = window.location.hash.slice(1);
      const card = id && cards.find((c) => c.id === id);
      if (card) el.scrollTo({ left: card.offsetLeft - parseFloat(getComputedStyle(el).scrollPaddingLeft || 0) });
    };
    toHash();
    window.addEventListener('hashchange', toHash);
    el.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { el.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); window.removeEventListener('hashchange', toHash); };
  }, [item]);

  const step = (dir) => {
    const el = ref.current;
    const card = el && el.querySelector(item);
    if (!card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap || 0);
    el.scrollBy({ left: dir * (card.offsetWidth + gap), behavior: 'smooth' });
  };

  return { ref, at, end, step };
}

// noun: what one card is called, for the button labels ("case study", "assessment").
export function RowControls({ row, total, noun, dark = false }) {
  return (
    <div className={`crow-ctl${dark ? ' dk' : ''}`}>
      <button type="button" onClick={() => row.step(-1)} disabled={row.at === 0 && !row.end} aria-label={`Previous ${noun}`}><svg aria-hidden="true" viewBox="0 0 20 12" width="20" height="12"><path d="M20 6H3M8 1 3 6l5 5" fill="none" stroke="currentColor" strokeWidth="2" /></svg></button>
      <button type="button" onClick={() => row.step(1)} disabled={row.end} aria-label={`Next ${noun}`}><svg aria-hidden="true" viewBox="0 0 20 12" width="20" height="12"><path d="M0 6h17M12 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" /></svg></button>
      <span aria-live="polite"><b>{row.at + 1}</b> of {total}</span>
    </div>
  );
}
