#!/usr/bin/env node
// Pull the catalog an LP needs: products, variants (IDs/prices), selling plans.
//   node engine/scripts/list-products.mjs <brand>     → writes brands/<brand>/catalog.json
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { gql, REPO_ROOT } from './shopify.mjs';

const brand = process.argv[2];
if (!brand) { console.error('Usage: node engine/scripts/list-products.mjs <brand>'); process.exit(1); }

const data = await gql(`{
  products(first: 50, sortKey: TITLE) {
    nodes {
      id title handle status productType
      featuredMedia { preview { image { url } } }
      variants(first: 50) {
        nodes {
          id title sku price compareAtPrice availableForSale
          sellingPlanGroupsCount { count }
        }
      }
      sellingPlanGroups(first: 10) {
        nodes { name sellingPlans(first: 10) { nodes { id name } } }
      }
    }
  }
}`);

const catalog = data.products.nodes.map(p => ({
  id: p.id,
  title: p.title,
  handle: p.handle,
  status: p.status,
  type: p.productType,
  image: p.featuredMedia?.preview?.image?.url ?? null,
  variants: p.variants.nodes.map(v => ({
    id: v.id,
    numericId: v.id.split('/').pop(), // what /cart/add.js wants
    title: v.title,
    sku: v.sku,
    price: v.price,
    compareAtPrice: v.compareAtPrice,
    available: v.availableForSale,
  })),
  sellingPlans: p.sellingPlanGroups.nodes.flatMap(g =>
    g.sellingPlans.nodes.map(sp => ({ group: g.name, id: sp.id, numericId: sp.id.split('/').pop(), name: sp.name }))
  ),
}));

const out = join(REPO_ROOT, 'brands', brand, 'catalog.json');
writeFileSync(out, JSON.stringify(catalog, null, 2));
console.log(`Wrote ${catalog.length} products → ${out}`);
