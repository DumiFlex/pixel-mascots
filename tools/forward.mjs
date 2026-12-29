/* The old address on GitHub Pages, once the website is at the new one: every page there sends you on (site/forward.js), and all
   the other files stay, because pictures and scripts can't be forwarded and older versions of the plugins still show them.
     node tools/forward.mjs FOLDER     in a folder that tools/site.mjs has put together */
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const HOME = 'https://mascots.dumiflex.dev/';

export function forward(page, html, home = HOME) {
  const to = home + (page === 'index.html' ? '' : page),
    /* links shared long ago keep their title and picture */
    head = page === '404.html' ? '<title>Pixel mascots</title>' : [/<title>[^<]*<\/title>/, /<meta (?:name="(?:description|twitter:card)"|property="og:[\w:]+")[^>]*>/g].flatMap(r => html.match(r) || []).join('\n'); // prettier-ignore
  return `<!DOCTYPE html>
<html lang="en" data-to="${home}"><head><meta charset="utf-8">
${head}
<meta name="viewport" content="width=device-width,initial-scale=1">${page === '404.html' ? '' : `<link rel="canonical" href="${to}">`}
<noscript><meta http-equiv="refresh" content="0; url=${page === '404.html' ? home : to}"></noscript>
<link rel="icon" href="/pixel-mascots/site/logo.png"><link rel="stylesheet" href="/pixel-mascots/site/fonts.css"><link rel="stylesheet" href="/pixel-mascots/site/top.css">
<style>p { max-width: 34em; margin: 14px auto 0; } button { margin-top: 10px; padding: 8px 20px 10px; border: 0; background: var(--gold, #f3c969); color: #241a10; font: 28px/1 "Jersey 10", monospace; cursor: pointer; } button:hover { background: #ffe28c; }</style></head>
<body hidden>
<main class="in" style="padding-block: 60px; text-align: center"><img src="/pixel-mascots/site/rollo.svg" alt="" width="128" height="128">
<h1>We have moved</h1>
<p>The mascots live at <b>${new URL(home).host}</b> now. What yours learnt here, and what you made in the workshop, is kept in this browser and can come along.</p>
<p><button type="button" id="take">Take everything along</button></p>
<p><a id="without" href="${home}">Go without it</a></p>
<p id="say" role="status"></p></main>
<script type="module" src="/pixel-mascots/site/forward.js"></script></body></html>
`;
}

export function forwardAll(folder, home) {
  for (const f of readdirSync(folder).filter(f => f.endsWith('.html')))
    writeFileSync(join(folder, f), forward(f, readFileSync(join(folder, f), 'utf8'), home));
  writeFileSync(join(folder, '404.html'), forward('404.html', '', home));
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url))
  forwardAll(resolve(process.argv[2]), process.argv[3]);
