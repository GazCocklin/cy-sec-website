// Provant email layout. One shared set of building blocks for every account,
// purchase, welcome, feedback and contact-form email, so they all look the same.
// Layout approved by Gaz on 20-Dec-2026 (drafts: claude.ai/artifact/NVWayDwZE2sjrqUmiesgRQ).
// No logic and no secrets: only HTML strings.
//
// THIS FILE IS COPIED, byte for byte, into each function folder that sends email
// (and into the website repo). Edit the master copy and re-copy; do not let the
// copies drift. The render test in the fortify-learn repo checks they match.

export const IMG = "https://provant.co.uk/email/";
export const SITE_URL = "https://provant.co.uk";
export const LEARN_SITE_URL = "https://learn.provant.co.uk";
export const PRIVACY_URL = "https://provant.co.uk/privacy-policy";
export const STORE_URL = "https://provant.co.uk/store";
export const ADMIN_URL = "https://provant.co.uk/admin";
export const SUPPORT_EMAIL = "support@provant.co.uk";
export const FROM_LEARN = "Provant Learn <support@provant.co.uk>";
export const FROM_PROVANT = "Provant <info@provant.co.uk>";

// Canon brand.provant, legal_entity (company renamed 22-Dec-2026).
export const LEGAL_LINE = "Provant is a trading name of Provant Security Ltd. Registered in England and Wales, company no. 13176798. Office 1 Izabella House, 24&ndash;26 Regent Place, Birmingham, B1 3NJ. ICO registration ZC127066.";
export const COMPTIA_LINE = "CompTIA, Network+, Security+, CySA+ and related marks are trademarks of CompTIA, Inc. Provant Learn's practice labs, questions and simulations are independently developed; they are not official CompTIA exam content and are not endorsed or sponsored by CompTIA.";

const FT = "font-family:'Red Hat Text',Arial,Helvetica,sans-serif;";
const FD = "font-family:'Red Hat Display',Arial,Helvetica,sans-serif;";
const T = 'role="presentation" cellpadding="0" cellspacing="0" border="0"';
const RULE = "border-top:1px solid #C5D0DE;";

