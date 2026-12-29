import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Cookies from 'js-cookie';

const usePageTracking = () => {
  const location = useLocation();
  const firstPage = useRef(true);

  useEffect(() => {
    const consent = Cookies.get('cysec_cookie_consent');
    if (consent === 'granted' && typeof window.gtag === 'function') {
      window.gtag('config', 'G-LRMVJPVBMZ', {
        page_path: location.pathname + location.search,
      });
    }
    // The Meta Pixel counts the first page itself; later pages in this single-page
    // site need telling. fbq exists only after cookies are accepted.
    if (consent === 'granted' && typeof window.fbq === 'function' && !firstPage.current) window.fbq('track', 'PageView');
    firstPage.current = false;
  }, [location]);
};

export default usePageTracking;