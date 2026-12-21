#!/usr/bin/env node
/**
 * scripts/verify-gate.mjs
 * Deterministic Governance Gate & Invariant Verifier for ihkaru.github.io
 *
 * Enforces:
 * 1. Single Source of Truth Invariant (index.src.html -> src/main.ts)
 * 2. Curated 5 Projects + 4 Planned Demo Placeholders Invariant
 * 3. Zero-Emoticon Invariant in source files AND compiled asset bundles
 * 4. Zero Em-Dash Invariant in src/ and index.src.html
 * 5. Zero Institutional / Privacy Leak Invariant
 * 6. Clean Screenshots Invariant (no blurred/leaked screenshots)
 * 7. Production Asset Synchronization (index.html, 404.html, assets/*)
 * 8. UI Design Hygiene (detect-ui-hygiene)
 */

import { readFileSync, existsSync, readdirSync, lstatSync } from 'node:fs';
import { resolve, join, extname, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execSync } from 'node:child_process';

const __filename = fileURLToPath(import.meta.url);
const ROOT_DIR = resolve(dirname(__filename), '..');
const EMOJI_REGEX = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/u;
const INSPECT_EXTENSIONS = new Set(['.svelte', '.ts', '.js', '.html', '.css']);
const EXCLUDED_DIRS = new Set(['node_modules', 'dist', '.git', '.gemini', 'docs']);
const FORBIDDEN_LEAK_TERMS = [
  'admin.dvlpid.my.id',
  'dokterv',
  'Dokter-V',
  'Sikendis',
  'BPS Kabupaten',
  'Mempawah',
  'ridm',
  'rIDM',
  'ipds6104'
];

let failed = false;

function assert(condition, message) {
  if (!condition) {
    console.error(`FAIL: ${message}`);
    failed = true;
  } else {
    console.log(`PASS: ${message}`);
  }
}

console.log('Running Deterministic Governance Gate for ihkaru.github.io...\n');

// 1. Single Source of Truth Invariant
const indexSrcPath = join(ROOT_DIR, 'index.src.html');
assert(existsSync(indexSrcPath), 'index.src.html exists as source entrypoint');
if (existsSync(indexSrcPath)) {
  const srcHtml = readFileSync(indexSrcPath, 'utf-8');
  assert(srcHtml.includes('src="/src/main.ts"'), 'index.src.html points directly to /src/main.ts');
  assert(srcHtml.includes('Google+Sans'), 'index.src.html loads Google Sans from Google Fonts');
  assert(srcHtml.includes('Newsreader'), 'index.src.html loads Newsreader editorial display serif');
  assert(srcHtml.includes('IBM+Plex+Mono'), 'index.src.html loads IBM Plex Mono technical face');
  assert(!srcHtml.includes('Space+Mono'), 'index.src.html does not load AI-slop default Space Mono');
}

const viteConfigPath = join(ROOT_DIR, 'vite.config.ts');
assert(existsSync(viteConfigPath), 'vite.config.ts exists');
if (existsSync(viteConfigPath)) {
  const viteCfg = readFileSync(viteConfigPath, 'utf-8');
  assert(viteCfg.includes("main: 'index.src.html'"), "vite.config.ts explicitly sets rollup input to 'index.src.html'");
  assert(viteCfg.includes("rekapCsv: 'tools/rekap-csv/index.src.html'"), "vite.config.ts includes 'rekapCsv' entrypoint");
  assert(viteCfg.includes("bookingJasa: 'tools/booking-jasa/index.src.html'"), "vite.config.ts includes 'bookingJasa' entrypoint");
}

const rekapSrcPath = join(ROOT_DIR, 'tools', 'rekap-csv', 'index.src.html');
assert(existsSync(rekapSrcPath), 'tools/rekap-csv/index.src.html exists as tool entrypoint');
if (existsSync(rekapSrcPath)) {
  const rekapHtml = readFileSync(rekapSrcPath, 'utf-8');
  assert(rekapHtml.includes('src="/src/tools/rekap-csv/main.ts"'), 'rekap-csv index.src.html points to /src/tools/rekap-csv/main.ts');
  assert(!rekapHtml.includes('Space+Mono'), 'rekap-csv index.src.html does not load Space Mono');
}

