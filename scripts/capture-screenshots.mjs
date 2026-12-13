#!/usr/bin/env node
/**
 * scripts/capture-screenshots.mjs
 * Safe, anti-freeze headless Chrome screenshot harvester + curator for ihkaru.github.io.
 * Uses async spawn + strict per-capture timeouts + isolated temp profiles so PRoot never hangs.
 */

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn, execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const ROOT_DIR = path.resolve(path.dirname(__filename), '..');
const OUT_DIR = path.join(ROOT_DIR, 'public', 'screenshots');

fs.mkdirSync(OUT_DIR, { recursive: true });

function copyAsset(src, destName) {
  const dest = path.join(OUT_DIR, destName);
  if (!fs.existsSync(src)) {
    console.warn(`SKIP missing asset: ${src}`);
    return false;
  }
  fs.copyFileSync(src, dest);
  console.log(`COPIED: ${destName} (${Math.round(fs.statSync(dest).size / 1024)} KB)`);
  return true;
}

function captureUrlAsync(url, destName, { width = 1280, height = 800 } = {}) {
  return new Promise((resolve) => {
    const out = path.join(OUT_DIR, destName);
    const prof = `/tmp/chrome-shot-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    fs.mkdirSync(prof, { recursive: true });

    const args = [
      '--kill-after=2s',
      '14s',
      'google-chrome',
      '--headless',
      '--no-sandbox',
      '--disable-gpu',
      '--disable-dev-shm-usage',
      '--disable-background-networking',
      '--disable-component-update',
      '--disable-default-apps',
      '--disable-extensions',
      '--no-first-run',
      '--mute-audio',
      `--user-data-dir=${prof}`,
      `--window-size=${width},${height}`,
      `--screenshot=${out}`,
      url
    ];

    const child = spawn('timeout', args, { stdio: 'ignore' });
    child.on('close', () => {
      fs.rmSync(prof, { recursive: true, force: true });
      if (fs.existsSync(out) && fs.statSync(out).size > 4000) {
        console.log(`CAPTURED: ${destName} (${Math.round(fs.statSync(out).size / 1024)} KB)`);
        resolve(true);
      } else {
        console.warn(`WARN failed/empty capture: ${destName}`);
        resolve(false);
      }
    });
  });
}

function serveAndCaptureAsync(distDir, destName, port, opts = {}) {
  return new Promise((resolve) => {
    if (!fs.existsSync(distDir)) {
      console.warn(`SKIP missing dist: ${distDir}`);
      resolve(false);
      return;
    }
    const mime = {
      '.html': 'text/html; charset=utf-8',
      '.js': 'application/javascript; charset=utf-8',
      '.css': 'text/css; charset=utf-8',
      '.svg': 'image/svg+xml',
      '.png': 'image/png',
      '.jpg': 'image/jpeg',
      '.webp': 'image/webp',
      '.json': 'application/json',
      '.woff2': 'font/woff2'
    };

    const srv = http.createServer((req, res) => {
      const cleanUrl = (req.url || '/').split('?')[0];
      if (cleanUrl.startsWith('/api/') || cleanUrl.startsWith('/health')) {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end('[]');
        return;
      }
      let fp = path.join(distDir, cleanUrl === '/' ? 'index.html' : cleanUrl);
      if (!fs.existsSync(fp) || fs.statSync(fp).isDirectory()) {
        fp = path.join(distDir, 'index.html');
      }
      res.writeHead(200, { 'Content-Type': mime[path.extname(fp)] || 'application/octet-stream' });
      fs.createReadStream(fp).pipe(res);
    });

    srv.listen(port, '127.0.0.1', async () => {
      const ok = await captureUrlAsync(`http://127.0.0.1:${port}/`, destName, opts);
      srv.close(() => resolve(ok));
    });
  });
}

async function main() {
  console.log('Harvesting curated production screenshots (async anti-freeze mode)...\n');

  const ainaDir = '/root/projects/aina-gh-pages/images';
  copyAsset(`${ainaDir}/03-sbr-monitoring-wa.jpg`, 'aina-sbr-monitoring.jpg');
  copyAsset(`${ainaDir}/03-gizi-sheet-wa.jpg`, 'aina-gizi-sheet.jpg');
  copyAsset(`${ainaDir}/03-sakernas-7tab-wa.jpg`, 'aina-sakernas-7tab.jpg');
  copyAsset(`${ainaDir}/04-inda-typst-pdf.jpg`, 'aina-typst-pdf.jpg');
  copyAsset(`${ainaDir}/05-mitra-spkrt-wa.jpg`, 'aina-mitra-wa.jpg');
  copyAsset('/root/Cerdas/apps/client/android/Screenshot_20260114_174439.png', 'cerdas-mobile-form.png');

  await captureUrlAsync('https://chat.dvlpid.my.id', 'lumis-login.png');
  await captureUrlAsync('https://admin.dvlpid.my.id', 'dokterv-portal.png');
  await captureUrlAsync('https://ihkaru.github.io/research-bench/', 'research-bench-list.png');
  await captureUrlAsync('https://ipds6104.github.io/aina/', 'aina-deck-cover.png');

  await serveAndCaptureAsync('/root/projects/aegis-gateway/ui/dist', 'propylon-console.png', 44231);
  await serveAndCaptureAsync('/root/projects/flashlearn/apps/web/dist', 'flashlearn-web.png', 44232, {
    width: 1280,
    height: 520
  });

  try {
    execSync('pkill -9 -x chrome || true', { stdio: 'ignore' });
  } catch {
    // ignore
  }

  console.log('\nScreenshot harvest complete.');
}

main();
