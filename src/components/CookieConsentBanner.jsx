import React, { useState, useEffect } from 'react';
import Cookies from 'js-cookie';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const COOKIE_CONSENT_KEY = 'cysec_cookie_consent';

// Cookies the analytics and marketing tags set. Removed when consent is withdrawn.
const TRACKING_COOKIE = /^(_ga|_gid|_gat|_gcl|_fbp|li_|lidc|bcookie|AnalyticsSyncHistory|UserMatchHistory)/;

function clearTrackingCookies() {
  const host = window.location.hostname;
  const domains = [undefined, host, `.${host}`, `.${host.split('.').slice(-3).join('.')}`, `.${host.split('.').slice(-2).join('.')}`];
  Object.keys(Cookies.get()).filter((name) => TRACKING_COOKIE.test(name)).forEach((name) => {
    domains.forEach((domain) => Cookies.remove(name, domain ? { domain, path: '/' } : { path: '/' }));
  });
}

const CookieConsentBanner = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = Cookies.get(COOKIE_CONSENT_KEY);
    if (!consent) {
      setIsVisible(true);
    }
    // The "Cookie settings" control in the footer reopens the banner, so a
    // choice can be changed at any time.
    const reopen = () => setIsVisible(true);
    window.addEventListener('provant:cookie-settings', reopen);
    return () => window.removeEventListener('provant:cookie-settings', reopen);
  }, []);

  const handleAccept = () => {
    Cookies.set(COOKIE_CONSENT_KEY, 'granted', { expires: 365 });
    if (typeof window.gtag === 'function') {
      window.gtag('consent', 'update', { analytics_storage: 'granted', ad_storage: 'granted' });
    }
    if (typeof window.__loadLinkedIn === 'function') window.__loadLinkedIn();
    if (typeof window.__loadMetaPixel === 'function') window.__loadMetaPixel();
    setIsVisible(false);
  };

  const handleDecline = () => {
    const wasGranted = Cookies.get(COOKIE_CONSENT_KEY) === 'granted';
    Cookies.set(COOKIE_CONSENT_KEY, 'denied', { expires: 365 });
    if (typeof window.gtag === 'function') {
      window.gtag('consent', 'update', { analytics_storage: 'denied', ad_storage: 'denied' });
    }
    setIsVisible(false);
    // Withdrawing an earlier yes: remove the cookies already set, then reload so
    // the marketing scripts loaded for this page stop running.
    if (wasGranted) {
      clearTrackingCookies();
      window.location.reload();
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          style={{ backgroundColor: '#0B1D3A', borderTop: '1px solid #2B3D5C', fontFamily: "'Red Hat Text', system-ui, sans-serif" }}
          className="fixed bottom-0 left-0 right-0 z-[100] shadow-2xl"
        >
          {/* Teal accent line */}

          <div className="container mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Icon + text */}
            <div className="flex items-center gap-3">
              <ShieldCheck
                className="flex-shrink-0"
                style={{ width: 28, height: 28, color: '#35C3DE' }}
                aria-hidden="true"
              />
              <p className="text-sm leading-relaxed" style={{ color: '#D5DEEB' }}>
                We use cookies for analytics and marketing to improve your experience. You can accept or decline &mdash; see our{' '}
                <Link
                  to="/privacy-policy"
                  style={{ color: '#35C3DE', textDecoration: 'underline' }}
                  className="font-medium"
                >
                  Privacy Policy
                </Link>{' '}
                for details.
              </p>
            </div>

            {/* Buttons */}
            <div className="flex items-center gap-3 flex-shrink-0">
              {/* Accept — navy→teal gradient */}
              <button
                onClick={handleAccept}
                style={{
                  background: '#35C3DE',
                  color: '#0B1D3A',
                  border: 'none',
                  padding: '0.5rem 1.25rem',
                  minHeight: '44px',
                  borderRadius: '0.375rem',
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'opacity 0.15s',
                }}
                onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
                onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
              >
                Accept
              </button>

              {/* Decline — ghost teal border */}
              <button
                onClick={handleDecline}
                style={{
                  background: 'transparent',
                  color: '#7DD3E8',
                  border: '1px solid rgba(8,145,178,0.5)',
                  padding: '0.5rem 1.25rem',
                  minHeight: '44px',
                  borderRadius: '0.375rem',
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  cursor: 'pointer',
                  transition: 'border-color 0.15s, color 0.15s',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = '#0891B2';
                  e.currentTarget.style.color = '#ffffff';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'rgba(8,145,178,0.5)';
                  e.currentTarget.style.color = '#7DD3E8';
                }}
              >
                Decline
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CookieConsentBanner;
