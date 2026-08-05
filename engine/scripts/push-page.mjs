#!/usr/bin/env node
// Push a generated landing page to the store as ADDITIVE theme files + a draft Page.
//
//   node engine/scripts/push-page.mjs <brand> <slug> [--publish] [--title "Page Title"]
//
// Reads  brands/<brand>/pages/<slug>/section.liquid  and  template.json
// Writes sections/lp-<slug>.liquid + templates/page.lp-<slug>.json to the LIVE theme
// (never touches any non lp-* file), then creates/updates the Page with
// templateSuffix lp-<slug>. Page is created UNPUBLISHED unless --publish.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { gql, assertNoUserErrors, mainTheme, shopInfo, findPageByHandle, REPO_ROOT } from './shopify.mjs';

const [brand, slug] = process.argv.slice(2).filter(a => !a.startsWith('--'));
const publish = process.argv.includes('--publish');
const titleIdx = process.argv.indexOf('--title');
if (!brand || !slug) {
  console.error('Usage: node engine/scripts/push-page.mjs <brand> <slug> [--publish] [--title "..."]');
  process.exit(1);
}
if (!/^[a-z0-9-]+$/.test(slug)) throw new Error('slug must be kebab-case [a-z0-9-]');

const pageDir = join(REPO_ROOT, 'brands', brand, 'pages', slug);
const section = readFileSync(join(pageDir, 'section.liquid'), 'utf8');
const template = readFileSync(join(pageDir, 'template.json'), 'utf8');
const title = titleIdx > -1 ? process.argv[titleIdx + 1] : slug.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());

const theme = await mainTheme();
console.log(`Live theme: ${theme.name} (${theme.id})`);

const files = [
  { filename: `sections/lp-${slug}.liquid`, body: { type: 'TEXT', value: section } },
  { filename: `templates/page.lp-${slug}.json`, body: { type: 'TEXT', value: template } },
];
const upsert = await gql(
  `mutation ($themeId: ID!, $files: [OnlineStoreThemeFilesUpsertFileInput!]!) {
     themeFilesUpsert(themeId: $themeId, files: $files) {
       upsertedThemeFiles { filename }
       userErrors { field message }
     }
   }`,
  { themeId: theme.id, files }
);
assertNoUserErrors(upsert.themeFilesUpsert, 'themeFilesUpsert');
console.log('Upserted:', upsert.themeFilesUpsert.upsertedThemeFiles.map(f => f.filename).join(', '));

// Theme file writes are eventually consistent — poll until both files are queryable.
for (let i = 0; i < 20; i++) {
  const check = await gql(
    `query ($themeId: ID!, $names: [String!]!) {
       theme(id: $themeId) { files(filenames: $names, first: 2) { nodes { filename } } }
     }`,
    { themeId: theme.id, names: files.map(f => f.filename) }
  );
  if ((check.theme?.files?.nodes?.length ?? 0) === files.length) break;
  await new Promise(r => setTimeout(r, 1500));
  if (i === 19) console.warn('Warning: theme files not yet visible after 30s; preview may lag.');
}

const existing = await findPageByHandle(slug);
let pageId;
if (existing) {
  const upd = await gql(
    `mutation ($id: ID!, $page: PageUpdateInput!) {
       pageUpdate(id: $id, page: $page) { page { id handle } userErrors { field message } }
     }`,
    { id: existing.id, page: { templateSuffix: `lp-${slug}`, ...(publish ? { isPublished: true } : {}) } }
  );
  assertNoUserErrors(upd.pageUpdate, 'pageUpdate');
  pageId = upd.pageUpdate.page.id;
  console.log(`Updated existing page ${existing.handle}`);
} else {
  const crt = await gql(
    `mutation ($page: PageCreateInput!) {
       pageCreate(page: $page) { page { id handle } userErrors { field message } }
     }`,
    { page: { title, handle: slug, templateSuffix: `lp-${slug}`, isPublished: publish, body: '' } }
  );
  assertNoUserErrors(crt.pageCreate, 'pageCreate');
  pageId = crt.pageCreate.page.id;
  console.log(`Created ${publish ? 'PUBLISHED' : 'draft'} page ${crt.pageCreate.page.handle}`);
}

const shop = await shopInfo();
console.log(`\nPage GID:  ${pageId}`);
console.log(`URL:       ${shop.primaryDomain.url}/pages/${slug}${publish ? '' : '  (draft — preview from admin, or re-run with --publish)'}`);
console.log(`Admin:     https://${shop.myshopifyDomain}/admin/pages/${pageId.split('/').pop()}`);
