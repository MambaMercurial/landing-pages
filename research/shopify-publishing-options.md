# Shopify LP Publishing — Technical Options

Researched 2026-08-05 against current Shopify docs.

**Context (API currency, 2025–2026):** REST Admin API is legacy as of Oct 1, 2024; new public apps must be GraphQL-only since April 1, 2025. Theme + theme-file management landed in GraphQL Admin in `2024-10` (`themeCreate`, `themePublish`, `themeFilesUpsert`, `themeFilesCopy`, `themeFilesDelete`, `theme`/`themes` queries). Use latest stable GraphQL version (2026-07 as of today). Endpoint: `POST https://{shop}.myshopify.com/admin/api/{version}/graphql.json` with `X-Shopify-Access-Token`.
Sources: https://shopify.dev/changelog/introducing-theme-and-theme-file-management-in-the-admin-graphql-api, https://shopify.dev/docs/api/admin-rest/latest/resources/asset

**Critical gating fact:** The theme-file write restriction ("needs write_themes **and an exemption from Shopify**") applies to **apps distributed through the Shopify App Store**. A merchant-created custom app (Admin → Settings → Apps and sales channels → Develop apps) or a Partner-Dashboard custom app installed on one store can be granted `write_themes` and use `themeFilesUpsert` / REST Asset PUT with **no exemption and no review**. This is exactly the page-builder exemption category (Replo/PageFly/GemPages/Shogun hold this exemption as public apps). For a turnkey generator using per-merchant custom apps, theme writes are fully available.
Sources: https://shopify.dev/docs/apps/build/online-store/asset-legacy, https://shopify.dev/docs/api/admin-graphql/latest/mutations/themeFilesUpsert

---

## Option 1 — OS 2.0 alternate JSON templates + custom sections (RECOMMENDED CORE)

**How it works.** Push two files to the theme: `sections/lp-custom.liquid` (all markup/CSS/JS inline or via an `assets/` file) and `templates/page.custom-lp.json` referencing that section. Create a Page and set `templateSuffix: "custom-lp"`. Shopify routes `/pages/{handle}` through the alternate template. Fully additive — zero existing files touched.

**JSON template facts:** filename must be `page.{suffix}.json`; can't coexist with a `.liquid` of same name; root schema = `{ "layout": "theme"|false|"<layoutname>", "wrapper": ..., "sections": {...}, "order": [...] }`; max 25 sections / 50 blocks per section; 1,000 JSON templates per theme; `"layout": false` renders without `theme.liquid` (full design freedom, but then no theme-editor customization — fine, we don't want the editor). Keep the default layout if you want theme header/footer + cart drawer; use `"layout": false` for full-bleed LPs.
Sources: https://shopify.dev/docs/storefronts/themes/architecture/templates/json-templates, https://shopify.dev/docs/storefronts/themes/architecture/templates/alternate-templates

**API calls:**
- `query { themes(first: 10, roles: [MAIN]) { nodes { id name } } }` — find live theme
- `mutation themeFilesUpsert($files: [OnlineStoreThemeFilesUpsertFileInput!]!, $themeId: ID!)` — body types `TEXT`, `BASE64`, or `URL`; max 50 files/request; returns async `job { id }` — poll job or re-query `theme.files` before generating preview links
- `mutation pageCreate($page: PageCreateInput!)` — `{ title, handle, templateSuffix: "custom-lp", isPublished: false }`; scopes `write_online_store_pages` or `write_content`
- Cleanup: `themeFilesDelete`, `pageDelete`

**Live theme vs duplicated theme.** Writing net-new files to the LIVE theme is low-risk (nothing existing is modified) and is what Replo does. Theme-editor conflicts only occur on files both parties edit — since `page.custom-lp.json` is a file the merchant isn't editing, conflict probability is ~nil. A duplicated theme is *more* dangerous for this use case: publishing a stale duplicate destroys merchant edits made since duplication. Safer pattern for preview only: upsert files to an unpublished copy, preview with `preview_theme_id`, then upsert the same files to MAIN on "publish" — never `themePublish`.

