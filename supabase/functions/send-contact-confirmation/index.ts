import { serve } from 'https://deno.land/std@0.177.0/http/server.ts'
import { createClient } from 'jsr:@supabase/supabase-js@2'
import { provantConfirmationHtml, provantAdminHtml, confirmationHtml, adminHtml } from './emails.ts'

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
    const { name, email, company, phone, interest, message } = await req.json()
    if (!name || !email || !message) return new Response(JSON.stringify({ error: 'Missing required fields' }), { status: 400, headers: { ...CORS, 'Content-Type': 'application/json' } })
    const firstName      = name.trim().split(' ')[0]
    const messagePreview = message.length > 200 ? message.substring(0, 197) + '...' : message
    const provant = isProvant(origin)
    // replyTo is set on the internal notice so that Reply goes to the person who wrote in.
    const sendEmail = (to: string, subject: string, html: string, replyTo?: string) =>
      fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ from: provant ? PROVANT_FROM : FROM, to: [to], subject, html, ...(replyTo ? { reply_to: replyTo } : {}) }),
      })
    await Promise.all([
      sendEmail(email, `We've received your message, ${firstName}`, provant ? provantConfirmationHtml(firstName, messagePreview) : confirmationHtml(firstName, messagePreview)),
      sendEmail(provant ? PROVANT_ADMIN_TO : ADMIN_TO, provant ? `New contact form message: ${name}` : `New contact form submission - ${name}`, provant ? provantAdminHtml(name, email, company||null, phone||null, interest||null, message) : adminHtml(name, email, company||null, phone||null, interest||null, message), provant ? email : undefined),
    ])
    return new Response(JSON.stringify({ success: true }), { headers: { ...CORS, 'Content-Type': 'application/json' } })
  } catch (err) {
    console.error('send-contact-confirmation error:', err)
    return new Response(JSON.stringify({ error: (err as Error).message }), { status: 500, headers: { ...CORS, 'Content-Type': 'application/json' } })
  }
})
