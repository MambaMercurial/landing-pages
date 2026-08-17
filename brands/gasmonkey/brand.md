# Gas Monkey Garage (gasmonkeygarage.com) — Design System & Voice

*Pre-seeded 2026-08-17 from a public storefront audit (`reference/`). Public HTML + `/products.json` only — no Admin API, no theme writes. Verify against the real theme once a custom-app token lands; re-run `extract-brand.mjs` after any redesign.*

## Tokens (for the `:root` block in every section)

```css
--lp-accent: #FF6600;        /* GMG orange — CTAs, skull energy, emphasis */
--lp-accent-2: #FF8C00;      /* secondary orange */
--lp-bg: #0A0A0A;            /* black — page background */
--lp-surface: #161616;       /* raised cards */
--lp-text: #F5F5F5;          /* off-white primary text */
--lp-muted: #B5B5B5;         /* secondary text */
--lp-line: #303030;          /* borders */
--lp-radius: 4px;            /* hard-square; pills only for badges */
--lp-font-body: 'Rethink Sans', system-ui, sans-serif;
--lp-font-display: 'Passion One', Impact, sans-serif;
--lp-font-bar: 'Saira', system-ui, sans-serif;
```

Live homepage campaign accent (ZR1X lander, Aug 17 2026): neon `#48FF00` on black. Brand identity remains **black / orange / skull**. Use orange on merch + car-care pages; neon is allowed on giveaway/GYSOT pages when matching current homepage energy. Do not use ByeFlakes cream `#F2F1EC`, navy, or GT Alpina.

Extra palette from the live theme: black `#000` / `#121212`, gray `#303030`, white `#fff`, gold `#FFD700` (Easy Entry tier labels).

## Fonts (Google fonts used on the live Dawn theme — don't re-upload)

```css
@import url('https://fonts.googleapis.com/css2?family=Passion+One:wght@400;700&family=Rethink+Sans:wght@400;600;700&family=Saira:wght@600;700&display=swap');
```

Usage: Passion One = display headlines (compressed, all-caps energy). Rethink Sans = body/UI. Saira = announcement bar. Signature quirk: loud all-caps lines ("GET YOU SOME OF THAT !", "GYSOT.").

## Buttons

Chunky orange rectangles on black: `background: var(--lp-accent); color: #0A0A0A; border-radius: 4px; padding: 18px 32px+; font-family: Saira / Rethink Sans; font-weight: 700; text-transform: uppercase; letter-spacing: .04em`.

## Logo & assets

- Logo: https://www.gasmonkeygarage.com/cdn/shop/files/gas-monkey_1.png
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
