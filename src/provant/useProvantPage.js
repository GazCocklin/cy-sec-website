import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Scroll handling for the rebuilt Provant pages: jump to the hash target when
// there is one (for links such as /consultancy#dora), otherwise start at the top.
export default function useProvantPage() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) { el.scrollIntoView(); return; }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
}

export const prefersStill = () => typeof window !== 'undefined'
  && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