**Gotchas:** namespace everything (`sections/lp-*`, `templates/page.lp-*.json`, `assets/lp-*`) like Replo's `replo-` prefix; theme switches by the merchant drop your files — Replo listens to the `themes/publish` webhook and re-saves assets (and notes the webhook doesn't fire on `shopify theme push`); async job means eventual consistency (usually seconds); sections in JSON templates without `presets` can't be removed in the editor (good — sticky).

**Pros:** native URL (`/pages/slug` on custom domain), full Liquid power (product objects, `{% form 'product' %}`, `{{ routes.cart_add_url }}`), SEO-rendered server-side, theme CSS/JS available if you keep layout, works with all cart/checkout/discount/subscription (selling plan) machinery.
**Cons:** files live in merchant's theme (theme switch loses them); need job polling; per-store custom app token needed with `write_themes`.
**Risk to existing theme:** minimal (additive only). **Effort:** low-medium. **Best overall fit.**

---

## Option 2 — Plain Shopify Pages with raw HTML in `body`

`pageCreate` with `body` = raw HTML, rendered inside the theme's default page template — wrapped in the theme's `.page-width`/`.rte` containers with theme header/footer. Liquid in `body` is **not rendered**; CSS is unscoped and collides with theme styles; no `{% form %}` (hand-written `/cart/add` forms do work).
**Verdict:** only acceptable for text-ish pages. Zero risk, trivial effort, hostage design fidelity.

---

## Option 3 — Single "canvas" renderer section + metaobject/metafield data (RECOMMENDED DATA LAYER, LATER)

Install ONE generic section (`sections/lp-canvas.liquid`) + one template (`page.lp.json`) once per store. Page content lives as data: page metafields (`json` type) or metaobjects (`landing_page` type). Renderer reads and renders block types. New LP = `pageCreate` + `metafieldsSet` — **no theme writes after initial install**.

Variant: metaobjects with **web presence** get their own URLs rendered by `templates/metaobject/{type}.json` — pages resource not even needed.

**API:** `metaobjectDefinitionCreate`, `metaobjectCreate`, `metaobjectUpsert`, `metafieldsSet` (scopes: `write_metaobject_definitions`, `write_metaobjects`, `write_content`); one-time `themeFilesUpsert` for the renderer.
**Pros:** after bootstrap, publishing needs no `write_themes`; instant updates; versionable data; agent emits JSON, not Liquid.
**Cons:** expressiveness capped by the renderer's block vocabulary unless it has a raw-liquid/html block type (metafield `json` values cap ~2MB).
**Verdict:** great at scale/many pages; for one-off bespoke designs Option 1/6 with generated code is more direct.

---

## Option 4 — Theme app extensions / app blocks

Requires a real Partner-Dashboard app + CLI deploys; blocks must be placed via the theme editor or by writing template JSON anyway; extension content is versioned per-app-release, not per-store — no per-page bespoke code path. Admin-created custom apps **cannot use extensions at all**.
**Verdict:** wrong tool for AI-generated bespoke LPs; right tool only for a future public app with a fixed renderer (pair with Option 3 data).

---

## Option 5 — App proxy (`/apps/*`, `/a/*`, `/tools/*`, `/community/*`)

App (Partner Dashboard) maps `https://store.com/apps/lp/*` to your server. Respond with `Content-Type: application/liquid` and **Shopify renders the Liquid server-side in the shop's theme context** — including theme layout (or `{% layout none %}`). Cart forms work (first-party POST to `/cart/add`), Liquid objects available, no theme files at all.
**Limits:** `Set-Cookie` stripped; responses may be cached; `/apps/*` URL aesthetics; HMAC verification; requires hosting a live server; not available to admin-created custom apps (needs Partner Dashboard app; single-store custom app from Partners works without review).
**Verdict:** strong #2 architecture; best when you want zero theme footprint and don't mind running a backend.
Source: https://shopify.dev/docs/apps/build/online-store/app-proxies

---

## Option 6 — Full-bleed Liquid template: `templates/page.xyz.liquid` + `{% layout none %}`

