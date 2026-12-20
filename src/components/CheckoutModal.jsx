// ── Checkout box ─────────────────────────────────────────────────────────────
// Shown when someone who is not signed in presses Checkout. Pay first, account
// after: a new customer gives an email address and goes straight to Stripe. The
// stripe-webhook function then adds the purchase to the account with that email,
// or creates the account and emails a link to set a password. People who already
// have an account can sign in here instead. (Before 20-Dec-2026 this box made
// new customers create and confirm an account before they could pay.)

import React, { useState, useEffect, useRef } from 'react';
import { supabase } from '@/lib/customSupabaseClient';
import { X, Loader2, Eye, EyeOff } from 'lucide-react';
import { basketTotal } from '@/lib/catalogue';
import { triggerStripe } from '@/lib/checkout';

const DISPLAY = "'Red Hat Display', system-ui, sans-serif";
const inputCls = 'w-full px-4 py-3 rounded-lg border border-[#C5D0DE] bg-white text-[#0B1D3A] text-base focus:outline-none focus:ring-2 focus:ring-[#0891B2] focus:border-transparent';
const labelCls = 'block text-sm font-bold mb-1.5 text-[#0B1D3A]';
const UNAVAILABLE = 'Checkout is not available right now. Nothing has been charged. Please try again.';

export default function CheckoutModal({ basket, onClose }) {
  const [mode, setMode] = useState('email'); // 'email' (pay with an email address) | 'signin'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [launching, setLaunching] = useState(false);
  const emailRef = useRef(null);

  useEffect(() => { emailRef.current?.focus(); }, [mode]);

  const price = `£${basketTotal(basket).toFixed(2)}`;

  async function toStripe(session, guest) {
    setLaunching(true);
    const result = await triggerStripe(basket, session, guest).catch(() => null);
    if (!result?.url) { setError(result?.error === 'Invalid email address' ? 'That email address does not look right.' : UNAVAILABLE); setLaunching(false); setLoading(false); }
  }

  async function handleEmail(e) {
    e.preventDefault();
    setLoading(true); setError('');
    await toStripe(null, { email });
  }

  async function handleSignIn(e) {
    e.preventDefault();
    setLoading(true); setError('');
    const { data, error: signInError } = await supabase.auth.signInWithPassword({ email, password });
    if (signInError) { setError('That email and password do not match an account.'); setLoading(false); return; }
    await toStripe(data.session, null);
  }

  if (launching) return (
    <ModalShell onClose={null}>
      <div className="text-center py-8">
        <Loader2 className="w-10 h-10 animate-spin mx-auto mb-4" style={{ color: '#0891B2' }} />
        <p className="font-bold text-lg" style={{ color: '#0B1D3A' }}>Taking you to payment</p>
        <p className="text-sm mt-2" style={{ color: '#33425C' }}>Stripe handles the card details.</p>
      </div>
    </ModalShell>
  );

  const signIn = mode === 'signin';
  return (
    <ModalShell onClose={onClose}>
      <div className="mb-6">
        <p className="text-sm font-bold mb-2" style={{ color: '#0E7490' }}>Provant Learn</p>
        <h2 className="text-2xl font-black" style={{ color: '#0B1D3A', fontFamily: DISPLAY, letterSpacing: '-0.02em', lineHeight: 1.1 }}>
          {signIn ? 'Sign in and pay' : 'Where should we send your access?'}
        </h2>
        <p className="text-sm mt-2" style={{ color: '#33425C' }}>
          {signIn
            ? 'Your purchase is added to this account.'
            : 'Pay first. We set up your Provant Learn account with this email and send you a link to choose a password.'}
        </p>
      </div>
      <form onSubmit={signIn ? handleSignIn : handleEmail} className="space-y-4" noValidate={false}>
        <div>
          <label htmlFor="co-email" className={labelCls}>Email address</label>
          <input id="co-email" ref={emailRef} type="email" required autoComplete="email" inputMode="email"
            value={email} onChange={(e) => setEmail(e.target.value)} className={inputCls} />
          {!signIn && <p className="text-sm mt-1.5" style={{ color: '#33425C' }}>Check it carefully. Already have an account? Use the same email and the purchase is added to it.</p>}
        </div>
        {signIn && (
          <div>
            <label htmlFor="co-password" className={labelCls}>Password</label>
            <div className="relative">
              <input id="co-password" type={showPw ? 'text' : 'password'} required autoComplete="current-password"
                value={password} onChange={(e) => setPassword(e.target.value)} className={inputCls} />
              <button type="button" onClick={() => setShowPw((p) => !p)} aria-label={showPw ? 'Hide password' : 'Show password'}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#33425C] hover:text-[#0B1D3A]">
                {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>
        )}
        {error && <p role="alert" className="text-sm rounded-lg px-3 py-2" style={{ color: '#0B1D3A', background: '#F1F5F9', border: '1px solid #0B1D3A' }}>{error}</p>}
        <button type="submit" disabled={loading}
          className="w-full py-3.5 rounded-lg font-bold text-white text-base flex items-center justify-center gap-2 transition-all hover:brightness-110 disabled:opacity-60"
          style={{ background: '#0B1D3A' }}>
          {loading && <Loader2 className="w-4 h-4 animate-spin" />}
          {loading ? 'Please wait' : signIn ? `Sign in and pay ${price}` : `Continue to payment: ${price}`}
        </button>
      </form>
      <p className="text-sm mt-5" style={{ color: '#33425C' }}>
        {signIn
          ? <>New here? <button type="button" onClick={() => { setMode('email'); setError(''); }} className="font-bold underline" style={{ color: '#0B1D3A' }}>Pay with just your email</button></>
          : <>Rather sign in first? <button type="button" onClick={() => { setMode('signin'); setError(''); }} className="font-bold underline" style={{ color: '#0B1D3A' }}>Sign in</button></>}
      </p>
      <p className="text-sm mt-2" style={{ color: '#33425C' }}>Payment is taken by Stripe. One-off, no subscription.</p>
    </ModalShell>
  );
}

function ModalShell({ children, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Checkout"
      style={{ zIndex: 110, background: 'rgba(11,29,58,0.6)', backdropFilter: 'blur(4px)' }}>
      <div className="bg-white rounded-[10px] shadow-2xl w-full max-w-sm relative" style={{ fontFamily: "'Red Hat Text', system-ui, sans-serif" }}>
        {onClose && (
          <button onClick={onClose} aria-label="Close" className="absolute top-4 right-4 text-[#33425C] hover:text-[#0B1D3A] transition-colors">
            <X className="w-5 h-5" />
          </button>
        )}
        <div className="p-8">{children}</div>
      </div>
    </div>
  );
}
