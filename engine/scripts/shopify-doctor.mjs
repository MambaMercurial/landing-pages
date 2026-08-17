#!/usr/bin/env node
// Read-only Shopify connection check. Never writes themes, pages, or files.
//
//   no env  → exit 0, "not connected", print GMG-first setup
//   with env → read-only ping (shop { name }) then exit
//
// Does not call themeFilesUpsert, pageCreate, pageUpdate, or any mutation.
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const envPath = join(REPO_ROOT, '.env');
if (existsSync(envPath)) {
  for (const line of readFileSync(envPath, 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
}

export const GMG_SETUP = `
Gas Monkey Garage first — not ByeFlakes.

Connect a merchant custom app on the GMG store (gasmonkeygarage.com).
Admin → Settings → Apps and sales channels → Develop apps → Create app.

Scopes:
  write_themes
  read_themes
  write_online_store_pages
  write_files
  read_products

.env (never commit):
  SHOPIFY_STORE_DOMAIN=   # GMG myshopify domain, from the custom app
  SHOPIFY_ADMIN_TOKEN=    # shpat_…  (empty in repo / config.json)

Flow:
  1. node engine/scripts/shopify-doctor.mjs
  2. node engine/scripts/list-products.mjs gasmonkey
  3. node engine/scripts/push-page.mjs gasmonkey gmg-tee-classic --dry-run
  4. Draft push only (no --publish). Unpublished Page. Namespaced page template.
     Never templates/index*. Never set a generated page as the homepage.
     gysot-home is a PAGE template (page.lp-gysot-home), not the store homepage.

Time to connect = doctor green + dry-run clean.
First real push is a draft Page only — after a human looks.
`.trim();

const domain = process.env.SHOPIFY_STORE_DOMAIN;
const token = process.env.SHOPIFY_ADMIN_TOKEN;

if (!domain || !token) {
  console.log('Shopify: not connected');
  console.log('');
  console.log(GMG_SETUP);
  process.exit(0);
}

const { shopInfo } = await import('./shopify.mjs');
const shop = await shopInfo();
console.log('Shopify: connected (read-only ping — no writes)');
console.log(`Shop: ${shop.name}`);
console.log(`Domain: ${shop.myshopifyDomain}`);
if (shop.primaryDomain?.url) console.log(`Primary: ${shop.primaryDomain.url}`);
console.log('');
console.log('Doctor green. Next: list-products gasmonkey → dry-run push gasmonkey gmg-tee-classic → draft push (no --publish).');
console.log('Never write templates/index*. Never set a page as the homepage.');
process.exit(0);