const bookingSrcPath = join(ROOT_DIR, 'tools', 'booking-jasa', 'index.src.html');
assert(existsSync(bookingSrcPath), 'tools/booking-jasa/index.src.html exists as tool entrypoint');
if (existsSync(bookingSrcPath)) {
  const bookingHtml = readFileSync(bookingSrcPath, 'utf-8');
  assert(bookingHtml.includes('src="/src/tools/booking-jasa/main.ts"'), 'booking-jasa index.src.html points to /src/tools/booking-jasa/main.ts');
  assert(!bookingHtml.includes('Space+Mono'), 'booking-jasa index.src.html does not load Space Mono');
}

// 2. Curated Projects + Planned Demo Placeholders Invariant
const projectsPath = join(ROOT_DIR, 'src', 'data', 'projects.ts');
assert(existsSync(projectsPath), 'src/data/projects.ts exists');
if (existsSync(projectsPath)) {
  const projContent = readFileSync(projectsPath, 'utf-8');
  const requiredProjects = ['rekap-cepat', 'research-bench', 'aina', 'cerdas', 'lumis', 'propylon'];
  for (const id of requiredProjects) {
    assert(projContent.includes(`id: '${id}'`), `Curated project '${id}' present in projects.ts`);
  }
  const requiredPlaceholders = [
    'demo-booking-umkm',
    'demo-e-arsip',
    'demo-flashlearn'
  ];
  for (const id of requiredPlaceholders) {
    assert(projContent.includes(`id: '${id}'`), `Planned demo placeholder '${id}' present in projects.ts`);
  }
}

// 3. Walk source files (excluding docs/ and scripts/)
function walk(dir) {
  let files = [];
  try {
    for (const entry of readdirSync(dir)) {
      if (EXCLUDED_DIRS.has(entry)) continue;
      const fullPath = join(dir, entry);
      try {
        const stat = lstatSync(fullPath);
        if (stat.isDirectory()) {
          files = files.concat(walk(fullPath));
        } else if (INSPECT_EXTENSIONS.has(extname(fullPath))) {
          files.push(fullPath);
        }
      } catch {
        continue;
      }
    }
  } catch {
    // Ignore unreadable dirs
  }
  return files;
}

const allSourceFiles = walk(ROOT_DIR);
const appSourceFiles = walk(join(ROOT_DIR, 'src'))
  .concat(existsSync(indexSrcPath) ? [indexSrcPath] : [])
  .concat(existsSync(rekapSrcPath) ? [rekapSrcPath] : [])
  .concat(existsSync(bookingSrcPath) ? [bookingSrcPath] : []);

// Zero-Emoticon check
let emojiViolations = [];
for (const f of allSourceFiles) {
  const lines = readFileSync(f, 'utf-8').split('\n');
  for (let i = 0; i < lines.length; i++) {
    if (EMOJI_REGEX.test(lines[i])) {
      emojiViolations.push(`${f}:${i + 1} -> ${lines[i].trim()}`);
    }
  }
}
assert(emojiViolations.length === 0, `Zero-Emoticon in source files (Violations: ${emojiViolations.length})`);
if (emojiViolations.length > 0) {
  emojiViolations.slice(0, 5).forEach((v) => console.error(`   ${v}`));
}

// Zero Em-Dash check in src/ and index.src.html
let emDashViolations = [];
for (const f of appSourceFiles) {
  const lines = readFileSync(f, 'utf-8').split('\n');
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes('\u2014')) {
      emDashViolations.push(`${f}:${i + 1} -> ${lines[i].trim()}`);
    }
  }
}
assert(emDashViolations.length === 0, `Zero Em-Dash in src/ and index.src.html (Violations: ${emDashViolations.length})`);
if (emDashViolations.length > 0) {
  emDashViolations.slice(0, 5).forEach((v) => console.error(`   ${v}`));
}

