// Provant sign-in: one account, three screens.
//   /login        the chooser. Two doors, one per kind of customer. Only people who
//                 arrive without saying which product they use see it.
//   /login/learn  sign in to Provant Learn (self-study, exam practice).
//   /login/grc    Provant GRC (organisations). Not open yet, so no form.
// Why three: a learner and a business buyer should each land on a screen that is
// plainly about their product (Gaz, 22-Dec-2026). The account behind them is the same.
// The sign-in itself and the hand-off to the product live in src/lib/suiteSignIn.js.
// Each product screen keeps the layout of the Provant Learn sign-in Gaz asked to keep
// the feel of: a dark panel that says what the account opens, beside one calm form.
import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import Seo from './Seo';
import { Tick, TickField, Wordmark } from './parts';
import { signInAndHandOff, sendPasswordReset, signInWithProvider, finishProviderReturn, OAUTH_PROVIDERS } from '@/lib/suiteSignIn';
import './provant.css';
import { LEARN_SIGN_IN } from '@/lib/learnUrl';

const TICK = 'M224 0 -2 -529H174L305 -205L522.1203703703704 -742.0H698.9981096408318L382 0Z';
const Arrow = () => (<svg aria-hidden="true" viewBox="0 0 20 12" width="20" height="12"><path d="M0 6h17M12 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" /></svg>);

// The chooser sends a returning visitor straight to the product they last signed in to.
// Only a successful sign-in is remembered. Storage can be blocked, so it is always optional.
const LAST_KEY = 'provant-signin-last';
function readLast() { try { return window.localStorage.getItem(LAST_KEY) || ''; } catch { return ''; } }
function saveLast(v) { try { window.localStorage.setItem(LAST_KEY, v); } catch { /* optional */ } }

const LEGAL = (
  <nav className="si-foot" aria-label="Legal">
    <Link to="/privacy-policy">Privacy</Link><Link to="/terms-of-service">Terms</Link><Link to="/contact">Help</Link>
  </nav>
);

// ── /login ───────────────────────────────────────────────────────────────────
export default function ProvantLoginPage() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const choosing = params.get('choose') === '1';

  useEffect(() => {
    if (!choosing && readLast() === 'learn') navigate('/login/learn', { replace: true });
  }, [choosing, navigate]);

  return (
    <div className="pv sx">
      <Seo title="Sign in | Provant" description="Sign in to Provant. Choose Provant Learn for exam practice or Provant GRC for your organisation." path="/login" />
      <TickField id="tf-signin-choose" />
      <div className="sx-in">
        <Link to="/" aria-label="Provant home" className="sx-mark"><Wordmark ink="#FFFFFF" tick="#35C3DE" h={34} /></Link>

        <main>
          <h1 className="sx-h">Sign in. <span>Which one is yours?</span></h1>
          <p className="sx-p">One Provant account opens both. Pick the one you use.</p>

          <div className="sx-doors">
            <Link to="/login/learn" className="sx-door">
              <span className="sx-shot"><img src="/provant/learn-readiness.jpg" width="2028" height="1358" alt="" /></span>
              <span className="sx-body">
                <span className="sx-who">I am studying for an exam</span>
                <span className="sx-name">Provant Learn</span>
                <span className="sx-line">CompTIA labs, exam engine and your readiness score.</span>
                <span className="sx-go">Sign in to Learn<Arrow /></span>
              </span>
            </Link>

            <Link to="/login/grc" className="sx-door sx-door-dk">
              <span className="sx-shot"><img src="/provant/grc/home.webp" width="2880" height="1366" alt="" /></span>
              <span className="sx-body">
                <span className="sx-who">My organisation uses Provant</span>
                <span className="sx-name">Provant GRC</span>
                <span className="sx-line">Your controls, risks and evidence in one workspace.</span>
                <span className="sx-go">Go to GRC<Arrow /></span>
                <span className="sx-state">In development</span>
              </span>
            </Link>
          </div>
        </main>

        <div className="sx-base">
          <Link to="/" className="si-out">New here? See what Provant does<Arrow /></Link>
          {LEGAL}
        </div>
      </div>
    </div>
  );
}