Same push mechanics as Option 1 but the template contains the complete document (own `<head>`). 100% design freedom; theme CSS/JS never loads.
**What still works:** `<form action="/cart/add" method="post">` with `id` (variant) + `quantity` + `selling_plan` inputs; AJAX Cart API; `/checkout`; cart permalinks `/cart/{variant_id}:{qty}`; discount pre-fill via `/discount/CODE?redirect=/pages/xyz`; Liquid objects (`all_products['handle']`, limit 20/template), `{% form 'product' %}`.
**What you lose (no `content_for_header`):** Shopify's script harness — Web Pixels / native analytics / Google & Meta channel pixels, consent banner / Customer Privacy API, ScriptTag-injected subscription widget UIs — does not load. Checkout still tracks. Mitigations: keep theme layout (Option 1) when pixels/consent matter, or hand-add gtag/Meta pixel + consent tooling. Subscriptions still work at the mechanics level via `selling_plan` in the add-to-cart post.
**Verdict:** use `layout: theme` by default; reserve `layout none` for campaign pages where you accept the analytics/consent tradeoff and hand-roll pixels.

---

## Option 7 — Headless (Hydrogen / Storefront API)

Separate hosting + deploy pipeline; rebuild cart UX via Storefront API; loses theme cart/discount/app ecosystem (subscription apps, bundles, upsells need reintegration); cross-subdomain analytics stitching. **Absurd overhead for landing pages on an existing theme store.**

---

## Option 8 — How Replo / GemPages / Shogun / PageFly actually do it

All four are **page-builder-exempt Asset API apps** — they write files into the merchant's theme. Replo specifics (from their docs): publishing a page creates prefixed theme files — `templates/page.replo.my-page.liquid` and `sections/replo-my-section.liquid` — saved to the **current published theme**; they watch the `themes/publish` webhook to re-copy their files when a merchant switches themes. PageFly/GemPages similarly create alternate templates (`page.pagefly-*`, `page.gem-*`) plus an app embed for their runtime CSS/JS. **The industry-standard mechanism is exactly Option 1 + theme-switch webhook resync.**
Sources: https://support.replo.app/articles/1716492430-shopify-sections, https://support.replo.app/articles/1713091731-switching-shopify-themes

---

## Option 9 — Auth: per-store custom app Admin token

Merchant flow (no Shopify review, ~3 minutes): Admin → Settings → Apps and sales channels → Develop apps → enable custom app development → Create app → Configure Admin API scopes → Install → reveal `shpat_...` Admin API access token (shown **once**). Token doesn't expire; scoped per store.
**Exact scopes for the recommended stack:**
- `write_themes` (+ implied `read_themes`) — themeFilesUpsert/Delete, theme queries
- `write_online_store_pages` **or** `write_content` — pageCreate/Update/Delete
- `write_files` (+ `read_files`) — fileCreate, stagedUploadsCreate
- `read_products` — product/variant IDs, prices, selling plans
- Optional: `write_metaobjects`, `write_metaobject_definitions` (Option 3), `read_purchase_options` (selling plan IDs for subscription CTAs)
Caveat: admin-created custom apps can't have extensions, app proxies, or protected scopes — fine for Options 1/2/3/6.

---

## Option 10 — Preview flows

- **Draft page:** `pageCreate` with `isPublished: false` → not publicly visible; merchant previews via admin. Flip live with `pageUpdate { isPublished: true }` or schedule with `publishDate`.
- **Unpublished-theme preview:** push files to an unpublished copy, share `https://{shop}/pages/{handle}?preview_theme_id={themeId}`. Works for anyone with the link on live stores.
- **Cleanest turnkey flow (live theme, zero risk):** upsert template+section to the LIVE theme (net-new files affect nothing), create the page **unpublished**, preview via admin preview link, or publish under an unguessable handle with `<meta name="robots" content="noindex">` until approved.

---

## Cross-cutting: fonts, images, cart

