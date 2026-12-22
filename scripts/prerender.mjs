// Runs after the two Vite builds. Writes one HTML file per public page, with
// that page's title, description, canonical, share tags, structured data and
// content already in it, so nothing depends on scripts to be read.
//   dist/index.html, dist/<page>/index.html   the public pages
//   dist/404.html                             served with a 404 status for unknown addresses
//   dist/_shell.html                          the empty app shell, used by /admin only
process.env.NODE_ENV = 'production';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const { render, ROUTES } = await import(pathToFileURL(path.join(root, 'dist-ssr', 'entry-prerender.js')).href);

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
if (!template.includes('<div id="root"></div>')) throw new Error('prerender: app root not found in dist/index.html');
fs.writeFileSync(path.join(dist, '_shell.html'), template);

function page(url) {
  const r = render(url);
  let out = template
    .replace(/<title>[\s\S]*?<\/title>/, r.title)
    .replace('</head>', `${r.head}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${r.html}</div>`);
  if (r.htmlAttrs) out = out.replace(/<html[^>]*>/, `<html ${r.htmlAttrs.replace(/ data-react-helmet="[^"]*"/, '')}>`);
  return { out, r };
}

const seenTitles = new Map();
for (const url of ROUTES) {
  const { out, r } = page(url);
  const title = r.title.replace(/<[^>]+>/g, '');
  const problems = [];
  if (!/<h1[\s>]/.test(r.html)) problems.push('no main heading');
  if (!/name="description"/.test(r.head)) problems.push('no description');
  if (!/rel="canonical"/.test(r.head)) problems.push('no canonical');
  if (seenTitles.has(title)) problems.push(`same title as ${seenTitles.get(title)}`);
  if (problems.length) throw new Error(`prerender: ${url}: ${problems.join(', ')}`);
  seenTitles.set(title, url);
  const file = url === '/' ? path.join(dist, 'index.html') : path.join(dist, url.slice(1), 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, out);
  console.log(`prerendered ${url.padEnd(30)} ${(out.length / 1024).toFixed(0).padStart(4)} kB  ${title}`);
}

const nf = page('/404');
if (!/Page not found/.test(nf.r.title)) throw new Error('prerender: not-found page did not render');
fs.writeFileSync(path.join(dist, '404.html'), nf.out);
console.log('prerendered 404.html');
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
