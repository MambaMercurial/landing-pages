# Flakes — Offer Library

*Current offers observed in the audit (verify live before using), plus candidates from the research doctrine. Every page declares exactly one primary offer.*

## Live offers (audit, Aug 2026)

| Offer | Where seen | Notes |
|---|---|---|
| 30% off + free shipping | Sitewide announcement bar | "END DANDRUFF & GET 30% OFF + Free shipping" |
| Free Scalp Brush with first shipment ($15 value) | Subscription flow | GWP — the Plofker-preferred structure |
| 50% off Travel Size on first shipment ($10 savings) | Subscription flow | |
| Subscription ~20-30% off vs one-time | All products (Recharge, 60-day) | e.g. Bundle: $39 sub vs $49 one-time |
| 20% off orders | Popup/email capture (unconfirmed) | |

## Live Meta ad offers (Ad Library scrape, Aug 14 2026 — primary)

Public US Ad Library, keyword `byeflakes.com`, ~350 results, first 25 unique cards, sorted by impressions.

| Offer / headline (verbatim) | Where seen | Notes |
|---|---|---|
| **End Dandruff Forever.** | Winning cluster (Apr 17 2026–still live) | Headline. FAQ says dandruff is treatable, not curable — use as H1 for congruence; do not write a cure in body. |
| **Get 20% Off Today** | Offer headlines in sample | No 30% in this sample. |
| **Get 20% Off + Free Gift** | Offer headlines in sample | Gift = scalp brush in other cards. |
| **20% off + Free Scalp Brush** | Offer headlines in sample | Dominant GWP+percent pairing. 20% ≈ catalog $39 vs $49. |
| Body (21 of 25 ads, identical) | Almost the whole sample | “Say goodbye to dandruff and hello to confidence / 2x more pyrithione zinc than leading brands for powerfully effective results / Naturally safe formula with zero harsh ingredients / Smells like a forest, not like a locker room” |

**Not in this 25-card sample:** 30% off, subscription/Auto-Renew language, 30-day money-back. An earlier Motion brief claimed 20%+brush+30-day — treat 30-day as **unverified vs this scrape**. Site bar 30%+FS remains a *site* offer (`so-effective` only), not a Meta dest from this pull.

Destinations in the sample: homepage (`/` or `byeflakes.com/`), `/pages/quiz` (Learn more), `/products/flakes-complete-bundle` (Jul 7+). **No dedicated angle LPs.**

Price anchors (from products.json): Complete Bundle 2-bottle $39 sub / $49 one-time (compare $49/$98 tiers); 4-bottle $68 sub (compare $98); +serum set $86 sub (compare $124); Night Shift $60 sub / $75; Scalp Brush $15.

**Conflict flag:** a brief cited Complete Bundle ~$39–$41.50 sub vs ~$49–$84 one-time. Those $41.50 / $84 figures are not in `offers.md`, `brand.md`, or `reference/products.json`. This repo uses the catalog numbers above.

## Candidate offers to test (doctrine-driven)

1. **GWP-led page**: "Free $15 Scalp Brush with your first order" as the hero offer instead of % off — Plofker: GWP lifts AOV without training discount-seeking.
2. **Buy-more-save-more ladder**: 2-bottle vs 4-bottle framing ("$17/bottle vs $24.50") — Stuck's volume framing; meets higher-AOV buyers.
3. **Prepay tier page**: 4-bottle/120-day supply as default selection — "some buyers spend 3x on first order buying months in advance" (Stuck).
4. **System bundle**: shampoo+conditioner+serum+brush "Complete Scalp System" — multi-product first orders retain better (Plofker).
5. **Guarantee-led**: needs verification that a money-back guarantee exists; if not, propose one to the brand — Stuck's 99-day guarantee is core to Hollow's offer.
6. **Travel-size trial**: low-risk entry offer (the "mini" pattern from Jones Road BFCM).

Rules:
- Offer stated identically ≥3 times per page (bar, offer block, sticky CTA).
- Prefer value-add (GWP, volume, bundle) over deeper % discounts.
- Different pages may run different offers at different AOV points simultaneously — that's a feature, not a conflict (Stuck).
- Coordinate any price-display test with their Intelligems setup before launch.
