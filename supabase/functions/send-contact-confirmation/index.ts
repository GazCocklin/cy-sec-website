import { serve } from 'https://deno.land/std@0.177.0/http/server.ts'
import { createClient } from 'jsr:@supabase/supabase-js@2'
import { provantConfirmationHtml, provantAdminHtml, confirmationHtml, adminHtml, enquiryRef, esc } from './emails.ts'

// 20-Dec-2026: the site is moving to provant.co.uk. Until then both sites must be able
// to call this function; before this change only cy-sec.co.uk could.
const ALLOWED_ORIGINS = ['https://cy-sec.co.uk', 'https://provant.co.uk', 'https://www.provant.co.uk', 'https://staging.provant.co.uk'];
const ALLOWED_ORIGIN = ALLOWED_ORIGINS[0];

const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY')!
const SUPABASE_URL = Deno.env.get('SUPABASE_URL')!
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
const FROM           = 'Cy-Sec <noreply@cy-sec.co.uk>'
const ADMIN_TO       = 'info@cy-sec.co.uk'
// Enquiries from the Provant site (provant.co.uk and its staging address) go to the Provant mailbox.
const PROVANT_ADMIN_TO = 'support@provant.co.uk'

// Enquiries sent from a Provant address get Provant emails; enquiries from cy-sec.co.uk
// keep the Cy-Sec ones. Nothing needs changing here when the site moves.
// 23-Dec-2026: sender is a real mailbox (info@ is an address on the Provant Support
// shared mailbox), so a reply to the confirmation reaches someone.
const PROVANT_FROM   = 'Provant <info@provant.co.uk>'
// The same limits as the form (src/provant/ProvantContactPage.jsx). message includes the "Regarding" line.
const LIMITS = { name: 120, email: 254, company: 160, phone: 40, message: 5000 }
const MAX_PER_SENDER_PER_HOUR = 3
const MAX_PER_HOUR = 30
const isProvant = (origin: string | null) => !!origin && ALLOWED_ORIGINS.includes(origin) && origin.includes('provant.co.uk')

