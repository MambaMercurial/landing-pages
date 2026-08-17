# Archetype Library

Eight page archetypes. Each entry: when to use, structure, copy framework. The listicle ships as a complete Liquid skeleton (`listicle/`). Hero-split, stacked-offer, and pdp-cro are first-class chassis (`hero-split/`, `stacked-offer/`, `pdp-cro/`) — do not fake them by restyling a listicle.

Deployment ladder (Stuck): listicle first, always → advertorial only after listicles are optimized → hybrid as the scale format → enhanced PDP as the control-beater → quiz later (Phase 3).

---

## 1. Listicle — `listicle/`

**Use:** first page for any new angle. Cold traffic from Meta/TikTok. Fastest to write; messaging-first.
**Headline pattern:** "{N} Reasons {audience} Are Switching to {product}" / "{N} Reasons Why {pain} Isn't Your Fault"
**Structure:**
1. Slim announcement bar — the offer, verbatim ("END DANDRUFF & GET 30% OFF + FREE SHIPPING")
2. Hero: headline (angle pain point), subhead (mechanism promise), review stars + count, hero image
3. Reasons 1..N (5-7): each = numbered claim (benefit-first) → 2-3 sentence proof (ingredient, stat, authority, review quote) → image. Reason 1 = the angle verbatim. One reason = the offer/guarantee itself.
4. Offer block: product image, price vs compare-at, offer restated, ATC button (variant preselected), subscription toggle if applicable
5. Review wall: 3-5 verbatim reviews (keep texture/typos), stars, names
6. FAQ: top 4-6 objections as `<details>`
7. Sticky mobile CTA bar: price + offer + ATC
**Copy rules:** grade-6 reading level; angle keywords dense (Andromeda); "you" > "we"; every reason scannable from its heading alone.

## 2. Ten-Reasons Advertorial

**Use:** after ≥1 listicle on the pillar has proven spend. Editorial disguise; longest-form.
**Headline pattern:** "10 Reasons Why Thousands of {audience} Ditched {legacy brand} This Year"
**Structure:** editorial masthead feel (author byline, date) → 2-3 paragraph story lede, **no product mention** (Stuck's 30-second rule in copy form: problem/story first) → product introduced as discovery in reason 3-4 → reasons continue with heavier social proof → soft CTA mid-page ("see if it's in stock") → hard CTA + offer at end → FAQ.
**Copy rules:** third-person-ish narrator voice ("As someone who..."), skepticism-then-conversion arc, one named authority (e.g. the derm) quoted.

## 3. Performance LP

**Use:** warm/retargeting traffic, brand-search traffic, or as the "buy box" destination from strong ads.
**Structure:** hero = headline + subhead + buy box above the fold (variant selector, sub toggle, price anchoring, ATC) → benefit trio (icon rows) → how-it-works (3 steps) → comparison strip vs legacy brand → review wall → guarantee/objections block → FAQ → sticky CTA.
**Copy rules:** benefit-led not story-led; buy box must be complete without scrolling on 390px.

## 4. Enhanced PDP

**Use:** beat the existing PDP as the control. Alternate *product* template (`templates/product.lp-{slug}.json`) — same push mechanics, section reads the `product` object directly instead of hardcoded catalog data.
**Structure:** rebuilt above-the-fold (80% of visitors never pass section two — Stuck): benefit-captioned gallery, stars+count, price anchoring, offer, ATC + sub toggle all in viewport → then listicle-style benefits → reviews → FAQ.

## 5. Dynamic Hybrid

**Use:** the scale format once a pillar has proven listicle + performance data (Stuck's current top format at Mars).
**Structure:** listicle top (3-5 reasons) → comparison chart (us vs 2 named alternatives, 6-8 rows) → shoppable buy box → review wall → FAQ → sticky CTA. One page that lets Meta find multiple audiences.

---

## 6. Hero-split — `hero-split/`

**Use:** homepage-style performance LP when listicles already exist and you need format variety. Cold or homepage traffic.
**Headline pattern:** outcome or mechanism, last phrase accented (coral/aqua). Proof (stars + count) sits *above* the H1.
**Structure:** offer bar → 50/50 split (copy left / photo right on desktop; photo first on mobile) → pill CTA that *is* the offer → two trust chips → three stat columns → 3-step how-it-works → buy box → sticky CTA.
**Copy rules:** not a listicle. One pillar. Verified stats only. No invented MBG.

## 7. Stacked-offer — `stacked-offer/`

**Use:** offer-led or warmer PDP-as-LP. GWP or site-bar percent tests.
**Headline pattern:** numbered or outcome H1 + offer CTA. Trust line glued under the first CTA.
**Structure:** sticky offer bar → product+proof / H1+CTA split → benefit grid → how-it-works → 3-tier buy box (SAVE / MOST POPULAR / BEST VALUE from catalog tiers) → repeat offer + CTA → FAQ → sticky CTA.
**Copy rules:** offer stated identically in bar, box, sticky. Catalog prices only — do not invent a discounted dollar amount.

## 8. PDP-CRO — `pdp-cro/`

**Use:** beat the live Complete Bundle PDP. Navy pixel-perfect chassis so the test is the buy box, not a cream listicle.
**Headline pattern:** buy box H1 stays “Flakes Complete Bundle.” Angle pages put the pillar line in a band *above* the same box.
**Structure:** live-PDP bar → optional angle band → gallery left / Gruns-weight buy box right (proof, ribbon, $/day, 30-day MBG, travel +$19, OTP brush add-on, guarantee triad, tabs) → ticker → why you need both → reviews → FAQ → sticky.
**Copy rules:** navy tokens only. Catalog prices only. Selling-plan IDs on `data-selling-plan` only. Zero operator notes in visible HTML.

ByeFlakes pages: `pdp-buybox-core`, `pdp-buybox-gwp`, `pdp-buybox-serum`, `pdp-navy-fungus`, `pdp-navy-zinc`.

## Shared block conventions (all archetypes)

- Everything scoped under `#lp-root` with CSS custom properties at the top mapped from `brand.md` — restyle for a brand by editing ~15 variables only.
- Mobile-first CSS; desktop is the media-query.
- Images: Shopify CDN URLs with `&width=` sizing; always `loading="lazy"` below the fold; explicit width/height to stop layout shift.
- ATC = fetch to `/cart/add.js` then `window.location = '/checkout'` (paid traffic goes straight to checkout; change to `/cart` for brand traffic).
- No external JS/CSS dependencies. No jQuery. System font fallbacks behind brand fonts.
