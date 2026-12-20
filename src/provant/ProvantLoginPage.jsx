// Sign-in page at /login, rebuilt in the Provant identity (20 Dec 2026). It replaces
// the Cy-Sec styled SecuritySuiteLogin for /login only; /fortify-one/login still
// uses the old page.
//
// The sign-in behaviour is carried over unchanged from SecuritySuiteLogin: the same
// signIn call from the auth context, the same redirect rules, and the same redirect
// once a session exists.
//
// Forgot password (built 20 Dec 2026; the old page only pretended to send an
// email). It asks Supabase for a recovery email whose link opens Provant Learn
// (https://fortifylearn.co.uk), which already has the "Set your new password"
// screen and shares these accounts. That is the same destination the purchase
// emails use for set-password links, so it needs no change to the sign-in
// settings. The confirmation never says whether an account exists.
import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { supabase } from '@/lib/customSupabaseClient';
import ProvantFooter from './ProvantFooter';
import useProvantPage from './useProvantPage';
import { Band, Tick, DISPLAY, WRAP, BTN_DARK, LINK } from './parts';
import './provant.css';

const INPUT = { width: '100%', minHeight: '52px', padding: '12px 14px', boxSizing: 'border-box', border: '1px solid #8FA1BD', borderRadius: '8px', background: '#FFFFFF', color: '#0B1D3A', font: "400 18px 'Red Hat Text', system-ui, sans-serif" };
const LABEL = { fontWeight: 700, fontSize: '16px' };
const RESET_LANDS_ON = 'https://fortifylearn.co.uk';
const QUIET = { ...LINK, fontSize: '16px', color: '#0B1D3A', background: 'none', border: 0, cursor: 'pointer', fontFamily: 'inherit' };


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
  const [mode, setMode] = useState('login'); // login | reset | sent

  useEffect(() => {
    if (!authLoading && user && session) navigate(redirectTo, { replace: true });
  }, [session, user, authLoading, navigate, redirectTo]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    if (mode === 'reset') {
      const { error: err } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: RESET_LANDS_ON });
      if (err) setError(err.message || 'The reset email could not be sent. Please try again in a moment.');
      else setMode('sent');
      setLoading(false);
      return;
    }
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
          <h1 style={{ margin: 0, fontFamily: DISPLAY, fontWeight: 900, fontSize: 'clamp(44px, 5.6vw, 76px)', lineHeight: 0.98, letterSpacing: '-0.04em', maxWidth: '620px' }}>{mode === 'login' ? 'Welcome back.' : 'Reset your password.'}</h1>
          <p style={{ margin: 0, paddingTop: '20px', fontSize: '20px', color: '#D5DEEB', maxWidth: '440px' }}>{mode !== 'login' ? 'We will email you a link to set a new one.' : forStore ? 'Sign in to finish your purchase.' : 'Sign in to your Provant account.'}</p>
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
            {mode === 'sent' ? (
              <div role="status" style={{ display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'flex-start' }}>
                <Tick className="tk" h={44} />
                <h2 style={{ margin: 0, fontFamily: DISPLAY, fontWeight: 900, fontSize: '32px', lineHeight: 1.05, letterSpacing: '-0.025em' }}>Check your email.</h2>
                <p style={{ margin: 0, color: '#33425C' }}>If there is an account for {email.trim()}, a reset link is on its way. The link opens Provant Learn, where you set your new password.</p>
                <p style={{ margin: 0, color: '#33425C', fontSize: '16px' }}>Nothing after a few minutes? Check your junk folder, or email <a href="mailto:support@provant.co.uk" style={{ color: '#0B1D3A', fontWeight: 700 }}>support@provant.co.uk</a>.</p>
                <button type="button" onClick={() => { setMode('login'); setError(''); }} style={QUIET}>Back to sign in</button>
              </div>
            ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
              {error && <p role="alert" style={{ margin: 0, padding: '14px 16px', border: '2px solid #0B1D3A', borderRadius: '8px', fontWeight: 700, fontSize: '16px' }}>{error}</p>}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label htmlFor="lg-email" style={LABEL}>Email</label>
                <input id="lg-email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} style={INPUT} />
              </div>
              {mode === 'login' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label htmlFor="lg-password" style={LABEL}>Password</label>
                <div style={{ position: 'relative' }}>
                  <input id="lg-password" type={showPassword ? 'text' : 'password'} autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} style={{ ...INPUT, paddingRight: '76px' }} />
                  <button type="button" aria-pressed={showPassword} onClick={() => setShowPassword((s) => !s)} style={{ position: 'absolute', right: '4px', top: '4px', height: '44px', minWidth: '64px', padding: '0 10px', background: 'none', border: 0, cursor: 'pointer', color: '#0E7490', fontWeight: 700, fontSize: '15px', fontFamily: 'inherit' }}>{showPassword ? 'Hide' : 'Show'}</button>
                </div>
              </div>
              )}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px 24px', alignItems: 'center', justifyContent: 'space-between' }}>
                <button type="submit" disabled={loading} style={{ ...BTN_DARK, opacity: loading ? 0.7 : 1 }}>{mode === 'reset' ? (loading ? 'Sending' : 'Send reset link') : (loading ? 'Signing in' : 'Sign in')}</button>
                {mode === 'login'
                  ? <button type="button" onClick={() => { setMode('reset'); setError(''); }} style={QUIET}>Forgot your password?</button>
                  : <button type="button" onClick={() => { setMode('login'); setError(''); }} style={QUIET}>Back to sign in</button>}
              </div>
            </form>
            )}
          </div>
        </div>
      </section>
      <ProvantFooter />
    </div>
  );
}
