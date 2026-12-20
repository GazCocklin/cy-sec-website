import { serve } from 'https://deno.land/std@0.177.0/http/server.ts'
import { createClient } from 'jsr:@supabase/supabase-js@2'

// 20-Dec-2026: the site is moving to provant.co.uk. Until then both sites must be able
// to call this function; before this change only cy-sec.co.uk could.
const ALLOWED_ORIGINS = ['https://cy-sec.co.uk', 'https://provant.co.uk', 'https://www.provant.co.uk', 'https://staging.provant.co.uk'];
const ALLOWED_ORIGIN = ALLOWED_ORIGINS[0];

const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY')!
const SUPABASE_URL = Deno.env.get('SUPABASE_URL')!
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
const FROM           = 'Cy-Sec <noreply@cy-sec.co.uk>'
const ADMIN_TO       = 'info@cy-sec.co.uk'

// Enquiries sent from a Provant address get Provant emails; enquiries from cy-sec.co.uk
// keep the Cy-Sec ones. Nothing needs changing here when the site moves.
const PROVANT_FROM   = 'Provant <noreply@provant.co.uk>'
const isProvant = (origin: string | null) => !!origin && ALLOWED_ORIGINS.includes(origin) && origin.includes('provant.co.uk')
const esc = (v: string) => v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const PF = "font-family:'Red Hat Text','Segoe UI',Arial,sans-serif;"
const PD = "font-family:'Red Hat Display','Segoe UI',Arial,sans-serif;"
const WORDMARK = `<span style="${PD}font-size:30px;font-weight:900;letter-spacing:-1px;color:#ffffff;">pro<span style="color:#35C3DE;">v</span>ant</span>`

