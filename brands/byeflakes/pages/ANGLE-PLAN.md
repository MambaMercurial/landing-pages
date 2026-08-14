# ByeFlakes — 20-page angle plan (Aug 2026)

Maps each lander to a **live Meta/Motion angle** (not invented pillars). One page = one pillar. Ad headline language = page H1. Judge later on net-new spend unlocked, not CVR. **Do not publish** (`push-page.mjs` not run).

Live account snapshot from the build brief: ~185 active ads, ~27 new creatives/week. Dominant formats: UGC/demo, expert explainer, split screen.

## Offer source of truth

| Source | Number | Used? |
|---|---|---|
| `reference/products.json` / `catalog.json` | Two Bottles **$39 sub / $49 one-time**; Four **$68 / compare $98**; +Night Shift **$86 / $124**; brush **$15** | **Yes** |
| `offers.md` site bar | **30% off + free shipping** | `so-effective` only |
| Live Meta (Aug 2026) | **20% + free $15 brush + 30-day money-back** | Most cold pages |
| Brief conflict | Bundle ~$39–$41.50 sub vs ~$49–$84 one-time | **Rejected.** $41.50 / $84 are not in brand files. Flagged in `offers.md` + `catalog.json`. |

65¢/day = $39 ÷ 60-day Recharge. Not a new price — catalog math.

## Shared gaps (every brief)

1. **`catalog.json` selling plans:** Recharge 60-day numeric IDs are not in the storefront snapshot. Pages wire real **variant** IDs and mark `TODO_SELLING_PLAN_BUNDLE_60DAY`. Run `list-products.mjs` before any push.
2. **30-day money-back:** live ads say it. `brand.md` lists guarantee terms **UNVERIFIED**. FAQ only: email `hello@byeflakes.com` if not pleased. Pages that pair with those ads restate the ad offer and flag the FAQ.
3. **Star average:** `brand.md` said unverified; homepage Junip widget in `reference/home.html` is **4.39 / 1,524**. We used the widget.
4. **Hair-growth:** Night Shift site lines only (“thicker-looking hair,” “shedding down and density up”). No minox/fin replacement claims. Founder 2020 story is on About + FAQ.
5. **Timeline 2 washes / 2 weeks / 1 month:** from **ads**, not a clinical claim in `brand.md`. `two-washes` says so on-page.
6. **Partner + beard verbatims:** none in `brand.md` / `reference/`. Do not invent. Mine Junip before scaling those two.
7. **`/pages/enddandruff-lp` and `/pages/10-reasons`:** 404 as of Aug 14 2026. Structure stolen from homepage + `so-effective` language + `reference/`, not those URLs.
8. **Intelligems:** 30% bar vs $39 catalog may already be a price test. Coordinate before launch.
9. **Archetype folders:** only `listicle/` shipped. Advertorial / hybrid / performance **adapted from listicle** (`engine/templates/{advertorial,hybrid,performance}/README.md`).

## The 20

| # | Slug | Pillar | Archetype | Offer | Avatar | Catch this ad |
|---|------|--------|-----------|-------|--------|----------------|
| 1 | `fungus-not-dryness` | 3 mechanism | 10-reasons advertorial | 20%+brush+30day | H&S cyclers | Fungus not dryness / Malassezia explainer |
| 2 | `oils-feed-fungus` | 3 oils | Advertorial | Trio+brush | Guys oiling a fungal scalp | Oils/moisturizers feed the fungus |
| 3 | `2x-zinc-derm` | 3 dose | Hybrid | 20%+brush | “Nothing works” | 2% = 2× drugstore / Dr. Bobby Buka |
| 4 | `black-shirt` | 1 | Listicle | 20%+brush+30day | Retired dark shirts | Black shirts / wear dark clothes again |
| 5 | `dont-buy-this` | 1 contrarian | Hybrid | 20%+brush | Static clickers | “DON’T BUY THIS SHAMPOO unless you want to wear black shirts” |
| 6 | `hair-loss-scalp` | 4 | Performance + 3-tier | System+Night Shift | “I thought I was going bald” | Hair loss is a scalp problem |
| 7 | `skip-minox` | 4 | Listicle | Bundle+brush | Considering minox/fin | Try this before minox/fin (no medical advice) |
| 8 | `vs-legacy` | 5 | Hybrid comparison | 20%+brush | H&S / Nizoral | Kill vs mask; sulfates make it worse |
| 9 | `scent-cedar-mint` | 2 | Listicle | 20% | Hate medicinal smell | Cedar-mint vs tar |
| 10 | `clean-no-sulfates` | 6 | Listicle | 20% | Ingredient buyers | Sulfates / clean formula |
| 11 | `two-washes` | 10 timeline | Performance | 20%+brush | Fast relief | 2 washes / 2 weeks / 1 month |
| 12 | `itch-scratch` | 10 itch | Listicle | 20%+brush | Public-scratch shame | Itch / stop scratching |
| 13 | `beard-druff` | **11 NEW** | Performance | Bundle | Bearded men | Beard-druff UGC |
| 14 | `partner-gifting` | 8 | Listicle | 20% | She noticed / bought for him | Partner/confidence outdoor-shower UGC |
| 15 | `seb-derm-decade` | 7 | Advertorial (founder) | 20%+guarantee | 10-year sufferers | Discovery / founder story |
| 16 | `cheaper-than-derm` | 3 price | Listicle | 20% | Derm-avoidant | 65¢ a day / cheaper than a copay |
| 17 | `system-routine` | 9 | Performance 3-tier | Sub bundle | Wants a system | Trio + Night Shift system ads |
| 18 | `gwp-brush-hero` | 9 offer | Performance | **Free brush hero** | Offer testers | GWP-led brush ads (Plofker) |
| 19 | `ten-reasons` | 3 classic | 10-reasons advertorial | 20%+brush | Cold Meta | Classic 10-reasons / mechanism stack |
| 20 | `so-effective` | Brand line | Hybrid | **30%+FS** | Warm / retarget | Match live so-effective + site bar |

## Congruence rules for media buying

- Do **not** send a Malassezia explainer to `black-shirt` or `scent-cedar-mint`.
- Contrarian static → `dont-buy-this` only.
- Hair-loss UGC → `hair-loss-scalp` (system) or `skip-minox` (presell). Never to `so-effective`.
- GWP brush creative → `gwp-brush-hero`. If the ad leads 20%+brush, use a 20% page instead (Plofker: match the live offer).
- Warm/retarget / site-bar creative → `so-effective`.
- Beard UGC → `beard-druff` only (new pillar 11 in `angles.md`).
- Advertorials (`fungus-not-dryness`, `oils-feed-fungus`, `seb-derm-decade`, `ten-reasons`): no hard CTA in the first screen (Georgi). Soft mid-link only.

## Doctrine (also in every `brief.md`)

Stuck · Plofker · Georgi (RMBC) · Weische · J for Jacob — full text copied into each brief. Hormozi strip on every page: outcome / proof / timeline / 65¢. Strongest reviews pinned (Kyle “completely gone”, then Colin).

## After store access

1. `node engine/scripts/list-products.mjs byeflakes` → replace TODO selling plans.
2. Confirm 30-day guarantee legal copy with the brand.
3. Mine Junip for beard + partner verbatims; swap onto those two pages.
4. Human gate → `push-page.mjs {slug}` as **draft** only.
5. 48h kill windows per ad-set/page combo.
