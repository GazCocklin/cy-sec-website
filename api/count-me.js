// api/count-me.js
// Marks a device as the team's own, so its visits are left out of every count.
//
//   GET  /api/count-me   says whether this device is counted, with one button to change it
//   POST /api/count-me   sets or clears the mark, then shows the page again
//
// The mark is a cookie, pv_internal=1, on provant.co.uk and every address under it
// (learn. and admin. included). It is set here, by the server, because Safari removes a
// cookie set by a page's own script after seven days. index.html reads it before any
// measurement tag loads; Provant Learn reads it before counting an arrival.
//
// The change is a POST from this page only, so a link or an image on another site cannot
// switch a visitor's counting off. Nothing is stored anywhere but the cookie.

const COOKIE = 'pv_internal';
const TWO_YEARS = 60 * 60 * 24 * 365 * 2;

const isMarked = (req) => /(?:^|;\s*)pv_internal=1(?:;|$)/.test(req.headers.cookie || '');

function cookieLine(host, on) {
  const parts = [`${COOKIE}=${on ? '1' : ''}`, 'Path=/', `Max-Age=${on ? TWO_YEARS : 0}`, 'Secure', 'SameSite=Lax'];
  // Shared with learn. and admin. on the live domain; host-only anywhere else (previews).
  if (/(^|\.)provant\.co\.uk$/.test(host)) parts.push('Domain=provant.co.uk');
  return parts.join('; ');
}

function page(marked) {
  const state = marked ? 'This device is not counted.' : 'This device is counted as a visitor.';
  const detail = marked
    ? 'Visits from this browser are left out of the website and Provant Learn figures. Each browser and each device has its own mark.'
    : 'Press the button on every phone, laptop and browser you use for Provant, so your own visits stay out of the figures.';
  const verb = marked ? 'Count this device again' : 'Stop counting this device';
  return `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Visit counting on this device | Provant</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Red+Hat+Display:wght@800;900&amp;family=Red+Hat+Text:wght@400;500;700&amp;display=swap">
<style>
  *, *::before, *::after { box-sizing: border-box; }
  html, body { margin: 0; min-height: 100%; }
  body { background: #0B1D3A; color: #fff; font: 400 17px/1.5 'Red Hat Text', system-ui, sans-serif; display: flex; }
  main { margin: auto; width: min(100% - 48px, 560px); padding: 56px 0; }
  .mark { font: 800 13px/1 'Red Hat Display', system-ui, sans-serif; letter-spacing: 0.14em; text-transform: uppercase; color: #35C3DE; }
  h1 { font: 900 clamp(34px, 8vw, 52px)/1.04 'Red Hat Display', system-ui, sans-serif; letter-spacing: -0.03em; margin: 18px 0 16px; }
  p { margin: 0 0 28px; color: #C6D0E0; max-width: 46ch; }
  button { font: 700 17px/1 'Red Hat Text', system-ui, sans-serif; color: #0B1D3A; background: #35C3DE; border: 0; padding: 17px 24px; cursor: pointer; }
  button:hover, button:focus-visible { background: #fff; }
  button:focus-visible, a:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }
  nav { margin-top: 40px; padding-top: 18px; border-top: 1px solid #2B3D5C; display: flex; gap: 24px; flex-wrap: wrap; font-size: 15px; }
  a { color: #fff; text-underline-offset: 3px; }
</style>
</head>
<body>
<main>
  <div class="mark">Provant, team devices</div>
  <h1>${state}</h1>
  <p>${detail}</p>
  <form method="post" action="/api/count-me">
    <input type="hidden" name="mark" value="${marked ? 'off' : 'on'}">
    <button type="submit">${verb}</button>
  </form>
  <nav aria-label="Go to">
    <a href="https://admin.provant.co.uk">Provant Admin</a>
    <a href="/">provant.co.uk</a>
  </nav>
</main>
</body>
</html>`;
}

export default async function handler(req, res) {
  const host = String(req.headers['x-forwarded-host'] || req.headers.host || '').split(':')[0].toLowerCase();
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');

  if (req.method === 'POST') {
    // Only this page may change the mark. A browser says where a form was sent from.
    const origin = String(req.headers.origin || '');
    const fetchSite = String(req.headers['sec-fetch-site'] || '');
    let sameOrigin = false;
    try { sameOrigin = !!origin && new URL(origin).hostname.toLowerCase() === host; } catch { sameOrigin = false; }
    if (!sameOrigin || (fetchSite && fetchSite !== 'same-origin')) {
      res.status(403).setHeader('Content-Type', 'text/plain; charset=utf-8');
      return res.send('This change can only be made from the page itself.');
    }
    const body = typeof req.body === 'string' ? Object.fromEntries(new URLSearchParams(req.body)) : (req.body || {});
    const on = body.mark === 'on';
    res.setHeader('Set-Cookie', cookieLine(host, on));
    res.setHeader('Location', '/api/count-me');
    return res.status(303).end();
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, POST');
    return res.status(405).end();
  }

  res.status(200).setHeader('Content-Type', 'text/html; charset=utf-8');
  return res.send(page(isMarked(req)));
}
