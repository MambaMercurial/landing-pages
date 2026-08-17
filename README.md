# landing-pages

A turnkey Shopify landing page generator, operated by Claude Code. No visual editor, no Replo, no theme surgery — pages are generated from brand context files, pushed to the store's live theme as **additive, namespaced files** via the Admin GraphQL API, previewed as draft Pages, and published on approval.

- **Why it's built this way:** `PLAN.md` (synthesis of Cody Plofker's Claude Code CRO system + Zach Stuck's angle/offer/LP doctrine + Shopify platform research)
- **Source research:** `research/` (5 docs)
- **How to build a page:** `engine/CLAUDE.md`
- **Brand workspaces:** `brands/{brand}/` — ByeFlakes (original) and Gas Monkey Garage (`brands/gasmonkey/`)
- **Shopify pipe:** `engine/SHOPIFY.md` — connect **Gas Monkey Garage first**, not ByeFlakes

## Quickstart (once store access exists)

Connect GMG first. Custom app on the GMG store. See `engine/SHOPIFY.md`.

```bash
cp .env.example .env      # SHOPIFY_STORE_DOMAIN + SHOPIFY_ADMIN_TOKEN — GMG, not Flakes
node engine/scripts/shopify-doctor.mjs              # no-env: "not connected"; with env: read-only ping
node engine/scripts/push-page.mjs gasmonkey gmg-tee-classic --dry-run
# later, human-gated draft only (no --publish, never the homepage):
# node engine/scripts/list-products.mjs gasmonkey
# node engine/scripts/push-page.mjs gasmonkey gmg-tee-classic
```

Time to connect = doctor green + dry-run clean. First real push is an unpublished draft Page on a namespaced `page.lp-*` template. `gysot-home` is a page, not `templates/index`.

Merchant token setup (3 min, no app review): Shopify Admin → Settings → Apps and sales channels → Develop apps → Create app → Admin API scopes: `write_themes, read_themes, write_online_store_pages, write_files, read_products` → Install app → copy the `shpat_` token.

## Running this in its own Claude environment

claude.ai/code → Environments → New environment → attach `MambaMercurial/landing-pages`. Sessions started there see only this repo — fully separate from other projects.
