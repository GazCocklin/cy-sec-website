// Sign-in page at /login, rebuilt in the Provant identity (20 Dec 2026). It replaces
// the Cy-Sec styled SecuritySuiteLogin for /login only; /fortify-one/login still
// uses the old page.
//
// The sign-in behaviour is carried over unchanged from SecuritySuiteLogin: the same
// signIn call from the auth context, the same redirect rules, and the same redirect
// once a session exists. One deliberate difference: the old page had a "Forgot
// password?" mode that showed "Reset email sent" without sending anything. That is
// not reproduced here; the link goes to Contact until a real reset flow is built.
import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import ProvantFooter from './ProvantFooter';
import useProvantPage from './useProvantPage';
import { Band, DISPLAY, WRAP, BTN_DARK, LINK } from './parts';
import './provant.css';

const INPUT = { width: '100%', minHeight: '52px', padding: '12px 14px', boxSizing: 'border-box', border: '1px solid #8FA1BD', borderRadius: '8px', background: '#FFFFFF', color: '#0B1D3A', font: "400 18px 'Red Hat Text', system-ui, sans-serif" };
const LABEL = { fontWeight: 700, fontSize: '16px' };


export default function ProvantLoginPage() {
  useProvantPage();
  const navigate = useNavigate();
  const location = useLocation();
  const { signIn, session, user, loading: authLoading } = useAuth();
  const [searchParams] = useSearchParams();
  const redirectTo = searchParams.get('redirect') || location.state?.from?.pathname || '/fortify-one/dashboard';
  const forStore = redirectTo === '/store' || redirectTo.startsWith('/store');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!authLoading && user && session) navigate(redirectTo, { replace: true });
  }, [session, user, authLoading, navigate, redirectTo]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const { error: err } = await signIn(email, password);
    if (err) setError(err.message || 'Those details did not match an account. Please try again.');
    setLoading(false);
  };

  return (
    <div className="pv" style={{ background: '#F1F5F9', color: '#0B1D3A', fontFamily: "'Red Hat Text', system-ui, sans-serif", fontSize: '18px', lineHeight: 1.5 }}>
      <Helmet>
        <title>Sign in | Provant</title>
        <meta name="description" content="Sign in to your Provant account." />
        <meta name="robots" content="noindex" />
      </Helmet>
      <Band id="tf-login">
        <div className="ct-hero" style={{ ...WRAP, position: 'relative', paddingTop: '56px' }}>
          <div style={{ color: '#35C3DE', fontWeight: 700, fontSize: '16px', paddingBottom: '14px' }}>Sign in</div>
          <h1 style={{ margin: 0, fontFamily: DISPLAY, fontWeight: 900, fontSize: 'clamp(44px, 5.6vw, 76px)', lineHeight: 0.98, letterSpacing: '-0.04em', maxWidth: '620px' }}>Welcome back.</h1>
          <p style={{ margin: 0, paddingTop: '20px', fontSize: '20px', color: '#D5DEEB', maxWidth: '440px' }}>{forStore ? 'Sign in to finish your purchase.' : 'Sign in to your Provant account.'}</p>
        </div>
      </Band>

      <section style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ ...WRAP, display: 'flex', flexWrap: 'wrap', gap: '48px 72px', alignItems: 'flex-start', paddingTop: '72px', paddingBottom: '96px' }}>
          <div style={{ flex: '1 1 280px', minWidth: 0, borderBottom: '1px solid #C5D0DE' }}>
            <div style={{ borderTop: '1px solid #C5D0DE', padding: '18px 0' }}>
              <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: '20px' }}>Looking for your labs?</div>
              <div style={{ color: '#33425C' }}>Provant Learn has its own sign-in.</div>
              <a href="https://fortifylearn.co.uk" style={{ ...LINK, fontSize: '16px', color: '#0B1D3A' }}>Open Provant Learn</a>
            </div>
            <div style={{ borderTop: '1px solid #C5D0DE', padding: '18px 0' }}>
              <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: '20px' }}>No account yet?</div>
              <div style={{ color: '#33425C' }}>One is created for you when you buy in the store.</div>
              <Link to="/store" style={{ ...LINK, fontSize: '16px', color: '#0B1D3A' }}>Go to the store</Link>
            </div>
          </div>
          <div className="ct-card lg-card" style={{ flex: '1.4 1 420px', minWidth: 0, maxWidth: '520px' }}>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
              {error && <p role="alert" style={{ margin: 0, padding: '14px 16px', border: '2px solid #0B1D3A', borderRadius: '8px', fontWeight: 700, fontSize: '16px' }}>{error}</p>}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label htmlFor="lg-email" style={LABEL}>Email</label>
                <input id="lg-email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} style={INPUT} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label htmlFor="lg-password" style={LABEL}>Password</label>
                <div style={{ position: 'relative' }}>
                  <input id="lg-password" type={showPassword ? 'text' : 'password'} autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} style={{ ...INPUT, paddingRight: '76px' }} />
                  <button type="button" aria-pressed={showPassword} onClick={() => setShowPassword((s) => !s)} style={{ position: 'absolute', right: '4px', top: '4px', height: '44px', minWidth: '64px', padding: '0 10px', background: 'none', border: 0, cursor: 'pointer', color: '#0E7490', fontWeight: 700, fontSize: '15px', fontFamily: 'inherit' }}>{showPassword ? 'Hide' : 'Show'}</button>
                </div>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px 24px', alignItems: 'center', justifyContent: 'space-between' }}>
                <button type="submit" disabled={loading} style={{ ...BTN_DARK, opacity: loading ? 0.7 : 1 }}>{loading ? 'Signing in' : 'Sign in'}</button>
                <Link to="/contact" style={{ ...LINK, fontSize: '16px', color: '#0B1D3A' }}>Forgot your password? Contact us</Link>
              </div>
            </form>
          </div>
        </div>
      </section>
      <ProvantFooter />
    </div>
  );
}
