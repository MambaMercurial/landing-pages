# ByeFlakes.com — Brand & Tech Audit

Audited 2026-08-05 via live fetch of byeflakes.com. Domain canonicalizes to `https://www.byeflakes.com`. Brand name is simply **"Flakes"** (og:site_name: "Flakes"; tagline: "The Best-Smelling and Most Effective Anti-Dandruff Products").

Raw HTML/CSS/JSON snapshots live in `../brands/byeflakes/reference/` (home.html, pdp.html, about.html, faq.html, lp.html, base.css, products.json).

## Brand tokens

**Colors** (exact CSS custom properties defined in theme `<head>` on every page):
- `--orange: #EE5E3E` — primary accent / CTA background (most-used hex on homepage: 42x); also Junip star color (`--junipStarColor: #EE5E3E`)
- `--turquoise: #00B0B9` — secondary accent (34x)
- `--beige: #F2F1EC` — background / button text (18x)
- `--navy: #0C2340` — primary text color (13x)
- `--royal: #0B2F48` — dark blue variant
- `--denim: #003A70` — used in announcement bar text
- Minor: `#3FB9CB`, `#172B48`, `#E8E7E3`, `#71E9F1`, `#0C234080` (navy 50% overlay), `#fff`

**Fonts** (all self-hosted @font-face, no Google Fonts):
- `banana-grotesk` (Banana Grotesk) — body/UI/buttons. Files: `//www.byeflakes.com/cdn/shop/t/17/assets/BananaGrotesk-Regular.woff2` (+ RegularItalic)
- `gt-alpina` (GT Alpina Standard Light) — display serif. `https://cdn.shopify.com/s/files/1/0665/9106/4385/files/GT-Alpina-Standard-Light.woff2` (+ .woff)
- `gt-alpina-tw` (GT Alpina Typewriter Regular) — accent/typewriter style. `https://cdn.shopify.com/s/files/1/0665/9106/4385/files/GT-Alpina-Typewriter-Regular.woff2`

**Logo & favicon**:
- Logo: `https://www.byeflakes.com/cdn/shop/files/Flakes_Brand-Identity_Logo_0a7f4cab-a68d-412e-b308-2c0501bf21fb.png?v=1680805338`
- Favicon: `https://www.byeflakes.com/cdn/shop/files/flakes-favicon_522f9349-738a-4981-96de-8b02da544687_32x32.png?v=1673454482`
- OG image: `https://www.byeflakes.com/cdn/shop/files/Screen_Shot_2023-03-02_at_5.50.04_PM.png?v=1680805478` (1750x1258)

**Buttons / shape language** (from `/cdn/shop/t/17/assets/base.css`):
- Primary button: `padding: 18px 100px; background-color: var(--orange); color: var(--beige); border-radius: 6px; font-family: banana-grotesk` — chunky orange rectangles, beige text
- Dominant radius: **6px** (8 uses); also `100px`/`100%` for pills/circles, `16px` and `4rem` for cards. Vibe: mostly soft-square 6px, occasional full-round pills.
- Playful stylization: mixed-case headings on LPs ("100% NATUrAl FRAGRANCE" — deliberate typographic quirk)

## Tech stack
- **Shopify confirmed**: `Shopify.theme = {"name":"flakes/site-edits","id":183732109633,"schema_name":"Custom Theme","schema_version":"1.0.0","theme_store_id":null,"role":"main"}` — a fully **custom theme** (theme id t/17 in asset paths), not a theme-store theme. `/products.json` is open. Shop: `byeflakes.myshopify.com`, shop_id 66591064385. Shop Pay enabled.
- **Page builder — Replo**: landing pages (e.g. `/pages/enddandruff-lp`) are Replo-built (hundreds of `replo-component-root`, `replo-carousel`, `replo-collapsible`, `replo-add-product-variant-to-cart` DOM markers; loader `https://c.albss.com/p/l/loader.iife.js` = Replo/alb). One legacy **GemPages** embed script block also present on PDP.
- **Apps detected** (script tags across home + PDP):
  - Reviews: **Junip** (`scripts.juniphq.com/v1/junip_shopify.js`)
  - Subscriptions: **Recharge** (rc-widget CSS in base.css, rechargecdn.com)
  - Upsell/cross-sell: **Rebuy**
  - A/B & price testing: **Intelligems** + **Elevate A/B**
  - Email/SMS: **Klaviyo** (company_id VPTjd9), **OneText** SMS
  - Attribution/analytics: **Triple Whale**, **Microsoft Clarity**, Hotjar, `pixel.dashfi.dev` (Dash)
  - Affiliate: **ShareASale** (merchant id 140203), **Skimlinks**
  - Fraud: NoFraud + Signifyd
  - Misc: "Discount on Cart Pro", Yoast SEO for Shopify

## Catalog & offers
Only **3 products** live (`/products.json`), vendor "Flakes":
1. **Flakes Complete Bundle** (`/products/flakes-complete-bundle`, type Bundle) — the hero product. Shampoo (2% pyrithione zinc, cooling peppermint) + conditioner (MCT oil). Variants: Two Bottles sub **$39** (compare $49) / Four Bottles sub **$68** (compare $98) / One-time **$49** / One Set + Travel sub $49 (compare $89) / Hair Growth & Scalp Health set (adds serum) sub **$86** (compare $124) / one-time $124; refill variants too.
2. **Night Shift** (`/products/night-shift-hair-growth-scalp-health-serum`, Hair Serum) — nightly hair-growth + scalp serum. Sub **$60** (compare $75), one-time **$75**. Launched Nov 2025.
3. **Scalp Brush** (`/products/scalp-brush`, Accessories) — **$15**.

