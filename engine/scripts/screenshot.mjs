#!/usr/bin/env node
// QA screenshots (mobile-first, then desktop) of a URL or local HTML file.
//   node engine/scripts/screenshot.mjs <url-or-file> [outdir]
// Requires the playwright package (npm i playwright). In Claude remote envs
// Chromium is preinstalled; if launch fails, pass executablePath /opt/pw-browsers/chromium.
import { mkdirSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const target = process.argv[2];
const outdir = process.argv[3] || 'screenshots';
if (!target) { console.error('Usage: node engine/scripts/screenshot.mjs <url-or-file> [outdir]'); process.exit(1); }

let chromium;
try {
  ({ chromium } = await import('playwright'));
} catch {
  console.error('playwright not installed — run: npm i playwright');
  process.exit(1);
}

mkdirSync(outdir, { recursive: true });
const url = /^https?:/.test(target) ? target : 'file://' + resolve(target);

const launch = async () => {
  try { return await chromium.launch(); }
  catch {
    const exe = '/opt/pw-browsers/chromium';
    if (existsSync(exe)) return chromium.launch({ executablePath: exe });
    throw new Error('Chromium not found');
  }
};

const browser = await launch();
for (const [name, viewport] of [['mobile', { width: 390, height: 844 }], ['desktop', { width: 1440, height: 900 }]]) {
  const page = await browser.newPage({ viewport, deviceScaleFactor: 2 });
  await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const path = `${outdir}/${name}.png`;
  await page.screenshot({ path, fullPage: true });
  console.log(`Saved ${path}`);
  await page.close();
}
await browser.close();
