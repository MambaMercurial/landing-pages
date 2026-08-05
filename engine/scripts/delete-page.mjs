#!/usr/bin/env node
// Rollback a landing page: delete the Page and its lp-<slug> theme files.
//   node engine/scripts/delete-page.mjs <slug>
import { gql, assertNoUserErrors, mainTheme, findPageByHandle } from './shopify.mjs';

const slug = process.argv[2];
if (!slug || !/^[a-z0-9-]+$/.test(slug)) {
  console.error('Usage: node engine/scripts/delete-page.mjs <slug>');
  process.exit(1);
}

const page = await findPageByHandle(slug);
if (page) {
  const del = await gql(
    `mutation ($id: ID!) { pageDelete(id: $id) { deletedPageId userErrors { field message } } }`,
    { id: page.id }
  );
  assertNoUserErrors(del.pageDelete, 'pageDelete');
  console.log(`Deleted page /${slug}`);
} else {
  console.log(`No page with handle ${slug} (already gone?)`);
}

const theme = await mainTheme();
const del = await gql(
  `mutation ($themeId: ID!, $files: [String!]!) {
     themeFilesDelete(themeId: $themeId, files: $files) {
       deletedThemeFiles { filename } userErrors { field message }
     }
   }`,
  { themeId: theme.id, files: [`sections/lp-${slug}.liquid`, `templates/page.lp-${slug}.json`] }
);
assertNoUserErrors(del.themeFilesDelete, 'themeFilesDelete');
console.log('Deleted theme files:', del.themeFilesDelete.deletedThemeFiles.map(f => f.filename).join(', ') || '(none found)');
