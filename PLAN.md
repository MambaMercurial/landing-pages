# Turnkey Shopify Landing Page Generator — The Plan

*Synthesized 2026-08-05 from five research streams (see `research/`). This document is the spec.*

---

## 1. Thesis

Cody Plofker proved the workflow: encode the brand's design system and customer intelligence as markdown in a git repo, give Claude Code a small library of proven page archetypes, and one person can one-shot on-brand landing pages to 80% quality and ship idea-to-live funnels in 24 hours — with a 5/5-then-6/6 A/B win streak at 5-10% CVR lifts. Zach Stuck supplies the operating doctrine that makes the volume matter: ~10 angle pillars per brand, an iron congruence rule (no ad without a page speaking its angle), 1-3 new funnels a week, 48-hour kill windows, and pages judged by **net-new ad spend unlocked at target ROAS**, not vanity CVR.

Neither of them published the publish rail. Our Shopify research fills that gap: the exact mechanism Replo uses under the hood — **additive theme files pushed via the Admin GraphQL API** — is available to any store through a merchant-created custom app token, no app review, no CLI setup, no theme editor, no Replo subscription.

**The product is a git repo that IS the tool.** Claude Code is the interface. There is no visual editor because the research says you don't need one: pages are copy vehicles built from archetypes ("your landing pages can definitely be uglier than your website" — Stuck; "start with the listicle because it's messaging, not design" — Plofker). The merchant's entire setup cost is pasting one API token.

## 2. What the research dictates (design constraints)

| Research finding | Design consequence |
|---|---|
| Brand design system as markdown → on-brand one-shots (Plofker) | `brands/{brand}/brand.md` is the first-class artifact; auto-extracted from the live site, human-refined once |
| Small template library beats bespoke (both) | 5 archetypes, not a component builder: listicle, 10-reasons advertorial, performance LP, enhanced PDP, hybrid |
| Offer > page (both) | Offers are a first-class file (`offers.md`); every page declares its offer; multiple offers across landers meet different AOV points |
| Angle pillars + congruence rule (Stuck) | `angles.md` pillar map; every page is born from a pillar; page brief = angle + offer + archetype |
| Copy is the bottleneck; raw AI copy is poor (Stuck) | Copy frameworks per archetype with voice rules from `brand.md`; human review gate before publish |
| Ship at 80%, polish winners only (Plofker) | Draft → preview → publish loop optimized for speed; no pixel-perfection pass until a page wins |
| 48-hour kill, 1-3 funnels/week (Stuck) | Pages are cheap, disposable, namespaced, and logged; deleting is one command |
| Meta's Andromeda reads page copy (Stuck) | Page copy deliberately keyword-loaded for the angle; one page per angle, not one mega-page |
| Native Shopify templates, not external hosting (Plofker) | Publish as theme files on the merchant's own domain; native cart/checkout/subscriptions |
| Judge on contribution/spend unlocked, not CVR alone (both) | `pages/index.md` test log records angle, offer, spend, result; winners get the polish pass |

## 3. Architecture

```
landing-pages/                  ← this repo = the tool
├── PLAN.md                     ← this file
├── research/                   ← the five research docs (the "why")
├── engine/                     ← brand-agnostic machinery
│   ├── CLAUDE.md               ← operator manual for any Claude session
│   ├── scripts/                ← zero-dependency Node 18+ scripts
│   │   ├── shopify.mjs         ← GraphQL client (env: SHOPIFY_STORE_DOMAIN, SHOPIFY_ADMIN_TOKEN)
│   │   ├── shopify-doctor.mjs  ← no-env: not connected + GMG-first setup; with env: read-only ping
│   │   ├── extract-brand.mjs   ← live site → brand tokens JSON (colors, fonts, radii)
│   │   ├── list-products.mjs   ← catalog + variants + selling plans → catalog.json
│   │   ├── push-page.mjs       ← --dry-run (no token); else themeFilesUpsert → draft Page. --publish needs LP_ALLOW_PUBLISH=1
│   │   ├── delete-page.mjs     ← rollback: page + theme files
│   │   └── screenshot.mjs      ← Playwright QA screenshots (mobile + desktop)
│   ├── SHOPIFY.md              ← connect Gas Monkey Garage first, not ByeFlakes
│   └── templates/              ← the 5 archetypes: Liquid skeletons + copy frameworks
├── brands/
│   ├── gasmonkey/              ← GMG-first workspace (3 TEST pages + gysot-home PAGE template)
│   └── byeflakes/              ← original brand workspace
│       ├── brand.md            ← design system as markdown (Plofker's mechanism)
│       ├── angles.md           ← pillar map (Stuck's mechanism)
│       ├── offers.md           ← offer library
│       ├── catalog.json        ← products/variants/selling-plan IDs (generated)
│       ├── config.json         ← store domain, theme id (no secrets)
│       ├── reference/          ← live-site snapshots for style matching
│       └── pages/
│           ├── index.md        ← test log: angle, offer, dates, spend, verdict
│           └── {slug}/
│               ├── brief.md    ← angle + offer + audience + awareness level
│               ├── section.liquid
│               └── template.json
└── .env                        ← SHOPIFY_* secrets (gitignored)
```

