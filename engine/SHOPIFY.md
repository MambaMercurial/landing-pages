# Shopify pipe — Gas Monkey Garage first

Connect **Gas Monkey Garage** first, not ByeFlakes. Custom app on the GMG store. ByeFlakes stays in `brands/byeflakes/` as the original workspace; it is not the first store to wire.

This repo never needs a live token to generate pages or to dry-run a push. Tokens stay in `.env`. `brands/gasmonkey/config.json` names `gasmonkeygarage.com` and leaves credentials empty.

## Hard safety (do not skip)

- **Do not publish.** `--publish` is refused unless `LP_ALLOW_PUBLISH=1`.
- **Do not write the live homepage.** Generated files are `sections/lp-<slug>.liquid` + `templates/page.lp-<slug>.json` only.
- **`gysot-home` is a net-new Page template**, not a homepage replacement. Never write `templates/index*`. Never assign it as the store homepage. Never edit `theme.liquid`, `templates/index.json`, or `config/settings_data.json`.
- First real store action (later, after a human looks) is an **unpublished draft Page** on a namespaced page template. Still not homepage.
- Doctor is read-only. Dry-run writes nothing and does not need a token.
- Do not email anyone. Do not write to Richard Rawlings or Julian Quintaes.

## Custom app (GMG store)

Admin → Settings → Apps and sales channels → Develop apps → Create app.

Scopes:

- `write_themes`
- `read_themes`
- `write_online_store_pages`
- `write_files`
- `read_products`

Install the app. Copy the Admin API access token (`shpat_…`).

`.env` (gitignored):

```
SHOPIFY_STORE_DOMAIN=          # GMG *.myshopify.com from the custom app
SHOPIFY_ADMIN_TOKEN=           # shpat_…
# LP_ALLOW_PUBLISH=            # leave unset. Publish is a human gate.
```

`config.json` uses `storeDomain: "gasmonkeygarage.com"`. The myshopify hostname seen on the public storefront at audit (`gas-monkey-garage-test.myshopify.com`) is a reference only — put the domain the custom app actually issued in `.env`.

## Flow (time to connect)

```
node engine/scripts/shopify-doctor.mjs
node engine/scripts/list-products.mjs gasmonkey
node engine/scripts/push-page.mjs gasmonkey gmg-tee-classic --dry-run
# later, human-gated, still no --publish:
# node engine/scripts/push-page.mjs gasmonkey gmg-tee-classic
```

**Time to connect = doctor green + dry-run clean.**

First real push is a draft Page only (`isPublished: false`). Preview from admin. Do not `--publish`. Do not point the store homepage at `gysot-home` or any `lp-*` template.

## Scripts

| Script | Writes? | Token? |
|---|---|---|
| `shopify-doctor.mjs` | No. No-env: exit 0 + setup. With env: `shop { name }` ping only. | Only for the ping |
| `push-page.mjs --dry-run` | No. Prints the two `lp-*` files it would upsert. | No |
| `push-page.mjs` | Theme `lp-*` files + unpublished Page | Yes |
| `push-page.mjs --publish` | Refused unless `LP_ALLOW_PUBLISH=1` | Yes |
| `list-products.mjs` | Local `catalog.json` only | Yes |
| `delete-page.mjs` | Page + `lp-*` theme files | Yes |

`push-page.mjs` refuses slugs that would touch `index` / homepage templates.

## TEST pages in this repo

`brands/gasmonkey/pages/` — generator: `node engine/scripts/build-gasmonkey.mjs`

- `gmg-entries-zr1x` — ZR1X / Easy Entries lander
- `gmg-tee-classic` — Classic Monkey Tee PDP-as-LP (first dry-run target)
- `gmg-car-care` — Car Cleaner Bundle
- `gysot-home` — **priority** prize-first GYSOT **page** (`page.lp-gysot-home`), not `templates/index`

In-repo preview: open `pages/{slug}/mock.html`. No live push required.