export const esc = (v: unknown): string =>
  String(v ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const money = (gbp: number): string => `&pound;${gbp.toFixed(2)}`;

export const a = (href: string, text: string): string =>
  `<a href="${href}" style="color:#0E7490;text-decoration:underline;">${text}</a>`;

export const supportLink = (): string => a(`mailto:${SUPPORT_EMAIL}`, SUPPORT_EMAIL);

export const sectionHead = (text: string): string =>
  `<table ${T} width="100%"><tr><td style="border-top:2px solid #0B1D3A;padding:14px 0 12px;${FD}font-size:20px;line-height:1.2;font-weight:800;color:#0B1D3A;">${text}</td></tr></table>`;

// One line item, with an optional amount on the right.
export const itemRow = (name: string, amountHtml?: string): string =>
  `<table ${T} width="100%" style="margin:0 0 14px;"><tr><td style="padding:10px 0;${RULE}${FT}font-size:17px;line-height:1.4;font-weight:700;color:#0B1D3A;">${name}</td>` +
  (amountHtml ? `<td align="right" style="padding:10px 0;${RULE}${FD}font-size:22px;line-height:1.2;font-weight:900;color:#0B1D3A;white-space:nowrap;">${amountHtml}</td>` : "") +
  `</tr></table>`;

export const ticks = (lines: string[]): string =>
  `<table ${T} width="100%" style="margin:0 0 28px;">` +
  lines.map((l) => `<tr><td width="26" valign="top" style="padding:5px 0;"><img src="${IMG}tick-teal.png" width="15" height="16" alt="" style="display:block;margin-top:3px;"/></td><td style="padding:5px 0;${FT}font-size:16px;line-height:1.5;color:#33425C;">${l}</td></tr>`).join("") +
  `</table>`;

// Label and value rows. Values are HTML: escape anything a person typed.
export const kv = (rows: [string, string][]): string =>
  `<table ${T} width="100%" style="margin:0 0 24px;">` +
  rows.map(([k, v]) => `<tr><td width="130" valign="top" style="padding:10px 16px 10px 0;${RULE}${FT}font-size:14px;line-height:1.5;font-weight:700;color:#0B1D3A;">${k}</td><td valign="top" style="padding:10px 0;${RULE}${FT}font-size:16px;line-height:1.5;color:#33425C;">${v}</td></tr>`).join("") +
  `</table>`;

export const bigAmount = (html: string): string =>
  `<span style="${FD}font-size:22px;font-weight:900;color:#0B1D3A;">${html}</span>`;

export const steps = (items: string[]): string =>
  `<table ${T} width="100%" style="margin:0 0 24px;">` +
  items.map((s, i) => `<tr><td width="34" valign="top" style="padding:9px 0;${RULE}${FD}font-size:20px;line-height:1.2;font-weight:900;color:#0B1D3A;">${i + 1}</td><td style="padding:9px 0;${RULE}${FT}font-size:16px;line-height:1.5;color:#33425C;">${s}</td></tr>`).join("") +
  `</table>`;

export const strong = (text: string): string => `<strong style="color:#0B1D3A;">${text}</strong>`;

export const button = (href: string, label: string): string =>
  `<table ${T} style="margin:8px 0 24px;"><tr><td bgcolor="#0B1D3A" style="background:#0B1D3A;border-radius:8px;"><a href="${href}" style="display:inline-block;padding:17px 26px;${FT}font-size:16px;line-height:1;font-weight:700;color:#FFFFFF;text-decoration:none;">${label}</a></td></tr></table>`;

// Body paragraph, 16px. gap is the space underneath in px.
export const p = (html: string, gap: 16 | 24 | 28 = 16): string =>
  `<p style="margin:0 0 ${gap}px;${FT}font-size:16px;line-height:1.5;color:#33425C;">${html}</p>`;

// Small paragraph, 14px.
export const small = (html: string, gap: 16 | 24 = 24): string =>
  `<p style="margin:0 0 ${gap}px;${FT}font-size:14px;line-height:1.5;color:#33425C;">${html}</p>`;

// "If the button does not work" plus the raw link.
export const linkFallback = (url: string): string =>
  `<p style="margin:0 0 6px;${FT}font-size:14px;line-height:1.5;color:#33425C;">If the button does not work, copy this link into your browser:</p>` +
  `<p style="margin:0 0 24px;${FT}font-size:14px;line-height:1.5;color:#0E7490;word-break:break-all;">${url}</p>`;

// Ruled-off note at the bottom of the body.
export const note = (html: string): string =>
  `<table ${T} width="100%"><tr><td style="border-top:1px solid #C5D0DE;padding:16px 0 8px;"><p style="margin:0 0 8px;${FT}font-size:14px;line-height:1.5;color:#33425C;">${html}</p></td></tr></table>`;

// The sender's own words, quoted back. Pass escaped text.
export const quote = (text: string): string =>
  `<table ${T} width="100%" style="margin:0 0 28px;"><tr><td style="border-left:2px solid #0B1D3A;padding:4px 0 4px 16px;${FT}font-size:16px;line-height:1.5;color:#33425C;">&ldquo;${text}&rdquo;</td></tr></table>`;

export const features = (items: [string, string][]): string =>
  `<table ${T} width="100%" style="margin:0 0 24px;">` +
  items.map(([t, d]) => `<tr><td style="padding:12px 0;${RULE}"><p style="margin:0 0 4px;${FT}font-size:16px;line-height:1.4;font-weight:700;color:#0B1D3A;">${t}</p><p style="margin:0;${FT}font-size:16px;line-height:1.5;color:#33425C;">${d}</p></td></tr>`).join("") +
  `</table>`;

// A certification name with its exam code and the lab titles under it.
export const labGroup = (cert: string, code: string, titles: string[]): string =>
  `<table ${T} width="100%" style="margin:0 0 18px;"><tr><td style="padding:6px 0 8px;${FT}font-size:15px;line-height:1.4;font-weight:700;color:#0B1D3A;">${cert} <span style="font-weight:400;color:#33425C;">${code}</span></td></tr>` +
  titles.map((t) => `<tr><td style="padding:8px 0;${RULE}${FT}font-size:16px;line-height:1.45;color:#33425C;">${t}</td></tr>`).join("") +
  `</table>`;

export const bigCode = (code: string): string =>
  `<p style="margin:4px 0 28px;${FD}font-size:40px;line-height:1;font-weight:900;letter-spacing:0.12em;color:#0B1D3A;">${code}</p>`;

export interface ShellOptions {
  title: string;            // <title>, plain text
  preheader: string;        // inbox preview line, plain text
  logo?: "learn" | "provant";
  headline: string;         // HTML
  sub: string;              // HTML
  hero?: { file: string; alt: string };
  body: string;             // HTML built from the blocks above
  // learn: legal line, CompTIA line, links. contact: legal line, why-you-got-this, links.
  // internal: owner-only notice, nothing else.
  footer?: "learn" | "contact" | "internal";
  footerNote?: string;      // extra "You received this because" line, learn footer only
}

export function shell(o: ShellOptions): string {
  const logo = o.logo === "provant"
    ? `<img src="${IMG}provant-white.png" width="106" height="27" alt="Provant" style="display:block;border:0;"/>`
    : `<img src="${IMG}provant-learn-white.png" width="169" height="27" alt="Provant Learn" style="display:block;border:0;"/>`;
  const hero = o.hero
    ? `<img src="${IMG}${o.hero.file}" width="520" alt="${o.hero.alt}" style="display:block;width:100%;max-width:520px;height:auto;margin:30px 0 0;border:1px solid #2B3D5C;border-bottom:0;border-radius:10px 10px 0 0;"/>`
    : "";
  const fine = (html: string, gap = 10) => `<p style="margin:0 0 ${gap}px;${FT}font-size:12px;line-height:1.5;color:#33425C;">${html}</p>`;
  const kind = o.footer ?? "learn";
  let foot: string;
  if (kind === "internal") {
    foot = fine("Internal notification. Sent to the owner only.", 0);
  } else if (kind === "contact") {
    foot = fine(LEGAL_LINE) + fine("You received this because you sent a message through the contact form on our website.") +
      fine(`${a(PRIVACY_URL, "Privacy policy")} &middot; ${a(SITE_URL, "provant.co.uk")}`, 0);
  } else {
    foot = fine(LEGAL_LINE) + fine(COMPTIA_LINE) + (o.footerNote ? fine(o.footerNote) : "") +
      fine(`${a(PRIVACY_URL, "Privacy policy")} &middot; ${a(LEARN_SITE_URL, "learn.provant.co.uk")}`, 0);
  }
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1.0"/>
<meta name="color-scheme" content="light only"/><title>${o.title}</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Red+Hat+Display:wght@800;900&family=Red+Hat+Text:wght@400;500;700&display=swap"/>
<style>body{margin:0;padding:0;background:#F1F5F9;}@media only screen and (max-width:620px){.wrap{width:100%!important;}.px{padding-left:24px!important;padding-right:24px!important;}.hl{font-size:30px!important;}.hd{background-size:430px auto!important;}}</style></head>
<body style="margin:0;padding:0;background:#F1F5F9;">
<div style="display:none;max-height:0;overflow:hidden;mso-hide:all;">${o.preheader}</div>
<table ${T} width="100%" style="background:#F1F5F9;"><tr><td align="center" style="padding:32px 12px;">
<table class="wrap" ${T} width="600" style="width:600px;max-width:600px;">
<tr><td class="px hd" bgcolor="#0B1D3A" background="${IMG}tick-field.png" style="background-color:#0B1D3A;background-image:url(${IMG}tick-field.png);background-repeat:no-repeat;background-position:right top;background-size:600px auto;padding:32px 40px ${o.hero ? "0" : "40px"};">
${logo}
<h1 class="hl" style="margin:44px 0 12px;${FD}font-size:38px;line-height:1.05;font-weight:900;letter-spacing:-0.025em;color:#FFFFFF;">${o.headline}</h1>
<p style="margin:0;${FT}font-size:17px;line-height:1.5;color:#C9D3E2;">${o.sub}</p>${hero}
</td></tr>
<tr><td class="px" bgcolor="#FFFFFF" style="background:#FFFFFF;padding:36px 40px 16px;">${o.body}</td></tr>
<tr><td class="px" style="padding:28px 40px 8px;">
<img src="${IMG}provant-navy.png" width="94" height="24" alt="Provant" style="display:block;border:0;margin:0 0 8px;"/>
<p style="margin:0 0 18px;${FT}font-size:14px;line-height:1.5;color:#0B1D3A;font-weight:700;">Security you can prove.</p>
${foot}
</td></tr>
</table></td></tr></table></body></html>`;
}

// One place that talks to Resend, so every function reports failures the same way.
export async function sendViaResend(apiKey: string, m: { from: string; to: string; subject: string; html: string; replyTo?: string }): Promise<boolean> {
  if (!apiKey) { console.error("Resend: no API key set, email not sent:", m.subject); return false; }
  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { "Authorization": `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: m.from, to: [m.to], subject: m.subject, html: m.html, ...(m.replyTo ? { reply_to: m.replyTo } : {}) }),
    });
    if (!r.ok) console.error(`Resend ${r.status} for "${m.subject}": ${(await r.text()).slice(0, 300)}`);
    return r.ok;
  } catch (err) {
    console.error("Resend error:", err);
    return false;
  }
}
