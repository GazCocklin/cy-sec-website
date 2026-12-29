import React from 'react';
import { Helmet } from 'react-helmet';

// One head block for every public page: title, description, canonical address,
// share tags and structured data. Pre-rendered into each page's HTML at build
// time (scripts/prerender.mjs), and kept in step by react-helmet in the browser.
export const SITE = 'https://provant.co.uk';
export const SHARE_IMAGE = `${SITE}/provant/share.png`;

export const ORG = {
  '@type': 'Organization',
  '@id': `${SITE}/#organization`,
  name: 'Provant',
  legalName: 'Provant Security Ltd',
  url: `${SITE}/`,
  logo: { '@type': 'ImageObject', url: `${SITE}/provant/provant-logo.svg` },
  email: 'support@provant.co.uk',
  slogan: 'Security you can prove.',
  sameAs: [
    'https://www.linkedin.com/company/provant-security/',
    'https://www.facebook.com/ProvantSecurity',
    'https://www.youtube.com/@provantsecurity',
  ],
};

// preloadImage: the page's first large picture, fetched early so it is not left waiting behind the scripts.
export default function Seo({ title, description, path, type = 'website', shareTitle, noindex = false, jsonLd = [], preloadImage }) {
  const url = `${SITE}${path === '/' ? '/' : path}`;
  const blocks = (Array.isArray(jsonLd) ? jsonLd : [jsonLd]).filter(Boolean);
  return (
    <Helmet>
      <html lang="en-GB" />
      <title>{title}</title>
      <meta name="description" content={description} />
      {noindex ? <meta name="robots" content="noindex" /> : <link rel="canonical" href={url} />}
      {preloadImage && <link rel="preload" as="image" href={preloadImage} fetchpriority="high" />}
      <meta property="og:site_name" content="Provant" />
      <meta property="og:locale" content="en_GB" />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={shareTitle || title} />
      <meta property="og:description" content={description} />
      {!noindex && <meta property="og:url" content={url} />}
      <meta property="og:image" content={SHARE_IMAGE} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content="Provant. Security you can prove." />
      <meta name="twitter:card" content="summary_large_image" />
      {blocks.map((b, i) => (
        <script key={i} type="application/ld+json">{JSON.stringify({ '@context': 'https://schema.org', ...b })}</script>
      ))}
    </Helmet>
  );
}