**Subscriptions**: Recharge; "Ships every 60 days", "Skip, modify, or cancel anytime". Sub discount ~20-30% vs one-time.
**Current offers**: sitewide announcement bar "**END DANDRUFF & GET 30% OFF + Free shipping**"; "Free scalp brush with first shipment ($15 value)"; "50% off Travel Size on first shipment ($10 savings)"; a "20% off orders" mention (likely popup/email capture). Cart note: "Ships in 3-5 Business Days Due to High Demand". No visible coupon code strings (Intelligems likely runs price tests).
**Retail**: also sells on Amazon (ASIN B0D8RHTDBC, Flakes brand store).

## Positioning & voice
- **Who**: men with dandruff/seborrheic dermatitis, expanding into male hair-loss-adjacent worry ("Beat Dandruff and Keep Your Hair."). Kid-safe per FAQ.
- **Angle**: derm-designed, science-backed, "clean" (no sulfates/parabens/PEGs/phthalates/synthetic fragrance), better-smelling than legacy brands, 2x the pyrithione zinc (2% vs 1%). Cites Trüeb et al. 2018, Int'l Journal of Trichology on LP.
- **Ingredients**: 2% Pyrithione Zinc, Peppermint Oil, Tea Tree Oil, MCT Oil (S&C); serum adds Salicylic Acid, Hyaluronic Acid, Saw Palmetto, Biotin, Copper Peptides.
- **Social proof**: Junip reviews — "**1524 reviews**" on homepage; "Over a million bottles sold. Consistently rated 5 stars." (PDP); "200+ 5 Star Reviews" (LP); homepage sections "Real results from real scalps.", "Backed by Science".
- **Voice** — witty, punchy, irreverent men's-grooming humor. Sample quotes:
  - "So effective, we almost feel bad for dandruff."
  - "It's like getting 'noogies' from an angel." (scalp brush)
  - "A formula cleaner than a monk's conscience."
  - "Designed by dermatologists. Feared by dandruff."
  - "Clock in at night, wake up better... No gimmicks. No stickiness." (Night Shift)
  - "And while it's not been proven, we also hear our pyrithione zinc does Crossfit." (FAQ)
  - "Auto-Renew = Dandruff Free." / "Good things take time." (6-month journey framing for subscription retention)
  - Scent poetry: "Sweet, woodsy and warm. There's a reason cedar closets are the gold standard."
- **Founder story** (About page + Tracxn): founded 2022, Brooklyn, by **Jason Goode** ("Jason G."), who battled dandruff/seb derm for a decade and had dandruff-related hair loss in 2020; co-developed with **Dr. Bobby Buka** (founder/CEO of The Dermatology Specialists, 40+ NYC locations; Chief Science Officer at Flakes).

## Marketing footprint
- **Existing Replo landing pages** (templates to match/beat): `/pages/enddandruff-lp`, `/pages/enddandruff-lp-v2`, `/pages/flakes-landing-page` ("Our formula works. This is not a head-scratcher."), `/pages/10-reasons`, `/pages/10-reasons-2`, `/pages/complete-bundle`, `/pages/nightshift`, `/pages/nightshiftbundle`, `/pages/travel-size-offer`, `/pages/so-effective`, `/pages/quiz`, `/pages/creators` (influencer/UGC program page), `/pages/daydreamer-home-page`, `/pages/original`.
- **Blog** (`/blogs/news`): SEO content — zinc/pyrithione science, dandruff vs dry scalp, "Nizoral vs Flakes" competitor comparison, diet & dandruff, routine-building.
- **Social**: instagram.com/byeflakes, facebook.com/byeflakes. Heavy TikTok UGC/influencer presence (creators like @Jacob DeRue; a "business roast" series analyzed their sales pages). Meta pixel present via the tracking stack.
- **Channels**: Amazon storefront, ShareASale affiliate program (merchant 140203), Skimlinks, OneText SMS, Klaviyo email.

## Gaps / unknowns
- Exact Recharge discount % per plan not extracted (selling-plan JSON not exposed in fetched HTML; variant compare-at prices imply ~20-30% sub savings).
- Junip average star rating numeric value not found in source (only counts: 1,524 reviews).
- Meta Ad Library contents not directly fetched — brand appears TikTok/affiliate-driven, minimal earned press.
- Banana Grotesk weights beyond Regular/Italic unknown; headings may use GT Alpina Light — exact heading font-size scale not catalogued.
- `/pages/flakes-checkout-2024-03-30...` and `/pages/untitled-4e6192` exist but weren't fetched (likely test/orphan pages).
- Whether GemPages is still actively used (single legacy embed) vs fully migrated to Replo — Replo is clearly the active builder.

**Key source URLs**: https://www.byeflakes.com/ | /products.json | /products/flakes-complete-bundle | /pages/about | /pages/faq | /pages/enddandruff-lp | /cdn/shop/t/17/assets/base.css | sitemap_pages_1.xml | https://tracxn.com/d/companies/flakes/__sEP-Q2fIiv05C2cqXMPzm3DoNUXIuKUrCcrjUc0cs4Y | https://thingtesting.com/brands/flakes | https://www.amazon.com/dp/B0D8RHTDBC
