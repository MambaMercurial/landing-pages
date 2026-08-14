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

## Live Meta ad offers (observed Aug 2026 — not in original audit)

| Offer | Where seen | Notes |
|---|---|---|
| 20% off + free scalp brush + 30-day money-back | Dominant Meta creative | Match this when the ad already leads with 20%+brush (Plofker: match live ad offers). 20% ≈ catalog $39 sub vs $49 one-time. **GAP:** 30-day money-back is ad language; brand.md lists guarantee terms UNVERIFIED; FAQ only says email hello@byeflakes.com if not pleased. |
| 30% off + free shipping | Site bar + /pages/so-effective | Keep this wording on so-effective only. Do not invent a 30%-off dollar price — catalog still shows $39/$49. |
| GWP-led: free $15 brush | Ads + subscription flow | Plofker-preferred hero offer; % off secondary. |
| Trio system: shampoo + MCT conditioner + free brush | Ads | Bundle + GWP. |
| System + Night Shift | Ads / catalog One Set | $86 sub / $124 one-time (products.json). |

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