function provantConfirmationHtml(firstName: string, messagePreview: string): string {
  const year = new Date().getFullYear()
  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"/></head>
<body style="margin:0;padding:0;background-color:#F1F5F9;">
  <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background:#F1F5F9;padding:36px 16px;"><tr><td align="center">
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="600" style="max-width:600px;width:100%;">
      <tr><td style="background:#0B1D3A;border-radius:10px 10px 0 0;padding:36px 44px 44px;">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin-bottom:36px;"><tr>
          <td>${WORDMARK}</td>
          <td align="right"><a href="https://provant.co.uk" style="${PF}font-size:12px;color:#B8C4D6;text-decoration:none;">provant.co.uk</a></td>
        </tr></table>
        <h1 style="${PD}font-size:36px;font-weight:900;color:#ffffff;margin:0 0 14px;line-height:1.08;letter-spacing:-1.2px;">Thanks for getting in touch, <span style="color:#35C3DE;">${esc(firstName)}.</span></h1>
        <p style="${PF}font-size:17px;color:#D5DEEB;margin:0;line-height:1.5;">We have your message and will reply within one business day.</p>
      </td></tr>
      <tr><td style="background:#ffffff;padding:36px 44px 40px;">
        <p style="${PF}font-size:14px;font-weight:700;color:#0E7490;margin:0 0 12px;">Your message</p>
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%"><tr>
          <td style="background:#F1F5F9;border-left:4px solid #0891B2;padding:16px 20px;">
            <p style="${PF}font-size:16px;color:#33425C;margin:0;line-height:1.6;">${esc(messagePreview)}</p>
          </td>
        </tr></table>
      </td></tr>
      <tr><td style="background:#0B1D3A;border-radius:0 0 10px 10px;padding:24px 44px;">
        <p style="${PD}font-size:15px;font-weight:800;color:#ffffff;margin:0 0 8px;">Security you can prove.</p>
        <p style="${PF}font-size:12px;color:#B8C4D6;margin:0;line-height:1.6;">&copy; ${year} Provant, a trading name of Cy-Sec Awareness and Consultancy Ltd.<br/>You are receiving this because you sent an enquiry at provant.co.uk.</p>
      </td></tr>
    </table>
  </td></tr></table>
</body></html>`
}

function provantAdminHtml(site: string, name: string, email: string, company: string | null, phone: string | null, interest: string | null, message: string): string {
  const rows = [
    ['Name', esc(name)],
    ['Email', `<a href="mailto:${esc(email)}" style="color:#0E7490;">${esc(email)}</a>`],
    company  ? ['Company',  esc(company)]  : null,
    phone    ? ['Phone',    esc(phone)]    : null,
    interest ? ['Interest', esc(interest)] : null,
  ].filter(Boolean) as [string, string][]
  return `<!DOCTYPE html><html><head><meta charset="UTF-8"/></head>
<body style="margin:0;padding:0;background:#F1F5F9;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="padding:36px 16px;background:#F1F5F9;"><tr><td align="center">
  <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="560" style="max-width:560px;width:100%;">
    <tr><td style="background:#0B1D3A;border-radius:10px 10px 0 0;padding:24px 36px;">
      <p style="${PD}font-size:15px;color:#ffffff;font-weight:800;margin:0;">Provant: new enquiry</p>
    </td></tr>
    <tr><td style="background:#ffffff;padding:30px 36px;">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin-bottom:22px;">
        ${rows.map(([label, value]) => `<tr><td style="${PF}font-size:13px;font-weight:700;color:#33425C;padding:8px 16px 8px 0;width:90px;vertical-align:top;">${label}</td><td style="${PF}font-size:15px;color:#0B1D3A;padding:8px 0;">${value}</td></tr>`).join('')}
      </table>
      <p style="${PF}font-size:13px;font-weight:700;color:#0E7490;margin:0 0 10px;">Message</p>
      <div style="background:#F1F5F9;border-left:4px solid #0891B2;padding:16px 20px;">
        <p style="${PF}font-size:15px;color:#33425C;margin:0;line-height:1.6;">${esc(message).replace(/\n/g, '<br/>')}</p>
      </div>
      <div style="margin-top:24px;"><a href="mailto:${esc(email)}" style="${PF}display:inline-block;padding:13px 24px;background:#0B1D3A;color:#ffffff;border-radius:8px;font-size:15px;font-weight:700;text-decoration:none;">Reply to ${esc(name)}</a></div>
    </td></tr>
    <tr><td style="background:#0B1D3A;border-radius:0 0 10px 10px;padding:18px 36px;">
      <p style="${PF}font-size:12px;color:#B8C4D6;margin:0;">Sent from ${site}/contact. <a href="${site}/admin" style="color:#B8C4D6;">View in the admin panel</a></p>
    </td></tr>
  </table>
</td></tr></table>
</body></html>`
}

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

function confirmationHtml(firstName: string, messagePreview: string): string {
  const year = new Date().getFullYear()
  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"/>
  <style>@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,700&display=swap');
  body{margin:0;padding:0;background-color:#e8edf4;}</style></head>
<body style="margin:0;padding:0;background-color:#e8edf4;">
  <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background:#e8edf4;padding:36px 16px;"><tr><td align="center">
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="600" style="max-width:600px;width:100%;">
      <tr><td style="border-radius:12px 12px 0 0;overflow:hidden;">
        <div style="background-color:#0A1E3F;background-image:linear-gradient(160deg,rgba(7,25,41,0.93) 0%,rgba(10,34,64,0.88) 45%,rgba(11,92,107,0.82) 100%),url('https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&q=80&fit=crop');background-size:cover;background-position:center;border-radius:12px 12px 0 0;">
          <div style="padding:40px 48px 48px;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin-bottom:44px;"><tr>
              <td><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 310 80" width="186" height="48" style="display:block;"><g transform="translate(34,40) scale(0.44)" fill="none" stroke="white" stroke-linecap="butt"><path d="M 22 -22 A 30 30 0 1 0 22 22" stroke-width="7"/><path d="M 12 -12 A 17 17 0 1 0 12 12" stroke-width="6"/></g><text x="56" y="50" font-family="'Segoe UI',sans-serif" font-size="46" font-weight="800" letter-spacing="-1.8" fill="white">Cy-Sec</text><text x="58" y="68" font-family="'Segoe UI',sans-serif" font-size="11.5" font-weight="400" letter-spacing="0.2" fill="rgba(255,255,255,0.45)">Awareness and Consultancy Ltd</text></svg></td>
              <td align="right"><a href="https://cy-sec.co.uk" style="font-family:'Bricolage Grotesque',system-ui;font-size:11px;color:rgba(255,255,255,0.3);text-decoration:none;">cy-sec.co.uk</a></td>
            </tr></table>
            <h1 style="font-family:'Bricolage Grotesque',system-ui;font-size:38px;font-weight:700;color:#ffffff;margin:0 0 16px;line-height:1.15;letter-spacing:-1.5px;">Thanks for<br/>getting in touch,<br/><span style="color:#0891B2;">${firstName}.</span></h1>
            <p style="font-family:'Bricolage Grotesque',system-ui;font-size:16px;color:rgba(255,255,255,0.7);margin:0;line-height:1.65;">Your message is safe with us. We'll respond within one business day.</p>
          </div>
        </div>
      </td></tr>
      <tr><td style="background:#ffffff;">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%"><tr><td style="padding:40px 48px 0;">
          <p style="font-family:'Bricolage Grotesque',system-ui;font-size:10px;font-weight:600;color:#94a3b8;letter-spacing:2.5px;text-transform:uppercase;margin:0 0 14px;">Your message</p>
          <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%"><tr>
            <td style="background:#f8fafc;border-left:4px solid #0891B2;padding:18px 22px;border-radius:0 8px 8px 0;">
              <p style="font-family:'Bricolage Grotesque',system-ui;font-size:15px;color:#334155;margin:0;line-height:1.7;font-style:italic;">&ldquo;${messagePreview}&rdquo;</p>
            </td>
          </tr></table>
        </td></tr></table>
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%"><tr><td style="padding:36px 48px 44px;"><div style="height:1px;background:#f1f5f9;"></div></td></tr></table>
      </td></tr>
      <tr><td style="background:#0A1E3F;border-radius:0 0 12px 12px;padding:28px 48px;">
        <p style="font-family:'Bricolage Grotesque',system-ui;font-size:11px;color:#94a3b8;margin:0;line-height:1.75;">&copy; ${year} Cy-Sec Awareness and Consultancy Ltd.<br/>This email was sent because you submitted a contact form at cy-sec.co.uk.</p>
      </td></tr>
    </table>
  </td></tr></table>
</body></html>`
}

