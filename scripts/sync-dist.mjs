#!/usr/bin/env node
import { copyFileSync, cpSync, readdirSync, unlinkSync, existsSync, mkdirSync } from 'node:fs';
import { resolve, join } from 'node:path';

const root = resolve('.');
const dist = join(root, 'dist');
const assets = join(root, 'assets');

if (!existsSync(dist)) {
  console.error('dist/ directory not found. Run vite build first.');
  process.exit(1);
}

// 1. Copy compiled index.src.html to index.html and 404.html
copyFileSync(join(dist, 'index.src.html'), join(root, 'index.html'));
copyFileSync(join(dist, 'index.src.html'), join(root, '404.html'));

// 2. Copy compiled tool entrypoints -> tools/<name>/index.html
for (const toolName of ['rekap-csv', 'booking-jasa']) {
  const distToolHtml = join(dist, 'tools', toolName, 'index.src.html');
  if (existsSync(distToolHtml)) {
    mkdirSync(join(root, 'tools', toolName), { recursive: true });
    copyFileSync(distToolHtml, join(root, 'tools', toolName, 'index.html'));
  }
}

// 3. Clean old assets
if (existsSync(assets)) {
  for (const f of readdirSync(assets)) {
    unlinkSync(join(assets, f));
  }
}

// 4. Copy new assets
cpSync(join(dist, 'assets'), assets, { recursive: true });

// 5. Sync screenshots directory for GitHub Pages root serving
const distShots = join(dist, 'screenshots');
const rootShots = join(root, 'screenshots');
if (existsSync(distShots)) {
  if (existsSync(rootShots)) {
    for (const f of readdirSync(rootShots)) {
      unlinkSync(join(rootShots, f));
    }
  }
  cpSync(distShots, rootShots, { recursive: true });
}

console.log('Synchronized dist output, tool pages, assets, and screenshots to root directory.');