// ── Shared frame for the two product screens ─────────────────────────────────
function Frame({ product, kicker, headline, accent, line, shot, shotAlt, dark, children }) {
  return (
    <div className={`pv si si-${product}`}>
      <section className="si-side">
        <TickField id={`tf-signin-${product}`} />
        <svg className="si-big" aria-hidden="true" viewBox="-2 -742 701 742"><path fill="#16305A" d={TICK} /></svg>
        <div className="si-side-in">
          <Link to="/" aria-label="Provant home" className="si-mark"><Wordmark ink="#FFFFFF" tick="#35C3DE" h={34} /></Link>
          <div className="si-pitch">
            <p className="si-kick">{kicker}</p>
            <p className="si-h">{headline} <span>{accent}</span></p>
            <p className="si-p">{line}</p>
            <div className={`si-shot${dark ? ' dk' : ''}`}><img src={shot.src} width={shot.w} height={shot.h} alt={shotAlt} /></div>
          </div>
          <Link to="/login?choose=1" className="si-out">Not the one you use? Choose another<Arrow /></Link>
        </div>
      </section>
      <main className="si-main">
        <div className="si-card">
          <div className="si-brand"><Wordmark h={24} /><span>{product}</span></div>
          {children}
        </div>
        {LEGAL}
      </main>
    </div>
  );
}

// ── /login/learn ─────────────────────────────────────────────────────────────
export function ProvantLearnSignIn() {
  const [mode, setMode] = useState('signin'); // signin | reset | sent | leaving
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function onSignIn(e) {
    e.preventDefault();
    setBusy(true); setError('');
    const r = await signInAndHandOff(email, password, 'learn');
    if (r.error) { setError(r.error); setBusy(false); return; }
    saveLast('learn');
    setMode('leaving');
    window.location.replace(r.url);
  }

  // Back from Microsoft or Google: the session is after the # in the address.
  useEffect(() => {
    const r = finishProviderReturn(window.location.hash, 'learn');
    if (!r) return;
    saveLast('learn');
    setMode('leaving');
    window.location.replace(r.url);
  }, []);

  async function onProvider(provider) {
    setError('');
    const r = await signInWithProvider(provider, '/login/learn');
    if (r.error) setError(r.error);
  }

  async function onReset(e) {
    e.preventDefault();
    setBusy(true); setError('');
    await sendPasswordReset(email, 'learn');
    setBusy(false); setMode('sent');
  }

  return (
    <Frame
      product="learn"
      kicker="Provant Learn"
      headline="Pick up where"
      accent="you left off."
      line="Your labs, your exam engine and your readiness score, as you left them."
      shot={{ src: '/provant/learn-readiness.jpg', w: 2028, h: 1358 }}
      shotAlt="A Provant Learn readiness report for CompTIA Network+"
    >
      <Seo title="Sign in to Provant Learn" description="Sign in to Provant Learn: your CompTIA labs, exam engine and readiness score." path="/login/learn" />
      {mode === 'leaving' ? (
        <div aria-live="polite" style={{ paddingTop: '28px' }}>
          <h1 className="si-title">Signing you in</h1>
          <p className="si-sub">Opening Provant Learn.</p>
        </div>
      ) : mode === 'sent' ? (
        <div aria-live="polite" style={{ paddingTop: '28px' }}>
          <h1 className="si-title">Check your email</h1>
          <p className="si-sub">If <strong>{email}</strong> has a Provant account, a link to choose a new password is on its way. It can take a few minutes. Check your junk folder if it does not arrive.</p>
          <button type="button" className="si-link" onClick={() => { setMode('signin'); setPassword(''); }}>Back to sign in</button>
        </div>
      ) : (
        <>
          <h1 className="si-title">{mode === 'reset' ? 'Reset your password' : 'Sign in to Learn'}</h1>
          <p className="si-sub">{mode === 'reset' ? 'Enter your email and we will send a link to choose a new one.' : 'Use the email you signed up or bought with.'}</p>
          {mode === 'signin' && OAUTH_PROVIDERS.length > 0 && (
            <div className="si-providers">
              {OAUTH_PROVIDERS.includes('azure') && <button type="button" className="si-go si-go-a" onClick={() => onProvider('azure')}>Continue with Microsoft</button>}
              {OAUTH_PROVIDERS.includes('google') && <button type="button" className="si-go si-go-a" onClick={() => onProvider('google')}>Continue with Google</button>}
              <p className="si-sub">or use your email</p>
            </div>
          )}
          <form onSubmit={mode === 'reset' ? onReset : onSignIn}>
            <label htmlFor="si-email">Email</label>
            <input id="si-email" type="email" required autoComplete="username" inputMode="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            {mode === 'signin' && (
              <>
                <label htmlFor="si-password">Password</label>
                <div className="si-pw">
                  <input id="si-password" type={showPw ? 'text' : 'password'} required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
                  <button type="button" onClick={() => setShowPw((v) => !v)} aria-pressed={showPw}>{showPw ? 'Hide' : 'Show'}</button>
                </div>
              </>
            )}
            {error && <p role="alert" className="si-error">{error}</p>}
            <button type="submit" className="si-go" disabled={busy}>{busy ? 'Please wait' : mode === 'reset' ? 'Send the link' : 'Sign in'}</button>
          </form>
          <p className="si-under">
            {mode === 'reset'
              ? <button type="button" className="si-link" onClick={() => { setMode('signin'); setError(''); }}>Back to sign in</button>
              : <>Forgotten your password? <button type="button" className="si-link" onClick={() => { setMode('reset'); setError(''); }}>Reset it</button></>}
          </p>
          {mode === 'signin' && (
            <a className="si-new" href={LEARN_SIGN_IN}>
              <span className="si-new-k">New to Provant Learn?</span>
              <span className="si-new-t">Create a free account</span>
              <span className="si-new-s">Free labs straight away. No card needed.</span>
            </a>
          )}
        </>
      )}
    </Frame>
  );
}

