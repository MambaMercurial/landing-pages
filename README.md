# landing-pages

A turnkey Shopify landing page generator, operated by Claude Code. No visual editor, no Replo, no theme surgery — pages are generated from brand context files, pushed to the store's live theme as **additive, namespaced files** via the Admin GraphQL API, previewed as draft Pages, and published on approval.

- **Why it's built this way:** `PLAN.md` (synthesis of Cody Plofker's Claude Code CRO system + Zach Stuck's angle/offer/LP doctrine + Shopify platform research)
- **Source research:** `research/` (5 docs)
- **How to build a page:** `engine/CLAUDE.md`
- **Brand workspaces:** `brands/{brand}/` — ByeFlakes is pre-seeded from a live-site audit

## Quickstart (once store access exists)

```bash
cp .env.example .env      # fill in SHOPIFY_STORE_DOMAIN + SHOPIFY_ADMIN_TOKEN
node engine/scripts/list-products.mjs byeflakes     # pull catalog + variant IDs
# then ask Claude: "Build a scent-first listicle for byeflakes with the scalp-brush GWP offer"
```

Merchant token setup (3 min, no app review): Shopify Admin → Settings → Apps and sales channels → Develop apps → Create app → Admin API scopes: `write_themes, write_online_store_pages, write_files, read_products` → Install app → copy the `shpat_` token.

## Running this in its own Claude environment

claude.ai/code → Environments → New environment → attach `MambaMercurial/landing-pages`. Sessions started there see only this repo — fully separate from other projects.