// Zero Institutional / Privacy Leak check in src/ and index.src.html
let leakViolations = [];
for (const f of appSourceFiles) {
  const content = readFileSync(f, 'utf-8');
  for (const term of FORBIDDEN_LEAK_TERMS) {
    if (content.includes(term)) {
      leakViolations.push(`${f} contains '${term}'`);
    }
  }
}
assert(leakViolations.length === 0, `Zero institutional/privacy leaks in src/ (Violations: ${leakViolations.length})`);
if (leakViolations.length > 0) {
  leakViolations.slice(0, 5).forEach((v) => console.error(`   ${v}`));
}

// 4. Clean Screenshots Invariant
const removedShots = [
  'dokterv-portal.png',
  'lumis-login.png',
  'propylon-console.png',
  'flashlearn-web.png',
  'cerdas-mobile-form.png'
];
for (const dirName of ['public/screenshots', 'screenshots']) {
  const dirPath = join(ROOT_DIR, dirName);
  if (existsSync(dirPath)) {
    for (const s of removedShots) {
      assert(!existsSync(join(dirPath, s)), `Leaked/unworthy screenshot removed: ${dirName}/${s}`);
    }
    assert(existsSync(join(dirPath, 'research-bench-list.png')), `Verified live screenshot exists: ${dirName}/research-bench-list.png`);
    assert(existsSync(join(dirPath, 'rekap-cepat-web.png')), `Verified live screenshot exists: ${dirName}/rekap-cepat-web.png`);
    assert(existsSync(join(dirPath, 'booking-jasa-web.png')), `Verified live screenshot exists: ${dirName}/booking-jasa-web.png`);
  }
}

// 5. Scan own entry bundles for Zero-Emoticon, Zero-Leak, & clean copy
const assetsDir = join(ROOT_DIR, 'assets');
if (existsSync(assetsDir)) {
  const jsBundles = readdirSync(assetsDir).filter((f) => f.endsWith('.js') && (f.startsWith('main-') || f.startsWith('rekapCsv-') || f.startsWith('bookingJasa-')));
  assert(jsBundles.length >= 3, `Compiled entry JS bundles found in assets/ (${jsBundles.join(', ')})`);
  for (const bundle of jsBundles) {
    const content = readFileSync(join(assetsDir, bundle), 'utf-8');
    assert(!EMOJI_REGEX.test(content), `Compiled bundle assets/${bundle} contains 0 emojis`);
    for (const term of FORBIDDEN_LEAK_TERMS) {
      assert(!content.includes(term), `Compiled bundle assets/${bundle} free of '${term}'`);
    }
    assert(!content.includes('TODO: Media Demo'), `Compiled bundle assets/${bundle} free of raw 'TODO: Media Demo'`);
  }
}

// 6. Production Asset Synchronization
const indexHtmlPath = join(ROOT_DIR, 'index.html');
const notFoundPath = join(ROOT_DIR, '404.html');
assert(existsSync(indexHtmlPath), 'index.html exists for GitHub Pages root serving');
assert(existsSync(notFoundPath), '404.html exists for client-side routing fallback');
assert(existsSync(join(ROOT_DIR, 'tools', 'rekap-csv', 'index.html')), 'tools/rekap-csv/index.html exists for GitHub Pages serving');
assert(existsSync(join(ROOT_DIR, 'tools', 'booking-jasa', 'index.html')), 'tools/booking-jasa/index.html exists for GitHub Pages serving');
if (existsSync(indexHtmlPath)) {
  const indexHtml = readFileSync(indexHtmlPath, 'utf-8');
  assert(indexHtml.includes('/assets/main-'), 'index.html points to production compiled /assets/main-*.js');
}

// 7. UI Design Hygiene Inspection
try {
  execSync(`detect-ui-hygiene "${ROOT_DIR}"`, { stdio: 'pipe' });
  assert(true, 'detect-ui-hygiene audit passed with 0 violations');
} catch (err) {
  assert(false, `detect-ui-hygiene audit failed: ${err.message}`);
}

console.log('\n----------------------------------------');
if (failed) {
  console.error('Governance Gate FAILED. Fix violations before committing or deploying.');
  process.exit(1);
} else {
  console.log('Governance Gate 100% PASSED! Safe for production deployment.');
  process.exit(0);
}
