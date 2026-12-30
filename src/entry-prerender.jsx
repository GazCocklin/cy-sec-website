// Build-time renderer: turns one public address into HTML plus its head tags.
// Used only by scripts/prerender.mjs; never shipped to the browser.
import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { Helmet } from 'react-helmet';
import { AppShell } from '@/App';
import { CERTS } from '@/lib/catalogue';

export const ROUTES = [
  '/', '/consultancy', '/consultancy/ai', '/learn', '/grc', '/store', '/training', '/contact',
  '/what-is-a-comptia-pbq', '/shaping-2027', '/privacy-policy', '/terms-of-service', '/login', '/login/learn', '/login/grc',
  ...CERTS.map((c) => c.landingPage),
];

export function render(url) {
  const html = renderToString(
    <StaticRouter location={url}>
      <AppShell />
    </StaticRouter>,
  );
  const h = Helmet.renderStatic();
  return {
    html,
    title: h.title.toString(),
    head: [h.meta.toString(), h.link.toString(), h.script.toString()].filter(Boolean).join('\n'),
    htmlAttrs: h.htmlAttributes.toString(),
  };
}
