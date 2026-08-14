#!/usr/bin/env node
/**
 * One-shot generator: 20 ByeFlakes landers from brand.md / angles.md / offers.md / catalog.json.
 * Does not publish. Run: node engine/scripts/build-byeflakes-20.mjs
 * Format-variety pages (hero-split + stacked-offer) are a separate script:
 *   node engine/scripts/build-byeflakes-formats.mjs
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  IMG, V, DOCTRINE, SHARED_FAQS,
  wrap, img, reviewsHtml, faqsHtml, reasonsHtml, valueStrip, offerBlock, sticky, esc,
} from './_lp-kit.mjs';

const ROOT = join(import.meta.dirname, '../../brands/byeflakes/pages');
const OFFER_20 = '20% OFF + FREE SCALP BRUSH';
const OFFER_20_SHORT = '20% OFF + FREE SCALP BRUSH';
const OFFER_30 = 'END DANDRUFF & GET 30% OFF + FREE SHIPPING';
const OFFER_GWP = '20% OFF + FREE SCALP BRUSH';
const OFFER_TRIO = '20% OFF + FREE SCALP BRUSH';
const OFFER_SYS = '20% OFF + FREE SCALP BRUSH';
const OFFER_20_ONLY = 'GET 20% OFF TODAY';
const CTA = 'End the flakes';
const STARS = '★★★★★ 4.39 · 1,524+ verified reviews';
const GUAR_AD = 'Ad Library sample (Aug 14): 20% off + free scalp brush. No 30-day line in that 25-card pull. FAQ: email hello@byeflakes.com if you’re not pleased.';
const GUAR_FAQ = 'Not pleased? Email hello@byeflakes.com. Ships every 60 days; skip, modify, or cancel anytime.';
const ADLIB = `## Live Ad Library (Aug 14 2026 scrape)

Public US, keyword byeflakes.com, ~350 results, first 25 unique cards, impressions-sorted. **They are not using angle LPs.** Ads go to homepage, \`/pages/quiz\`, or \`/products/flakes-complete-bundle\`. This page is a missing congruent dest — see \`ANGLE-PLAN.md\` for which URL it replaces.

Dominant body (21/25, identical): “Say goodbye to dandruff and hello to confidence / 2x more pyrithione zinc than leading brands for powerfully effective results / Naturally safe formula with zero harsh ingredients / Smells like a forest, not like a locker room.”

Headlines in sample: “End Dandruff Forever.” / “Get 20% Off Today” / “Get 20% Off + Free Gift” / “20% off + Free Scalp Brush.” No 30% and no subscription language in the sample. Winner cluster started Apr 17 2026 (IDs in ANGLE-PLAN).
`;
const PLAN = V.plan;
const DEFAULT_BUY = {
  productName: 'Flakes Complete Bundle',
  productImg: IMG.bundle,
  price: '39',
  compare: '49',
  variant: V.twoSub,
  plan: PLAN,
  cta: CTA,
  ctaShort: CTA,
};

function logo() {
  return `<img class="lp-logo" src="${IMG.logo}" alt="Flakes" width="184" height="60">`;
}

function comparison(headers, rows) {
  return `<table class="lp-table">
    <thead><tr>${headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead>
    <tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>
  </table>`;
}

function renderListicle(p) {
  const inner = `
  <div class="lp-bar">${esc(p.bar)}</div>
  ${logo()}
  <header class="lp-hero lp-wrap">
    ${p.kicker ? `<div class="lp-kicker">${esc(p.kicker)}</div>` : ''}
    <h1>${p.h1}</h1>
    <p class="lp-sub">${p.sub}</p>
    <div class="lp-stars">${STARS}</div>
    ${valueStrip(p.dream, p.likely, p.time, p.effort)}
    ${img(p.hero, p.heroAlt || 'Flakes', 1200, 800, false)}
  </header>
  <main class="lp-wrap">
    ${reasonsHtml(p.reasons)}
    ${offerBlock({ ...DEFAULT_BUY, ...p.buy, bar: p.bar, guarantee: p.guarantee })}
    <h2 class="lp-section-title">Real reviews. Real scalps.</h2>
    <section>${reviewsHtml(p.reviews)}</section>
    <h2 class="lp-section-title">Questions, answered</h2>
    <section style="padding-bottom:110px">${faqsHtml(p.faqs)}</section>
  </main>
  ${sticky({ ...DEFAULT_BUY, ...p.buy, bar: p.bar, cta: p.buy?.ctaShort || CTA })}`;
  return wrap(inner, `LP ${p.slug}`);
}

function renderAdvertorial(p) {
  const inner = `
  <div class="lp-bar">${esc(p.bar)}</div>
  ${logo()}
  <header class="lp-hero lp-wrap">
    <div class="lp-mast">${esc(p.mast)}</div>
    ${p.kicker ? `<div class="lp-kicker">${esc(p.kicker)}</div>` : ''}
    <h1>${p.h1}</h1>
    <p class="lp-sub">${p.sub}</p>
    <div class="lp-stars">${STARS}</div>
  </header>
  <main class="lp-wrap">
    <div class="lp-lede">${p.lede.map((para) => `<p>${para}</p>`).join('')}</div>
    ${p.hero ? img(p.hero, p.heroAlt || '', 1200, 800, true) : ''}
    ${reasonsHtml(p.reasons)}
    <p class="lp-soft"><a href="#lp-buy">${esc(p.softCta)}</a></p>
    ${valueStrip(p.dream, p.likely, p.time, p.effort)}
    ${offerBlock({ ...DEFAULT_BUY, ...p.buy, bar: p.bar, guarantee: p.guarantee })}
    <h2 class="lp-section-title">Real reviews. Real scalps.</h2>
    <section>${reviewsHtml(p.reviews)}</section>
    <h2 class="lp-section-title">Questions, answered</h2>
    <section style="padding-bottom:110px">${faqsHtml(p.faqs)}</section>
  </main>
  ${sticky({ ...DEFAULT_BUY, ...p.buy, bar: p.bar, cta: p.buy?.ctaShort || CTA })}`;
  return wrap(inner, `LP ${p.slug}`);
}

function renderHybrid(p) {
  const inner = `
  <div class="lp-bar">${esc(p.bar)}</div>
  ${logo()}
  <header class="lp-hero lp-wrap">
    ${p.kicker ? `<div class="lp-kicker">${esc(p.kicker)}</div>` : ''}
    <h1>${p.h1}</h1>
    <p class="lp-sub">${p.sub}</p>
    <div class="lp-stars">${STARS}</div>
    ${valueStrip(p.dream, p.likely, p.time, p.effort)}
    ${img(p.hero, p.heroAlt || 'Flakes', 1200, 800, false)}
  </header>
  <main class="lp-wrap">
    ${reasonsHtml(p.reasons)}
    <h2 class="lp-section-title">${esc(p.compareTitle)}</h2>
    ${comparison(p.compareHeaders, p.compareRows)}
    ${offerBlock({ ...DEFAULT_BUY, ...p.buy, bar: p.bar, guarantee: p.guarantee })}
    <h2 class="lp-section-title">Real reviews. Real scalps.</h2>
    <section>${reviewsHtml(p.reviews)}</section>
    <h2 class="lp-section-title">Questions, answered</h2>
    <section style="padding-bottom:110px">${faqsHtml(p.faqs)}</section>
  </main>
  ${sticky({ ...DEFAULT_BUY, ...p.buy, bar: p.bar, cta: p.buy?.ctaShort || CTA })}`;
  return wrap(inner, `LP ${p.slug}`);
}

function renderPerformance(p) {
  const bens = (p.benefits || []).map((b) => `<div class="lp-ben"><h3>${esc(b.h)}</h3><p>${b.p}</p></div>`).join('');
  const steps = (p.steps || []).map((s) => `<div class="lp-step"><strong>${esc(s.h)}</strong><p>${s.p}</p></div>`).join('');
  const inner = `
  <div class="lp-bar">${esc(p.bar)}</div>
  ${logo()}
  <header class="lp-hero lp-wrap">
    ${p.kicker ? `<div class="lp-kicker">${esc(p.kicker)}</div>` : ''}
    <h1>${p.h1}</h1>
    <p class="lp-sub">${p.sub}</p>
    <div class="lp-stars">${STARS}</div>
    ${valueStrip(p.dream, p.likely, p.time, p.effort)}
  </header>
  <main class="lp-wrap">
    ${offerBlock({ ...DEFAULT_BUY, ...p.buy, bar: p.bar, guarantee: p.guarantee })}
    ${img(p.hero, p.heroAlt || 'Flakes', 1200, 800, true)}
    <div class="lp-benefits">${bens}</div>
    <h2 class="lp-section-title">${esc(p.stepsTitle || 'How it works')}</h2>
    <div class="lp-steps">${steps}</div>
    ${p.compareHeaders ? `<h2 class="lp-section-title">${esc(p.compareTitle || 'Vs. the bottle you already tried')}</h2>${comparison(p.compareHeaders, p.compareRows)}` : ''}
    <h2 class="lp-section-title">Real reviews. Real scalps.</h2>
    <section>${reviewsHtml(p.reviews)}</section>
    <h2 class="lp-section-title">Questions, answered</h2>
    <section style="padding-bottom:110px">${faqsHtml(p.faqs)}</section>
  </main>
  ${sticky({ ...DEFAULT_BUY, ...p.buy, bar: p.bar, cta: p.buy?.ctaShort || CTA })}`;
  return wrap(inner, `LP ${p.slug}`);
}

const PAGES = [];

function add(meta, html) {
  PAGES.push({ meta, html });
}

const faqBase = SHARED_FAQS;

// ---------------------------------------------------------------------------
// 1. fungus-not-dryness — 10-reasons advertorial
// ---------------------------------------------------------------------------
add({
  slug: 'fungus-not-dryness',
  pillar: '3 / mechanism (Malassezia)',
  archetype: '10-reasons advertorial (adapted from listicle/)',
  offer: OFFER_20_SHORT,
  avatar: 'Problem-aware men cycling Head & Shoulders',
  awareness: 'Problem-aware',
  h1s: [
    'You’ve been told dandruff is dryness. It’s a fungus.',
    'End Dandruff Forever.',
    '2x more pyrithione zinc than leading brands',
  ],
  ad: 'Winner-cluster body (2x zinc) when they split off the fungus line; else Learn-more vs quiz',
  replaces: '/pages/quiz (Learn more) — mechanism presell. Not the Apr 17 homepage dump (that’s ten-reasons).',
}, renderAdvertorial({
  slug: 'fungus-not-dryness',
  bar: OFFER_20,
  mast: 'A scalp briefing · August 2026 · 6 min read',
  kicker: 'Malassezia, not moisture',
  h1: 'You’ve been told dandruff is dryness. It’s a fungus.',
  sub: 'The flakes on your collar are a yeast overgrowth feeding on oil — not a desert scalp begging for more lotion.',
  hero: IMG.showerT,
  heroAlt: 'Man in the shower',
  lede: [
    'Every winter the same advice shows up: your scalp is dry, so buy a “moisturizing” anti-dandruff, slather coconut oil, skip a wash. The flakes get louder. You buy a bigger bottle of the same advice.',
    'Here’s the part the drugstore aisle never prints on the front: dandruff is not dryness. At the root is a yeast called Malassezia that lives on everyone’s scalp. When it overgrows, it feeds on oil and leaves the white weather on your shoulders.',
    'You were told to hydrate the problem. You were feeding it.',
  ],
  reasons: [
    { h: 'The itch is a fungus, not a weather report', p: 'FAQ, verbatim mechanism: “at the root of all dandruff is a fungus, malassezia.” Think of it like the friend who overstays. Oils and leftover moisturizer are the snacks.', img: IMG.grey, alt: 'Flakes bottles' },
    { h: 'You’ve been told it’s dryness. That’s the setup.', p: 'Contrarian, not cute: dry-scalp marketing sells more lotion. Lotion is lipid. Malassezia eats lipid. The cycle is the product.', img: IMG.showerZ, alt: 'Shower' },
    { h: '2% pyrithione zinc is how you kill it', p: 'Most legacy shampoos use 1%. Flakes uses 2% — double — “to ensure the job gets done” and to treat a wider severity range. Designed with Dr. Bobby Buka.', img: IMG.bundle, alt: 'Complete Bundle' },
    { h: 'That’s the discovery: a derm-dosed kill, not another mask', p: 'Pyrithione zinc is the FDA-approved active that targets the fungus. Peppermint cools the itch. Tea tree backs the antifungal. No sulfates to irritate the scalp you just calmed.', img: IMG.og, alt: 'Flakes product' },
    { h: 'MCT conditioner moisturizes without the buffet', p: 'Coconut oil has fatty acids that can promote Malassezia. MCT oil moisturizes and carries lauric acid with antifungal properties. Robin to zinc’s Batman — their words.', img: IMG.group, alt: 'System with brush' },
    { h: 'Head & Shoulders users keep coming back because 1% wasn’t the job', p: 'If you cycle H&amp;S every winter, you already know the flakes return. Same fungus. Half the zinc. Sulfates that “can irritate the scalp which can contribute to more dandruff.”', img: IMG.onetime, alt: 'Bottles' },
    { h: '1,524+ people already ran this experiment', p: 'Homepage Junip widget: 4.39 stars, 1,524 reviews. Kyle C.: “my dandruff is completely gone.” Colin C. had it for years.', img: IMG.colin, alt: 'Colin C.' },
    { h: 'A million bottles is not a vibe. It’s a pile.', p: 'PDP: “Over a million bottles sold.” That’s a lot of collars that stopped snowing.', img: IMG.four, alt: 'Four bottles' },
    { h: 'The offer is 20% + a free $15 brush + the ad’s 30-day line', p: 'Complete Bundle $39 subscribe vs $49 one-time (catalog). Free scalp brush on first shipment ($15). “It’s like getting noogies from an angel.”', img: IMG.brush, alt: 'Scalp brush' },
    { h: '65¢ a day. Less than the copay you keep skipping.', p: '$39 ÷ 60-day ship = 65¢/day. Skip, modify, or cancel anytime. Dream outcome: wear the black shirt. Time delay: ads say 2 washes / 2 weeks / 1 month.', img: IMG.jason, alt: 'Founder Jason G.' },
  ],
  softCta: 'See if the 2% formula is in stock →',
  dream: 'Flake-free collar. Dark shirts back.',
  likely: '4.39 / 1,524+ Junip · Dr. Buka',
  time: 'Ads: 2 washes / 2 weeks / 1 month',
  effort: '65¢/day on the $39 / 60-day sub',
  reviews: ['kyle', 'colin', 'roger', 'francis'],
  faqs: faqBase,
  guarantee: GUAR_AD,
  buy: { bar: OFFER_20 },
}));

// ---------------------------------------------------------------------------
// 2. oils-feed-fungus — advertorial
// ---------------------------------------------------------------------------
add({
  slug: 'oils-feed-fungus',
  pillar: '3 / oils feed Malassezia',
  archetype: 'advertorial (adapted from listicle/)',
  offer: 'Trio + free brush',
  avatar: 'Guys moisturizing a fungal scalp',
  awareness: 'Problem-aware / solution-curious',
  h1s: [
    'Your coconut oil is feeding the fungus.',
    'Moisturizer is a buffet for Malassezia.',
    'Stop oiling a yeast problem.',
  ],
  ad: 'Oils/moisturizers feed the fungus (split from winner body, not in 25-card headlines)',
  replaces: '/pages/quiz (Learn more) — oils mechanism advertorial.',
}, renderAdvertorial({
  slug: 'oils-feed-fungus',
  bar: OFFER_TRIO,
  mast: 'A shower autopsy · August 2026',
  kicker: 'Stop feeding it',
  h1: 'Your coconut oil is feeding the fungus.',
  sub: 'Malassezia lives on oil. The “natural” stuff you put on a flaky scalp is lunch.',
  hero: IMG.grey,
  lede: [
    'You did the clean thing. You bought the jar with the leaf. You warmed coconut oil in your hands and worked it into a scalp that wouldn’t shut up. Two days later the flakes had friends.',
    'That isn’t bad luck. FAQ, plainly: coconut oil has fatty acids that can promote the growth of the dandruff-causing fungus, Malassezia. You moisturized a yeast.',
    'The fix is not “less moisture.” It’s moisture the fungus can’t throw a dinner party on — and a 2% zinc shampoo that actually kills the guest list.',
  ],
  reasons: [
    { h: 'Malassezia eats oil. That’s the whole plot.', p: 'Everyone has the yeast. It overgrows when it has a buffet. Your scalp oil is the house blend. Extra coconut is catering.', img: IMG.showerT, alt: 'Shower' },
    { h: '“Hydrating” anti-dandruff is often the same trap', p: 'If the bottle is busy moisturizing and light on the antifungal, you feel soft for a day and snow on Tuesday.', img: IMG.showerZ, alt: 'Shower two' },
    { h: 'MCT is the moisturizer that doesn’t throw the party', p: 'Flakes conditioner uses MCT oil — moisturizer, antifungal, anti-inflammatory. Lauric acid. Explicitly “not to be confused with coconut oil.”', img: IMG.bundle, alt: 'Bundle' },
    { h: '2% zinc does the killing. Conditioner does the repair.', p: 'That’s why they refuse the 2-in-1. “Papery” 2-in-1s cut the conditioner. Separate bottles: peppermint zinc shampoo + MCT conditioner.', img: IMG.group, alt: 'Trio' },
    { h: 'The free brush lifts what oil glued down', p: '“The gentle exfoliation provided by the brush helps remove dead skin cells and other impurities that can clog hair follicles and contribute to dandruff.” $15, free on first shipment.', img: IMG.brush, alt: 'Brush' },
    { h: 'Colin kept the massager on the ledge on purpose', p: '“Proud to display in my shower… the scalp massager is *chef’s kiss*.” That’s a man who stopped hiding the routine.', img: IMG.colin, alt: 'Colin' },
  ],
  softCta: 'See the trio (shampoo + MCT + brush) →',
  dream: 'Moisturized scalp, fungus off the menu',
  likely: 'FAQ mechanism + 1,524 reviews',
  time: 'Stay consistent — treatable, not “cured”',
  effort: 'Bundle $39 / 60 days + free brush',
  reviews: ['colin', 'kyle', 'francis', 'roger'],
  faqs: faqBase,
  guarantee: GUAR_FAQ,
  buy: { bar: OFFER_TRIO, productImg: IMG.group },
}));

// ---------------------------------------------------------------------------
// 3. 2x-zinc-derm — hybrid
// ---------------------------------------------------------------------------
add({
  slug: '2x-zinc-derm',
  pillar: '3 / 2x zinc + Dr. Buka',
  archetype: 'hybrid (listicle + comparison + buy box)',
  offer: OFFER_20_SHORT,
  avatar: 'Skeptics who say “nothing works”',
  awareness: 'Solution-aware, burned',
  h1s: [
    '2x more pyrithione zinc than leading brands',
    '2% zinc. That’s 2× the drugstore.',
    'End Dandruff Forever.',
  ],
  ad: 'Winner-cluster line: “2x more pyrithione zinc than leading brands for powerfully effective results”',
  replaces: 'Homepage (zinc split) or /products/flakes-complete-bundle (Jul 7+ creative 1343850007863715).',
}, renderHybrid({
  slug: '2x-zinc-derm',
  bar: OFFER_20,
  kicker: '2x more than leading brands',
  h1: '2x more pyrithione zinc than leading brands',
  sub: 'Designed with Dr. Bobby Buka. Feared by dandruff. The dose is the difference.',
  hero: IMG.bundle,
  heroAlt: 'Complete Bundle',
  dream: 'A formula that finally holds',
  likely: 'Dr. Buka + 2% vs 1% + 1,524 reviews',
  time: 'Wider severity range, per FAQ',
  effort: '20% off + free $15 brush',
  reasons: [
    { h: 'Nothing worked because the last bottle was 1%', p: 'FAQ: most other shampoos use 1% pyrithione zinc. Flakes uses 2% “to ensure the job gets done.” That’s not a vibe. That’s a dose.', img: IMG.grey, alt: 'Product' },
    { h: 'A real derm put his name on it', p: 'Dr. Bobby Buka — founder/CEO, The Dermatology Specialists, 40+ NYC locations; Chief Science Officer at Flakes. Not a stock-photo lab coat.', img: IMG.jason, alt: 'Founder' },
    { h: 'Published science, not a mood board', p: 'Their LPs cite Trüeb et al. 2018, International Journal of Trichology. Mechanism first, adjectives never.', img: IMG.og, alt: 'Brand' },
    { h: 'Clean enough to leave on the ledge', p: 'No sulfates, parabens, PEGs, phthalates, or synthetic fragrance. “A formula cleaner than a monk’s conscience.”', img: IMG.showerT, alt: 'Shower' },
    { h: 'The offer matches the ad you clicked', p: '20% off (catalog $39 vs $49) + free $15 scalp brush + the 30-day line from Meta. Same sentence in the bar, the box, and the sticky.', img: IMG.brush, alt: 'Brush' },
  ],
  compareTitle: '2% vs the 1% you already own',
  compareHeaders: ['', 'Flakes', 'Typical legacy'],
  compareRows: [
    ['Pyrithione zinc', '2%', '1% (FAQ)'],
    ['Designed with', 'Dr. Bobby Buka', 'A brand committee'],
    ['Sulfates', 'None', 'Common; can irritate'],
    ['Fragrance', 'Cedar-mint, no synthetics', 'Medicinal / tar'],
    ['Conditioner', 'Separate MCT bottle', '2-in-1, papery'],
    ['Reviews on site', '1,524+ Junip · 4.39', 'Your last empty bottle'],
  ],
  reviews: ['kyle', 'colin', 'francis', 'roger'],
  faqs: faqBase,
  guarantee: GUAR_AD,
  buy: { bar: OFFER_20 },
}));

// ---------------------------------------------------------------------------
// 4. black-shirt — listicle
// ---------------------------------------------------------------------------
add({
  slug: 'black-shirt',
  pillar: '1 / black-shirt embarrassment',
  archetype: 'listicle',
  offer: OFFER_20_SHORT,
  avatar: 'Men who stopped wearing dark shirts',
  awareness: 'Problem-aware',
  h1s: [
    'Wear the black shirt again.',
    'Say goodbye to dandruff and hello to confidence',
    'End Dandruff Forever.',
  ],
  ad: 'Black-shirt / confidence UGC; winner-body “hello to confidence” split',
  replaces: '/pages/quiz (Learn more) or homepage if they isolate black-shirt creative.',
}, renderListicle({
  slug: 'black-shirt',
  bar: OFFER_20,
  kicker: 'The collar problem',
  h1: 'Wear the black shirt again.',
  sub: 'Flakes on a navy blazer is not a personality. It’s Malassezia leaving evidence.',
  hero: IMG.showerZ,
  heroAlt: 'Shower',
  dream: 'Black shirt. No weather.',
  likely: '1,524+ reviews · “dandruff is completely gone”',
  time: 'Ads: 2 washes / 2 weeks / 1 month',
  effort: '65¢/day + free brush',
  reasons: [
    { h: 'You retired the black shirts. That’s the pain.', p: 'Site copy: “no one should be worried about hair loss, a flaky scalp or wearing black shirts.” You already made the wardrobe smaller. That’s enough.', img: IMG.og, alt: 'Flakes' },
    { h: 'The snow is a fungus, not your dryer', p: 'Malassezia. 2% pyrithione zinc. Double the typical 1%. Kill it or keep lint-rolling your shoulders in the parking lot.', img: IMG.bundle, alt: 'Bundle' },
    { h: 'Meetings and dates don’t care that you “tried everything”', p: 'Colin C. had dandruff for years. Then a bottle he was “proud to display.” The flakes were the embarrassment. The bottle doesn’t have to be.', img: IMG.colin, alt: 'Colin' },
    { h: 'Cedar-mint, so the fix doesn’t smell like a clinic', p: 'Roger F.: “Before Flakes (hair dandruffy, smelling like mint) After Flakes (hair nourished, smelling like victory).”', img: IMG.grey, alt: 'Bottles' },
    { h: 'A free brush for the leftover cast', p: 'Exfoliate what the fungus already killed. $15 brush, free with first shipment. Noogies from an angel — their line, not ours.', img: IMG.brush, alt: 'Brush' },
    { h: '20% off + 30-day ad guarantee, stated three times', p: `${OFFER_20_SHORT}. Catalog: $39 sub / $49 one-time. Same words in the bar, this box, and the sticky.`, img: IMG.group, alt: 'System' },
  ],
  reviews: ['kyle', 'colin', 'roger', 'francis'],
  faqs: faqBase,
  guarantee: GUAR_AD,
  buy: { bar: OFFER_20 },
}));

// ---------------------------------------------------------------------------
// 5. dont-buy-this — hybrid
// ---------------------------------------------------------------------------
add({
  slug: 'dont-buy-this',
  pillar: '1 / contrarian black-shirt',
  archetype: 'hybrid',
  offer: '20% + brush',
  avatar: 'Contrarian static ad clickers',
  awareness: 'Unaware → problem-aware via the ad',
  h1s: [
    'DON’T BUY THIS SHAMPOO unless you want to wear black shirts.',
    'Don’t buy this unless you’re done lint-rolling your collar.',
    'Not for people who like flakes on navy.',
  ],
  ad: 'Contrarian static (not in this 25-card pull — keep for when that creative is live)',
  replaces: 'Homepage only if that static is the ad. Do not use for the Apr 17 winner cluster.',
}, renderHybrid({
  slug: 'dont-buy-this',
  bar: OFFER_20,
  kicker: 'A warning, not a vibe',
  h1: 'DON’T BUY THIS SHAMPOO unless you want to wear black shirts.',
  sub: 'If the flakes on your shoulders are part of the look, keep scrolling. This is 2% zinc for the other guys.',
  hero: IMG.og,
  dream: 'Black shirts back in rotation',
  likely: '1,524+ reviews · 2% vs 1%',
  time: '2 washes is the ad’s first checkpoint',
  effort: '20% + free brush',
  reasons: [
    { h: 'The headline is the filter', p: 'Same language as the static. If you clicked it, you already want the black shirt back. One page, one pillar. We will not also sell you hair-loss science here.', img: IMG.showerZ, alt: 'Shower' },
    { h: 'The fungus does not care about your outfit', p: 'Malassezia feeds on oil. It leaves the weather on dark fabric because dark fabric is honest. 2% pyrithione zinc is the kill. 1% is what you already tried.', img: IMG.bundle, alt: 'Bundle' },
    { h: 'If you want medicinal tar, this is the wrong aisle', p: 'Cedar-mint. “Sweet, woodsy and warm.” Francis F. called it the most luxurious-smelling shampoo he’d used — and he came from Dr. Squatch.', img: IMG.grey, alt: 'Product' },
    { h: 'Buy it for the collar, keep it for the shower shelf', p: 'Colin: proud to display it. That’s the opposite of hiding a neon-green medicated bottle behind the conditioner.', img: IMG.colin, alt: 'Colin' },
  ],
  compareTitle: 'Who this is (and isn’t) for',
  compareHeaders: ['', 'Buy this', 'Don’t'],
  compareRows: [
    ['Goal', 'Wear black / navy again', 'Keep the lint roller lifestyle'],
    ['Mechanism', '2% zinc vs Malassezia', 'More “hydrating” oil'],
    ['Scent', 'Cedar-mint', 'Tar / clinic'],
    ['Offer', '20% + free $15 brush', 'Another 12oz of 1%'],
  ],
  reviews: ['kyle', 'roger', 'colin', 'francis'],
  faqs: faqBase,
  guarantee: GUAR_AD,
  buy: { bar: OFFER_20 },
}));

// ---------------------------------------------------------------------------
// 6. hair-loss-scalp — performance
// ---------------------------------------------------------------------------
add({
  slug: 'hair-loss-scalp',
  pillar: '4 / hair-loss adjacency',
  archetype: 'performance LP (adapted from listicle/)',
  offer: '20% OFF + FREE SCALP BRUSH',
  avatar: '“I thought I was going bald”',
  awareness: 'Problem-aware, high anxiety',
  h1s: [
    'I thought I was going bald. It was my scalp.',
    'Clogged follicles. Thinning. Start with the scalp.',
    'End Dandruff Forever.',
  ],
  ad: 'Scotty Scheller UGC 4661713860714901 (Jun 15): scalp care / clogged follicles / thinning — live dest is /pages/quiz at 20% off',
  replaces: '/pages/quiz for that hair-loss UGC **only if** they want a buy-box dest. Prefer skip-minox as the quiz replacement (same 20%+brush). Night Shift is an optional 3rd tier — the ad does not sell the $86 system.',
}, renderPerformance({
  slug: 'hair-loss-scalp',
  bar: OFFER_20,
  kicker: 'Scalp first',
  h1: 'I thought I was going bald. It was my scalp.',
  sub: 'Founder Jason G. had dandruff-related hair loss in 2020 — no family history of male pattern baldness. A derm said the scalp was the cause.',
  hero: IMG.bundle,
  heroAlt: 'Flakes Complete Bundle',
  dream: 'Calm the scalp that was shedding',
  likely: 'Founder story + FAQ (inflammation / follicles)',
  time: 'Treatable with consistency — not a drug timeline',
  effort: '$39 bundle + free brush',
  benefits: [
    { h: 'Dandruff can contribute to shedding', p: 'FAQ: dandruff won’t “make your hair jump ship,” but inflammation, follicle damage, and scratching can contribute to hair loss. Verified line only.' },
    { h: 'Night Shift is a nightly serum, not a drug ad', p: 'Site: “thicker-looking hair,” “keep shedding down and density up.” Ingredients: salicylic, HA, saw palmetto, biotin, copper peptides, 2% zinc. No minox/fin claims on this page.' },
    { h: 'The shampoo still does the fungus job', p: '2% pyrithione zinc + MCT conditioner. The serum is the night shift. Separate bottles. No gimmicks. No stickiness.' },
  ],
  steps: [
    { h: 'Wash with 2% zinc', p: 'Quarter-size dollop. Sit 1 minute. Rinse. That’s the fungus.' },
    { h: 'Condition with MCT', p: 'Moisturize without coconut-oil’s Malassezia buffet.' },
    { h: 'Clock in at night', p: 'Night Shift: “Clock in at night, wake up better.” Drop it in. Let it work.' },
  ],
  compareTitle: 'What we will and won’t say',
  compareHeaders: ['Claim', 'On this page', 'Not on this page'],
  compareRows: [
    ['Hair', '“Thicker-looking” / “keep your hair” (site)', 'Regrow / FDA hair-growth drug claims'],
    ['Cause', 'Seb derm / dandruff can contribute (FAQ + founder)', '“Cures baldness”'],
    ['Vs minox/fin', 'Ad angle: try the scalp first', 'Do not stop prescribed meds — we are not your derm'],
  ],
  reviews: ['colin', 'kyle', 'roger', 'francis'],
  faqs: [
    { q: 'Are you saying this replaces minoxidil or finasteride?', a: 'No. Brand files do not make that claim. This page is the scalp-first story the ads already run. If a doctor prescribed you something, that is not our lane.' },
    { q: 'What is actually in Night Shift?', a: '2% pyrithione zinc, salicylic acid, hyaluronic acid, saw palmetto, biotin &amp; biotin polymers, copper peptides. (PDP / homepage metafields)' },
    ...faqBase.slice(0, 3),
  ],
  guarantee: GUAR_FAQ,
  buy: {
    bar: OFFER_20,
    productName: 'Flakes Complete Bundle',
    productImg: IMG.bundle,
    price: '39',
    compare: '49',
    variant: V.twoSub,
    plan: PLAN,
    cta: CTA,
    ctaShort: CTA,
    tiers: [
      { name: 'Shampoo + conditioner', blurb: 'Two Bottles · 60-day · $39', price: '39', compare: '49', variant: V.twoSub, plan: PLAN },
      { name: 'Duo + free brush', blurb: 'Same Two Bottles. Brush is GWP on first shipment ($15) — not a separate SKU in the cart.', price: '39', compare: '49', variant: V.twoSub, plan: PLAN },
      { name: 'System + Night Shift', blurb: 'Optional catalog SKU. The Scotty ad is 20% off → quiz, not this set.', price: '86', compare: '124', variant: V.systemSub, plan: PLAN },
    ],
    defaultTier: 1,
  },
}));

// ---------------------------------------------------------------------------
// 7. skip-minox — listicle
// ---------------------------------------------------------------------------
add({
  slug: 'skip-minox',
  pillar: '4 / try scalp before minox/fin',
  archetype: 'listicle',
  offer: '20% OFF + FREE SCALP BRUSH',
  avatar: 'Considering minox/fin',
  awareness: 'Solution-aware, researching',
  h1s: [
    'Clogged follicles. Thinning. Start with the scalp.',
    'Try the scalp before you try minox.',
    'Get 20% Off + Free Gift',
  ],
  ad: 'Scotty Scheller 4661713860714901 — scalp / clogged follicles / thinning, 20% off → /pages/quiz',
  replaces: '**Primary quiz replacement** for the hair-loss UGC. Same 20%+brush the ad already runs. No Night Shift / system claim.',
}, renderListicle({
  slug: 'skip-minox',
  bar: OFFER_TRIO,
  kicker: 'Scalp care first',
  h1: 'Clogged follicles. Thinning. Start with the scalp.',
  sub: 'If the shed started with flakes and itch, the first job is Malassezia — not a forum stack.',
  hero: IMG.jason,
  heroAlt: 'Jason G., founder',
  dream: 'Rule out the scalp before the prescription spiral',
  likely: 'Founder 2020 story + FAQ on inflammation',
  time: 'Treatable with consistency — not a drug timeline',
  effort: '$39 bundle + free brush',
  reasons: [
    { h: 'Clogged follicles and thinning can start as a scalp problem', p: 'Scotty Scheller’s ad (4661713860714901) is scalp care / clogged follicles / thinning. FAQ: inflammation, follicle damage, and scratching can contribute to hair loss. Founder Jason: no family history; a derm tied 2020 shedding to seb derm. Temporary. We will not claim this replaces minox.', img: IMG.jason, alt: 'Jason' },
    { h: 'Itch-scratch is mechanical loss', p: 'FAQ: scratching can lead to hair breakage and loss. Peppermint is there to calm the hand, not to decorate the label.', img: IMG.showerT, alt: 'Shower' },
    { h: '2% zinc is the fungus job. That’s it.', p: 'We will not claim Flakes is minoxidil. We will claim 2% pyrithione zinc vs 1% legacy, designed with Dr. Buka. Stay in the verified lane.', img: IMG.bundle, alt: 'Bundle' },
    { h: 'Night Shift exists if you want the night side', p: '“Thicker-looking hair.” Saw palmetto, biotin, copper peptides. Optional. This page’s offer is the bundle + brush — the scalp check.', img: IMG.ns, alt: 'Night Shift' },
    { h: 'A derm copay is a different product', p: 'This is 65¢/day on the $39 / 60-day sub. If you need a prescription, get one. If you need the fungus dead first, start here.', img: IMG.group, alt: 'Trio' },
    { h: 'Bundle + brush. No invented hair-growth %.', p: 'Shampoo + MCT conditioner + free $15 brush. Catalog $39 vs $49. Offer stated in the bar, here, and the sticky.', img: IMG.brush, alt: 'Brush' },
  ],
  reviews: ['colin', 'kyle', 'roger', 'francis'],
  faqs: [
    { q: 'Is this medical advice?', a: 'No. Verified brand lines only. FAQ + About page founder story. We do not tell you to start or stop minoxidil or finasteride.' },
    ...faqBase,
  ],
  guarantee: GUAR_FAQ,
  buy: { bar: OFFER_TRIO, productImg: IMG.group },
}));

// ---------------------------------------------------------------------------
// 8. vs-legacy — hybrid
// ---------------------------------------------------------------------------
add({
  slug: 'vs-legacy',
  pillar: '5 / legacy comparison',
  archetype: 'hybrid comparison',
  offer: '20% + brush',
  avatar: 'H&S / Nizoral users',
  awareness: 'Solution-aware',
  h1s: [
    'Head & Shoulders masks it. This kills it.',
    'Nizoral’s smell vs 2% zinc that doesn’t stink like a pharmacy',
    'Why 1% and sulfates keep you in the aisle',
  ],
  ad: 'Kill vs mask / H&S (not a headline in this 25-card pull)',
  replaces: '/pages/quiz (Learn more) or homepage if they isolate a legacy-brand creative.',
}, renderHybrid({
  slug: 'vs-legacy',
  bar: OFFER_20,
  kicker: 'Kill vs mask',
  h1: 'Head &amp; Shoulders masks it. This kills it.',
  sub: '1% zinc. Sulfates that can irritate. A smell like a pharmacy. You already know this aisle.',
  hero: IMG.grey,
  dream: 'Off the drugstore loop',
  likely: '2% vs 1% · no sulfates · 1,524 reviews',
  time: 'Stop the cycle, stay consistent',
  effort: '20% + free brush',
  reasons: [
    { h: 'Masking is how you stay a customer forever', p: 'If the bottle knocks flakes down for a weekend and they return, that’s a mask. 2% pyrithione zinc is the dose Flakes uses to kill Malassezia at the source.', img: IMG.bundle, alt: 'Bundle' },
    { h: 'Sulfates: great for dishes, not for a fungal scalp', p: 'Homepage tooltip, verbatim: “Sulfates. Great for dishes not for your scalp. They can irritate the scalp which can contribute to more dandruff and even hair loss.”', img: IMG.showerT, alt: 'Shower' },
    { h: 'Nizoral users came for ketoconazole and stayed for the smell trauma', p: 'Flakes is cedar-mint, no synthetic fragrance. “Best-smelling anti-dandruff” is the homepage job. Francis switched from Dr. Squatch for the feel. Kyle: dandruff gone, smells amazing.', img: IMG.og, alt: 'Brand' },
    { h: '2-in-1s are how legacy cuts the conditioner', p: '“Papery.” Flakes is two bottles on purpose: zinc shampoo + MCT conditioner. Designed together. Not a 2-in-1 compromise.', img: IMG.group, alt: 'System' },
  ],
  compareTitle: 'Flakes vs the two bottles in your shower',
  compareHeaders: ['', 'Flakes', 'H&S-class', 'Nizoral-class'],
  compareRows: [
    ['Active / dose', '2% pyrithione zinc', 'Typically 1% zinc', 'Ketoconazole (different drug)'],
    ['Sulfates', 'None', 'Common', 'Often harsh'],
    ['Scent', 'Cedar-mint', 'Medicated', 'Pharmacy'],
    ['Conditioner', 'Separate MCT', '2-in-1 common', 'Dry finish'],
    ['Derm name on it', 'Dr. Bobby Buka', '—', '—'],
  ],
  reviews: ['francis', 'kyle', 'colin', 'roger'],
  faqs: faqBase,
  guarantee: GUAR_AD,
  buy: { bar: OFFER_20 },
}));

// ---------------------------------------------------------------------------
// 9. scent-cedar-mint — listicle
// ---------------------------------------------------------------------------
add({
  slug: 'scent-cedar-mint',
  pillar: '2 / scent-first',
  archetype: 'listicle',
  offer: '20% off',
  avatar: 'Hate medicinal smell',
  awareness: 'Problem-aware',
  h1s: [
    'Smells like a forest, not like a locker room.',
    'Cedar-mint. Not medicinal tar.',
    'Get 20% Off Today',
  ],
  ad: 'Winner-cluster body line, 21/25 ads: “Smells like a forest, not like a locker room”',
  replaces: 'Homepage when they isolate the forest line; else /pages/quiz Learn-more.',
}, renderListicle({
  slug: 'scent-cedar-mint',
  bar: OFFER_20,
  kicker: '100% NATUrAl FRAGRANCE',
  h1: 'Smells like a forest, not like a locker room.',
  sub: 'Sweet, woodsy and warm. There’s a reason cedar closets are the gold standard.',
  hero: IMG.grey,
  dream: 'A shower that doesn’t announce “I have dandruff”',
  likely: 'Kyle + Francis + Roger on smell',
  time: 'First wash is the scent test',
  effort: '20% off · $39 vs $49',
  reasons: [
    { h: 'You quit Nizoral because of the smell. Fair.', p: 'Anti-dandruff trained you to expect tar. Flakes refused that trade. Cedar-mint. No synthetic fragrance.', img: IMG.og, alt: 'Flakes' },
    { h: 'The joke stays in the proof line', p: 'Kyle C.: “Not only are the smells amazing, but my dandruff is completely gone.” Claim = flakes gone. Proof = it smells like a person lives here.', img: IMG.bundle, alt: 'Bundle' },
    { h: 'Roger dated his life BF and AF', p: '“Before Flakes (hair dandruffy, smelling like mint) After Flakes (hair nourished, smelling like victory).” Keep the texture. That’s the review.', img: IMG.showerZ, alt: 'Shower' },
    { h: 'Francis left Dr. Squatch for it', p: '“Most luxurious smelling and feeling shampoo I’ve ever used… Will switch to this 100%.”', img: IMG.colin, alt: 'Reviewer' },
    { h: 'Peppermint is function, not a candle', p: 'Peppermint oil: anti-inflammatory, soothes irritation, cooling sensory payoff. Tea tree: antifungal. The cedar is why you don’t hide the bottle.', img: IMG.showerT, alt: 'Shower' },
    { h: '20% off. Same words, three times.', p: `${OFFER_20_ONLY}. Catalog $39 subscribe / $49 one-time. No invented scent “rating.”`, img: IMG.onetime, alt: 'Bottles' },
  ],
  reviews: ['kyle', 'francis', 'roger', 'colin'],
  faqs: faqBase,
  guarantee: GUAR_FAQ,
  buy: { bar: OFFER_20_ONLY },
}));

// ---------------------------------------------------------------------------
// 10. clean-no-sulfates — listicle
// ---------------------------------------------------------------------------
add({
  slug: 'clean-no-sulfates',
  pillar: '6 / clean ingredients',
  archetype: 'listicle',
  offer: '20% off',
  avatar: 'Clean / ingredient buyers',
  awareness: 'Solution-aware',
  h1s: [
    'Naturally safe formula with zero harsh ingredients',
    'No sulfates. No junk. Still 2% zinc.',
    'Get 20% Off Today',
  ],
  ad: 'Winner-cluster body line: “Naturally safe formula with zero harsh ingredients”',
  replaces: 'Homepage (clean split) or /pages/quiz Learn-more.',
}, renderListicle({
  slug: 'clean-no-sulfates',
  bar: OFFER_20,
  kicker: 'Zero harsh ingredients',
  h1: 'Naturally safe formula with zero harsh ingredients',
  sub: 'A formula cleaner than a monk’s conscience — and it still kills Malassezia.',
  hero: IMG.grey,
  dream: 'Clean bottle, fungus dead',
  likely: 'Ingredient list + 1,524 reviews',
  time: 'Same wash routine',
  effort: '20% off',
  reasons: [
    { h: 'Sulfates can make the flakes louder', p: '“Great for dishes not for your scalp.” Irritation can contribute to more dandruff and even hair loss. That’s why they’re out.', img: IMG.showerT, alt: 'Shower' },
    { h: 'The no-list is the point', p: 'No sulfates, parabens, PEGs, phthalates, or synthetic fragrance. Vegan. No animal testing. FAQ: “Nada.”', img: IMG.bundle, alt: 'Bundle' },
    { h: 'Clean does not mean under-dosed', p: '2% pyrithione zinc — double typical 1%. Peppermint, tea tree, MCT. Designed with Dr. Buka. Kid-safe per FAQ (under 2: ask a pediatrician).', img: IMG.og, alt: 'Brand' },
    { h: '2-in-1s are the opposite of clean design', p: 'They cut the conditioner. You get papery hair and a scalp that still flakes. Separate bottles on purpose.', img: IMG.group, alt: 'System' },
    { h: 'Colin wanted it on the shelf, not under the sink', p: 'Years of dandruff. Finally a bottle he was proud to display. That’s an ingredient buyer’s tell.', img: IMG.colin, alt: 'Colin' },
    { h: '20% off. No clean-premium fairy dust.', p: `${OFFER_20_ONLY}. $39 vs $49 from catalog. Same sentence, three placements.`, img: IMG.onetime, alt: 'Bottles' },
  ],
  reviews: ['colin', 'francis', 'kyle', 'roger'],
  faqs: faqBase,
  guarantee: GUAR_FAQ,
  buy: { bar: OFFER_20_ONLY },
}));

// ---------------------------------------------------------------------------
// 11. two-washes — performance
// ---------------------------------------------------------------------------
add({
  slug: 'two-washes',
  pillar: '10 / timeline',
  archetype: 'performance LP',
  offer: '20% + brush',
  avatar: 'Want fast itch/flake relief',
  awareness: 'Problem-aware, impatient',
  h1s: [
    '2 washes. That’s the first checkpoint.',
    'Itch down in two washes. Flakes follow.',
    '2 washes / 2 weeks / 1 month.',
  ],
  ad: 'Timeline creatives (not in this 25-card headline set)',
  replaces: '/products/flakes-complete-bundle (performance buy box) if they run a speed creative.',
}, renderPerformance({
  slug: 'two-washes',
  bar: OFFER_20,
  kicker: 'The timeline they already run',
  h1: '2 washes. That’s the first checkpoint.',
  sub: 'Ads promise a clock: two washes, two weeks, one month. The mechanism is still 2% zinc vs Malassezia — not magic water.',
  hero: IMG.showerT,
  dream: 'Itch quieter, flakes thinner',
  likely: 'Kyle “completely gone” · 1,524 reviews',
  time: '2 washes / 2 weeks / 1 month (ad timeline)',
  effort: '20% + free brush',
  benefits: [
    { h: 'Wash 1–2: the cool-down', p: 'Peppermint is the sensory payoff. Sit 1 minute. That’s in the how-to metafield. Itch is why you scratch in public.' },
    { h: 'Week 2: the collar test', p: 'Malassezia doesn’t vanish because you were optimistic. Stay on the 2%. FAQ: treatable, not curable. Consistency is the product.' },
    { h: 'Month 1: the black-shirt test', p: 'Same bottle. Same 60-day sub. 65¢/day. If the ad’s 30-day line is why you clicked, it’s in the bar.' },
  ],
  steps: [
    { h: 'Two washes', p: 'Quarter-size. One minute. MCT conditioner after. That’s the first data point.' },
    { h: 'Two weeks', p: 'Don’t switch back to the 1% “just to see.” You already saw.' },
    { h: 'One month', p: 'Keep the sub or cancel. Skip anytime. No hostage software.' },
  ],
  compareHeaders: ['Checkpoint', 'What you should feel', 'What we will not invent'],
  compareRows: [
    ['2 washes', 'Cooler scalp, less itch (peppermint + zinc)', '“Clinically proven in 2 washes” — not in brand.md'],
    ['2 weeks', 'Fewer flakes on dark fabric', 'A made-up % reduction'],
    ['1 month', 'A routine you can keep', 'A cure. FAQ says treatable, not curable.'],
  ],
  reviews: ['kyle', 'colin', 'roger', 'francis'],
  faqs: faqBase,
  guarantee: GUAR_AD,
  buy: { bar: OFFER_20 },
}));

// ---------------------------------------------------------------------------
// 12. itch-scratch — listicle
// ---------------------------------------------------------------------------
add({
  slug: 'itch-scratch',
  pillar: '10 / itch & scratch shame',
  archetype: 'listicle',
  offer: '20% + brush',
  avatar: 'Public-scratch shame',
  awareness: 'Problem-aware',
  h1s: [
    'Stop scratching in the meeting.',
    'The itch is the fungus asking for a snack.',
    '7 reasons your hand keeps going to your head',
  ],
  ad: 'Itch / stop scratching (not in this 25-card headline set)',
  replaces: '/pages/quiz (Learn more).',
}, renderListicle({
  slug: 'itch-scratch',
  bar: OFFER_20,
  kicker: 'Put the hand down',
  h1: 'Stop scratching in the meeting.',
  sub: 'The itch is Malassezia plus inflammation. Peppermint cools it. 2% zinc kills the reason it came back.',
  hero: IMG.showerZ,
  dream: 'Hands off. Head quiet.',
  likely: 'Peppermint function + Kyle / Colin',
  time: 'Cooling on wash 1; fungus takes consistency',
  effort: '20% + free brush',
  reasons: [
    { h: 'The shame is the public scratch, not the science', p: 'You already know the move: half-hidden, at the hairline, in a standup. That’s the pillar. We stay here.', img: IMG.og, alt: 'Flakes' },
    { h: 'Scratching also breaks hair', p: 'FAQ: scratching can lead to hair breakage and loss. The itch is not harmless fidgeting.', img: IMG.jason, alt: 'Jason' },
    { h: 'Peppermint is the immediate sensory payoff', p: 'Natural anti-inflammatory. Soothes irritation. Cooling. That’s why the first wash feels like news.', img: IMG.bundle, alt: 'Bundle' },
    { h: '2% zinc is why the itch doesn’t reload Tuesday', p: 'Kill Malassezia or keep scratching. 2× the typical 1%. Dr. Buka’s dose.', img: IMG.grey, alt: 'Product' },
    { h: 'The brush is for the leftover flake, not for fidgeting', p: 'Exfoliate dead skin. Blood flow. $15, free first shipment. Colin’s *chef’s kiss*.', img: IMG.brush, alt: 'Brush' },
    { h: '20% + brush + 30-day ad line', p: `${OFFER_20_SHORT}. $39 vs $49. Bar, box, sticky — identical.`, img: IMG.group, alt: 'Trio' },
  ],
  reviews: ['kyle', 'colin', 'roger', 'francis'],
  faqs: faqBase,
  guarantee: GUAR_AD,
  buy: { bar: OFFER_20 },
}));

// ---------------------------------------------------------------------------
// 13. beard-druff — performance
// ---------------------------------------------------------------------------
add({
  slug: 'beard-druff',
  pillar: '11 / beard-druff (NEW from ads)',
  archetype: 'performance LP',
  offer: 'Bundle',
  avatar: 'Bearded men',
  awareness: 'Problem-aware',
  h1s: [
    'Beard-druff is still Malassezia.',
    'The flakes in the beard are the same fungus.',
    'Your beard is just a more honest scalp.',
  ],
  ad: 'Beard-druff UGC (not in this 25-card headline set)',
  replaces: '/products/flakes-complete-bundle if beard UGC is the ad. Do not use for the Apr 17 winner cluster.',
}, renderPerformance({
  slug: 'beard-druff',
  bar: 'THE COMPLETE BUNDLE · $39 SUB / $49 ONE-TIME',
  kicker: 'Same fungus. More obvious.',
  h1: 'Beard-druff is still Malassezia.',
  sub: 'Oil + yeast + a beard that shows everything. 2% zinc on the skin that grew the beard — not a new miracle oil.',
  hero: IMG.showerZ,
  dream: 'Beard without weather',
  likely: 'Same 2% mechanism · 1,524 scalp reviews',
  time: 'Same wash cadence as the scalp',
  effort: '$39 bundle',
  benefits: [
    { h: 'It’s the same yeast', p: 'FAQ does not have a beard chapter. The mechanism still does: Malassezia feeds on oil. Beards hold oil. That’s the honest version.' },
    { h: 'Do not oil it like a wood finish', p: 'Coconut-style oils can feed the fungus. MCT conditioner is the moisturizer that isn’t a buffet. (FAQ)' },
    { h: 'No beard-specific Junip quotes in the brief', p: 'We will not invent “my beard is saved” reviews. Kyle / Colin / Roger are scalp reviews, pinned because they’re the strongest we have.' },
  ],
  steps: [
    { h: 'Wash the skin under the beard', p: 'Quarter-size 2% zinc shampoo. Sit 1 minute. Get to the skin, not just the hair.' },
    { h: 'MCT after', p: 'Conditioner that moisturizes without coconut’s Malassezia snack bar.' },
    { h: 'Stay on it', p: 'Treatable, not curable. Bundle ships every 60 days.' },
  ],
  reviews: ['kyle', 'colin', 'roger', 'francis'],
  faqs: [
    { q: 'Do you sell a beard wash?', a: 'Not in catalog.json / products.json. This page uses the Complete Bundle (shampoo + conditioner) — the live ad’s product — on the beard-druff angle.' },
    { q: 'Any beard reviews?', a: 'Gap. None in brand.md or reference/. Do not invent them. Mine Junip before scaling this pillar.' },
    ...faqBase.slice(0, 3),
  ],
  guarantee: GUAR_FAQ,
  buy: { bar: 'THE COMPLETE BUNDLE · $39 SUB / $49 ONE-TIME' },
}));

// ---------------------------------------------------------------------------
// 14. partner-gifting — listicle
// ---------------------------------------------------------------------------
add({
  slug: 'partner-gifting',
  pillar: '8 / partner POV',
  archetype: 'listicle',
  offer: '20% off',
  avatar: 'Bought for boyfriend / she noticed',
  awareness: 'Problem-aware (partner) / solution-aware',
  h1s: [
    'Say goodbye to dandruff and hello to confidence',
    'She noticed the flakes. Then she noticed they stopped.',
    'Get 20% Off + Free Gift',
  ],
  ad: 'Winner-cluster opener: “Say goodbye to dandruff and hello to confidence” + partner/outdoor-shower UGC',
  replaces: 'Homepage (confidence split) or /pages/quiz Learn-more. Whitelist: Flakes page, MaxNoSleeves, Wellness With Wade if they run partner UGC.',
}, renderListicle({
  slug: 'partner-gifting',
  bar: OFFER_20,
  kicker: 'Hello to confidence',
  h1: 'Say goodbye to dandruff and hello to confidence',
  sub: 'Partner-POV ads already run this. The page stays on the notice — not a second pillar.',
  hero: IMG.showerT,
  dream: 'He stops thinking about his shoulders',
  likely: '1,524 reviews · Kyle “completely gone”',
  time: 'First weeks are when she notices',
  effort: '20% off · $39 vs $49',
  reasons: [
    { h: 'The partner sees the shirt. He feels the itch.', p: 'That’s the split. This page is for the person who already brought it up — or searched it after the outdoor-shower ad.', img: IMG.showerT, alt: 'Shower' },
    { h: 'GAP: we do not have “I bought this for my boyfriend” Junip quotes', p: 'angles.md flagged this pillar as “needs review mining.” We will not write fake girlfriend reviews. We use the four homepage verbatims, Kyle first.', img: IMG.colin, alt: 'Colin' },
    { h: 'Give him 2% zinc, not another 1% bottle', p: 'Designed with Dr. Buka. Cedar-mint so it doesn’t live under the sink. Proud-to-display is Colin’s line.', img: IMG.bundle, alt: 'Bundle' },
    { h: 'Itch down, flakes down, confidence is the leftover', p: 'We won’t write a rom-com. We’ll say the fungus dies and the black shirt comes back. That’s the notice.', img: IMG.og, alt: 'Brand' },
    { h: '20% off. Easy to send a link.', p: `${OFFER_20_ONLY}. $39 subscribe / $49 one-time. Skip anytime if he hates it. FAQ: email hello@byeflakes.com.`, img: IMG.group, alt: 'System' },
  ],
  reviews: ['kyle', 'colin', 'francis', 'roger'],
  faqs: faqBase,
  guarantee: GUAR_FAQ,
  buy: { bar: OFFER_20_ONLY },
}));

// ---------------------------------------------------------------------------
// 15. seb-derm-decade — advertorial founder
// ---------------------------------------------------------------------------
add({
  slug: 'seb-derm-decade',
  pillar: '7 / seb derm chronic',
  archetype: 'advertorial (founder/discovery)',
  offer: '20% + guarantee',
  avatar: '10-year sufferers',
  awareness: 'Most aware / chronic',
  h1s: [
    'A decade of seb derm. Then a derm and a better bottle.',
    'Jason’s scalp took a decade to get this angry.',
    'For guys who have already tried the aisle.',
  ],
  ad: 'Founder / discovery (not a headline in this 25-card pull)',
  replaces: '/pages/quiz (Learn more) for chronic/seb-derm traffic.',
}, renderAdvertorial({
  slug: 'seb-derm-decade',
  bar: OFFER_20,
  mast: 'A founder discovery · Brooklyn · 2022',
  kicker: 'Seborrheic dermatitis, ten years in',
  h1: 'A decade of seb derm. Then a derm and a better bottle.',
  sub: 'Jason G. battled dandruff and seborrheic dermatitis for over a decade. In 2020 the scalp took his hair. He built Flakes so you don’t repeat the decade.',
  hero: IMG.jason,
  heroAlt: 'Jason G.',
  lede: [
    'A decade is a long time to trust the same aisle. Mediocre improvement. Harsh reactions from “market leading” products. You learn the names. You learn which ones burn. You learn which ones do nothing.',
    'In mid-2020, Jason G.’s scalp took a turn. He started losing hair — no family history of male pattern baldness. A dermatologist tied it to dandruff / seborrheic dermatitis. Temporary. Ugly. Enough.',
    'He did not need another 1% bottle with a louder label. He needed a cleaner, more effective, better-smelling product, designed with someone who treats this for a living.',
  ],
  reasons: [
    { h: 'The discovery was a person: Dr. Bobby Buka', p: 'Founder/CEO of The Dermatology Specialists, 40+ NYC locations. Chief Science Officer at Flakes. That’s the named authority on this page — not a stock MD.', img: IMG.jason, alt: 'Jason' },
    { h: '2% zinc, because 1% had already had its decade', p: 'Same fungus. Higher dose. Wider severity range. FAQ language, not ours.', img: IMG.bundle, alt: 'Bundle' },
    { h: 'Clean, because the harsh stuff was part of the injury', p: 'No sulfates, parabens, PEGs, phthalates, synthetic fragrance. Kid-safe per FAQ. Vegan.', img: IMG.grey, alt: 'Product' },
    { h: 'MCT instead of the oils that fed it', p: 'Chronic guys oil everything. Coconut can promote Malassezia. MCT is the sidekick that doesn’t.', img: IMG.group, alt: 'System' },
    { h: 'Colin’s “years” is the customer version of Jason’s decade', p: '“I’ve had dandruff for years and have never found a product that worked.” Pinned near the top because it is the chronic verbatim we actually have.', img: IMG.colin, alt: 'Colin' },
    { h: '20% + the ad’s 30-day line, because chronic buyers are tired of risk', p: `${OFFER_20_SHORT}. FAQ still: email hello@byeflakes.com. We will not invent a 99-day Hollow-style guarantee.`, img: IMG.brush, alt: 'Brush' },
  ],
  softCta: 'See if the derm-designed bottle is in stock →',
  dream: 'A decade that finally ends',
  likely: 'Founder story + Dr. Buka + 1,524 reviews',
  time: 'Treatable, not curable — stay consistent',
  effort: '20% + ad 30-day line',
  reviews: ['colin', 'kyle', 'roger', 'francis'],
  faqs: faqBase,
  guarantee: GUAR_AD,
  buy: { bar: OFFER_20 },
}));

// ---------------------------------------------------------------------------
// 16. cheaper-than-derm — listicle
// ---------------------------------------------------------------------------
add({
  slug: 'cheaper-than-derm',
  pillar: '3 / price / derm-avoidant',
  archetype: 'listicle',
  offer: '20% off',
  avatar: 'Price-sensitive, derm-avoidant',
  awareness: 'Problem-aware',
  h1s: [
    'Get 20% Off Today',
    '65¢ a day. Less than a derm copay.',
    '20% off + Free Scalp Brush',
  ],
  ad: 'Offer-headline cluster: “Get 20% Off Today” (price-sensitive)',
  replaces: 'Homepage or /pages/quiz when the card is offer-led (no mechanism hook).',
}, renderListicle({
  slug: 'cheaper-than-derm',
  bar: OFFER_20_ONLY,
  kicker: '65¢ a day · catalog math',
  h1: 'Get 20% Off Today',
  sub: '$39 every 60 days is the catalog math. Designed with Dr. Buka. You still skip the waiting room.',
  hero: IMG.bundle,
  dream: 'Derm-grade zinc, grocery-store effort',
  likely: 'Dr. Buka + 1,524 reviews + $39/60d',
  time: 'Ships every 60 days',
  effort: '65¢/day · 20% off vs $49',
  reasons: [
    { h: 'The ad said Get 20% Off Today. That’s this page.', p: 'Exact offer headline from the Ad Library sample. Catalog math: $39 vs $49 is the 20%. 65¢/day is $39 ÷ 60. 2% zinc is why the cheap thing isn’t a toy.', img: IMG.bundle, alt: 'Bundle' },
    { h: '65¢ is $39 ÷ 60. We will not round it to a vibe.', p: 'Complete Bundle subscribe: $39. 60-day Recharge. One-time is $49. 20% is that spread. No $41.50 in this repo.', img: IMG.onetime, alt: 'Bottles' },
    { h: 'A named derm is already in the formula', p: 'Dr. Bobby Buka. 40+ NYC locations. You are not paying his front desk. You are using the dose he designed.', img: IMG.jason, alt: 'Jason / brand' },
    { h: 'Cancel anytime so the “subscription tax” objection dies', p: 'Skip, modify, cancel via text or portal. FAQ. Not a trap.', img: IMG.group, alt: 'System' },
    { h: 'Over a million bottles is the volume proof', p: 'PDP line. Plus 1,524 Junip reviews at 4.39. Likelihood, not poetry.', img: IMG.four, alt: 'Four bottles' },
    { h: '20% off. Same words, three times.', p: `${OFFER_20_ONLY}. Bar, box, sticky.`, img: IMG.grey, alt: 'Product' },
  ],
  reviews: ['kyle', 'colin', 'francis', 'roger'],
  faqs: faqBase,
  guarantee: GUAR_FAQ,
  buy: { bar: OFFER_20_ONLY },
}));

// ---------------------------------------------------------------------------
// 17. system-routine — performance 3-tier
// ---------------------------------------------------------------------------
add({
  slug: 'system-routine',
  pillar: '9 / routine/system',
  archetype: 'performance 3-tier buy box (Weische)',
  offer: 'Sub bundle / 3-tier',
  avatar: 'Wants a system',
  awareness: 'Most aware / brand-warm',
  h1s: [
    'Auto-Renew = Dandruff Free.',
    'The system: shampoo, MCT, brush, Night Shift',
    'One routine. Three ways to start.',
  ],
  ad: 'System/bundle — **no subscription language in the Aug 14 Ad Library sample.** Do not point the Apr 17 winner cluster here.',
  replaces: '/products/flakes-complete-bundle only if they want a 3-tier buy box instead of the PDP. Not a quiz or homepage replacement for the blended winner ads.',
}, renderPerformance({
  slug: 'system-routine',
  bar: 'PICK YOUR SYSTEM · SUBSCRIBE &amp; SAVE · SKIP ANYTIME',
  kicker: 'The routine',
  h1: 'Auto-Renew = Dandruff Free.',
  sub: 'Shampoo + MCT conditioner + free brush + Night Shift if you want the night side. Good things take time. They said that.',
  hero: IMG.system,
  dream: 'A system, not another orphan bottle',
  likely: '1,524 reviews · million bottles · Dr. Buka',
  time: '60-day cadence · 6-month journey framing on site',
  effort: 'From $39 / 60 days',
  benefits: [
    { h: 'Single = the two-bottle core', p: '2% zinc shampoo + MCT conditioner. $39 sub / $49 one-time. Catalog Two Bottles.' },
    { h: 'Duo + brush = the GWP stack', p: 'Same SKU. Free $15 brush on first shipment (subscription flow). Plofker: GWP lifts AOV.' },
    { h: 'Complete system = add Night Shift', p: 'One Set $86 sub / $124 one-time. “Clock in at night, wake up better.”' },
  ],
  steps: [
    { h: 'AM / shower', p: 'Zinc shampoo, 1 minute, MCT conditioner. Brush if you have it.' },
    { h: 'Night', p: 'Night Shift if you picked the system. No stickiness.' },
    { h: 'Every 60 days', p: 'It shows up. Or you skip. Auto-renew is the product for this avatar.' },
  ],
  compareHeaders: ['Tier', 'What you get', 'Catalog price'],
  compareRows: [
    ['Single', 'Two Bottles (S+C)', '$39 sub / $49 one-time'],
    ['Duo + brush', 'Two Bottles + GWP brush ($15)', '$39 · brush not a cart add'],
    ['System + serum', 'One Set + Night Shift', '$86 sub / $124 one-time'],
  ],
  reviews: ['colin', 'kyle', 'roger', 'francis'],
  faqs: faqBase,
  guarantee: GUAR_FAQ,
  buy: {
    bar: 'PICK YOUR SYSTEM · SUBSCRIBE & SAVE · SKIP ANYTIME',
    productName: 'Build the system',
    productImg: IMG.system,
    price: '39',
    compare: '49',
    variant: V.twoSub,
    plan: PLAN,
    cta: 'Start the system',
    ctaShort: 'Start the system',
    defaultTier: 1,
    tiers: [
      { name: 'Single — Two Bottles', blurb: 'Shampoo + MCT conditioner · 60-day', price: '39', compare: '49', variant: V.twoSub, plan: PLAN },
      { name: 'Duo + free $15 brush', blurb: 'Same Two Bottles. Brush is first-shipment GWP.', price: '39', compare: '49', variant: V.twoSub, plan: PLAN },
      { name: 'Complete system + Night Shift', blurb: 'One Set (Hair Growth & Scalp Health)', price: '86', compare: '124', variant: V.systemSub, plan: PLAN },
    ],
  },
}));

// ---------------------------------------------------------------------------
// 18. gwp-brush-hero — performance
// ---------------------------------------------------------------------------
add({
  slug: 'gwp-brush-hero',
  pillar: '9 / offer test (GWP)',
  archetype: 'performance LP',
  offer: 'Free brush hero; % off secondary (Plofker)',
  avatar: 'Offer testers',
  awareness: 'Solution-aware',
  h1s: [
    '20% off + Free Scalp Brush',
    'Get 20% Off + Free Gift',
    'Get 20% Off Today',
  ],
  ad: 'Offer headlines in the 25-card sample — exact strings',
  replaces: '**Primary PDP replacement** for Jul 7+ bundle push (creative 1343850007863715, 7 ads) and any “20% + Free Scalp Brush” card now hitting homepage.',
}, renderPerformance({
  slug: 'gwp-brush-hero',
  bar: OFFER_GWP,
  kicker: 'The offer they already wrote',
  h1: '20% off + Free Scalp Brush',
  sub: 'It’s like getting “noogies” from an angel. The 20% is still in the catalog ($39 vs $49). It is not the headline.',
  hero: IMG.brush,
  heroAlt: 'Scalp brush',
  dream: 'A complete first shipment, not a thinner price',
  likely: 'Colin on the massager · $15 value',
  time: 'First shipment',
  effort: 'Brush free · bundle $39',
  benefits: [
    { h: 'GWP lifts AOV without training 40% off', p: 'Plofker. The ad already knows this. The page matches it. Percent is secondary on purpose.' },
    { h: 'The brush does a real job', p: 'Removes dead skin and impurities that clog follicles and contribute to dandruff. Promotes blood flow. Their PDP, not ours.' },
    { h: 'Colin already wrote the proof line', p: '“The scalp massager is *chef’s kiss*.” Pinned first on this page.' },
  ],
  steps: [
    { h: 'Pick the bundle', p: 'Two Bottles $39 sub. That’s the vehicle the brush rides on.' },
    { h: 'Brush arrives with shipment one', p: '$15 value. Subscription-flow GWP as audited.' },
    { h: 'Use it in the zinc wash', p: 'Exfoliate. Rinse. MCT after.' },
  ],
  reviews: ['colin', 'kyle', 'francis', 'roger'],
  faqs: faqBase,
  guarantee: GUAR_FAQ + ' Secondary: catalog 20% ($39 vs $49).',
  buy: {
    bar: OFFER_GWP,
    productName: 'Complete Bundle + free scalp brush',
    productImg: IMG.group,
    price: '39',
    compare: '49',
    variant: V.twoSub,
    plan: PLAN,
    cta: 'Get the free brush',
    ctaShort: 'Get the free brush',
  },
}));

// ---------------------------------------------------------------------------
// 19. ten-reasons — 10-reasons advertorial
// ---------------------------------------------------------------------------
add({
  slug: 'ten-reasons',
  pillar: '3 / classic Stuck/Plofker',
  archetype: '10-reasons advertorial',
  offer: '20% + brush',
  avatar: 'Cold Meta, classic listicle graduates',
  awareness: 'Problem-aware',
  h1s: [
    'End Dandruff Forever.',
    '2x more pyrithione zinc than leading brands',
    '20% off + Free Scalp Brush',
  ],
  ad: 'Apr 17 2026 winner cluster (still live ~4 months). IDs: 958263149932549, 1439689670712990, 726258757176132, 940259845468019, 1430493068824350, 1589773632080446, 1571159043982659, 1710257316627799. High-reuse creatives 953989024154265 / 965296302755152 (7 ads).',
  replaces: '**Primary homepage replacement** for the blended winner ads (21/25 identical body → `/` today). Also a quiz replacement if the CTA is Learn more.',
}, renderAdvertorial({
  slug: 'ten-reasons',
  bar: OFFER_20,
  mast: '10 reasons · a shower briefing · August 2026',
  kicker: 'The winning headline, written out',
  h1: 'End Dandruff Forever.',
  sub: 'Say goodbye to dandruff and hello to confidence. 2x more pyrithione zinc than leading brands. Smells like a forest, not like a locker room. (Ad body, 21 of 25 cards — FAQ: treatable, not curable.)',
  hero: IMG.og,
  lede: [
    'There is a man in your office who has tried the green bottle, the blue bottle, and the one that smells like a wound clinic. He still owns a lint roller. He still thinks the problem is winter.',
    'The problem is a yeast. It has a name. The aisle has been underselling the dose and overselling the moisture.',
    'What follows is ten reasons the switch is happening — mechanism first, offer last. No hard sell in this screen. That’s on purpose.',
  ],
  reasons: [
    { h: 'It’s a fungus. You were told it was dryness.', p: 'Malassezia. FAQ. The whole spine.', img: IMG.showerT, alt: 'Shower' },
    { h: '1% was a starter dose. You are not a starter.', p: '2% pyrithione zinc. Double. Wider severity.', img: IMG.bundle, alt: 'Bundle' },
    { h: 'A derm with 40+ clinics put his name on the 2%.', p: 'Dr. Bobby Buka. Chief Science Officer.', img: IMG.jason, alt: 'Founder' },
    { h: 'Sulfates were helping the itch stay employed.', p: 'Great for dishes. Not for scalps.', img: IMG.grey, alt: 'Product' },
    { h: 'The smell stopped being a personality.', p: 'Cedar-mint. Kyle and Francis already said it.', img: IMG.og, alt: 'Brand' },
    { h: 'Coconut oil was catering.', p: 'MCT is the moisturizer that doesn’t throw the dinner.', img: IMG.group, alt: 'System' },
    { h: '2-in-1s made hair papery and flakes comfortable.', p: 'Two bottles. Designed together.', img: IMG.onetime, alt: 'Bottles' },
    { h: '1,524 people left notes. 4.39.', p: 'Junip on the homepage. Kyle: completely gone.', img: IMG.colin, alt: 'Colin' },
    { h: 'A million bottles is a lot of retired lint rollers.', p: 'PDP. Not a metaphor.', img: IMG.four, alt: 'Four' },
    { h: '20% + a free $15 brush + the 30-day ad line.', p: `${OFFER_20_SHORT}. $39 vs $49. Bar, box, sticky.`, img: IMG.brush, alt: 'Brush' },
  ],
  softCta: 'See if it’s in stock →',
  dream: 'Off the legacy loop',
  likely: '1,524 · 4.39 · Dr. Buka',
  time: '2 washes / 2 weeks / 1 month',
  effort: '65¢/day + free brush',
  reviews: ['kyle', 'colin', 'francis', 'roger'],
  faqs: faqBase,
  guarantee: GUAR_AD,
  buy: { bar: OFFER_20 },
}));

// ---------------------------------------------------------------------------
// 20. so-effective — hybrid, live offer
// ---------------------------------------------------------------------------
add({
  slug: 'so-effective',
  pillar: 'Brand line / warmer traffic',
  archetype: 'hybrid',
  offer: '30% off + free shipping (live so-effective / site bar)',
  avatar: 'Warmer traffic / retarget',
  awareness: 'Brand-aware / retarget',
  h1s: [
    'So effective, we almost feel bad for dandruff.',
    'So effective we almost feel bad for dandruff',
    'The line from the homepage, with a buy box',
  ],
  ad: 'Site bar /pages/so-effective — **30% is not in the Aug 14 Meta sample.** Do not send the winner cluster here.',
  replaces: 'Not a Meta dest from this scrape. Keep for site/retarget only. Cold Meta → ten-reasons or gwp-brush-hero.',
}, renderHybrid({
  slug: 'so-effective',
  bar: OFFER_30,
  kicker: 'The brand line',
  h1: 'So effective, we almost feel bad for dandruff.',
  sub: 'Meet the best-smelling anti-dandruff shampoo and conditioner for men. Complete Bundle. Designed by dermatologists. Feared by dandruff.',
  hero: IMG.og,
  dream: 'The homepage promise, with a cart',
  likely: '1,524+ · 4.39 · million bottles',
  time: 'The routine you already almost started',
  effort: '30% + free shipping (bar). Catalog still $39 / $49.',
  reasons: [
    { h: 'This is the warmer page. We will not re-teach Malassezia from zero.', p: 'You already saw the ads or the homepage. The job is offer + buy box + proof. Stuck: congruence with the live so-effective line.', img: IMG.bundle, alt: 'Bundle' },
    { h: 'Complete Bundle is the product', p: 'Two bottles: 2% zinc peppermint shampoo + MCT conditioner. $39 sub / $49 one-time in catalog. Four-bottle and Night Shift set exist if you want more.', img: IMG.group, alt: 'System' },
    { h: 'The joke is in the headline they already paid for', p: '“So effective, we almost feel bad for dandruff.” Claim-adjacent swagger. Proof is Kyle, Colin, 1,524 reviews — not another punchline.', img: IMG.colin, alt: 'Colin' },
    { h: '30% off + free shipping — identical in bar, box, sticky', p: 'Exact site-bar wording from offers.md. We do not invent a $34.30 price. Intelligems may apply 30% at checkout. Catalog numbers stay visible.', img: IMG.four, alt: 'Bottles' },
  ],
  compareTitle: 'Complete Bundle options (catalog.json)',
  compareHeaders: ['Option', 'Subscribe', 'One-time / compare'],
  compareRows: [
    ['Two Bottles', '$39', '$49'],
    ['Four Bottles', '$68', 'compare $98'],
    ['One Set + Night Shift', '$86', '$124'],
    ['This page’s offer bar', '30% off + free shipping', 'Dollar math = Intelligems / checkout — not invented here'],
  ],
  reviews: ['kyle', 'colin', 'roger', 'francis'],
  faqs: faqBase,
  guarantee: 'Site bar: 30% off + free shipping. FAQ returns: hello@byeflakes.com. Skip/cancel anytime.',
  buy: { bar: OFFER_30 },
}));

// ----- write files -----
const indexRows = [];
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
- **Buy box:** Complete Bundle variant \`44669449994561\` @ $39 / $49 unless the page is the Night Shift system (\`51041094435137\` @ $86 / $124). Selling plan: \`TODO_SELLING_PLAN_BUNDLE_60DAY\`.
- **Reviews:** Homepage verbatims only (Kyle, Colin, Roger, Francis). Strongest relevant pinned first. No invented partner/beard quotes.
- **CTA:** outcome verb — “End the flakes” (or system/brush equivalent).
- **Status:** draft in repo only. Do not run push-page.mjs.

${DOCTRINE}

${ADLIB}

## Gaps flagged
See \`ANGLE-PLAN.md\` (shared) plus page-specific notes in the liquid \`lp-todo\` / FAQ. Do not invent prices, review counts, or guarantee terms to fill holes. Ad headline “End Dandruff Forever.” is used for congruence only — FAQ: dandruff is treatable, not curable.
`;
  writeFileSync(join(dir, 'brief.md'), brief);
  writeFileSync(join(dir, 'section.liquid'), html);
  writeFileSync(join(dir, 'template.json'), JSON.stringify({
    layout: 'theme',
    sections: { main: { type: `lp-${meta.slug}` } },
    order: ['main'],
  }, null, 2) + '\n');
  indexRows.push(`| 2026-08-14 | ${meta.slug} | ${meta.pillar} | ${meta.archetype} | ${meta.offer} | repo draft — not pushed | — | awaiting ads |`);
}

writeFileSync(join(ROOT, 'index.md'), `# Flakes — Page Test Log

| Date | Slug | Pillar | Archetype | Offer | Status | Spend | Verdict |
|------|------|--------|-----------|-------|--------|-------|---------|
${indexRows.join('\n')}

Log every page here at push time. 48h after ads go live, record spend + verdict (kill / iterate / polish-and-scale). A winner = net-new spend at target ROAS, not just CVR.

**Not published.** Do not run \`push-page.mjs\` until a human gate. Selling-plan IDs are \`TODO\` until \`list-products.mjs\` runs against a live Admin token.
`);

console.log(`Wrote ${PAGES.length} pages → ${ROOT}`);
