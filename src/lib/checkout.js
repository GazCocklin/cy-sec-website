// ── Stripe checkout handoff ──────────────────────────────────────────────────
// Extracted from StorePage.jsx on 21-Aug-2026 so the drawer, the store and the
// cert pages all hand off through one code path.
//
// Raw SKU keys are posted exactly as held in the basket. The
// create-checkout-session edge function runs the three collapse passes
// (COMPLETE_COLLAPSE, PREP_BUNDLE_COLLAPSE, APLUS_MEGA_COLLAPSE — see
// canon.pricing.collapse_logic) and rewards the customer with bundle pricing
// automatically. Do NOT pre-collapse here: that would duplicate the rule in two
// places and they would drift.

import { clearStoredBasket } from '@/lib/catalogue';
import { trackBeginCheckout } from '@/lib/track';

const SUPABASE_URL = 'https://kmnbtnfgeadvvkwsdyml.supabase.co';
const SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImttbmJ0bmZnZWFkdnZrd3NkeW1sIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzEyMTAxNDEsImV4cCI6MjA4Njc4NjE0MX0.T7yHQmQ3qdobyZEAXoAmDptfrj2yH-ZIJ8RfjNOpEFs';

// Two ways in, matching the create-checkout-session function:
//  - signed in: pass the session; the purchase goes on that account;
//  - not signed in: pass { email }. After payment the stripe-webhook function
//    adds the purchase to the account with that email, or creates the account
//    and emails a link to set a password.
export async function triggerStripe(basketItems, currentSession, guest = null) {
  const guestEmail = (guest?.email || '').trim().toLowerCase();
  if (!basketItems?.length || (!currentSession && !guestEmail)) return null;

  const isMulti = basketItems.length > 1;

  const res = await fetch(`${SUPABASE_URL}/functions/v1/create-checkout-session`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: SUPABASE_ANON_KEY,
      // No Authorization header for a guest: the function treats any token as a sign-in.
      ...(currentSession ? { Authorization: `Bearer ${currentSession.access_token}` } : {}),
    },
    body: JSON.stringify({
      email: currentSession ? undefined : guestEmail,
      product_key: !isMulti ? basketItems[0] : undefined,
      product_keys: isMulti ? basketItems : undefined,
      cancel_url: `${window.location.origin}/store`,
    }),
  });

  const data = await res.json();
  if (data?.url) {
    trackBeginCheckout(basketItems, { guest: !currentSession });
    clearStoredBasket();
    window.location.href = data.url;
  }
  return data;
}
