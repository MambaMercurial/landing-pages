# Gas Monkey Garage (gasmonkeygarage.com) — Design System & Voice

*Pre-seeded 2026-08-17 from a public storefront audit (`reference/`). Public HTML + `/products.json` only — no Admin API, no theme writes. Verify against the real theme once a custom-app token lands; re-run `extract-brand.mjs` after any redesign.*

## Tokens (live Dawn t/583 — see `reference/theme-tokens.md`)

```css
--color-background: 233, 233, 233; /* page #e9e9e9, scheme 1 */
--color-foreground: 18, 18, 18;    /* text #121212 */
--lp-bg: #e9e9e9;
--lp-text: #121212;
--lp-cta: #48FF00;                 /* promo / PDP / Easy Entries / ENTER NOW */
--lp-cta-text: #121212;
--lp-merch-cta: #FF8C00;           /* merch-grid ATC only */
--lp-merch-cta-text: #000000;
--lp-promo: #2027b9;               /* one announcement bar */
--lp-timer-bg: #f8f6f2;
--lp-timer-text: #282828;
--lp-radius: 12px;
--lp-merch-radius: 8px;
--font-heading-family: 'Passion One', sans-serif;
--font-body-family: 'Rethink Sans', sans-serif;
```

Header is scheme 4: sticky `#000` bar, white type, white logo. Not a cream header.
Do not use `#0A0A0A` as the page background. Do not use `#FF6600` as a primary accent.
Scheme-1 black/white Dawn buttons are generic theme buttons only — not every ATC.

## Fonts (Google fonts used on the live Dawn theme — don't re-upload)

```css
@import url('https://fonts.googleapis.com/css2?family=Passion+One:wght@400;700&family=Rethink+Sans:wght@400;600;700&display=swap');
```

Usage: Passion One = headlines and buttons (700 / 24px). Rethink Sans = body and uppercase nav. Do not use Saira. Signature quirk: loud all-caps lines ("GET YOU SOME OF THAT !", "GYSOT.").

## Buttons

- Promo / PDP / Easy Entries / ENTER NOW: `#48FF00` fill, `#121212` label, Passion One 700 24px, radius 12px.
- Merch-grid ATC only: `#FF8C00` fill, `#000` label, radius 8px.
- Do not paint the announcement bar neon. Do not make every CTA the scheme-1 black button.

## Logo & assets

- Logo (black header): https://www.gasmonkeygarage.com/cdn/shop/files/gas-monkey_1.png?v=1761008480
- Homepage ZR1X hero (desktop): https://www.gasmonkeygarage.com/cdn/shop/files/CORVETTE-ZR1X-_-MYSTERY-TRUCK---300XDESKTOP.png
- Homepage ZR1X hero (mobile): https://www.gasmonkeygarage.com/cdn/shop/files/CORVETTE-ZR1X-_-MYSTERY-TRUCK---300XMOBILE.png
- Raw snapshots: `reference/` (storefront only)

## Voice

Richard Rawlings / *Fast N' Loud* / Dallas garage. Loud, short, first-person garage talk. **GYSOT** = "Get you some of that." Official merch + sweepstakes, not cream editorial.

Verbatim register samples (use as calibration, quote reviews exactly):

- "GET YOU SOME OF THAT !"
- "GYSOT."
- "Grab Easy Entries for a chance to Win this BADASS 2026 Corvette ZR1X!"
- "WIN THIS CORVETTE ZR1X"
- "1,250 HP | FASTER THAN ANY HYPERCAR | ENTER TO WIN ZR1X"
- "ALL ORDERS GET 350X EASY ENTRIES"
- "HE WON THE ZR1X AND TOOK THE CASH INSTEAD. NOW IT'S YOUR TURN."
- "Gas Monkey Garage is giving it away. Enter to win now."
- "The tee that built the brand. Wear it proud and live the legend."
- "Fueled by gasoline and poor decisions."
- "Clean it, shine it, and make it mean the Gas Monkey way."

Rules: short sentences; all-caps for the punch line, not the whole page; "you" voice; never mock the customer; never invent legal claims about the sweepstakes — restated live-site language only.

## Verified claims bank (don't invent beyond these)

From the public homepage + product JSON, 2026-08-17:

