import { createClient } from 'jsr:@supabase/supabase-js@2'
import { shell, sectionHead, itemRow, p, button, linkFallback, note, esc, sendViaResend, FROM_PROVANT, FROM_LEARN, LEARN_SITE_URL, SITE_URL } from './provant-email.ts'

// The Shaping 2027 page talks to the database only through this function.
//   GET   the ideas Gaz has put live, in their public wording
//   POST  one of: like, unlike, signup (email), suggest (a line of text)
// A first sign-up for an idea is answered with one thank-you email (asked for by Gaz,
// 28-Dec-2026). A repeat sign-up sends nothing, and no more than 60 go out in a day.
// It is public by design and takes no sign-in. Everything it accepts is checked and
// rate limited by public.idea_signal in the database; this file only passes it on.
// The visitor's network address is never stored: a one-way hash of it is, so that
// one address cannot flood the page.

const ALLOWED_ORIGINS = ['https://provant.co.uk', 'https://www.provant.co.uk', 'https://staging.provant.co.uk', 'http://localhost:3000']
// Preview builds of the website on Vercel.
const PREVIEW = /^https:\/\/cy-sec-website-[a-z0-9-]+\.vercel\.app$/

const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!)
const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY') ?? ''

// The thank-you for asking to be told about an idea. `title` and `forWhat` are the idea's
// public wording; both are escaped here because they are typed in the control room.
export function signupEmail(o: { title: string; forWhat: string | null; news: boolean }) {
  const learn = (o.forWhat || '').toLowerCase().includes('learn')
  const name = o.title.replace(/[.\s]+$/, '')
  const now = learn
    ? p('The labs this would sit inside are live today. The free taster labs need no card and no payment.', 24)
      + button(LEARN_SITE_URL, 'Start free taster labs') + linkFallback(LEARN_SITE_URL)
    : p('See what Provant does today: security consultancy, training and exam practice.', 24)
      + button(SITE_URL, 'Visit provant.co.uk') + linkFallback(SITE_URL)
  return {
    subject: `You are on the list: ${name}`,
    html: shell({
      title: 'You are on the list',
      preheader: `We will email you first if we build it. ${esc(name)}.`,
      logo: learn ? 'learn' : 'provant',
      headline: 'Thanks. You are on the list.',
      sub: 'We will let you know first if this becomes available.',
      footer: 'learn',
      footerNote: 'You received this because you asked to be told about this idea at provant.co.uk/shaping-2027.',
      body: sectionHead('What you asked about') + itemRow(esc(name))
        + p('This is an idea we are weighing, not a promise or a date. Your vote counts towards whether it gets built. If it goes ahead, you hear before anyone else.', 28)
        + sectionHead('For now') + now
        + note(`${o.news ? 'You also asked for occasional Provant Learn news. ' : 'We will email you about this idea only. '}To stop hearing from us, reply to this email or write to privacy@provant.co.uk.`),
    }),
    from: learn ? FROM_LEARN : FROM_PROVANT,
  }
}

function cors(origin: string | null) {
  const ok = !!origin && (ALLOWED_ORIGINS.includes(origin) || PREVIEW.test(origin))
  return {
    'Access-Control-Allow-Origin': ok ? origin! : ALLOWED_ORIGINS[0],
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Vary': 'Origin',
  }
}

async function hash(text: string) {
  const bytes = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)))
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('').slice(0, 32)
}

Deno.serve(async (req: Request) => {
  const headers = { ...cors(req.headers.get('origin')), 'Content-Type': 'application/json' }
  const json = (body: unknown, status = 200, extra: Record<string, string> = {}) => new Response(JSON.stringify(body), { status, headers: { ...headers, ...extra } })
  if (req.method === 'OPTIONS') return new Response('ok', { headers })

  if (req.method === 'GET') {
    const { data, error } = await admin.rpc('ideas_public_list')
    if (error) { console.error('ideas-public list FAILED', error.message); return json({ error: 'unavailable' }, 503) }
    return json({ ideas: data ?? [] }, 200, { 'Cache-Control': 'public, max-age=60' })
  }

  if (req.method !== 'POST') return json({ error: 'method' }, 405)
  let body: Record<string, unknown>
  try { body = await req.json() } catch { return json({ error: 'bad_request' }, 400) }
  // A field people never see. Software that fills in every field fills this one too, and is told all went well.
  if (typeof body.trap === 'string' && body.trap) return json({ result: 'ok' })

  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown'
  const str = (v: unknown, max: number) => (typeof v === 'string' ? v.slice(0, max) : null)
  const idea = str(body.idea, 36)
  const { data, error } = await admin.rpc('idea_signal', {
    p_kind: str(body.kind, 12) ?? '',
    p_idea: idea && /^[0-9a-f-]{36}$/.test(idea) ? idea : null,
    p_email: str(body.email, 254),
    p_news: body.news === true,
    p_text: str(body.text, 300),
    p_visitor: str(body.visitor, 64) ?? '',
    p_ip_hash: await hash(`provant-ideas:${ip}`),
  })
  if (error) { console.error('ideas-public signal FAILED', error.message); return json({ error: 'unavailable' }, 503) }
  // The sign-up is saved whether or not the email goes. The visitor is not kept waiting on it failing.
  if (data === 'ok' && body.kind === 'signup' && idea) {
    try {
      const { data: claim } = await admin.rpc('idea_signup_claim', { p_idea: idea, p_email: str(body.email, 254) })
      if (claim && claim.email && claim.title) {
        const m = signupEmail({ title: String(claim.title), forWhat: claim.for ?? null, news: claim.news === true })
        const sent = await sendViaResend(RESEND_API_KEY, { from: m.from, to: String(claim.email), subject: m.subject, html: m.html })
        if (!sent) console.error('ideas-public thank-you email FAILED for idea', idea)
      }
    } catch (err) { console.error('ideas-public thank-you email FAILED', err) }
  }
  return json({ result: data }, data === 'ok' ? 200 : data === 'slow_down' ? 429 : 400)
})
