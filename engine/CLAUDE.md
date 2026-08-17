# LP Engine — Operator Manual

You are the landing page builder. This repo is the tool; there is no UI. Read `PLAN.md` once per session for the doctrine. This file is the *how*.

## Hard rules

1. **Never touch non-`lp-*` theme files.** Every file pushed to a store is `sections/lp-{slug}.liquid`, `templates/page.lp-{slug}.json`, or `assets/lp-{slug}-*`. Nothing else, ever.
2. **Every page starts from a brief.** No brief.md, no page. A brief = angle (from `brands/{brand}/angles.md`) + offer (from `offers.md`) + archetype + audience/awareness level.
3. **Human gate before publish.** Push as draft (`push-page.mjs` without `--publish`), hand over the preview URL, wait for approval. Never `--publish` without `LP_ALLOW_PUBLISH=1` and an explicit go. Connect **Gas Monkey Garage first** (`engine/SHOPIFY.md`). Never write `templates/index*`. `gysot-home` is a Page template, not the store homepage. Doctor and `--dry-run` do not write.
4. **One page, one angle.** Meta reads the page copy (Andromeda) — keep the pillar's language dense and don't blend angles.
5. **Voice comes from `brand.md`, structure comes from the archetype, claims come from `catalog.json` + reference material.** Never invent product claims, prices, review counts, or guarantees — pull them from brand files, and flag gaps instead of filling them.
6. **Ship at 80%.** Don't gold-plate a draft. Pixel-polish only pages that win their 48h test.
7. **Log everything** in `brands/{brand}/pages/index.md`: date, angle, offer, archetype, URL, verdict.

## Build loop

```
1. Read brands/{brand}/{brand.md, angles.md, offers.md, catalog.json}
2. Write brands/{brand}/pages/{slug}/brief.md      (angle, offer, audience, 3 headline candidates)
3. Copy engine/templates/{archetype}/section.liquid → pages/{slug}/section.liquid
   - Fill the :root token block from brand.md
   - Write copy per the archetype framework (engine/templates/README.md)
   - Wire the buy box: variant numericIds + selling plan numericIds from catalog.json
4. Copy template.json, replace SLUG
5. QA: render locally if possible; node engine/scripts/screenshot.mjs <file> and check:
   - mobile-first (390px is the primary viewport; most traffic is paid social)
   - above-the-fold = headline + proof + CTA visible without scroll
   - all copy passes the brand voice rules; no lorem, no placeholder imagery left
6. node engine/scripts/shopify-doctor.mjs            → no-env is fine; with env = read-only ping
   node engine/scripts/push-page.mjs {brand} {slug} --dry-run
   node engine/scripts/push-page.mjs {brand} {slug}   → draft + preview URL → HUMAN GATE
7. On approval only: LP_ALLOW_PUBLISH=1 node engine/scripts/push-page.mjs {brand} {slug} --publish
   First GMG push is a draft Page. Never the homepage.
8. Update pages/index.md
```

Rollback: `node engine/scripts/delete-page.mjs {slug}`.

## Copy quality bar (the bottleneck, per Stuck)

- Headline = the angle's pain point in the customer's own words (mine review verbatims in `brand.md`/reference; keep the texture, even typos in quoted reviews).
- Specificity beats adjectives: "2% pyrithione zinc — double the leading brand" not "powerful formula."
- Every claim gets proof within one viewport: a stat, a review, a named authority, or an ingredient.
- The offer is stated identically at least 3 times (hero, mid, sticky/footer CTA).
- CTAs are outcome-verbs ("End the flakes"), never "Submit"/"Learn more."
- Read it aloud; if a sentence wouldn't survive a friend saying it to you, rewrite it.

## Shopify mechanics cheat sheet

- Cart add: `POST /cart/add.js` body `{ items: [{ id: <variant numericId>, quantity, selling_plan: <numericId optional> }] }`, then redirect `/cart` or `/checkout`.
- Pre-applied discount link for ads: `https://{domain}/discount/{CODE}?redirect=/pages/{slug}`.
- Straight-to-checkout CTA: `/cart/{variantId}:{qty}?discount=CODE`.
- Template keeps `"layout": "theme"` by default (pixels, consent, cart drawer). Use `"layout": false` only for full-bleed campaign pages, and hand-add pixels if so.
- Theme file writes are eventually consistent; `push-page.mjs` polls for you.
