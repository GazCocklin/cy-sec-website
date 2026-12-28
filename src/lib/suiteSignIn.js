// ── Provant sign-in hand-off ─────────────────────────────────────────────────
// provant.co.uk signs the visitor in, then hands that session to the product
// they use. Today that is Provant Learn; Provant GRC joins when it opens.
//
// How: the same way Supabase's own emailed links work. The product is opened
// with the session after the # in the address. That part of an address is never
// sent to a server or passed on as a referrer, and the product's sign-in library
// reads it and removes it from the address bar straight away.
//
// Rules this file keeps:
//  - the destination is fixed here, never taken from the address or the page;
//  - the session is not stored on provant.co.uk (persistSession: false), so
//    there is one copy of it, owned by the product. Two stored copies of one
//    session would fight over the refresh token and sign the visitor out.
import { createClient } from '@supabase/supabase-js';
import { supabaseUrl, supabaseAnonKey } from '@/lib/customSupabaseClient';
import { LEARN_URL, LEARN_SIGN_IN } from '@/lib/learnUrl';

export const PRODUCTS = {
  learn: { name: 'Provant Learn', signIn: LEARN_SIGN_IN, reset: LEARN_URL },
};

let client = null;
function handoffClient() {
  if (!client) {
    client = createClient(supabaseUrl, supabaseAnonKey, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false, storageKey: 'provant-signin-handoff' },
    });
  }
  return client;
}

export function handoffUrl(session, product = 'learn') {
  const p = new URLSearchParams({
    access_token: session.access_token,
    refresh_token: session.refresh_token,
    expires_in: String(session.expires_in),
    expires_at: String(session.expires_at),
    token_type: 'bearer',
  });
  return `${PRODUCTS[product].signIn}#${p.toString()}`;
}

// Returns { url } to send the visitor to, or { error } with a plain-words reason.
export async function signInAndHandOff(email, password, product = 'learn') {
  const { data, error } = await handoffClient().auth.signInWithPassword({ email: email.trim(), password });
  if (error || !data?.session) {
    const offline = /fetch|network/i.test(error?.message || '');
    return { error: offline ? 'We could not reach the sign-in service. Check your connection and try again.' : 'That email and password do not match an account.' };
  }
  return { url: handoffUrl(data.session, product) };
}

// Always resolves the same way, whether or not the email has an account.
export async function sendPasswordReset(email, product = 'learn') {
  await handoffClient().auth.resetPasswordForEmail(email.trim(), { redirectTo: PRODUCTS[product].reset }).catch(() => null);
}

// ── Microsoft and Google sign-in ─────────────────────────────────────────────
// Off until the providers are switched on in the Supabase dashboard (Gaz's step
// list, queue entry on item 94459db4). Set VITE_SIGNIN_PROVIDERS to a comma list,
// for example "azure,google", on the host once they are on. Empty means no buttons.
export const OAUTH_PROVIDERS = String(import.meta.env.VITE_SIGNIN_PROVIDERS || '')
  .split(',').map((x) => x.trim()).filter((x) => x === 'azure' || x === 'google');

let oauthClient = null;
function oauthHandoffClient() {
  if (!oauthClient) {
    // implicit flow: the session comes back after the # of this page, never to a server.
    oauthClient = createClient(supabaseUrl, supabaseAnonKey, {
      auth: { flowType: 'implicit', persistSession: false, autoRefreshToken: false, detectSessionInUrl: false, storageKey: 'provant-signin-oauth' },
    });
  }
  return oauthClient;
}

// Sends the visitor to Microsoft or Google. They come back to this same Provant screen.
export async function signInWithProvider(provider, returnPath = '/login/learn') {
  if (!OAUTH_PROVIDERS.includes(provider)) return { error: 'That sign-in is not open yet.' };
  const redirectTo = `${window.location.origin}${returnPath}`;
  const { error } = await oauthHandoffClient().auth.signInWithOAuth({
    provider,
    options: { redirectTo, scopes: provider === 'azure' ? 'email' : undefined },
  });
  return error ? { error: 'We could not start that sign-in. Try again, or use your email and password.' } : {};
}

// On return from Microsoft or Google the session is in the address after the #.
// Returns { url } to hand the visitor to the product, or null when this is not a return.
export function finishProviderReturn(hash, product = 'learn') {
  const p = new URLSearchParams(String(hash || '').replace(/^#/, ''));
  const access_token = p.get('access_token');
  const refresh_token = p.get('refresh_token');
  if (!access_token || !refresh_token) return null;
  const session = { access_token, refresh_token, expires_in: p.get('expires_in') || '3600', expires_at: p.get('expires_at') || String(Math.floor(Date.now() / 1000) + 3600) };
  return { url: handoffUrl(session, product) };
}

// Return addresses are limited to Provant's own. Anything else is ignored.
export function safeReturn(value) {
  try {
    const u = new URL(String(value || ''));
    const host = u.hostname.toLowerCase();
    const ok = u.protocol === 'https:' && (host === 'provant.co.uk' || host.endsWith('.provant.co.uk'));
    return ok ? u.toString() : '';
  } catch { return ''; }
}
