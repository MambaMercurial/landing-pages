# Gas Monkey Garage — Page Test Log

| Date | Slug | Pillar | Archetype | Offer | Status | Spend | Verdict |
|------|------|--------|-----------|-------|--------|-------|---------|
| 2026-08-17 | gmg-entries-zr1x | 1 / ZR1X Easy Entries | performance LP | Easy Entries $45–$999.99 | repo TEST draft — not pushed | — | pipe proof |
| 2026-08-17 | gmg-tee-classic | 2 / Classic Monkey merch | stacked-offer PDP-as-LP | GMG Classic Monkey Tee $39 | repo TEST draft — not pushed | — | pipe proof |
| 2026-08-17 | gmg-car-care | 3 / car care bundle | performance LP | GMG Car Cleaner Bundle $110 | repo TEST draft — not pushed | — | pipe proof |
| 2026-08-17 | gysot-home | 4 / GYSOT homepage energy | prize-first chassis **page** (not homepage) | GET YOU SOME OF THAT / Easy Entries $45–$999.99 | repo TEST draft — not pushed | — | **PRIORITY** |

**Not published. Not the live homepage.** Do not run `push-page.mjs` against the live GMG store until a human gate. First real store action later is an unpublished draft Page on a namespaced `page.lp-*` template. Still not homepage. Still not `templates/index*`.

`gysot-home` ships as `templates/page.lp-gysot-home.json` + `sections/lp-gysot-home.liquid` in this repo only. Never assign it as the store's homepage.

In-repo preview: open `pages/{slug}/mock.html`. Dry-run: `node engine/scripts/push-page.mjs gasmonkey gmg-tee-classic --dry-run`.