function cors(origin: string | null) {
  const allowed = origin && ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGIN;
  return {
    'Access-Control-Allow-Origin':  allowed,
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-contact-secret',
    'Vary': 'Origin',
  };
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

serve(async (req) => {
  const origin = req.headers.get('origin');
  const CORS = cors(origin);
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS })

  const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);
  const { data: secretRow, error: secretErr } = await supabase
    .from('_platform_secrets')
    .select('value')
    .eq('key', 'contact_form_secret')
    .single();

  if (secretErr || !secretRow?.value) {
    console.error('send-contact-confirmation: contact_form_secret not found in _platform_secrets');
    return new Response(JSON.stringify({ error: 'Server misconfiguration' }), {
      status: 500,
      headers: { ...CORS, 'Content-Type': 'application/json' },
    });
  }

  const expected = secretRow.value as string;
  const supplied = req.headers.get('x-contact-secret') ?? '';
  if (!supplied || !timingSafeEqual(supplied, expected)) {
    console.error('send-contact-confirmation: unauthorized: missing or bad x-contact-secret');
    return new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: { ...CORS, 'Content-Type': 'application/json' },
    });
  }

  try {
    // 24-Dec-2026 (second change): the emails are built from the SAVED enquiry, not from
    // what the caller sends. Before this, anyone holding the form's shared value (it ships
    // in the browser bundle) could have this function email any text to any address under
    // the Provant name. Now the caller only names an enquiry (id and email); it must have
    // been saved in the last ten minutes and not yet emailed, so each saved enquiry
    // produces one pair of emails, once.
    const body = await req.json()
    const json = (payload: unknown, status: number) => new Response(JSON.stringify(payload), { status, headers: { ...CORS, 'Content-Type': 'application/json' } })
    const id = typeof body?.id === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(body.id) ? body.id : ''
    const askedEmail = typeof body?.email === 'string' ? body.email.trim() : ''
    if (!id || !askedEmail) return json({ error: 'Missing required fields' }, 400)
    const since = new Date(Date.now() - 10 * 60 * 1000).toISOString()
    // Claim the enquiry: only one call can move confirmation_email from empty to 'sending'.
    const { data: claimed, error: claimErr } = await supabase.from('contact_submissions')
      .update({ confirmation_email: 'sending' })
      .eq('id', id).eq('email', askedEmail).gte('created_at', since).is('confirmation_email', null)
      .select('id, name, email, company, phone, interest, message')
    if (claimErr) throw new Error(claimErr.message)
    const row = claimed?.[0]
    if (!row) return json({ error: 'No enquiry to send for' }, 404)
    const { name, email, company, phone, interest, message } = row as Record<string, string | null> as { name: string; email: string; company: string | null; phone: string | null; interest: string | null; message: string }
    const mark = async (confirmation: string, notification: string, error: string | null) => {
      const { error: markErr } = await supabase.from('contact_submissions')
        .update({ confirmation_email: confirmation, notification_email: notification, email_error: error })
        .eq('id', id)
      if (markErr) console.error('send-contact-confirmation: could not record email status:', markErr.message)
    }
    // The table accepts inserts from anyone, so the limits the form applies are checked
    // again here. An enquiry outside them stays saved, and shows as failed in the admin.
    const tooLong = (v: string | null, max: number) => !!v && v.length > max
    const bad = !name?.trim() || !message?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email || '')
      || tooLong(name, LIMITS.name) || tooLong(email, LIMITS.email) || tooLong(company, LIMITS.company) || tooLong(phone, LIMITS.phone) || tooLong(message, LIMITS.message)
    if (bad) {
      await mark('failed', 'failed', 'Not sent: the enquiry is missing a required field or is over the length limits.')
      return json({ error: 'Enquiry outside the form limits' }, 400)
    }
    // Volume limits, counted from the saved enquiries of the last hour.
    const hourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString()
    const [{ count: fromSender }, { count: fromAll }] = await Promise.all([
      supabase.from('contact_submissions').select('id', { count: 'exact', head: true }).eq('email', email).gte('created_at', hourAgo),
      supabase.from('contact_submissions').select('id', { count: 'exact', head: true }).gte('created_at', hourAgo),
    ])
    if ((fromSender ?? 0) > MAX_PER_SENDER_PER_HOUR || (fromAll ?? 0) > MAX_PER_HOUR) {
      const why = (fromAll ?? 0) > MAX_PER_HOUR ? `more than ${MAX_PER_HOUR} enquiries arrived in an hour` : `more than ${MAX_PER_SENDER_PER_HOUR} enquiries from this address in an hour`
      console.error('send-contact-confirmation: emails held back,', why)
      await mark('failed', 'failed', `Not sent: ${why}. The enquiry is saved.`)
      return json({ error: 'Too many enquiries' }, 429)
    }
    const ref            = enquiryRef(id)
    const firstName      = name.trim().split(/\s+/)[0]
    const messagePreview = message.length > 200 ? message.substring(0, 197) + '...' : message
    const provant = isProvant(origin)
    // 24-Dec-2026: fetch() resolves on any HTTP answer, so a rejection from the email
    // provider used to pass as a sent email. Each send now checks the answer, tries once
    // more after a short wait, and reports 'sent' or 'failed' with the provider's reason.
    // replyTo is set on the internal notice so that Reply goes to the person who wrote in.
    const sendEmail = async (to: string, subject: string, html: string, replyTo?: string): Promise<{ status: 'sent' | 'failed'; error?: string }> => {
      let reason = ''
      for (let attempt = 1; attempt <= 2; attempt++) {
        try {
          const res = await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: { 'Authorization': `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
            body: JSON.stringify({ from: provant ? PROVANT_FROM : FROM, to: [to], subject, html, ...(replyTo ? { reply_to: replyTo } : {}) }),
          })
          if (res.ok) return { status: 'sent' }
          reason = `HTTP ${res.status}: ${(await res.text()).slice(0, 300)}`
          // A 4xx other than rate limiting will not change on a second try.
          if (res.status < 500 && res.status !== 429) break
        } catch (e) {
          reason = (e as Error).message
        }
        if (attempt === 1) await new Promise((r) => setTimeout(r, 1500))
      }
      return { status: 'failed', error: reason }
    }
    const [confirmation, notification] = await Promise.all([
      sendEmail(email, provant ? `We've received your message, ${firstName} (ref ${ref})` : `We've received your message, ${firstName}`, provant ? provantConfirmationHtml({ firstName, ref, company, interest, message }) : confirmationHtml(esc(firstName), esc(messagePreview))),
      sendEmail(provant ? PROVANT_ADMIN_TO : ADMIN_TO, provant ? `New contact form message: ${name} (ref ${ref})` : `New contact form submission - ${name}`, provant ? provantAdminHtml(name, email, company||null, phone||null, interest||null, message, ref) : adminHtml(esc(name), esc(email), company ? esc(company) : null, phone ? esc(phone) : null, interest ? esc(interest) : null, esc(message)), provant ? email : undefined),
    ])
    const failed = [confirmation.status === 'failed' && `confirmation: ${confirmation.error}`, notification.status === 'failed' && `notification: ${notification.error}`].filter(Boolean).join(' | ')
    if (failed) console.error('send-contact-confirmation: email not sent.', failed)
    // Record the outcome on the saved enquiry, so a failed notice shows wherever enquiries are read.
    await mark(confirmation.status, notification.status, failed || null)
    return new Response(JSON.stringify({ success: !failed, confirmation: confirmation.status, notification: notification.status }), { status: failed ? 502 : 200, headers: { ...CORS, 'Content-Type': 'application/json' } })
  } catch (err) {
    console.error('send-contact-confirmation error:', err)
    return new Response(JSON.stringify({ error: (err as Error).message }), { status: 500, headers: { ...CORS, 'Content-Type': 'application/json' } })
  }
})
