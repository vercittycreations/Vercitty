// Runs after `vite build`: writes one finished HTML file per route, so crawlers, link previews and first paint don't wait for JavaScript
import { readFile, rm, writeFile } from 'node:fs/promises';

const server = new URL('../node_modules/.cache/ssr/', import.meta.url);
const dist = new URL('../dist/', import.meta.url);
const { pages, render, renderHead } = await import(new URL('entry-server.js', server));
const template = await readFile(new URL('index.html', dist), 'utf8');

for (const marker of ['<!--app-head-->', '<div id="root"></div>']) {
  if (template.split(marker).length !== 2) throw new Error(`index.html must contain ${marker} exactly once`);
}

const files = [...Object.keys(pages).map((path) => [path, path === '/' ? 'index.html' : `${path.slice(1)}.html`]), ['/404', '404.html']];
for (const [path, file] of files) {
  const body = await render(path);
  if (!body.includes('<h1')) throw new Error(`${path} rendered without a heading`);
  const html = template.replace('<!--app-head-->', () => renderHead(path)).replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
  await writeFile(new URL(file, dist), html);
}

const sitemap = await readFile(new URL('sitemap.xml', dist), 'utf8');
const missing = Object.keys(pages).filter((path) => !sitemap.includes(`<loc>https://vercittycreations.in${path}</loc>`));
if (missing.length) throw new Error(`Missing from public/sitemap.xml: ${missing.join(', ')}`);

await rm(server, { recursive: true });
console.log(`Prerendered ${files.length} pages`);
