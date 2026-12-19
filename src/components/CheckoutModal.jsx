// ── Checkout modal ───────────────────────────────────────────────────────────
// Extracted verbatim from StorePage.jsx on 21-Aug-2026 (auth flow unchanged) so
// the basket drawer and the store can share one checkout surface.

import React, { useState, useEffect, useRef } from 'react';
import { supabase } from '@/lib/customSupabaseClient';
import { X, Loader2, LogIn, Eye, EyeOff } from 'lucide-react';
import { basketTotal } from '@/lib/catalogue';
import { triggerStripe } from '@/lib/checkout';

export default function CheckoutModal({ basket, onClose }) {
  const [tab,       setTab]      = useState('signin');
  const [email,     setEmail]    = useState('');
  const [password,  setPassword] = useState('');
  const [confirm,   setConfirm]  = useState('');
  const [showPw,    setShowPw]   = useState(false);
  const [loading,   setLoading]  = useState(false);
  const [error,     setError]    = useState('');
  const [stage,     setStage]    = useState('form');
  const emailRef = useRef(null);

  useEffect(() => { emailRef.current?.focus(); }, [tab]);

  const displayPrice = basketTotal(basket);

  async function handleSignIn(e) {
    e.preventDefault();
    setLoading(true); setError('');
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) { setError(error.message); setLoading(false); return; }
    setStage('launching');
    const result = await triggerStripe(basket, data.session);
    if (!result?.url) { setError('Checkout unavailable — please try again.'); setStage('form'); setLoading(false); }
  }

  async function handleSignUp(e) {
    e.preventDefault();
    if (password !== confirm) { setError('Passwords do not match.'); return; }
    if (password.length < 8)  { setError('Password must be at least 8 characters.'); return; }
    setLoading(true); setError('');
    const { data, error } = await supabase.auth.signUp({ email, password });
    if (error) { setError(error.message); setLoading(false); return; }
    if (data.session) {
      setStage('launching');
      const result = await triggerStripe(basket, data.session);
      if (!result?.url) { setError('Checkout unavailable — please try again.'); setStage('form'); setLoading(false); }
    } else {
      setStage('confirm');
    }
  }

  const inputCls = "w-full px-4 py-3 rounded-lg border border-[#C5D0DE] bg-white text-[#0B1D3A] text-base focus:outline-none focus:ring-2 focus:ring-[#0891B2] focus:border-transparent";

  if (stage === 'launching') return (
    <ModalShell onClose={null}>
      <div className="text-center py-8">
        <Loader2 className="w-10 h-10 animate-spin mx-auto mb-4" style={{ color: '#0891B2' }} />
        <p className="font-semibold text-slate-800 text-lg">Setting up your checkout…</p>
        <p className="text-slate-500 text-sm mt-2">You'll be redirected to Stripe in a moment.</p>
      </div>
    </ModalShell>
  );

  if (stage === 'confirm') return (
    <ModalShell onClose={onClose}>
      <div className="text-center py-4">
        <p className="font-bold text-slate-900 text-lg mb-2">Check your email</p>
        <p className="text-slate-500 text-sm leading-relaxed mb-6">
          We've sent a confirmation link to <strong>{email}</strong>.<br />
          After confirming, return to this page and sign in to complete your purchase.
        </p>
        <p className="text-sm" style={{ color: '#33425C' }}>Your basket will be waiting here.</p>
        <button onClick={onClose} className="mt-6 text-sm font-bold underline" style={{ color: '#0B1D3A' }}>Back to store</button>
      </div>
    </ModalShell>
  );

  return (
    <ModalShell onClose={onClose}>
      <div className="text-center mb-6">
        <p className="text-sm font-bold mb-2" style={{ color: '#0E7490' }}>Provant Learn</p>
        <h2 className="text-2xl font-black" style={{ color: '#0B1D3A', fontFamily: "'Red Hat Display', system-ui, sans-serif", letterSpacing: '-0.02em', lineHeight: 1.1 }}>
          {tab === 'signin' ? 'Sign in to complete your purchase' : 'Create your Provant Learn account'}
        </h2>
        <p className="text-sm mt-2" style={{ color: '#33425C' }}>
          {tab === 'signin'
            ? 'Use your Provant Learn sign-in to go to checkout.'
            : 'One account for both the store and the Provant Learn labs.'}
        </p>
      </div>
      <div className="flex rounded-lg p-1 mb-6" style={{ background: '#F1F5F9' }}>
        {[['signin','Sign In'],['signup','Create Account']].map(([t, label]) => (
          <button key={t} onClick={() => { setTab(t); setError(''); }}
            className={`flex-1 py-2.5 rounded-md text-sm font-bold transition-all ${
              tab === t ? 'bg-[#0B1D3A] text-white' : 'text-[#33425C] hover:text-[#0B1D3A]'
            }`}>{label}</button>
        ))}
      </div>
      <form onSubmit={tab === 'signin' ? handleSignIn : handleSignUp} className="space-y-3">
        <input ref={emailRef} type="email" required placeholder="Email address"
          value={email} onChange={e => setEmail(e.target.value)} className={inputCls} />
        <div className="relative">
          <input type={showPw ? 'text' : 'password'} required placeholder="Password"
            value={password} onChange={e => setPassword(e.target.value)} className={inputCls} />
          <button type="button" onClick={() => setShowPw(p => !p)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
            {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>
        {tab === 'signup' && (
          <input type="password" required placeholder="Confirm password" minLength={8}
            value={confirm} onChange={e => setConfirm(e.target.value)} className={inputCls} />
        )}
        {error && <p className="text-red-600 text-xs bg-red-50 border border-red-200 rounded-lg px-3 py-2">{error}</p>}
        <button type="submit" disabled={loading}
          className="w-full py-3.5 rounded-lg font-bold text-white text-base flex items-center justify-center gap-2 transition-all hover:brightness-110 disabled:opacity-60"
          style={{ background: '#0B1D3A' }}>
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <LogIn className="w-4 h-4" />}
          {loading ? 'Please wait…'
            : tab === 'signin' ? `Sign In & Pay £${displayPrice.toFixed(2)}`
            : `Create Account & Pay £${displayPrice.toFixed(2)}`}
        </button>
      </form>
      <p className="text-center text-sm mt-4" style={{ color: '#33425C' }}>
        {tab === 'signin'
          ? <>No account? <button onClick={() => { setTab('signup'); setError(''); }} className="font-bold underline" style={{ color: '#0B1D3A' }}>Create one free</button></>
          : <>Already have an account? <button onClick={() => { setTab('signin'); setError(''); }} className="font-bold underline" style={{ color: '#0B1D3A' }}>Sign in</button></>
        }
      </p>
      <p className="text-center text-sm mt-2" style={{ color: '#33425C' }}>Secure payment via Stripe</p>
    </ModalShell>
  );
}

function ModalShell({ children, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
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
