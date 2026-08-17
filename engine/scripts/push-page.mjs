#!/usr/bin/env node
// Push a generated landing page as ADDITIVE theme files + a draft Page.
//
//   node engine/scripts/push-page.mjs <brand> <slug> [--dry-run] [--publish] [--title "Page Title"]
//
// Reads  brands/<brand>/pages/<slug>/section.liquid  and  template.json
// Would write sections/lp-<slug>.liquid + templates/page.lp-<slug>.json
// (never touches any non lp-* file, never templates/index*).
// Page is created UNPUBLISHED unless --publish (refused unless LP_ALLOW_PUBLISH=1).
//
// --dry-run: no token, no Shopify API, no writes. Prints the plan and exits 0.
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const args = process.argv.slice(2);
const flags = args.filter((a) => a.startsWith('--'));
const positional = args.filter((a) => !a.startsWith('--'));
const brand = positional[0];
const slug = positional[1];
const dryRun = flags.includes('--dry-run');
const publish = flags.includes('--publish');
const titleIdx = args.indexOf('--title');

if (!brand || !slug) {
  console.error('Usage: node engine/scripts/push-page.mjs <brand> <slug> [--dry-run] [--publish] [--title "..."]');
  process.exit(1);
}
if (!/^[a-z0-9-]+$/.test(slug)) {
  console.error('slug must be kebab-case [a-z0-9-]');
  process.exit(1);
}

const HOMEPAGE_SLUGS = new Set(['index', 'index-json', 'homepage', 'home']);
if (HOMEPAGE_SLUGS.has(slug) || slug.startsWith('index')) {
  console.error('Refusing slug that looks like a homepage. Use a namespaced page slug (e.g. gmg-tee-classic, gysot-home).');
  console.error('Never write templates/index*. gysot-home is a PAGE template (page.lp-gysot-home), not the store homepage.');
  process.exit(1);
}

if (publish && process.env.LP_ALLOW_PUBLISH !== '1') {
  console.error('Refusing --publish. Set LP_ALLOW_PUBLISH=1 only after a human gate.');
  console.error('First GMG store action is an unpublished draft Page. Never the homepage.');
  process.exit(1);
}

const pageDir = join(REPO_ROOT, 'brands', brand, 'pages', slug);
const sectionPath = join(pageDir, 'section.liquid');
const templatePath = join(pageDir, 'template.json');
if (!existsSync(sectionPath) || !existsSync(templatePath)) {
  console.error(`Missing page files in ${pageDir} (need section.liquid + template.json)`);
  process.exit(1);
}

const section = readFileSync(sectionPath, 'utf8');
const template = readFileSync(templatePath, 'utf8');
let parsedTemplate;
try {
  parsedTemplate = JSON.parse(template);
} catch {
  console.error('template.json is not valid JSON');
  process.exit(1);
}
const expectedType = `lp-${slug}`;
const mainType = parsedTemplate?.sections?.main?.type;
if (mainType !== expectedType) {
  console.error(`template.json main.type must be "${expectedType}" (got ${mainType})`);
  process.exit(1);
}

const themeFiles = [
  { filename: `sections/lp-${slug}.liquid`, bytes: section.length },
  { filename: `templates/page.lp-${slug}.json`, bytes: template.length },
];
for (const f of themeFiles) {
  if (!f.filename.startsWith('sections/lp-') && !f.filename.startsWith('templates/page.lp-')) {
    console.error(`Refusing non-namespaced theme path: ${f.filename}`);
    process.exit(1);
  }
  if (f.filename.includes('templates/index') || f.filename.endsWith('index.json') || f.filename.includes('theme.liquid') || f.filename.includes('settings_data')) {
    console.error(`Refusing core/live theme path: ${f.filename}`);
    process.exit(1);
  }
}

const title = titleIdx > -1 ? args[titleIdx + 1] : slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

if (dryRun) {
  console.log('DRY RUN — no Shopify API, no token required, no writes');
  console.log(`Brand:     ${brand}`);
  console.log(`Slug:      ${slug}`);
  console.log(`Title:     ${title}`);
  console.log(`Publish:   ${publish ? 'yes (LP_ALLOW_PUBLISH=1)' : 'no — unpublished draft Page only'}`);
  console.log('Would upsert (MAIN theme, additive lp-* only):');
  for (const f of themeFiles) console.log(`  ${f.filename}  (${f.bytes} bytes)`);
  console.log(`Would ${publish ? 'publish' : 'create unpublished'} Page handle=${slug} templateSuffix=lp-${slug}`);
  console.log('Would NOT write templates/index*, theme.liquid, or settings_data.json.');
  console.log('Would NOT set this page as the store homepage.');
  if (slug === 'gysot-home') {
    console.log('gysot-home is a PAGE template (templates/page.lp-gysot-home.json), not a homepage replacement.');
  }
  console.log('Next (after a human looks): draft push without --publish. See engine/SHOPIFY.md (GMG first).');
  process.exit(0);
}

const { gql, assertNoUserErrors, mainTheme, shopInfo, findPageByHandle } = await import('./shopify.mjs');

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
console.log('Upserted:', upsert.themeFilesUpsert.upsertedThemeFiles.map((f) => f.filename).join(', '));

for (let i = 0; i < 20; i++) {
  const check = await gql(
    `query ($themeId: ID!, $names: [String!]!) {
       theme(id: $themeId) { files(filenames: $names, first: 2) { nodes { filename } } }
     }`,
    { themeId: theme.id, names: files.map((f) => f.filename) }
  );
  if ((check.theme?.files?.nodes?.length ?? 0) === files.length) break;
  await new Promise((r) => setTimeout(r, 1500));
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
console.log(`URL:       ${shop.primaryDomain.url}/pages/${slug}${publish ? '' : '  (draft — preview from admin)'}`);
console.log(`Admin:     https://${shop.myshopifyDomain}/admin/pages/${pageId.split('/').pop()}`);
