#!/usr/bin/env node
/* ==========================================================================
   ESS — layout sync

     node tools/sync-layout.mjs          rewrite every page
     node tools/sync-layout.mjs --check  fail if any page is out of date

   Replaces the <header> and <footer> of every *.html in the site root with
   the generated header (tools/nav-config.mjs) and the shared footer partial
   (tools/partials/footer.html), and makes sure js/router.js and Home's
   motion files are loaded.

   Pages keep their own <main>, <title>, meta and body classes — only the
   shared chrome is rewritten, plus the ?v= stamp on the favicon hrefs.
   ========================================================================== */

import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { dirname, join, basename } from 'node:path';

import { renderHeader } from './render-header.mjs';
import { NAV, UNLISTED, routeIndex } from './nav-config.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const CHECK = process.argv.includes('--check');

const FOOTER = readFileSync(join(ROOT, 'tools/partials/footer.html'), 'utf8').trim();

/* Favicons are cached by the browser far more stubbornly than anything else,
   and separately from the ordinary HTTP cache — change the file and the old
   icon keeps showing in the tab. Each icon href therefore carries ?v=<hash of
   the file>, which sync-layout keeps current. Change an icon, run this, and
   every page points at a URL the browser has never seen. */
const ICONS = [
  'assets/favicon.svg',
  'assets/favicon-32.png',
  'assets/favicon-16.png',
  'assets/apple-touch-icon.png',
];
const iconVersion = new Map(
  ICONS.filter((f) => existsSync(join(ROOT, f))).map((f) => [
    f,
    createHash('sha1').update(readFileSync(join(ROOT, f))).digest('hex').slice(0, 8),
  ]),
);
const ROUTER_TAG = '<script src="js/router.js" defer></script>';
const SITE_TAG_RE = /<script\s+src="js\/site\.js"[^>]*><\/script>/i;
const MOTION_CSS_TAG = '<link rel="stylesheet" href="css/home-motion.css">';
const MOTION_JS_TAG = '<script src="js/home-motion.js" defer></script>';

const pages = readdirSync(ROOT)
  .filter((f) => f.endsWith('.html'))
  .sort();

const stale = [];
let changed = 0;

for (const page of pages) {
  const path = join(ROOT, page);
  const before = readFileSync(path, 'utf8');
  let after = before;

  // --- header -------------------------------------------------------------
  const header = renderHeader(page);
  if (!/<header\b[\s\S]*?<\/header>/i.test(after)) {
    console.error(`  !  ${page}: no <header> found, skipped`);
    continue;
  }
  after = after.replace(/<header\b[\s\S]*?<\/header>/i, () => header);

  // --- footer -------------------------------------------------------------
  if (!/<footer\b[\s\S]*?<\/footer>/i.test(after)) {
    console.error(`  !  ${page}: no <footer> found, skipped`);
    continue;
  }
  after = after.replace(/<footer\b[\s\S]*?<\/footer>/i, () => FOOTER);

  // --- router script ------------------------------------------------------
  // Loaded after site.js so the router can drive site.js's content hooks.
  if (!after.includes('js/router.js')) {
    if (SITE_TAG_RE.test(after)) {
      after = after.replace(SITE_TAG_RE, (m) => `${m}${ROUTER_TAG}`);
    } else {
      after = after.replace(/<\/body>/i, `${ROUTER_TAG}</body>`);
    }
  }

  // --- Home's motion ------------------------------------------------------
  // On every page, not only Home: the router brings Home in without its <head>. js/home-motion.js
  // starts only while Home is shown, and css/home-motion.css waits for it (html.m-ready).
  if (!after.includes('css/home-motion.css')) after = after.replace(/<\/head>/i, `${MOTION_CSS_TAG}</head>`);
  if (!after.includes('js/home-motion.js')) after = after.replace(/<\/body>/i, `${MOTION_JS_TAG}</body>`);

  // --- icon cache-busting -------------------------------------------------
  for (const [file, hash] of iconVersion) {
    const re = new RegExp(
      `(["'])${file.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?:\\?v=[0-9a-f]+)?(["'])`,
      'g',
    );
    after = after.replace(re, `$1${file}?v=${hash}$2`);
  }

  // --- main needs a swap target + a focus target --------------------------
  after = after.replace(/<main(?![\w-])([^>]*)>/i, (m, attrs) => {
    let a = attrs;
    if (!/\bdata-page-main\b/.test(a)) a += ' data-page-main';
    if (!/\btabindex=/.test(a)) a += ' tabindex="-1"';
    return `<main${a}>`;
  });

  if (after !== before) {
    changed += 1;
    stale.push(page);
    if (!CHECK) writeFileSync(path, after);
  }
}

// --- reachability report ---------------------------------------------------
const routed = routeIndex();
const unreachable = pages.filter((p) => !routed.has(p) && !UNLISTED.includes(p));

if (CHECK) {
  if (changed) {
    console.error(`✗ ${changed} page(s) out of date: ${stale.join(', ')}`);
    console.error('  run: node tools/sync-layout.mjs');
    process.exit(1);
  }
  console.log(`✓ all ${pages.length} pages match the generated layout`);
} else {
  console.log(`✓ synced ${pages.length} pages (${changed} rewritten)`);
}

console.log(`  nav: ${NAV.map((n) => n.label + (n.children ? `(${n.children.length})` : '')).join(' · ')}`);
console.log(`  routed from header: ${routed.size} pages · unlisted by design: ${UNLISTED.length}`);
if (unreachable.length) {
  console.log(`  ⚠ not reachable from header or footer config: ${unreachable.join(', ')}`);
}
