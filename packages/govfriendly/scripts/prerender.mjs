// Build-time pre-rendering for the SPA.
//
// Why: <Seo> uses useEffect to inject <title>/meta/canonical/JSON-LD at
// runtime. Crawlers that don't execute JS see an empty shell. SSR via
// renderToString won't run useEffect either — so we render the production
// build in real headless Chrome (where useEffect runs), then snapshot the
// HTML per route. Zero changes to <Seo>, App, or any page.
//
// Flow:
//   1. Read dist/index.html into memory as the SPA shell (used as the
//      fallback while we're crawling, before we overwrite it for /).
//   2. Start an inline HTTP server over dist/, falling back to that shell
//      for any HTML request that doesn't match a real file. Mirrors what
//      Cloudflare's _redirects does in production.
//   3. Parse routes from src/App.tsx (same source the sitemap script uses).
//   4. For each route, launch headless Chrome, navigate, wait for
//      networkidle0 + a small grace for the lazy chunk + <Seo> useEffect,
//      snapshot the document HTML.
//   5. Write each snapshot to dist/<route>/index.html. Persist the original
//      empty shell as dist/spa-shell.html (referenced by _redirects so
//      truly-unknown routes don't accidentally hydrate against the
//      prerendered Home).
//
// Runs after vite build + sitemap + pagefind, as the final build step.

import { fileURLToPath } from 'node:url';
import { createServer } from 'node:http';
import path from 'node:path';
import fs from 'node:fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const APP_FILE = path.join(ROOT, 'src', 'App.tsx');

// --- Discover routes from App.tsx (same parser as generate-sitemap.mjs) ---
const appSrc = fs.readFileSync(APP_FILE, 'utf8');
const routes = [];
for (const m of appSrc.matchAll(/<Route\s+path=["']([^"']+)["']/g)) {
  const p = m[1];
  if (p === '*' || p.includes(':')) continue;
  routes.push(p);
}
routes.sort();
console.log(`[prerender] discovered ${routes.length} routes:`, routes.join(', '));

// --- Snapshot the original empty SPA shell BEFORE we touch dist/ ---
const SHELL_PATH = path.join(DIST, 'index.html');
const shellHtml = fs.readFileSync(SHELL_PATH, 'utf8');
// Persist as 404.html so Cloudflare Pages serves it for unknown routes with a
// real 404 status. React Router then renders <NotFound /> for the actual URL.
// This avoids the soft-404 a `/* /index.html 200` rewrite would produce.
fs.writeFileSync(path.join(DIST, '404.html'), shellHtml);

// Detect the Vite base path from the shell's first asset reference. Cloudflare
// prod sets CF_PAGES=1 so base = "/"; the GH Pages fallback build uses
// "/syscom-web/govfriendly/". Either way, all asset/route URLs in the shell
// (and at runtime via BrowserRouter `basename={import.meta.env.BASE_URL}`)
// are prefixed with this — Puppeteer must navigate through it.
const baseMatch = shellHtml.match(/(?:src|href)="(\/[^"]*?)assets\//);
const BASE = baseMatch ? baseMatch[1] : '/';
console.log(`[prerender] detected base path: ${BASE}`);

// --- Inline static server that mirrors the SPA fallback semantics ---
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js':   'application/javascript; charset=utf-8',
  '.css':  'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg':  'image/svg+xml',
  '.png':  'image/png',
  '.webp': 'image/webp',
  '.woff2':'font/woff2',
  '.ico':  'image/x-icon',
  '.xml':  'application/xml; charset=utf-8',
  '.txt':  'text/plain; charset=utf-8',
};
const server = createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  let decoded = decodeURIComponent(url.pathname);
  // Strip the base path prefix so file lookups in dist/ work for both
  // base="/" (Cloudflare) and base="/syscom-web/govfriendly/" (GH Pages).
  if (BASE !== '/' && decoded.startsWith(BASE)) decoded = '/' + decoded.slice(BASE.length);
  else if (BASE !== '/' && decoded + '/' === BASE) decoded = '/';
  const tryPaths = [
    path.join(DIST, decoded),
    path.join(DIST, decoded, 'index.html'),
  ];
  for (const p of tryPaths) {
    if (fs.existsSync(p) && fs.statSync(p).isFile()) {
      const ext = path.extname(p);
      res.setHeader('Content-Type', MIME[ext] || 'application/octet-stream');
      res.end(fs.readFileSync(p));
      return;
    }
  }
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.end(shellHtml);
});
const PORT = 4197;
await new Promise((r) => server.listen(PORT, '127.0.0.1', r));

// --- Headless Chrome crawl ---
const { default: puppeteer } = await import('puppeteer');
const browser = await puppeteer.launch({
  // 'shell' is the legacy headless implementation — more reliable on Windows
  // dev machines where the new headless mode has spurious "already running"
  // launch failures. CI on Linux works either way.
  headless: 'shell',
  args: ['--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage'],
});

