# Gas Monkey Garage — live theme tokens (Dawn t/583)

Extracted 2026-08-17 from the rendered storefront at gasmonkeygarage.com
(homepage HTML + `cdn/shop/t/583/assets/base.css` + `custom.css`).
These are **not a guess**. Do not invent a black-page / `#FF6600` skin.

Theme: Dawn-family, storefront path `t/583`.
Page templates that consume these tokens stay `page.lp-*` — never `templates/index*`.

## Scheme 1 — page / body

| Token | Value | Source |
| --- | --- | --- |
| Page background | `#e9e9e9` | scheme 1 `--color-background: 233,233,233` |
| Foreground text | `#121212` | scheme 1 `--color-foreground: 18,18,18` |
| Muted text | `#121212` at readable opacity on gray | do not use `#B5B5B5` on black |
| Default Dawn button | black `#121212` / white label | scheme 1 `--color-button` / `--color-button-text` — **generic theme buttons only** |

Do **not** use `#ebebdb` as the page background. That hex is not scheme 1.

## Scheme 4 — header

The live header is a **black sticky bar**, not cream.

| Token | Value |
| --- | --- |
| Header bar | `#000` |
| Header type | `#fff` |
| Logo | white mark on black: `https://www.gasmonkeygarage.com/cdn/shop/files/gas-monkey_1.png?v=1761008480` |
| Nav | Rethink Sans, uppercase (`.list-menu__item { text-transform: uppercase }`) |

## Announcement (one bar)

Live homepage HTML has **one** blue patterned bar. Do not add a separate cream top bar
(that CSS exists in the theme but is not on the live homepage). Do not paint this bar neon.

| Token | Value |
| --- | --- |
| Bar | `#2027b9` + light diagonal pattern |
| Type | `#ffffff` |
| Heading | `ALL ORDERS GET 350X EASY ENTRIES` |
| Sub | `1,250 HP \| FASTER THAN ANY HYPERCAR \| ENTER TO WIN ZR1X` |
| Timer pill | bg `#f8f6f2`, text `#282828`, radius `4px` |

## Type

| Role | Family |
| --- | --- |
| Headings | Passion One, sans-serif (`--font-heading-family`) |
| Body / nav | Rethink Sans, sans-serif (`--font-body-family`) |
| Buttons | Passion One, weight 700, 24px (20px under 749px) |

Do **not** load or use Saira. It is not the live heading/button/nav face.

## Buttons (do not flatten every CTA to scheme-1 black)

| Use | Fill | Label | Radius |
| --- | --- | --- | --- |
| Promo / PDP / Easy Entries / ENTER NOW ATC | `#48FF00` | `#121212` or `#000` | `12px` |
| Merch-grid ATC **only** | `#FF8C00` | `#000` | `8px` |
| Generic Dawn `.button--primary` | scheme-1 black / white | white | theme default |

`#FF6600` is **not** a primary accent on the live theme. Do not use it for page chrome or primary ATC.

## Giveaway accents (tags only — not page chrome)

| Token | Value |
| --- | --- |
| Entry multiplier pill | `#48FF00` (`--gg-tag-multiplier-bg`) |
| Entry total pill | `linear-gradient(90deg,#edcfb1,#655b4d)`, text `#000` |
| custom-upsell gradient | `#9f0000` → `#48ff00` — do not paint the whole page this |

## Theme class / variable names (for inheritance on a live Page)

Use these so a `page.lp-*` section picks up theme settings instead of fighting them:

- `--color-background`, `--color-foreground`, `--color-button`, `--color-button-text`
- `--font-heading-family`, `--font-body-family`
- `.button` for Passion One 24px (from `custom.css`)
- Do **not** put `.button--primary` on neon / merch ATCs — that is the scheme-1 black button

## Rejected skins

- Black page `#0A0A0A` + orange `#FF6600` ATC (first draft guess)
- Cream page `#ebebdb` + cream header + black Passion One ATC (first restyle brief; not the live homepage)