- Official Gas Monkey Garage merch store (Shopify Plus). Meta description: "Shop Gas Monkey Garage Official Merchandise. Everything From Richard Rawlings Favorite Tee to clothes worn on Fast N' Loud."
- Dallas garage. Digital Easy Entry copy: "Digital delivery direct from Dallas, Texas."
- Homepage social proof widget: **1,302,423 CUSTOMERS** / "Who have joined the Gas Monkey Crew" / **33839 reviews**
- Homepage announcement: "ALL ORDERS GET 350X EASY ENTRIES" and "1,250 HP | FASTER THAN ANY HYPERCAR | ENTER TO WIN ZR1X"
- Current homepage energy is a **2026 Corvette ZR1X** giveaway plus Easy Entries SKUs
- Easy Entries (collection `/collections/easy-entries`, prices as listed): Value $45 / Bronze $75 / Silver $100 / Gold $200 / Platinum $300 / Diamond $500 / GMG VIP $999.99. This audit found those seven SKUs **available**. An earlier scrape reported many sold out — do not hard-code sold-out in copy; availability moves.
- Core merch price band on the homepage: tees from **$39** (S–XL; 2XL $41, 3XL–5XL $43), hoodies from **$64** (S–XL; 2XL $67, 3XL–5XL $70)
- Car care bottles **$25**; Premium Graphene Detail Spray / Premium Ceramic Soap **$30**; GMG Car Cleaner Bundle **$110**; Premium Car Cleaner Bundle **$120**
- Classic Monkey Tee PDP: 100% cotton; oversized Gas Monkey face on the back; "Hand selected by Richard Rawlings himself"; official GMG product
- Car Cleaner Bundle PDP: "the same cleaners, washes, and protectants used inside Gas Monkey Garage"; "Ships within the United States only"
- Homepage legal (verbatim, do not expand): "NO PURCHASE NECESSARY. Ends 8/10/2026. Must be: i) a legal US resident of the 48) contiguous United States or DC and age of majority or ii) a legal resident of Canada (excl.Quebec) and age of majority at time of entry. Subject to Official Rules available here. Void where prohibited." Additional homepage line: "Subject to Official Rules available at sharedsweeps.com/rules . Void where prohibited. Sponsored By Shared Sweeps"
- Value Easy Entry PDP: "*All Digital Purchases are FINAL - No Refunds"
- Homepage merch line: "Every dollar spent gets you entries to the latest Gas Monkey Giveaway."

UNVERIFIED (do not use until confirmed in brand files): odds, winner-selection method, specific ZR1X official-rules URL, shipping times, money-back on apparel, any claim not on the live site.

Homepage reviews (verbatim; keep texture):

- Scott W. — "Received my GMG shirt within just a few days. It fits perfect and look cool. Still waiting to receive that call from Richard..."
- Mike M. — "I love it! Its very good quality and my wife is already trying to steal it from me. I will be ordering again."
- Jame T. — "Always amazing supporting our troops! This is my fav tee and can't wait to order another one!"
- Ron H. — "Get you some of that Sauce ! I ordered the 3 pack and they all taste excellent ! Can't go wrong with the purchase !"

## Tech notes

- Live theme at audit: "Aug17 | 300X + 350x ZR1x | ZR1X Solo" (id `153659015366`), Dawn 15.4.1, role main. Storefront `Shopify.shop` = `gas-monkey-garage-test.myshopify.com`. Shop id `30992682`.
- Existing pages to study: `/` (ZR1X homepage), `/collections/easy-entries`, `/products/monkey-tee`, `/products/gas-monkey-garage-car-cleaner-bundle`, `/pages/2026-chevrolet-corvette-zr1x`.
- **Hard safety:** generated files are `sections/lp-*.liquid` + `templates/page.lp-*.json` only. `gysot-home` is a **page** template, not a homepage replacement. Never write `templates/index*`. Never set a generated page as the store homepage.
- Apps observed on the storefront (do not depend on them in LP CSS/JS): Rebuy, Shared Sweeps / giveaway app, BOGOS free-gift clones for Easy Entries.

## Connect (operator — not customer copy)

Connect **Gas Monkey Garage first**. Custom app on the GMG store. Credentials in `.env`, never here. See `engine/SHOPIFY.md`.
