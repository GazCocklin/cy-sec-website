// The Provant sign-in page: one account for every Provant product. It signs the
// visitor in and hands the session to the product (src/lib/suiteSignIn.js).
// Layout follows the Provant Learn sign-in Gaz asked to keep the feel of: a dark
// panel that says what the account opens, beside one calm form.
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Seo from './Seo';
import { Tick, TickField, Wordmark, DISPLAY } from './parts';
import { signInAndHandOff, sendPasswordReset } from '@/lib/suiteSignIn';
import './provant.css';

const TICK = 'M224 0 -2 -529H174L305 -205L522.1203703703704 -742.0H698.9981096408318L382 0Z';
const PRODUCTS = [
  { name: 'Provant Learn', line: 'CompTIA labs and exam engine', state: 'Open', open: true },
  { name: 'Provant GRC', line: 'Run your security and prove it', state: 'In development', open: false },
];

export default function ProvantLoginPage() {
  const [mode, setMode] = useState('signin'); // signin | reset | sent | leaving
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function onSignIn(e) {
    e.preventDefault();
    setBusy(true); setError('');
    const r = await signInAndHandOff(email, password);
    if (r.error) { setError(r.error); setBusy(false); return; }
    setMode('leaving');
    window.location.replace(r.url);
  }

  async function onReset(e) {
    e.preventDefault();
    setBusy(true); setError('');
    await sendPasswordReset(email);
    setBusy(false); setMode('sent');
  }

  return (
    <div className="pv si">
      <Seo title="Sign in | Provant" description="Sign in to Provant. One account for Provant Learn and, when it opens, Provant GRC." path="/login" />

      <section className="si-side">
        <TickField id="tf-signin" />
        <svg className="si-big" aria-hidden="true" viewBox="-2 -742 701 742"><path fill="#16305A" d={TICK} /></svg>
        <div className="si-side-in">
          <Link to="/" aria-label="Provant home" className="si-mark"><Wordmark ink="#FFFFFF" tick="#35C3DE" h={34} /></Link>
          <div className="si-pitch">
            <p className="si-h">All your security work. <span>One sign-in.</span></p>
            <p className="si-p">Your exam practice today. Your GRC workspace when it opens. The same account for both.</p>
            <ul className="si-products">
              {PRODUCTS.map((p) => (
                <li key={p.name}>
                  <span className="si-pn">{p.name}</span>
                  <span className="si-pl">{p.line}</span>
                  <span className={`si-ps${p.open ? ' on' : ''}`}>{p.open && <Tick h={12} color="#35C3DE" />}{p.state}</span>
                </li>
              ))}
            </ul>
          </div>
          <Link to="/" className="si-out">New here? See what Provant does<svg aria-hidden="true" viewBox="0 0 20 12" width="20" height="12"><path d="M0 6h17M12 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" /></svg></Link>
        </div>
      </section>

      <main className="si-main">
        <div className="si-card">
          <Wordmark h={24} />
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
              <h1 className="si-title">{mode === 'reset' ? 'Reset your password' : 'Sign in'}</h1>
              <p className="si-sub">{mode === 'reset' ? 'Enter your email and we will send a link to choose a new one.' : 'Use your Provant account. It is the one you use for Provant Learn.'}</p>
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
                <a className="si-new" href="https://www.fortifylearn.co.uk/login">
                  <span className="si-new-k">New to Provant?</span>
                  <span className="si-new-t">Create a free account</span>
                  <span className="si-new-s">Free labs straight away. No card needed.</span>
                </a>
              )}
            </>
          )}
        </div>
        <nav className="si-foot" aria-label="Legal">
          <Link to="/privacy-policy">Privacy</Link><Link to="/terms-of-service">Terms</Link><Link to="/contact">Help</Link>
        </nav>
      </main>
    </div>
  );
}
