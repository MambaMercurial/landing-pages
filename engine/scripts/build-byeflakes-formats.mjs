#!/usr/bin/env node
/**
 * Generator: 5 ByeFlakes landers in hero-split + stacked-offer formats.
 * Does not publish. Run: node engine/scripts/build-byeflakes-formats.mjs
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  IMG, V, DOCTRINE, CLEAN_FAQS,
  wrap, img, reviewsHtml, faqsHtml, buyBox, howSteps, statsHtml, chipsHtml, sticky, esc,
  assertNoLeakage,
} from './_lp-kit.mjs';

const ROOT = join(import.meta.dirname, '../../brands/byeflakes/pages');
const OFFER_20 = '20% OFF + FREE SCALP BRUSH';
const OFFER_20_ALT = 'GET 20% OFF + FREE GIFT';
const OFFER_30 = 'END DANDRUFF & GET 30% OFF + FREE SHIPPING';
const STARS = '★★★★★ 4.39 · 1,524+ reviews';
const CHIPS = [
  'Not pleased? Email hello@byeflakes.com',
  'Skip or cancel anytime',
];
const TRUST = 'Not pleased? Email hello@byeflakes.com.';
const GUARANTEE = 'Not pleased? Email hello@byeflakes.com. Skip, modify, or cancel anytime.';
const PLAN = V.plan;
const CTA_20 = '20% off + free scalp brush';
const CTA_BRUSH = 'Get the free brush';
const CTA_30 = 'Get 30% off + free shipping';

const DEFAULT_BUY = {
  productName: 'Flakes Complete Bundle',
  productImg: IMG.bundle,
  price: '39',
  compare: '49',
  variant: V.twoSub,
  plan: PLAN,
  cta: CTA_20,
  ctaShort: CTA_20,
  guarantee: GUARANTEE,
  pill: true,
};

const TIERS = [
  { badge: 'SAVE', name: 'Two Bottles', blurb: 'Shampoo + conditioner · 60-day · free $15 brush on first shipment', price: '39', compare: '49', variant: V.twoSub, plan: PLAN },
  { badge: 'MOST POPULAR', name: 'Four Bottles', blurb: '120-day supply · free $15 brush on first shipment', price: '68', compare: '98', variant: V.fourSub, plan: PLAN },
  { badge: 'BEST VALUE', name: 'Complete system', blurb: 'Shampoo + conditioner + Night Shift', price: '86', compare: '124', variant: V.systemSub, plan: PLAN },
];

const STEPS = [
  { h: 'Wash with 2% zinc', p: 'Quarter-size dollop. Sit 1 minute. Rinse. That’s the fungus job.' },
  { h: 'Condition with MCT', p: 'Moisturize without coconut oil’s buffet. Separate bottle on purpose — not a 2-in-1.' },
  { h: 'Stay on it', p: 'Ships every 60 days. Skip, modify, or cancel anytime. Dandruff is treatable — consistency is the product.' },
];

function logo() {
  return `<img class="lp-logo" src="${IMG.logo}" alt="Flakes" width="184" height="60">`;
}

function offerBar(text, rotateWith) {
  if (rotateWith) {
    return `<div class="lp-bar" data-lp-bar-rotate="${esc(text)}|${esc(rotateWith)}">${esc(text)}</div>`;
  }
  return `<div class="lp-bar">${esc(text)}</div>`;
}

function renderHeroSplit(p) {
  const inner = `
  ${offerBar(p.bar, p.barRotate)}
  <div class="lp-split">
    <div class="lp-split-copy">
      ${logo()}
      <div class="lp-stars">${STARS}</div>
      <h1>${p.h1}</h1>
      <p class="lp-sub">${p.sub}</p>
      <a class="lp-cta lp-cta-pill" href="#lp-buy">${esc(p.cta)}</a>
      ${chipsHtml(CHIPS)}
      ${statsHtml(p.stats)}
    </div>
    <div class="lp-split-photo">
      ${img(p.hero, p.heroAlt || 'Flakes', 1400, 1600, false).replace('class="lp-reason-img"', 'class="lp-split-img"')}
    </div>
  </div>
  <main class="lp-wrap">
    <div class="lp-how">
      <h2 class="lp-section-title">${esc(p.stepsTitle || 'How it works')}</h2>
      ${howSteps(p.steps || STEPS)}
    </div>
    ${buyBox({ ...DEFAULT_BUY, ...p.buy, bar: p.bar, cta: p.cta, guarantee: GUARANTEE, pill: true })}
    <h2 class="lp-section-title">Real reviews. Real scalps.</h2>
    <section>${reviewsHtml(p.reviews)}</section>
    <section style="padding-bottom:110px">${faqsHtml(p.faqs || CLEAN_FAQS.slice(0, 3))}</section>
  </main>
  ${sticky({ ...DEFAULT_BUY, ...p.buy, bar: p.bar, cta: p.cta, ctaShort: p.cta })}`;
  return wrap(inner, `LP ${p.slug}`);
}

function renderStackedOffer(p) {
  const proof = p.proofQuote
    ? `<div class="lp-stack-proof">“${esc(p.proofQuote.q)}”<div class="lp-name">— ${esc(p.proofQuote.n)}</div></div>`
    : '';
  const bens = (p.benefits || []).map((b) => `<div><h3>${esc(b.h)}</h3><p>${b.p}</p></div>`).join('');
  const inner = `
  <div class="lp-bar lp-bar-sticky">${esc(p.bar)}</div>
  <header class="lp-stack-hero">
    <div class="lp-stack-visual">
      ${img(p.hero, p.heroAlt || 'Flakes', 1200, 900, false)}
      ${proof}
    </div>
    <div class="lp-stack-copy">
      <div class="lp-stars">${STARS}</div>
      <h1>${p.h1}</h1>
      <p class="lp-sub">${p.sub}</p>
      <a class="lp-cta" href="#lp-buy">${esc(p.cta)}</a>
      <div class="lp-guarantee">${TRUST}</div>
    </div>
  </header>
  <main class="lp-wrap-wide">
    <div class="lp-grid-3">${bens}</div>
    <h2 class="lp-section-title">${esc(p.stepsTitle || 'How it works')}</h2>
    ${howSteps(p.steps || STEPS)}
    ${buyBox({ ...DEFAULT_BUY, ...p.buy, bar: p.bar, cta: p.cta, guarantee: GUARANTEE, pill: false, tiers: p.tiers || TIERS, defaultTier: p.defaultTier ?? 0 })}
    <div class="lp-repeat">
      <p>${esc(p.bar)}</p>
      <a class="lp-cta" href="#lp-buy">${esc(p.cta)}</a>
    </div>
    <h2 class="lp-section-title">Questions, answered</h2>
    <section style="padding-bottom:110px">${faqsHtml(p.faqs || CLEAN_FAQS)}</section>
  </main>
  ${sticky({ ...DEFAULT_BUY, ...p.buy, bar: p.bar, cta: p.cta, ctaShort: p.cta })}`;
  return wrap(inner, `LP ${p.slug}`);
}

const PAGES = [];

function add(meta, html) {
  assertNoLeakage(html, meta.slug);
  PAGES.push({ meta, html });
}

// ---------------------------------------------------------------------------
// 1. hero-split-home — fungus / End Dandruff Forever
// ---------------------------------------------------------------------------
add({
  slug: 'hero-split-home',
  pillar: '3 / mechanism (Malassezia)',
  archetype: 'hero-split',
  offer: OFFER_20,
  avatar: 'Homepage / blended winner-cluster traffic',
  awareness: 'Problem-aware',
  h1s: [
    'End Dandruff Forever.',
    'You’ve been told dandruff is dryness. It’s a fungus.',
    '2x more pyrithione zinc than leading brands',
  ],
  ad: 'Apr 17 winner cluster → homepage today. Format test vs ten-reasons listicle.',
  replaces: 'Homepage format variety (not a listicle clone). Same 20% + free brush offer.',
}, renderHeroSplit({
  slug: 'hero-split-home',
  bar: OFFER_20,
  barRotate: OFFER_20_ALT,
  h1: 'End Dandruff <span class="lp-accent">Forever.</span>',
  sub: 'You’ve been told dandruff is dryness. It’s a fungus. 2% pyrithione zinc — double the typical 1%.',
  cta: CTA_20,
  hero: IMG.showerT,
  heroAlt: 'Man in the shower with Flakes',
  stats: [
    { n: '2% zinc', l: 'The dose that does the job' },
    { n: '2×', l: 'vs typical 1% zinc' },
    { n: 'Derm-backed', l: 'Designed with Dr. Buka' },
  ],
  reviews: ['kyle', 'colin'],
  buy: { bar: OFFER_20, productImg: IMG.bundle },
}));

// ---------------------------------------------------------------------------
// 2. hero-split-black-shirt — wear the black shirt
// ---------------------------------------------------------------------------
add({
  slug: 'hero-split-black-shirt',
  pillar: '1 / black-shirt embarrassment',
  archetype: 'hero-split',
  offer: OFFER_20,
  avatar: 'Men who stopped wearing dark shirts',
  awareness: 'Problem-aware',
  h1s: [
    'Wear the black shirt again.',
    'Say goodbye to dandruff and hello to confidence',
    'End Dandruff Forever.',
  ],
  ad: 'Black-shirt / confidence UGC; winner-body “hello to confidence” split',
  replaces: 'Format variety vs the black-shirt listicle. Same chassis as hero-split-home.',
}, renderHeroSplit({
  slug: 'hero-split-black-shirt',
  bar: OFFER_20,
  barRotate: OFFER_20_ALT,
  h1: 'Wear the <span class="lp-accent">black shirt.</span>',
  sub: 'Flakes on a navy blazer is not a personality. 2% zinc vs the fungus that leaves evidence.',
  cta: CTA_20,
  hero: IMG.showerZ,
  heroAlt: 'Shower — Flakes in hand',
  stats: [
    { n: '1,524+', l: 'Reviews · 4.39 average' },
    { n: 'Million+', l: 'Bottles sold' },
    { n: '2 washes', l: 'First checkpoint' },
  ],
  reviews: ['kyle', 'roger'],
  buy: { bar: OFFER_20, productImg: IMG.group },
}));

// ---------------------------------------------------------------------------
// 3. hero-split-zinc — 2x zinc / derm
// ---------------------------------------------------------------------------
add({
  slug: 'hero-split-zinc',
  pillar: '3 / 2x zinc + Dr. Buka',
  archetype: 'hero-split',
  offer: OFFER_20,
  avatar: 'Skeptics who say nothing works',
  awareness: 'Solution-aware, burned',
  h1s: [
    '2x more pyrithione zinc than leading brands',
    '2% zinc. That’s 2× the drugstore.',
    'End Dandruff Forever.',
  ],
  ad: 'Winner-cluster line: “2x more pyrithione zinc than leading brands for powerfully effective results”',
  replaces: 'Format variety vs the 2x-zinc-derm hybrid. Product-led split hero.',
}, renderHeroSplit({
  slug: 'hero-split-zinc',
  bar: OFFER_20,
  barRotate: OFFER_20_ALT,
  h1: '2x more zinc than <span class="lp-accent-2">leading brands.</span>',
  sub: 'Designed with Dr. Bobby Buka. 2% pyrithione zinc — double the typical 1%. Feared by dandruff.',
  cta: CTA_20,
  hero: IMG.grey,
  heroAlt: 'Flakes shampoo and conditioner',
  stats: [
    { n: '2% zinc', l: 'vs typical 1%' },
    { n: 'Dr. Buka', l: 'Chief Science Officer' },
    { n: 'Forest scent', l: 'Cedar-mint, not tar' },
  ],
  reviews: ['kyle', 'francis'],
  buy: { bar: OFFER_20, productImg: IMG.bundle },
}));

// ---------------------------------------------------------------------------
// 4. stacked-brush-gwp — GWP-led 3-tier
// ---------------------------------------------------------------------------
add({
  slug: 'stacked-brush-gwp',
  pillar: '9 / offer test (GWP)',
  archetype: 'stacked-offer',
  offer: OFFER_20,
  avatar: 'Offer-led clickers',
  awareness: 'Solution-aware',
  h1s: [
    '20% off + Free Scalp Brush',
    'Get 20% Off + Free Gift',
    'Get the free brush',
  ],
  ad: 'Offer headlines in the 25-card sample — 20% + Free Scalp Brush',
  replaces: 'Format variety vs gwp-brush-hero performance LP. 3-tier buy box.',
}, renderStackedOffer({
  slug: 'stacked-brush-gwp',
  bar: OFFER_20,
  h1: 'A free scalp brush with <span class="lp-accent">20% off.</span>',
  sub: '2% pyrithione zinc — 2× leading brands. The $15 brush ships with your first order.',
  cta: CTA_BRUSH,
  hero: IMG.group,
  heroAlt: 'Flakes bundle with scalp brush',
  proofQuote: { q: "I've had dandruff for years and have never found a product that worked and that I was proud to display in my shower. Huge fan of this stuff. Smells and works amazing, and the scalp massager is *chef's kiss*.", n: 'Colin C.' },
  benefits: [
    { h: '2× the zinc', p: '2% pyrithione zinc — double the typical 1% in leading brands. Designed with Dr. Bobby Buka.' },
    { h: 'Free $15 brush', p: 'Free scalp brush with first shipment. Gentle exfoliation for dead skin that can clog follicles and contribute to dandruff.' },
    { h: 'Smells like a forest', p: 'Cedar-mint, not a locker room. No sulfates, parabens, PEGs, phthalates, or synthetic fragrance.' },
  ],
  reviews: ['colin', 'kyle'],
  faqs: [
    { q: "Do I actually get the brush?", a: "Yes. Free scalp brush with your first shipment ($15 value). It’s the same brush on the subscription flow." },
    { q: "Can I cancel if the brush isn’t my thing?", a: "Skip, modify, or cancel anytime. Ships every 60 days." },
    { q: "What’s different from the 1% bottle I already tried?", a: "Flakes uses 2% pyrithione zinc so the job gets done. Designed with Dr. Bobby Buka." },
    { q: "What if I’m not pleased?", a: "Email hello@byeflakes.com." },
    { q: "Does it smell like medicine?", a: "Cedar-mint. Sweet, woodsy and warm. There’s a reason cedar closets are the gold standard." },
  ],
  defaultTier: 0,
  buy: {
    bar: OFFER_20,
    productName: 'Complete Bundle + free scalp brush',
    productImg: IMG.group,
    cta: CTA_BRUSH,
    tiers: TIERS,
  },
}));

// ---------------------------------------------------------------------------
// 5. stacked-so-effective — 30% + free shipping only
// ---------------------------------------------------------------------------
add({
  slug: 'stacked-so-effective',
  pillar: 'Brand line / warmer traffic',
  archetype: 'stacked-offer',
  offer: OFFER_30,
  avatar: 'Warmer traffic / retarget',
  awareness: 'Brand-aware / retarget',
  h1s: [
    'So effective, we almost feel bad for dandruff.',
    'So effective we almost feel bad for dandruff',
    'END DANDRUFF & GET 30% OFF + FREE SHIPPING',
  ],
  ad: 'Site bar /pages/so-effective — 30% is a site offer, not the Aug 14 Meta sample.',
  replaces: 'Format variety vs the so-effective hybrid. Only page in this set that uses 30% + free shipping.',
}, renderStackedOffer({
  slug: 'stacked-so-effective',
  bar: OFFER_30,
  h1: 'So effective, we almost feel <span class="lp-accent">bad for dandruff.</span>',
  sub: 'Meet the best-smelling anti-dandruff shampoo and conditioner for men. Designed by dermatologists. Feared by dandruff.',
  cta: CTA_30,
  hero: IMG.bundle,
  heroAlt: 'Flakes Complete Bundle',
  proofQuote: { q: 'Best shampoo and conditioner I’ve ever used. Not only are the smells amazing, but my dandruff is completely gone.', n: 'Kyle C.' },
  benefits: [
    { h: '2% zinc. 2× leading brands.', p: 'Pyrithione zinc at 2% — double the typical 1%. Designed with Dr. Bobby Buka.' },
    { h: 'A formula cleaner than a monk’s conscience.', p: 'No sulfates, parabens, PEGs, phthalates, or synthetic fragrance.' },
    { h: 'Over a million bottles sold.', p: '4.39 average from 1,524+ reviews. Kyle C.: “my dandruff is completely gone.”' },
  ],
  reviews: ['kyle', 'colin'],
  faqs: [
    { q: "What’s the offer on this page?", a: "End dandruff and get 30% off + free shipping. Two Bottles is $39 subscribe / $49 one-time." },
    { q: "Can I skip a shipment?", a: "Yes. Skip, modify, or cancel anytime. Subscriptions ship every 60 days." },
    { q: "What if I’m not pleased?", a: "Email hello@byeflakes.com." },
    { q: "Is this just another 1% zinc shampoo?", a: "No. Flakes uses 2% pyrithione zinc. Designed with Dr. Bobby Buka, founder and CEO of The Dermatology Specialists (40+ NYC locations)." },
    { q: "Does it smell like a locker room?", a: "No. Smells like a forest. Cedar-mint — sweet, woodsy and warm." },
  ],
  defaultTier: 0,
  buy: {
    bar: OFFER_30,
    productName: 'Flakes Complete Bundle',
    productImg: IMG.bundle,
    cta: CTA_30,
    tiers: TIERS,
  },
}));

const indexPath = join(ROOT, 'index.md');
let index = readFileSync(indexPath, 'utf8');
const newRows = [];

for (const { meta, html } of PAGES) {
  const dir = join(ROOT, meta.slug);
  mkdirSync(dir, { recursive: true });
  const brief = `# ${meta.slug} — Brief

- **Angle / pillar:** ${meta.pillar}
- **Offer (verbatim on page ≥3×):** ${meta.offer}
- **Avatar:** ${meta.avatar}
- **Awareness:** ${meta.awareness}
- **Archetype:** ${meta.archetype}
- **Ad this page is built to catch:** ${meta.ad}
- **Replaces this live dest:** ${meta.replaces}
- **H1 candidates (1:1 from Ad Library / mapped ad language):**
  1. ${meta.h1s[0]}
  2. ${meta.h1s[1]}
  3. ${meta.h1s[2]}
- **Chosen H1:** #1 (iron congruence — ad headline language = page H1)
- **Mechanism spine:** Malassezia fungus feeding on oil — not dryness; 2% pyrithione zinc (2× typical 1%) kills it; MCT conditioner moisturizes without coconut-oil’s buffet.
- **Buy box:** Complete Bundle variant \`44669449994561\` @ $39 / $49. Four Bottles \`47572871479617\` @ $68 / $98. System \`51041094435137\` @ $86 / $124. Selling plan on \`data-selling-plan\` only: \`TODO_SELLING_PLAN_BUNDLE_60DAY\`.
- **Reviews:** Homepage verbatims only (Kyle, Colin, Roger, Francis).
- **CTA:** the offer itself (not “Shop Now”).
- **Status:** draft in repo only. Do not run push-page.mjs.

${DOCTRINE}
`;
  writeFileSync(join(dir, 'brief.md'), brief);
  writeFileSync(join(dir, 'section.liquid'), html);
  writeFileSync(join(dir, 'template.json'), JSON.stringify({
    layout: 'theme',
    sections: { main: { type: `lp-${meta.slug}` } },
    order: ['main'],
  }, null, 2) + '\n');

  const row = `| 2026-08-14 | ${meta.slug} | ${meta.pillar} | ${meta.archetype} | ${meta.offer} | repo draft — not pushed | — | awaiting ads |`;
  if (!index.includes(`| ${meta.slug} |`)) newRows.push(row);
}

if (newRows.length) {
  if (index.includes('| so-effective |')) {
    index = index.replace(
      /(\| 2026-08-14 \| so-effective \|[^\n]+\n)/,
      `$1${newRows.join('\n')}\n`,
    );
  } else {
    index = index.replace('\n\nLog every page here', `\n${newRows.join('\n')}\n\nLog every page here`);
  }
  writeFileSync(indexPath, index);
}
console.log(`Wrote ${PAGES.length} pages → ${ROOT}`);