let warnings = 0;
const trailingSlashRedirects = [];   // old /about/ addresses (already in search results) -> /about
try {
  for (const route of routes) {
    // Navigate through the base path so BrowserRouter (basename=BASE) matches.
    const navPath = BASE === '/' ? route : (BASE.replace(/\/$/, '') + route);
    const url = `http://127.0.0.1:${PORT}${navPath}`;
    const page = await browser.newPage();
    page.on('pageerror', (err) => { console.warn(`[prerender] pageerror on ${route}:`, err.message); warnings++; });
    try {
      await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 });
      // Hard wait: React must have rendered into #root AND <Seo>'s useEffect
      // must have committed (canonical href reflects this route). networkidle0
      // alone fires before useEffect runs in some scenarios, leaving the
      // snapshot as the empty shell.
      await page.waitForFunction(
        (expectedPath) => {
          const root = document.getElementById('root');
          if (!root || root.childElementCount === 0) return false;
          const canonical = document.querySelector('link[rel="canonical"]');
          if (!canonical) return false;
          // canonical should end with this route's path
          const href = canonical.getAttribute('href') || '';
          const want = expectedPath === '/' ? '/' : expectedPath;
          return href.endsWith(want) || href.endsWith(want + '/');
        },
        { timeout: 15000 },
        route
      );
      // Brief settle for any remaining effects (LinkedIn icon, etc.)
      await new Promise((r) => setTimeout(r, 200));
      const title = await page.title();
      // Identify the route-specific lazy chunks loaded during render. Without
      // this, React 18 hydrateRoot + lazy races against chunk fetch and
      // intermittently bails on the prerendered tree -> Suspense fallback
      // briefly shows -> footer shifts -> CLS regression. Adding
      // <link rel="modulepreload"> for those chunks makes the browser fetch
      // them in parallel with the main bundle, so they're resolved by the
      // time hydration tries to use them.
      const lazyChunks = await page.evaluate(() =>
        performance.getEntriesByType('resource')
          .filter((e) => e.initiatorType === 'script' && /\/assets\/[A-Za-z0-9_-]+-[A-Za-z0-9_-]+\.js$/.test(new URL(e.name).pathname))
          .map((e) => new URL(e.name).pathname)
      );
      // Keep adjacent text nodes apart the way React's own server renderer does (<!-- -->). Serialized HTML
      // merges "© " + "2026" + " SYSCOM, Inc." into one text node; hydrateRoot then finds text that doesn't
      // match and throws React errors #418/#423 on every page, re-rendering the whole tree in the browser
      // (site audit, 2026-11-03: console errors on all pages).
      await page.evaluate(() => {
        const root = document.getElementById('root');
        if (!root) return;
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        const before = [];
        for (let n = walker.nextNode(); n; n = walker.nextNode()) {
          if (n.nextSibling && n.nextSibling.nodeType === Node.TEXT_NODE) before.push(n);
        }
        for (const n of before) n.parentNode.insertBefore(document.createComment(' '), n.nextSibling);
      });
      // Mark the <Suspense> boundary in App.tsx (the only child of <main>) the way React's server renderer does:
      // <!--$--> ... <!--/$-->. A browser snapshot has no such markers, so hydrateRoot looked for the boundary,
      // found the page's first <div> instead and threw #418 four times then #423 on every page, throwing away the
      // prerendered HTML and drawing everything again (checked 2026-12-03 on the Cloudflare preview: with the
      // markers, no errors on /, /about, /products, /products/anysource-migrator, /contact, /careers,
      // /platforms/tungsten-capture). Keep in step with App.tsx: if <main> stops wrapping exactly one
      // <Suspense>, change this.
      const marked = await page.evaluate(() => {
        const main = document.getElementById('main-content');
        if (!main) return false;
        main.insertBefore(document.createComment('$'), main.firstChild);
        main.appendChild(document.createComment('/$'));
        return true;
      });
      if (!marked) { console.warn(`[prerender] no #main-content on ${route}: Suspense markers not added`); warnings++; }
      let html = '<!doctype html>\n' + await page.evaluate(() => document.documentElement.outerHTML);
      if (lazyChunks.length) {
        const existingPreloads = new Set([...html.matchAll(/rel="modulepreload"[^>]*href="([^"]+)"/g)].map((m) => m[1]));
        const newPreloads = lazyChunks.filter((c) => !existingPreloads.has(c) && !html.includes(`src="${c}"`));
        if (newPreloads.length) {
          const tags = newPreloads.map((c) => `<link rel="modulepreload" crossorigin href="${c}">`).join('\n    ');
          html = html.replace('</head>', `    ${tags}\n  </head>`);
        }
      }
      // Output path: "/" -> dist/index.html; "/about" -> dist/about.html; "/platforms/ibm-baw" ->
      // dist/platforms/ibm-baw.html. One file per route (not <route>/index.html) so Cloudflare Pages serves
      // /about itself instead of 308-redirecting it to /about/, the address the canonical tags, the sitemap
      // and every internal link don't use (site audit, 2026-11-03).
      const outFile = route === '/' ? path.join(DIST, 'index.html') : path.join(DIST, route.replace(/^\//, '') + '.html');
      fs.mkdirSync(path.dirname(outFile), { recursive: true });
      fs.writeFileSync(outFile, html);
      if (route !== '/') trailingSlashRedirects.push(`${route}/ ${route} 301`);
      const titleStr = title.length > 60 ? title.slice(0, 57) + '…' : title;
      console.log(`[prerender]   ${route.padEnd(40)} -> ${titleStr}`);
    } catch (e) {
      console.error(`[prerender] FAILED on ${route}:`, e.message);
      warnings++;
    } finally {
      await page.close();
    }
  }
} finally {
  await browser.close();
  server.close();
}

// Search engines indexed the /about/ form while pages were <route>/index.html; send it to the one address.
if (trailingSlashRedirects.length) {
  const redirectsPath = path.join(DIST, '_redirects');
  const existing = fs.existsSync(redirectsPath) ? fs.readFileSync(redirectsPath, 'utf8') : '';
  fs.writeFileSync(redirectsPath, existing.replace(/\s*$/, '\n') +
    '\n# Generated by scripts/prerender.mjs: trailing-slash addresses -> the canonical one.\n' +
    trailingSlashRedirects.join('\n') + '\n');
  console.log(`[prerender] wrote ${trailingSlashRedirects.length} trailing-slash redirects to _redirects`);
}

console.log(`[prerender] done. ${routes.length} routes, ${warnings} warnings.`);
if (warnings > 0) process.exit(1);
