# Flakes (byeflakes.com) — Design System & Voice

*Pre-seeded 2026-08-05 from a live-site audit (`research/byeflakes-brand-audit.md`). Verify against the real theme once store access lands; re-run `extract-brand.mjs` after any redesign.*

## Tokens (for the `:root` block in every section)

```css
--lp-accent: #EE5E3E;        /* orange — CTAs, stars, emphasis */
--lp-accent-2: #00B0B9;      /* turquoise — secondary accents */
--lp-bg: #F2F1EC;            /* beige — page background, button text */
--lp-text: #0C2340;          /* navy — primary text */
--lp-radius: 6px;            /* soft-square; pills (100px) for badges only */
--lp-font-body: 'banana-grotesk', system-ui, sans-serif;
--lp-font-display: 'gt-alpina', Georgia, serif;
```

Extra palette: royal `#0B2F48`, denim `#003A70` (announcement text), light aqua `#71E9F1`, warm gray `#E8E7E3`, navy 50% overlay `#0C234080`.

## Fonts (self-hosted — reference their existing CDN files, don't re-upload)

```css
@font-face { font-family: 'banana-grotesk'; src: url('https://www.byeflakes.com/cdn/shop/t/17/assets/BananaGrotesk-Regular.woff2') format('woff2'); font-display: swap; }
@font-face { font-family: 'gt-alpina'; src: url('https://cdn.shopify.com/s/files/1/0665/9106/4385/files/GT-Alpina-Standard-Light.woff2') format('woff2'); font-weight: 300; font-display: swap; }
@font-face { font-family: 'gt-alpina-tw'; src: url('https://cdn.shopify.com/s/files/1/0665/9106/4385/files/GT-Alpina-Typewriter-Regular.woff2') format('woff2'); font-display: swap; }
```

Usage: GT Alpina (light serif) = display headlines; Banana Grotesk = body/UI/buttons; GT Alpina Typewriter = small accent labels. Signature quirk: deliberate mixed-case letters in display headings ("100% NATUrAl FRAGRANCE") — use sparingly, one heading per page max.

## Buttons

Chunky orange rectangles: `background: var(--lp-accent); color: var(--lp-bg); border-radius: 6px; padding: 18px 32px+; font-family: banana-grotesk; font-weight: 700`.

## Logo & assets

- Logo: https://www.byeflakes.com/cdn/shop/files/Flakes_Brand-Identity_Logo_0a7f4cab-a68d-412e-b308-2c0501bf21fb.png
- Favicon: https://www.byeflakes.com/cdn/shop/files/flakes-favicon_522f9349-738a-4981-96de-8b02da544687_32x32.png
- Raw site snapshots: `reference/`

## Voice

Witty, punchy, irreverent men's-grooming humor. Confident but never clinical-cold; science delivered with a smirk. Verbatim register samples (use as calibration, quote reviews exactly):

- "So effective, we almost feel bad for dandruff."
- "Designed by dermatologists. Feared by dandruff."
- "A formula cleaner than a monk's conscience."
- "It's like getting 'noogies' from an angel."
- "And while it's not been proven, we also hear our pyrithione zinc does Crossfit."
- "Clock in at night, wake up better... No gimmicks. No stickiness."
- Scent poetry style: "Sweet, woodsy and warm. There's a reason cedar closets are the gold standard."

Rules: short sentences; jokes land in the proof line, never in the claim line; "you" voice; never mock the customer, only the problem (and legacy brands, gently).

## Verified claims bank (don't invent beyond these)

- 2% pyrithione zinc — double the typical 1% (vs legacy brands)
- Designed with Dr. Bobby Buka (founder/CEO, The Dermatology Specialists, 40+ NYC locations; Chief Science Officer at Flakes)
- Founder Jason Goode: decade of dandruff/seb derm, dandruff-related hair loss in 2020 (Brooklyn, founded 2022)
- No sulfates, parabens, PEGs, phthalates, or synthetic fragrance
- Ingredients: peppermint oil, tea tree oil, MCT oil; Night Shift serum: salicylic acid, hyaluronic acid, saw palmetto, biotin, copper peptides
- Social proof: 1,524+ Junip reviews (homepage), "Over a million bottles sold," "200+ 5 Star Reviews" (LP), **4.39** average from homepage Junip widget in `reference/home.html` (`aria-label="4.39 stars, 1524 reviews"`)
- Subscriptions: Recharge, ships every 60 days, skip/modify/cancel anytime
- Science citation used on their LPs: Trüeb et al. 2018, Int'l Journal of Trichology
- UNVERIFIED (do not use until confirmed): money-back guarantee **terms** (FAQ only says email hello@byeflakes.com; live Meta ads say 30-day — flag, don’t invent a policy). Star average is now confirmed at 4.39 via the homepage widget snapshot.

## Tech notes

- Custom theme "flakes/site-edits" (id 183732109633), OS 2.0. Existing LPs are Replo (`page.replo*` style) — our namespace `lp-*` cannot collide.
- Apps that matter to pages: Junip (reviews), Recharge (subs — selling plans available to /cart/add.js), Rebuy (upsells), Intelligems (A/B + price tests — coordinate before running our own splits), Klaviyo, OneText, Triple Whale.
- Their existing pages to study before writing ours: /pages/enddandruff-lp, /pages/10-reasons, /pages/so-effective, /pages/flakes-landing-page (snapshots in `reference/`).