// ── /login/grc ───────────────────────────────────────────────────────────────
// Provant GRC has no customers yet, so this screen says so plainly instead of
// showing a form that cannot work. When GRC opens: add it to PRODUCTS in
// src/lib/suiteSignIn.js and give this screen the same form as Learn above.
export function ProvantGrcSignIn() {
  return (
    <Frame
      product="grc"
      kicker="Provant GRC"
      headline="Know where you stand."
      accent="Prove it."
      line="For organisations that run their security in Provant GRC."
      shot={{ src: '/provant/grc/home.webp', w: 2880, h: 1366 }}
      shotAlt="The Provant GRC home screen, showing how many controls are in place"
      dark
    >
      <Seo title="Sign in to Provant GRC" description="Provant GRC is in development. This is where organisations will sign in when it opens." path="/login/grc" />
      <p className="si-state"><Tick h={12} color="#0891B2" />In development</p>
      <h1 className="si-title" style={{ marginTop: '14px' }}>Provant GRC is not open yet</h1>
      <p className="si-sub">When your organisation's workspace opens, this is where you will sign in, with your Provant account.</p>
      <Link to="/contact?source=grc_signin" className="si-go si-go-a">Register your interest</Link>
      <p className="si-under"><Link to="/grc" className="si-link">See what Provant GRC will do</Link></p>
      <Link className="si-new" to="/login/learn">
        <span className="si-new-k">Here for exam practice?</span>
        <span className="si-new-t">Sign in to Provant Learn</span>
        <span className="si-new-s">CompTIA labs and exam engine.</span>
      </Link>
    </Frame>
  );
}