**Brand fonts in an isolated template.** Upload `*.woff2` via `themeFilesUpsert` to `assets/lp-brandfont.woff2` (BASE64), then `@font-face { src: url('{{ 'lp-brandfont.woff2' | asset_url }}') format('woff2'); font-display: swap; }` + preload. Or Files API upload → `cdn.shopify.com` URL hard-coded (Shopify CDN sends `Access-Control-Allow-Origin: *`). For ByeFlakes specifically: their fonts are already on their own CDN — reference the existing URLs.

**Image hosting via Files API.** (a) `fileCreate` with `originalSource` = any public URL (Shopify fetches it) — simplest for an agent; (b) `stagedUploadsCreate` → POST binary → `fileCreate`. Poll `files` query for `fileStatus: READY`; CDN URLs support on-the-fly resizing (`&width=800`). Scope `write_files`. Or drop images into theme `assets/` via `themeFilesUpsert` and use `asset_img_url`.

**AJAX Cart API (theme-rendered pages).**
- `POST /cart/add.js` — `{ items: [{ id: <variantId>, quantity: n, selling_plan: <planId>, properties: {...} }] }` (`selling_plan` = subscriptions via native selling plans; Recharge uses these)
- `GET /cart.js`, `POST /cart/update.js`, `POST /cart/change.js`, `POST /cart/clear.js`
- `sections` param on add/change returns re-rendered section HTML (Bundled Section Rendering) — lets the LP refresh the theme's cart drawer after add
- Discounts: `GET /discount/{CODE}?redirect=/pages/{handle}` sets the discount cookie for checkout; cart permalink `https://{shop}/cart/{variantId}:{qty}?discount=CODE` for straight-to-checkout CTAs
- Checkout itself is untouched — anything that lands items in the cart gets full native checkout, discounts, Shop Pay, subscriptions.
Source: https://shopify.dev/docs/api/ajax/reference/cart

---

## Recommended architecture — turnkey generator

**Pattern: "Replo-without-the-editor" — additive OS 2.0 files on the live theme + Page resource + Files CDN.**

1. **Onboard (once per store):** merchant creates admin custom app, grants `write_themes, write_online_store_pages, write_files, read_products`, pastes `shpat_` token. Verify with `query { shop { name primaryDomain { url } } themes(first: 5, roles: [MAIN]) { nodes { id } } }`.
2. **Generate:** agent writes `sections/lp-{slug}.liquid` (self-contained: scoped CSS under a `#lp-{slug}` root, inline JS, `{% form 'product' %}` or `/cart/add.js` fetch), `templates/page.lp-{slug}.json` (`"layout": "theme"` default; `false` for full-bleed campaign pages), plus any `assets/lp-{slug}-*.{css,js,woff2}`.
3. **Assets:** images → `fileCreate(files: [{ originalSource: "<url>", contentType: IMAGE }])`, poll for `READY`, substitute CDN URLs (or push small assets via `themeFilesUpsert` BASE64).
4. **Push:** one `themeFilesUpsert` (≤50 files) against the MAIN theme ID; poll returned `job` until done. Never touch non-`lp-` files. Idempotent redeploys = same mutation.
5. **Page:** `pageCreate({ title, handle, templateSuffix: "lp-{slug}", isPublished: false })`.
6. **Preview:** admin preview link, or temporarily publish under an unguessable handle with `noindex`; optional: stage on an unpublished theme copy and share `?preview_theme_id={id}`.
7. **Publish:** `pageUpdate({ isPublished: true })` + final handle. Rollback = `pageUpdate(isPublished:false)` / `pageDelete` + `themeFilesDelete`.
8. **Resilience:** register `themes/publish` webhook to detect theme switches and re-upsert `lp-*` files into the new MAIN theme; keep canonical copies of every generated file in the repo.
9. **Evolution paths:** many-pages scale → Option 3 (canvas section + metaobject data); multi-tenant SaaS later → Partner app with page-builder Asset exemption or app proxy for zero-theme-footprint mode.

**Why not the others:** Pages-only (2) can't hit design fidelity; theme app extensions (4) require editor placement + can't carry per-page bespoke code; app proxy (5) adds a hosting dependency and `/apps/*` URLs (keep as fallback); headless (7) is a platform migration, not a page publisher.