**Publish rail (from `research/shopify-publishing-options.md`):**
1. Find live theme: `themes(roles: [MAIN])`.
2. `themeFilesUpsert` → `sections/lp-{slug}.liquid` + `templates/page.lp-{slug}.json` (additive, namespaced, touches nothing existing; poll the async job).
3. `pageCreate { templateSuffix: "lp-{slug}", isPublished: false }` → draft.
4. Preview via admin link or unguessable handle + noindex; approve; `pageUpdate { isPublished: true }`.
5. Rollback = `pageDelete` + `themeFilesDelete`. Resilience = `themes/publish` webhook re-upsert (Phase 2); git holds canonical copies regardless.

**Auth (merchant, once, ~3 min):** Admin → Settings → Apps and sales channels → Develop apps → Create app → scopes `write_themes, write_online_store_pages, write_files, read_products` → Install → copy `shpat_` token into `.env`. No review, no exemption needed for custom apps.

**Cart/checkout on generated pages:** theme layout kept by default (pixels/consent/cart drawer intact); buy box posts to `/cart/add.js` with variant + `selling_plan` (Recharge subscriptions work natively); discount pre-applied via `/discount/CODE?redirect=/pages/{handle}`; straight-to-checkout CTAs via cart permalinks.

## 4. The five archetypes

Each ships as a Liquid skeleton (scoped CSS under `#lp-{slug}`, brand tokens as CSS variables at the top, mobile-first) + a copy framework the agent fills from `brand.md`/`angles.md`/`offers.md`.

1. **Listicle — "N Reasons Why {audience} Are Switching to {product}"** (start here — both experts). Hook header → numbered reasons (each: claim, proof, image) → offer block → reviews → FAQ → sticky CTA. Reason 1 = the angle's pain point verbatim; Andromeda-friendly keyword density on the pillar.
2. **10-Reasons Advertorial** (Plofker adapted it from Stuck). Editorial voice, third-person-ish, story lede before product mention (Stuck's 30-second rule applied to copy), soft CTA mid-page, hard CTA + offer at end. Deploy only after listicles are optimized.
3. **Performance LP** — standard lander with buy box: headline/subhead, benefit trio, buy box with variant + subscription toggle, social proof, objection handling (guarantee, shipping), FAQ.
4. **Enhanced PDP** — conversion-optimized product page as an alternate product template (`product.lp-{slug}.json`): rebuilt above-the-fold (80% of visitors never pass section two — Stuck), benefit-led carousel copy, sticky ATC.
5. **Dynamic hybrid** — listicle top + comparison chart ("us vs. legacy brand") + FAQ + reviews + shoppable buy box. Stuck's current top format at Mars.

(Quiz funnels: Phase 3 — they need an app or custom logic; the archetypes above cover the 24-hour loop first.)

## 5. The workflow loop (what a session looks like)

```
"Build a cortisol-angle listicle for ByeFlakes with the free-scalp-brush offer"
   ↓ agent reads brand.md + angles.md + offers.md + catalog.json
 1. brief.md          — angle, audience, awareness level, offer, headline candidates (2 min)
 2. section.liquid    — archetype skeleton + copy + brand tokens (one-shot to ~80%)
 3. local QA          — screenshot.mjs against a local static render; check against brand.md rules
 4. push-page.mjs     — theme upsert + draft page → preview URL for human review   ← HUMAN GATE
 5. approve → publish — pageUpdate isPublished: true
 6. index.md          — log angle/offer/date; 48h later log spend + verdict; kill or polish
```

Human-in-the-loop exactly twice: copy/design review at preview, and the kill/scale call. Everything else is the agent.

## 6. Measurement

- ByeFlakes already runs **Intelligems** — use it for page A/B splits when access allows; otherwise run Stuck-style: new page in its own ad set, judged on whether it adds net-new spend at target ROAS within 48h.
- Log everything in `pages/index.md` — the repo becomes the learning corpus (Plofker's "log learnings" doctrine), and the intelligence file for future briefs.

## 7. Roadmap

- **Phase 0 — scaffold (this commit):** engine scripts, listicle archetype complete, remaining archetype frameworks, ByeFlakes brand kit pre-seeded from the audit.
- **Phase 1 — first live pages (needs ByeFlakes token):** verify token, `list-products.mjs`, refine `brand.md` against their real theme, ship 2-3 listicles on distinct pillars (flake-embarrassment, scent-first, derm-authority), preview → publish → log.
- **Phase 2 — the intelligence layer (Plofker's "real alpha"):** pull Junip reviews + support themes into `intelligence.md` on a schedule; competitor watch (Nizoral, Head & Shoulders, Jupiter); `themes/publish` resilience webhook; ads-brief generator so every page ships with its 12-ad congruent toolkit.
- **Phase 3 — scale/productize:** hybrid + enhanced-PDP archetypes in rotation at 1-3 funnels/week; quiz archetype; second brand onboarded in <1 day to prove turnkey; optional metaobject "canvas" refactor (publishing without `write_themes`) if page volume gets high.

## 8. What's needed from Sanjay

1. **ByeFlakes access:** either collaborator access to their Shopify admin (then we create the custom app together) or have them create it (3-min flow above) and send the `shpat_` token + store domain. Goes in `.env`, never committed.
2. **Separate environment (2 min, UI-only):** claude.ai/code → Environments → New environment → name it (e.g. "Landing Pages") → attach the `MambaMercurial/landing-pages` repo. Sessions there start clean with this repo — fully separate from the inventory-planner and Robinhood work in "Mamba code."
3. Optional: ByeFlakes' Meta Ad Library link or top-spending ads, so first pages template the structure of proven winners (Stuck's method) rather than guessing angles.