function adminHtml(name: string, email: string, company: string | null, phone: string | null, interest: string | null, message: string): string {
  const FF = "font-family:'Bricolage Grotesque',system-ui,sans-serif;"
  const rows = [
    ['Name', name],
    ['Email', `<a href="mailto:${email}" style="color:#0891B2;">${email}</a>`],
    company  ? ['Company',  company]  : null,
    phone    ? ['Phone',    phone]    : null,
    interest ? ['Interest', interest] : null,
  ].filter(Boolean) as [string, string][]
  return `<!DOCTYPE html><html><head><meta charset="UTF-8"/></head>
<body style="margin:0;padding:0;background:#e8edf4;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="padding:36px 16px;background:#e8edf4;"><tr><td align="center">
  <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="560" style="max-width:560px;width:100%;">
    <tr><td style="height:5px;background:linear-gradient(90deg,#0B1D3A,#0891B2);border-radius:12px 12px 0 0;"></td></tr>
    <tr><td style="background:#0A1E3F;padding:28px 36px;">
      <p style="${FF}font-size:13px;color:rgba(255,255,255,0.9);font-weight:600;margin:0;">Cy-Sec \u2014 New Contact Form Submission</p>
    </td></tr>
    <tr><td style="background:#ffffff;padding:32px 36px;">
      <p style="${FF}font-size:10px;font-weight:600;color:#94a3b8;letter-spacing:2.5px;text-transform:uppercase;margin:0 0 16px;">Submission details</p>
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin-bottom:24px;">
        ${rows.map(([label, value]) => `<tr><td style="${FF}font-size:13px;font-weight:600;color:#64748b;padding:8px 16px 8px 0;width:90px;vertical-align:top;">${label}</td><td style="${FF}font-size:14px;color:#0f172a;padding:8px 0;">${value}</td></tr>`).join('')}
      </table>
      <p style="${FF}font-size:10px;font-weight:600;color:#94a3b8;letter-spacing:2.5px;text-transform:uppercase;margin:0 0 12px;">Message</p>
      <div style="background:#f8fafc;border-left:4px solid #0891B2;padding:16px 20px;border-radius:0 8px 8px 0;">
        <p style="${FF}font-size:14px;color:#334155;margin:0;line-height:1.7;">${message.replace(/\n/g, '<br/>')}</p>
      </div>
      <div style="margin-top:24px;"><a href="mailto:${email}" style="${FF}display:inline-block;padding:12px 24px;background:linear-gradient(135deg,#0B1D3A,#0891B2);color:#fff;border-radius:8px;font-size:14px;font-weight:600;text-decoration:none;">Reply to ${name}</a></div>
    </td></tr>
    <tr><td style="background:#0A1E3F;border-radius:0 0 12px 12px;padding:20px 36px;">
      <p style="${FF}font-size:11px;color:#94a3b8;margin:0;">Submitted via cy-sec.co.uk/contact \u2014 <a href="https://cy-sec.co.uk/admin" style="color:#64748b;">view in admin panel</a></p>
    </td></tr>
  </table>
</td></tr></table>
</body></html>`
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
    console.error('send-contact-confirmation: unauthorized \u2014 missing or bad x-contact-secret');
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
    const sendEmail = (to: string, subject: string, html: string) =>
      fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ from: provant ? PROVANT_FROM : FROM, to: [to], subject, html }),
      })
    await Promise.all([
      sendEmail(email, `We've received your message, ${firstName}`, provant ? provantConfirmationHtml(firstName, messagePreview) : confirmationHtml(firstName, messagePreview)),
      sendEmail(ADMIN_TO, `New contact form submission - ${name}`, provant ? provantAdminHtml(origin as string, name, email, company||null, phone||null, interest||null, message) : adminHtml(name, email, company||null, phone||null, interest||null, message)),
    ])
    return new Response(JSON.stringify({ success: true }), { headers: { ...CORS, 'Content-Type': 'application/json' } })
  } catch (err) {
    console.error('send-contact-confirmation error:', err)
    return new Response(JSON.stringify({ error: (err as Error).message }), { status: 500, headers: { ...CORS, 'Content-Type': 'application/json' } })
  }
})

