// Minimal Shopify Admin GraphQL client. Zero dependencies (Node 18+).
// Env: SHOPIFY_STORE_DOMAIN (x.myshopify.com), SHOPIFY_ADMIN_TOKEN (shpat_...).
// Loads .env from the repo root if present.
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

export const REPO_ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');

const envPath = join(REPO_ROOT, '.env');
if (existsSync(envPath)) {
  for (const line of readFileSync(envPath, 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
}

const API_VERSION = process.env.SHOPIFY_API_VERSION || '2026-07';

export async function gql(query, variables = {}) {
  const domain = process.env.SHOPIFY_STORE_DOMAIN;
  const token = process.env.SHOPIFY_ADMIN_TOKEN;
  if (!domain || !token) {
    throw new Error('Missing SHOPIFY_STORE_DOMAIN or SHOPIFY_ADMIN_TOKEN (see .env.example)');
  }
  const res = await fetch(`https://${domain}/admin/api/${API_VERSION}/graphql.json`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Shopify-Access-Token': token },
    body: JSON.stringify({ query, variables }),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || json.errors) {
    throw new Error(`Shopify GraphQL error (HTTP ${res.status}): ${JSON.stringify(json.errors || json)}`);
  }
  return json.data;
}

// Throws if a mutation payload contains userErrors.
export function assertNoUserErrors(payload, label) {
  const errs = payload?.userErrors;
  if (errs && errs.length) throw new Error(`${label}: ${JSON.stringify(errs)}`);
  return payload;
}

export async function mainTheme() {
  const data = await gql(`{ themes(first: 5, roles: [MAIN]) { nodes { id name } } }`);
  const theme = data.themes.nodes[0];
  if (!theme) throw new Error('No MAIN theme found — check token scopes (read_themes)');
  return theme;
}

export async function shopInfo() {
  const data = await gql(`{ shop { name myshopifyDomain primaryDomain { url } } }`);
  return data.shop;
}

export async function findPageByHandle(handle) {
  const data = await gql(
    `query ($q: String!) { pages(first: 1, query: $q) { nodes { id handle title isPublished templateSuffix } } }`,
    { q: `handle:${handle}` }
  );
  return data.pages.nodes[0] || null;
}
