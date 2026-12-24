import { button, kv, quote, sectionHead, shell, steps } from './provant-email.ts'

// Email templates for send-contact-confirmation. No logic and no secrets: only HTML.
// Split out of index.ts on 21-Dec-2026 so the handler stays short.
export const esc = (v: string) => v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// Provant versions, on the shared layout in ./provant-email.ts (approved by Gaz 20-Dec-2026,
// built in 23-Dec-2026). ./provant-email.ts is a copy of the master in the fortify-learn
// repo (supabase/functions/_shared/provant-email.ts); keep the two the same.
// A short reference for an enquiry, taken from its saved id, so the website, both emails
// and the admin all show the same one without a new column. Mirrors enquiryRef in
// src/provant/ProvantContactPage.jsx and src/components/admin/contact/EmailStatus.jsx.
export const enquiryRef = (id: string): string => `PV-${id.replace(/-/g, '').slice(0, 8).toUpperCase()}`

// The names the form shows for each topic value (src/provant/ProvantContactPage.jsx, INTERESTS).
const TOPICS: Record<string, string> = {
  vciso: 'Virtual CISO', assessment: 'Assessment', dora: 'DORA readiness', nis2: 'NIS2 readiness',
  training: 'Training', fortifyone: 'Provant GRC', fortifylearn: 'Provant Learn', other: 'General enquiry',
}
// The form saves "Regarding: <course or assessment>" as the first line of the message.
// Split it back out so the email can show it as its own field.
function splitMessage(message: string): { about: string; text: string } {
  const m = /^Regarding: ([^\n]+)(?:\n\n([\s\S]*))?$/.exec(message)
  return m ? { about: m[1].trim(), text: (m[2] || '').trim() } : { about: '', text: message.trim() }
}
// Typed text, made safe and with its line breaks kept.
const lines = (v: string) => esc(v).replace(/\r?\n/g, '<br/>')

// 24-Dec-2026: the confirmation carries the whole message (it used to stop at 200
// characters), the enquiry's details as separate fields, a reference, and what happens next.
export function provantConfirmationHtml(o: { firstName: string; ref: string; company: string | null; interest: string | null; message: string }): string {
  const { about, text } = splitMessage(o.message)
  const topic = o.interest ? TOPICS[o.interest] || '' : ''
  const rows: [string, string][] = [['Reference', esc(o.ref)]]
  if (topic || about) rows.push(['About', esc([topic, about].filter(Boolean).join(': '))])
  if (o.company) rows.push(['Organisation', esc(o.company)])
  return shell({
    title: "We've received your message",
    preheader: `We'll reply within one business day. Reference ${esc(o.ref)}.`,
    logo: 'provant',
    headline: `Thanks for getting in touch, ${esc(o.firstName)}.`,
    sub: "We have your enquiry and will reply within one business day.",
    footer: 'contact',
    body: sectionHead('Your enquiry') + kv(rows)
      + (text ? sectionHead('Your message') + quote(lines(text)) : '')
      + sectionHead('What happens next')
      + steps([
        'We read what you have sent and reply within one business day.',
        'If a call would help, we will suggest a time to talk through your priorities and timescales.',
        'Anything to add before then? Reply to this email and it reaches us.',
      ]),
  })
}

export function provantAdminHtml(name: string, email: string, company: string | null, phone: string | null, interest: string | null, message: string, ref = ''): string {
  const rows: [string, string][] = []
  if (ref) rows.push(['Reference', esc(ref)])
  rows.push(['Name', esc(name)], ['Email', esc(email)])
  if (company) rows.push(['Company', esc(company)])
  if (phone) rows.push(['Phone', esc(phone)])
  if (interest) rows.push(['Interest', esc(TOPICS[interest] || interest)])
  rows.push(['Message', lines(message)])
  return shell({
    title: 'New contact form message',
    preheader: esc(name),
    logo: 'provant',
    headline: 'New contact form message.',
    sub: 'Sent from the website contact form.',
    footer: 'internal',
    body: kv(rows) + button(`mailto:${encodeURIComponent(email).replace(/%40/g, '@')}`, `Reply to ${esc(name)}`),
  })
}

// Cy-Sec versions, kept for a call that does not come from a Provant address. Pass escaped text.
export function confirmationHtml(firstName: string, messagePreview: string): string {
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

export function adminHtml(name: string, email: string, company: string | null, phone: string | null, interest: string | null, message: string): string {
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
