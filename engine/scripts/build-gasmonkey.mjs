#!/usr/bin/env node
/**
 * Generator: 3 GMG TEST landers + gysot-home PAGE template.
 * Writes repo files only. Does not publish. Does not call Shopify Admin.
 *   node engine/scripts/build-gasmonkey.mjs
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  IMG, V, DOCTRINE, LEGAL, LEGAL_SHARED,
  wrap, mockHtml, img, reviewsHtml, faqsHtml, valueStrip, statsHtml, chipsHtml,
  howSteps, sticky, esc, assertNoLeakage,
} from './_gmg-kit.mjs';

const ROOT = join(import.meta.dirname, '../../brands/gasmonkey/pages');
const STARS = '★★★★★ 1,302,423 customers · 33,839 reviews';
const BAR_350 = 'ALL ORDERS GET 350X EASY ENTRIES';
const BAR_ZR1 = '1,250 HP | FASTER THAN ANY HYPERCAR | ENTER TO WIN ZR1X';

function logo() {
  return `<img class="lp-logo" src="${IMG.logo}" alt="Gas Monkey Garage" width="190" height="74">`;
}

function legalBlock() {
  return `<p class="lp-legal">${esc(LEGAL)} ${esc(LEGAL_SHARED)}</p>`;
}

function writePage(slug, title, brief, liquid) {
  const dir = join(ROOT, slug);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'brief.md'), brief);
  writeFileSync(join(dir, 'section.liquid'), liquid);
  writeFileSync(join(dir, 'template.json'), JSON.stringify({
    layout: 'theme',
    sections: { main: { type: `lp-${slug}` } },
    order: ['main'],
  }, null, 2) + '\n');
  const inner = liquid
    .replace(/\{% comment %\}[\s\S]*?\{% endcomment %\}/g, '')
    .replace(/\{% schema %\}[\s\S]*?\{% endschema %\}/g, '');
  writeFileSync(join(dir, 'mock.html'), mockHtml(inner, title));
  assertNoLeakage(liquid, slug);
  console.log(`wrote brands/gasmonkey/pages/${slug}/`);
}

const ENTRY_TIERS = [
  { badge: 'VALUE', name: 'Value Easy 15,750 Entries', blurb: 'Five exclusive digital wallpapers. Instant digital delivery.', price: '45.00', variant: V.value },
  { badge: 'BRONZE', name: 'Bronze Easy 26,250 Entries', blurb: 'Eight exclusive digital wallpapers.', price: '75.00', variant: V.bronze },
  { badge: 'SILVER', name: 'Silver Easy 35,000 Entries', blurb: 'Ten exclusive Gas Monkey Garage digital wallpapers.', price: '100.00', variant: V.silver },
  { badge: 'GOLD', name: 'Gold Easy 70,000 Entries', blurb: 'Twenty exclusive digital wallpapers.', price: '200.00', variant: V.gold },
  { badge: 'PLATINUM', name: 'Platinum Easy 105,000 Entries', blurb: 'Thirty exclusive digital wallpapers.', price: '300.00', variant: V.platinum },
  { badge: 'DIAMOND', name: 'Diamond Easy 175,000 Entries', blurb: '50 badass Gas Monkey wallpapers.', price: '500.00', variant: V.diamond },
  { badge: 'VIP', name: 'GMG VIP Easy 350,000 Entries', blurb: 'The biggest Easy Entry pack. 50 exclusive giveaway wallpapers.', price: '999.99', variant: V.vip },
];

function entryTiersHtml() {
  return `<div class="lp-tiers">
    ${ENTRY_TIERS.map((t, i) => `<div class="lp-tier${i === 0 ? ' lp-on' : ''}" data-variant="${t.variant}" data-price="${t.price}">
      <span class="lp-tier-badge">${esc(t.badge)}</span>
      <strong>${esc(t.name)} — $${t.price}</strong>
      <span>${esc(t.blurb)}</span>
    </div>`).join('')}
  </div>`;
}

function sizeButtons() {
  const sizes = [
    { label: 'S', variant: V.classicS, price: '39.00' },
    { label: 'M', variant: V.classicM, price: '39.00' },
    { label: 'L', variant: V.classicL, price: '39.00' },
    { label: 'XL', variant: V.classicXL, price: '39.00' },
    { label: '2XL', variant: V.classic2, price: '41.00' },
    { label: '3XL', variant: V.classic3, price: '43.00' },
    { label: '4XL', variant: V.classic4, price: '43.00' },
    { label: '5XL', variant: V.classic5, price: '43.00' },
  ];
  return `<div class="lp-size">${sizes.map((s, i) =>
    `<button type="button" class="${i === 2 ? 'lp-on' : ''}" data-variant="${s.variant}" data-price="${s.price}">${s.label}</button>`
  ).join('')}</div>`;
}

// ——— 1. gmg-entries-zr1x ———
{
  const slug = 'gmg-entries-zr1x';
  const bar = BAR_ZR1;
  const brief = `# gmg-entries-zr1x — Brief

- **Angle / pillar:** 1 / ZR1X Easy Entries
- **Offer (verbatim on page ≥3×):** ${BAR_ZR1}
- **Avatar:** Giveaway traffic that wants in now
- **Awareness:** Solution-aware
- **Archetype:** performance LP
- **Ad this page is built to catch:** Homepage ZR1X / Easy Entries energy
- **H1 candidates:**
  1. WIN THIS CORVETTE ZR1X
  2. GET YOU SOME OF THAT
  3. Grab Easy Entries for a chance to Win this BADASS 2026 Corvette ZR1X!
- **Chosen H1:** #1 (homepage line)
- **Buy box:** Easy Entries ladder from the live collection — Value $45 through GMG VIP $999.99. Real variant IDs from catalog.json.
- **Reviews:** Homepage verbatims only.
- **Legal:** Homepage NO PURCHASE NECESSARY block only. No invented odds.
- **Status:** unpublished TEST in repo. Do not push. Not the store homepage.

${DOCTRINE}
`;
  const inner = `
  <div class="lp-bar lp-bar-neon" data-lp-bar-rotate="${esc(BAR_ZR1)}|${esc(BAR_350)}">${esc(bar)}</div>
  ${logo()}
  <header class="lp-hero lp-wrap">
    <div class="lp-kicker">GYSOT</div>
    <h1>WIN THIS <span class="lp-neon">CORVETTE ZR1X</span></h1>
    <p class="lp-sub">Grab Easy Entries for a chance to Win this BADASS 2026 Corvette ZR1X!</p>
    <div class="lp-stars">${STARS}</div>
    ${valueStrip('Enter to win the ZR1X', '1,302,423 customers on the crew', 'Instant digital delivery', 'Easy Entries from $45')}
    ${img(IMG.zr1x, '2026 Corvette ZR1X', 1400, 800, false)}
  </header>
  <main class="lp-wrap">
    <p class="lp-sub" style="text-align:center;margin:18px 0">HE WON THE ZR1X AND TOOK THE CASH INSTEAD. NOW IT'S YOUR TURN.</p>
    <p style="text-align:center;color:var(--lp-muted)">Gas Monkey Garage is giving it away. Enter to win now. GYSOT.</p>
    ${howSteps([
      { h: 'Pick your Easy Entries pack', p: 'Value through GMG VIP — the same ladder on the live Easy Entries collection.' },
      { h: 'Get entered', p: 'Running short on time? Hit the throttle. Instant digital delivery. No forms, no waiting.' },
      { h: 'See the official rules', p: 'NO PURCHASE NECESSARY. Subject to Official Rules. Void where prohibited.' },
    ])}
    <section class="lp-offer" id="lp-buy">
      ${img(IMG.vip, 'GMG VIP Easy Entries', 800, 600, true).replace('class="lp-reason-img"', 'style="margin:0 auto 8px;max-width:280px"')}
      <h2 class="lp-section-title">Easy Entries</h2>
      <div class="lp-price">$<span data-lp-price>45.00</span></div>
      <div style="font-size:14.5px;opacity:.8">${esc(BAR_ZR1)}</div>
      ${entryTiersHtml()}
      <button class="button lp-cta lp-cta-neon" data-lp-atc data-variant="${V.value}">GET YOU SOME OF THAT</button>
      <div class="lp-guarantee">All Digital Purchases are FINAL - No Refunds</div>
      ${legalBlock()}
    </section>
    <h2 class="lp-section-title">From the crew</h2>
    <section>${reviewsHtml(['ron', 'scott', 'mike'])}</section>
    <h2 class="lp-section-title">Official rules</h2>
    <section style="padding-bottom:110px">${faqsHtml([
      { q: 'Do I have to buy to enter?', a: 'NO PURCHASE NECESSARY. Subject to Official Rules. Void where prohibited.' },
      { q: 'Who can enter?', a: 'Must be: i) a legal US resident of the 48) contiguous United States or DC and age of majority or ii) a legal resident of Canada (excl.Quebec) and age of majority at time of entry.' },
      { q: 'Where are the official rules?', a: 'Subject to Official Rules available here. Official Rules available at sharedsweeps.com/rules. Sponsored By Shared Sweeps.' },
      { q: 'What is in an Easy Entries pack?', a: 'Instant entries into the current Gas Monkey Garage giveaway plus exclusive digital wallpapers, as listed on each Easy Entries product. Digital delivery direct from Dallas, Texas.' },
    ])}</section>
  </main>
  ${sticky({ price: '45.00', bar, variant: V.value, cta: 'GET YOU SOME OF THAT', ctaShort: 'GYSOT', neon: true })}`;
  writePage(slug, 'ZR1X Easy Entries', brief, wrap(inner, 'LP gmg-entries-zr1x'));
}

// ——— 2. gmg-tee-classic ———
{
  const slug = 'gmg-tee-classic';
  const bar = 'GMG CLASSIC MONKEY TEE — $39';
  const brief = `# gmg-tee-classic — Brief

- **Angle / pillar:** 2 / Classic merch / skull tee
- **Offer (verbatim on page ≥3×):** GMG Classic Monkey Tee — $39
- **Avatar:** Fans who want the shirt that built the brand
- **Awareness:** Product-aware
- **Archetype:** stacked-offer PDP-as-LP
- **Product:** GMG Classic Monkey Tee (\`/products/monkey-tee\`). Real titles/prices/SKUs only. Alternate considered: GMG Thick Smell of Asphalt Tee at the same $39 band.
- **H1 candidates:**
  1. The tee that built the brand
  2. Wear it proud and live the legend
  3. GET YOU SOME OF THAT
- **Chosen H1:** #1 (PDP line)
- **Buy box:** Classic Monkey S–XL $39 / 2XL $41 / 3XL–5XL $43. Variant IDs from catalog.json.
- **Reviews:** Homepage merch verbatims (Scott, Mike, Jame).
- **Status:** unpublished TEST in repo. Do not push.

${DOCTRINE}
`;
  const inner = `
  <div class="lp-bar">${esc(bar)}</div>
  ${logo()}
  <header class="lp-hero lp-wrap">
    <div class="lp-kicker">Official Gas Monkey Garage</div>
    <h1>THE TEE THAT <span class="lp-accent">BUILT THE BRAND</span></h1>
    <p class="lp-sub">The Gas Monkey Garage Classic Monkey Tee is as real as it gets. Hand selected by Richard Rawlings himself.</p>
    <div class="lp-stars">${STARS}</div>
    ${img(IMG.classic, 'GMG Classic Monkey Tee', 1000, 1000, false)}
  </header>
  <main class="lp-wrap">
    <div class="lp-grid-3">
      <div><h3>100 percent cotton</h3><p>Tough enough for long days in the shop but soft enough to wear anywhere.</p></div>
      <div><h3>Oversized monkey face</h3><p>Classic oversized Gas Monkey face design printed on the back. Loud, fast, and built to last.</p></div>
      <div><h3>Official merch</h3><p>Official Gas Monkey Garage product. Crew neck short sleeve fit for everyday wear.</p></div>
    </div>
    <section class="lp-offer" id="lp-buy">
      <h2 class="lp-section-title">GMG Classic Monkey Tee</h2>
      <div class="lp-price">$<span data-lp-price>39.00</span></div>
      <div style="font-size:14.5px;opacity:.8">${esc(bar)}</div>
      ${sizeButtons()}
      <button class="button lp-cta" data-lp-atc data-variant="${V.classicL}">GET YOU SOME OF THAT</button>
      <div class="lp-guarantee">Every dollar spent gets you entries to the latest Gas Monkey Giveaway.</div>
    </section>
    <h2 class="lp-section-title">From the crew</h2>
    <section>${reviewsHtml(['scott', 'mike', 'jame'])}</section>
    <h2 class="lp-section-title">The details</h2>
    <section style="padding-bottom:110px">${faqsHtml([
      { q: 'What is it made of?', a: '100 percent cotton for comfort and durability. Soft, breathable, and made to handle any job.' },
      { q: 'What does it look like?', a: 'Classic oversized Gas Monkey face design printed on the back. Crew neck short sleeve fit perfect for everyday wear.' },
      { q: 'Who picked it?', a: 'Hand selected by Richard Rawlings himself. This is the shirt that represents the Garage.' },
      { q: 'What sizes and prices?', a: 'S–XL $39. 2XL $41. 3XL, 4XL, and 5XL $43. Official Gas Monkey Garage product.' },
    ])}</section>
  </main>
  ${sticky({ price: '39.00', bar, variant: V.classicL, cta: 'GET YOU SOME OF THAT', ctaShort: 'GET THE TEE' })}`;
  writePage(slug, 'GMG Classic Monkey Tee', brief, wrap(inner, 'LP gmg-tee-classic'));
}

// ——— 3. gmg-car-care ———
{
  const slug = 'gmg-car-care';
  const bar = 'GMG CAR CLEANER BUNDLE — $110';
  const brief = `# gmg-car-care — Brief

- **Angle / pillar:** 3 / car care / garage in a box
- **Offer (verbatim on page ≥3×):** GMG Car Cleaner Bundle — $110
- **Avatar:** Weekend warriors who want the same bottles the shop uses
- **Awareness:** Problem-aware
- **Archetype:** performance LP
- **Product:** GMG Car Cleaner Bundle (\`/products/gas-monkey-garage-car-cleaner-bundle\`) $110. Singles on the site are $25. Premium bundle is $120 if we need a second tier later.
- **H1 candidates:**
  1. Clean it, shine it, and make it mean the Gas Monkey way
  2. Same cleaners used inside Gas Monkey Garage
  3. Not your average store-bought detailing kit
- **Chosen H1:** #1 (PDP closer)
- **Buy box:** Bundle variant \`41706650796230\` @ $110. Optional $25 All Purpose Cleaner as a low tier.
- **Status:** unpublished TEST in repo. Do not push.

${DOCTRINE}
`;
  const inner = `
  <div class="lp-bar">${esc(bar)}</div>
  ${logo()}
  <header class="lp-hero lp-wrap">
    <div class="lp-kicker">Car care from the Dallas garage</div>
    <h1>MAKE IT MEAN THE <span class="lp-accent">GAS MONKEY WAY</span></h1>
    <p class="lp-sub">This is not your average store-bought detailing kit. These are the same cleaners, washes, and protectants used inside Gas Monkey Garage.</p>
    <div class="lp-stars">${STARS}</div>
    ${img(IMG.bundle, 'GMG Car Cleaner Bundle', 1000, 800, false)}
  </header>
  <main class="lp-wrap">
    <div class="lp-benefits">
      <div class="lp-ben"><h3>Ceramic Detail Spray</h3><p>High gloss finish with UV protection. Built-in ceramic sealant lasts up to 90 days. Banana scented for that signature GMG touch.</p></div>
      <div class="lp-ben"><h3>Bug Remover</h3><p>Removes bugs, tar, and tree sap quickly. Safe for interior and exterior surfaces. Berry scented for a clean finish.</p></div>
      <div class="lp-ben"><h3>Foaming Car Wash</h3><p>Ultra concentrated. pH neutral and safe on all finishes. Blueberry scented. Bucket wash or foam cannon.</p></div>
      <div class="lp-ben"><h3>All Purpose Cleaner</h3><p>Breaks down oil, grease, and grime. Safe for all surfaces without streaking or etching. Evergreen scented. $25 on its own.</p></div>
      <div class="lp-ben"><h3>Tire Shine</h3><p>Super high gloss. Heavy solvent base for zero sling. Lasts up to one month.</p></div>
    </div>
    <section class="lp-offer" id="lp-buy">
      <h2 class="lp-section-title">GMG Car Cleaner Bundle</h2>
      <div class="lp-price">$<span data-lp-price>110.00</span></div>
      <div style="font-size:14.5px;opacity:.8">${esc(bar)}</div>
      <div class="lp-tiers">
        <div class="lp-tier lp-on" data-variant="${V.bundle}" data-price="110.00">
          <span class="lp-tier-badge">BUNDLE</span>
          <strong>GMG Car Cleaner Bundle — $110.00</strong>
          <span>Five bottles. Real tools for real results.</span>
        </div>
        <div class="lp-tier" data-variant="${V.apc}" data-price="25.00">
          <span class="lp-tier-badge">SINGLE</span>
          <strong>GMG All Purpose Cleaner — $25.00</strong>
          <span>One bottle. Same garage formula.</span>
        </div>
      </div>
      <button class="button lp-cta" data-lp-atc data-variant="${V.bundle}">GET YOU SOME OF THAT</button>
      <div class="lp-guarantee">Ships within the United States only.</div>
    </section>
    <h2 class="lp-section-title">From the crew</h2>
    <section>${reviewsHtml(['ron', 'mike'])}</section>
    <h2 class="lp-section-title">Questions</h2>
    <section style="padding-bottom:110px">${faqsHtml([
      { q: 'What is in the bundle?', a: 'Gas Monkey Garage Ceramic Detail Spray, Bug Remover, Foaming Car Wash, All Purpose Cleaner, and Tire Shine.' },
      { q: 'Is this what the shop uses?', a: 'These are the same cleaners, washes, and protectants used inside Gas Monkey Garage. Real tools for real results.' },
      { q: 'Can I buy a single bottle?', a: 'Yes. Individual car care bottles are $25 on the live store. The All Purpose Cleaner is $25.' },
      { q: 'Where does it ship?', a: 'Ships within the United States only.' },
    ])}</section>
  </main>
  ${sticky({ price: '110.00', bar, variant: V.bundle, cta: 'GET YOU SOME OF THAT', ctaShort: 'GET THE KIT' })}`;
  writePage(slug, 'GMG Car Cleaner Bundle', brief, wrap(inner, 'LP gmg-car-care'));
}

// ——— 4. gysot-home (PAGE template, NOT homepage) — priority GMG lander ———
{
  const slug = 'gysot-home';
  const bar = BAR_350;
  const brief = `# gysot-home — Brief

- **Angle / pillar:** 4 / GYSOT homepage energy — **priority page of the GMG set**
- **Offer (verbatim on page ≥3×):** GET YOU SOME OF THAT / ALL ORDERS GET 350X EASY ENTRIES
- **Avatar:** Homepage / blended store + giveaway traffic
- **Awareness:** Brand-aware
- **Archetype:** prize-first giveaway homepage chassis as a **Page** (not the store homepage)
- **Section order:** hero → prize → countdown → how to enter → Easy Entries tiers (buy box) → merch grid → winners / reviews → numbers
- **THIS IS NOT THE STORE HOMEPAGE.** Repo files only: \`sections/lp-gysot-home.liquid\` + \`templates/page.lp-gysot-home.json\`. Never \`templates/index.json\`. Never assign this template as the live homepage. Never write \`theme.liquid\` or \`config/settings_data.json\`.
- **H1 candidates:**
  1. GET YOU SOME OF THAT
  2. GYSOT
  3. WIN THIS CORVETTE ZR1X
- **Chosen H1:** #1 (live homepage line)
- **Prize:** 2026 Corvette ZR1X — "1,250 HP | FASTER THAN ANY HYPERCAR | ENTER TO WIN ZR1X"
- **Countdown:** live announcement timer copy "300X + 350X EASY ENTRIES ENDS IN" with end date from the live bar (\`2026-08-18 23:59:59\`)
- **Buy box:** Easy Entries ladder from the live collection — Value $45 / 15,750 through GMG VIP $999.99 / 350,000
- **Merch grid:** live tees from $39 and hoodie from $64. Badge copy is the live bar: ALL ORDERS GET 350X EASY ENTRIES. Do not invent per-SKU entry counts.
- **Winners / reviews:** Past Winners module + homepage review verbatims only
- **Legal:** Homepage NO PURCHASE NECESSARY block only. No invented odds.
- **Status:** unpublished TEST page template in repo. Do not push. Do not publish. Do not set as homepage.

${DOCTRINE}
`;

  const entryCards = [
    { badge: 'VALUE', name: 'Value Easy', count: '15,750', blurb: 'Five exclusive digital wallpapers. Instant digital delivery.', price: '45.00', variant: V.value },
    { badge: 'BRONZE', name: 'Bronze Easy', count: '26,250', blurb: 'Eight exclusive digital wallpapers.', price: '75.00', variant: V.bronze },
    { badge: 'SILVER', name: 'Silver Easy', count: '35,000', blurb: 'Ten exclusive Gas Monkey Garage digital wallpapers.', price: '100.00', variant: V.silver },
    { badge: 'GOLD', name: 'Gold Easy', count: '70,000', blurb: 'Twenty exclusive digital wallpapers.', price: '200.00', variant: V.gold },
    { badge: 'PLATINUM', name: 'Platinum Easy', count: '105,000', blurb: 'Thirty exclusive digital wallpapers.', price: '300.00', variant: V.platinum },
    { badge: 'DIAMOND', name: 'Diamond Easy', count: '175,000', blurb: '50 badass Gas Monkey wallpapers.', price: '500.00', variant: V.diamond },
    { badge: 'VIP', name: 'GMG VIP Easy', count: '350,000', blurb: 'The biggest Easy Entry pack. 50 exclusive giveaway wallpapers.', price: '999.99', variant: V.vip },
  ];

  const merch = [
    { name: 'GMG Classic Monkey Tee', price: '39.00', variant: V.classicS, img: IMG.classic },
    { name: 'GMG Thick Smell of Asphalt Tee', price: '39.00', variant: V.asphaltS, img: IMG.asphalt },
    { name: "GMG Richard's Favorite Tee", price: '39.00', variant: V.richardsS, img: IMG.richards },
    { name: 'GMG Flying Monkey Tire Tee', price: '39.00', variant: V.flyingS, img: IMG.flying },
    { name: 'GMG Demon Monkey Tee', price: '39.00', variant: V.demonS, img: IMG.demon },
    { name: 'GMG Skull Logo Tee', price: '39.00', variant: V.skullS, img: IMG.skull },
    { name: "GMG Hauln' Ace Tee", price: '39.00', variant: V.haulnS, img: IMG.hauln },
    { name: 'GMG Thick Smell of Asphalt Hoodie', price: '64.00', variant: V.hoodieS, img: IMG.hoodie },
  ];

  const winners = [
    { title: "GMG#25: 29' Roadster", name: 'Ian Auclaire', loc: 'Jerome, Idaho', thumb: 'https://img.youtube.com/vi/XnuQjqb0oQE/hqdefault.jpg' },
    { title: 'GMG#24: $100k', name: 'Dre C.', loc: 'Montana', thumb: 'https://img.youtube.com/vi/4lwrVEOYcJQ/hqdefault.jpg' },
    { title: 'GMG#23: Blackwing', name: 'Jason R.', loc: 'Kentucky', thumb: 'https://img.youtube.com/vi/Id50_eBmvwQ/hqdefault.jpg' },
    { title: 'GMG#22: F150 Super cab', name: 'Larry and Tiffany W.', loc: 'Phoenix, AZ', thumb: 'https://img.youtube.com/vi/CbpRphZfkA8/hqdefault.jpg' },
    { title: 'GMG#21: $100k', name: 'Shannon Robinson', loc: 'Dallas, Texas', thumb: 'https://img.youtube.com/vi/3T1Xiq4EMts/hqdefault.jpg' },
    { title: 'GMG#20: Demon 170', name: 'Aubrey S.', loc: 'Overland, Kansas', thumb: 'https://img.youtube.com/vi/hRPSrqXuLrc/hqdefault.jpg' },
  ];

  const inner = `
  <div class="lp-bar lp-bar-neon" data-lp-bar-rotate="${esc(BAR_350)}|${esc(BAR_ZR1)}">${esc(bar)}</div>

  <header class="lp-hero lp-wrap">
    ${logo()}
    <div class="lp-kicker">GYSOT · Dallas garage</div>
    <h1>GET YOU SOME <span class="lp-neon">OF THAT</span></h1>
    <p class="lp-sub">Grab Easy Entries for a chance to Win this BADASS 2026 Corvette ZR1X!</p>
    <div class="lp-stars">${STARS}</div>
    <a class="button lp-cta lp-cta-neon" href="#lp-buy">GET YOU SOME OF THAT</a>
    ${chipsHtml(['Official Gas Monkey Garage', 'ALL ORDERS GET 350X EASY ENTRIES', 'NO PURCHASE NECESSARY'])}
  </header>

  <section class="lp-prize" id="lp-prize">
    ${img(IMG.zr1x, '2026 Corvette ZR1X', 1600, 900, false)}
    <div class="lp-kicker">1,250 HP | FASTER THAN ANY HYPERCAR</div>
    <h2>WIN THIS <span class="lp-neon">CORVETTE ZR1X</span></h2>
    <p class="lp-sub">HE WON THE ZR1X AND TOOK THE CASH INSTEAD. NOW IT'S YOUR TURN.</p>
    <p class="lp-sub">Gas Monkey Garage is giving it away. Enter to win now. GYSOT.</p>
    <a class="button lp-cta lp-cta-neon" href="#lp-buy" style="max-width:420px;margin:16px auto 0">ENTER TO WIN ZR1X</a>
  </section>

  <section class="lp-clock-wrap" data-lp-countdown data-end="2026-08-18T23:59:59">
    <h2>300X + 350X EASY ENTRIES ENDS IN</h2>
    <div class="lp-clock">
      <div class="lp-clock-cell"><strong data-days>00</strong><span>DAY</span></div>
      <div class="lp-clock-cell"><strong data-hours>00</strong><span>HR</span></div>
      <div class="lp-clock-cell"><strong data-minutes>00</strong><span>MIN</span></div>
      <div class="lp-clock-cell"><strong data-seconds>00</strong><span>SEC</span></div>
    </div>
  </section>

  <main class="lp-wrap-wide">
    <section class="lp-how">
      <h2 class="lp-section-title">How to enter</h2>
      ${howSteps([
        { h: 'Grab Easy Entries', p: 'Out of time? Easy Entries packs drop you straight into the giveaway. Value 15,750 entries at $45 up to GMG VIP 350,000 entries at $999.99. Instant digital delivery from Dallas, Texas.' },
        { h: 'Or shop the merch', p: 'ALL ORDERS GET 350X EASY ENTRIES. Every dollar spent gets you entries to the latest Gas Monkey Giveaway. Tees from $39. Hoodies from $64.' },
        { h: 'No purchase necessary', p: 'NO PURCHASE NECESSARY. Subject to Official Rules. Void where prohibited.' },
      ])}
    </section>

    <section class="lp-offer" id="lp-buy">
      <h2 class="lp-section-title">Easy Entries</h2>
      <p class="lp-sub" style="text-align:center">Running short on time? Hit the throttle. Instant digital delivery. No forms, no waiting.</p>
      <div class="lp-price">$<span data-lp-price>45.00</span></div>
      <div style="font-size:14.5px;opacity:.8">${esc(BAR_350)}</div>
      <div class="lp-entry-grid">
        ${entryCards.map((t, i) => `<div class="lp-tier lp-entry${i === 0 ? ' lp-on' : ''}" data-variant="${t.variant}" data-price="${t.price}">
          <span class="lp-tier-badge">${esc(t.badge)}</span>
          <div class="lp-entry-count">${esc(t.count)}</div>
          <strong>${esc(t.name)} Entries — $${t.price}</strong>
          <span>${esc(t.blurb)}</span>
        </div>`).join('')}
      </div>
      <button class="button lp-cta lp-cta-neon" data-lp-atc data-variant="${V.value}">GET YOU SOME OF THAT</button>
      <div class="lp-guarantee">All Digital Purchases are FINAL - No Refunds</div>
      ${legalBlock()}
    </section>

    <h2 class="lp-section-title">Get the gear</h2>
    <p class="lp-sub" style="text-align:center">Official Gas Monkey Garage merch. ${esc(BAR_350)}.</p>
    <div class="lp-merch-grid">
      ${merch.map((m) => `<div class="lp-merch">
        ${img(m.img, m.name, 600, 600, true).replace('class="lp-reason-img"', '')}
        <div class="lp-badge">350X EASY ENTRIES</div>
        <h3>${esc(m.name)}</h3>
        <div class="lp-merch-price">$${m.price}</div>
        <button class="button lp-cta" data-lp-atc data-variant="${m.variant}">GYSOT</button>
      </div>`).join('')}
    </div>

    <h2 class="lp-section-title">Past Winners</h2>
    <p class="lp-sub" style="text-align:center">Gas Monkey Garage Winner. HE WON THE ZR1X AND TOOK THE CASH INSTEAD. NOW IT'S YOUR TURN.</p>
    <div class="lp-winners">
      ${winners.map((w) => `<div class="lp-winner">
        <img src="${w.thumb}" alt="${esc(w.title)}" width="480" height="270" loading="lazy">
        <div class="lp-winner-body">
          <div class="lp-badge">Gas Monkey Garage Winner</div>
          <h3>${esc(w.title)}</h3>
          <p>${esc(w.name)} · ${esc(w.loc)}</p>
        </div>
      </div>`).join('')}
    </div>

    <h2 class="lp-section-title">From the crew</h2>
    <section>${reviewsHtml(['scott', 'mike', 'jame', 'ron'])}</section>

    <section class="lp-numbers">
      <h2 class="lp-section-title">The crew</h2>
      ${statsHtml([
        { n: '1,302,423', l: 'Customers who have joined the Gas Monkey Crew' },
        { n: '33,839', l: 'Reviews on the homepage' },
        { n: '350X', l: 'Easy Entries on every order' },
      ])}
    </section>

    <h2 class="lp-section-title">Official rules</h2>
    <section style="padding-bottom:110px">${faqsHtml([
      { q: 'Do I have to buy to enter?', a: 'NO PURCHASE NECESSARY. Subject to Official Rules. Void where prohibited.' },
      { q: 'Who can enter?', a: 'Must be: i) a legal US resident of the 48) contiguous United States or DC and age of majority or ii) a legal resident of Canada (excl.Quebec) and age of majority at time of entry.' },
      { q: 'Where are the official rules?', a: 'Subject to Official Rules available here. Official Rules available at sharedsweeps.com/rules. Sponsored By Shared Sweeps.' },
      { q: 'What does GYSOT mean?', a: 'GET YOU SOME OF THAT.' },
      { q: 'What is in an Easy Entries pack?', a: 'Instant entries into the current Gas Monkey Garage giveaway plus exclusive digital wallpapers, as listed on each Easy Entries product. Digital delivery direct from Dallas, Texas. All Digital Purchases are FINAL - No Refunds.' },
    ])}</section>
  </main>
  ${sticky({ price: '45.00', bar, variant: V.value, cta: 'GET YOU SOME OF THAT', ctaShort: 'GYSOT', neon: true })}`;
  writePage(slug, 'GYSOT', brief, wrap(inner, 'LP gysot-home'));
}

console.log('GMG TEST pages written. Repo only — no Shopify Admin, no publish, no homepage write.');
