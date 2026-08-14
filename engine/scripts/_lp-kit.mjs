/** Shared CSS/JS/helpers for ByeFlakes lp-* sections. Brand tokens from brand.md. */

export const FONTS = `
@font-face { font-family: 'banana-grotesk'; src: url('https://www.byeflakes.com/cdn/shop/t/17/assets/BananaGrotesk-Regular.woff2') format('woff2'); font-display: swap; }
@font-face { font-family: 'gt-alpina'; src: url('https://cdn.shopify.com/s/files/1/0665/9106/4385/files/GT-Alpina-Standard-Light.woff2') format('woff2'); font-weight: 300; font-display: swap; }
@font-face { font-family: 'gt-alpina-tw'; src: url('https://cdn.shopify.com/s/files/1/0665/9106/4385/files/GT-Alpina-Typewriter-Regular.woff2') format('woff2'); font-display: swap; }
`;

export const CSS = `
#lp-root {
  --lp-accent: #EE5E3E;
  --lp-accent-2: #00B0B9;
  --lp-bg: #F2F1EC;
  --lp-text: #0C2340;
  --lp-royal: #0B2F48;
  --lp-denim: #003A70;
  --lp-aqua: #71E9F1;
  --lp-gray: #E8E7E3;
  --lp-radius: 6px;
  --lp-font-body: 'banana-grotesk', system-ui, sans-serif;
  --lp-font-display: 'gt-alpina', Georgia, serif;
  --lp-font-tw: 'gt-alpina-tw', ui-monospace, monospace;
  font-family: var(--lp-font-body);
  color: var(--lp-text);
  background: var(--lp-bg);
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
}
#lp-root * { box-sizing: border-box; margin: 0; }
#lp-root img { max-width: 100%; height: auto; display: block; border-radius: var(--lp-radius); }
#lp-root .lp-wrap { max-width: 680px; margin: 0 auto; padding: 0 20px; }
#lp-root .lp-wrap-wide { max-width: 860px; margin: 0 auto; padding: 0 20px; }
#lp-root .lp-bar { background: var(--lp-text); color: var(--lp-bg); text-align: center; padding: 10px 16px; font-size: 13px; font-weight: 600; letter-spacing: .02em; }
#lp-root .lp-logo { width: 92px; height: auto; margin: 16px auto 0; display: block; border-radius: 0; }
#lp-root .lp-hero { padding: 28px 0 20px; text-align: center; }
#lp-root .lp-hero h1 { font-family: var(--lp-font-display); font-size: clamp(28px, 7vw, 42px); line-height: 1.12; margin-bottom: 12px; }
#lp-root .lp-hero p.lp-sub { font-size: 17px; opacity: .85; margin-bottom: 12px; }
#lp-root .lp-kicker { font-family: var(--lp-font-tw); font-size: 12px; letter-spacing: .08em; text-transform: uppercase; color: var(--lp-accent-2); margin-bottom: 10px; }
#lp-root .lp-stars { color: var(--lp-accent); font-size: 14.5px; font-weight: 600; margin-bottom: 16px; }
#lp-root .lp-value { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin: 16px 0 8px; text-align: left; }
#lp-root .lp-value div { background: #fff; border-radius: var(--lp-radius); padding: 10px 12px; font-size: 13px; }
#lp-root .lp-value strong { display: block; font-size: 11px; letter-spacing: .06em; text-transform: uppercase; color: var(--lp-accent); margin-bottom: 2px; }
#lp-root .lp-reason { padding: 26px 0; border-top: 1px solid color-mix(in srgb, var(--lp-text) 12%, transparent); }
#lp-root .lp-reason h2 { font-family: var(--lp-font-display); font-size: 23px; line-height: 1.2; margin-bottom: 10px; }
#lp-root .lp-reason h2 .lp-num { color: var(--lp-accent); }
#lp-root .lp-reason p { margin-bottom: 12px; font-size: 16.5px; }
#lp-root .lp-lede { padding: 8px 0 20px; }
#lp-root .lp-lede p { font-size: 17px; margin-bottom: 14px; }
#lp-root .lp-mast { font-family: var(--lp-font-tw); font-size: 12px; opacity: .65; margin-bottom: 16px; text-align: center; }
#lp-root .lp-soft { text-align: center; padding: 18px 0; font-size: 15px; }
#lp-root .lp-soft a { color: var(--lp-accent); font-weight: 700; }
#lp-root .lp-offer { background: #fff; border-radius: calc(var(--lp-radius) * 2); padding: 24px; margin: 30px 0; text-align: center; box-shadow: 0 4px 24px rgb(0 0 0 / 7%); }
#lp-root .lp-price { font-size: 26px; font-weight: 700; margin: 10px 0 2px; }
#lp-root .lp-compare { text-decoration: line-through; opacity: .5; font-weight: 400; font-size: 19px; margin-left: 8px; }
#lp-root .lp-cta { display: block; width: 100%; padding: 18px 24px; margin-top: 14px; background: var(--lp-accent); color: var(--lp-bg); font-family: var(--lp-font-body); font-size: 17px; font-weight: 700; border: 0; border-radius: var(--lp-radius); cursor: pointer; text-align: center; text-decoration: none; }
#lp-root .lp-cta:hover { filter: brightness(1.06); }
#lp-root .lp-cta[disabled] { opacity: .7; }
#lp-root .lp-guarantee { font-size: 13.5px; opacity: .7; margin-top: 10px; }
#lp-root .lp-review { background: #fff; border-radius: var(--lp-radius); padding: 18px; margin: 12px 0; font-size: 15.5px; }
#lp-root .lp-review .lp-name { font-weight: 700; font-size: 13.5px; margin-top: 8px; opacity: .75; }
#lp-root details { background: #fff; border-radius: var(--lp-radius); padding: 14px 18px; margin: 8px 0; }
#lp-root details summary { font-weight: 700; cursor: pointer; font-size: 15.5px; }
#lp-root details p { padding-top: 10px; font-size: 15px; }
#lp-root .lp-sticky { position: fixed; bottom: 0; left: 0; right: 0; background: #fff; padding: 10px 16px calc(10px + env(safe-area-inset-bottom)); display: flex; gap: 12px; align-items: center; box-shadow: 0 -4px 16px rgb(0 0 0 / 10%); z-index: 50; transform: translateY(110%); transition: transform .25s; }
#lp-root .lp-sticky.lp-show { transform: none; }
#lp-root .lp-sticky .lp-cta { margin: 0; padding: 14px 18px; flex: 1; }
#lp-root .lp-sticky .lp-sticky-price { font-weight: 700; font-size: 15px; white-space: nowrap; }
#lp-root .lp-section-title { font-family: var(--lp-font-display); font-size: 26px; text-align: center; margin: 34px 0 8px; }
#lp-root .lp-table { width: 100%; border-collapse: collapse; font-size: 14px; background: #fff; border-radius: var(--lp-radius); overflow: hidden; margin: 16px 0 28px; }
#lp-root .lp-table th, #lp-root .lp-table td { padding: 10px 8px; text-align: left; border-bottom: 1px solid var(--lp-gray); }
#lp-root .lp-table th { background: var(--lp-royal); color: var(--lp-bg); font-size: 12px; }
#lp-root .lp-table td:nth-child(2) { font-weight: 700; color: var(--lp-accent-2); }
#lp-root .lp-tiers { display: grid; gap: 10px; margin: 14px 0; text-align: left; }
#lp-root .lp-tier { border: 2px solid var(--lp-gray); border-radius: var(--lp-radius); padding: 12px 14px; cursor: pointer; background: #fff; }
#lp-root .lp-tier.lp-on { border-color: var(--lp-accent); box-shadow: 0 0 0 1px var(--lp-accent); }
#lp-root .lp-tier strong { display: block; font-size: 15px; }
#lp-root .lp-tier span { font-size: 13px; opacity: .75; }
#lp-root .lp-benefits { display: grid; gap: 10px; margin: 18px 0; }
#lp-root .lp-ben { background: #fff; border-radius: var(--lp-radius); padding: 14px 16px; }
#lp-root .lp-ben h3 { font-size: 16px; margin-bottom: 4px; }
#lp-root .lp-steps { counter-reset: step; margin: 16px 0 24px; }
#lp-root .lp-step { counter-increment: step; background: #fff; border-radius: var(--lp-radius); padding: 14px 16px 14px 52px; position: relative; margin: 8px 0; }
#lp-root .lp-step::before { content: counter(step); position: absolute; left: 14px; top: 14px; width: 26px; height: 26px; border-radius: 100px; background: var(--lp-accent); color: var(--lp-bg); font-weight: 700; font-size: 13px; display: grid; place-items: center; }
#lp-root .lp-todo { font-size: 11px; opacity: .45; margin-top: 8px; font-family: var(--lp-font-tw); }
#lp-root .lp-note { font-size: 12.5px; opacity: .65; margin-top: 8px; }
@media (min-width: 768px) {
  #lp-root .lp-hero { padding-top: 40px; }
  #lp-root .lp-reason { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; align-items: center; }
  #lp-root .lp-reason:nth-child(even) .lp-reason-img { order: -1; }
  #lp-root .lp-value { grid-template-columns: repeat(4, 1fr); }
  #lp-root .lp-benefits { grid-template-columns: 1fr 1fr 1fr; }
}

/* —— hero-split (Gruns-style homepage chassis, Flakes tokens) —— */
#lp-root .lp-cta-pill { border-radius: 100px; }
#lp-root .lp-split { display: flex; flex-direction: column; background: var(--lp-bg); }
#lp-root .lp-split-photo { order: -1; position: relative; background: var(--lp-gray); }
#lp-root .lp-split-photo img { width: 100%; height: 46vh; object-fit: cover; border-radius: 0; }
#lp-root .lp-split-copy { padding: 28px 22px 36px; text-align: center; display: flex; flex-direction: column; align-items: center; }
#lp-root .lp-split-copy .lp-logo { margin: 0 0 18px; }
#lp-root .lp-split-copy h1 { font-family: var(--lp-font-display); font-size: clamp(32px, 8vw, 48px); line-height: 1.08; margin: 0 0 14px; }
#lp-root .lp-split-copy h1 .lp-accent { color: var(--lp-accent); }
#lp-root .lp-split-copy h1 .lp-accent-2 { color: var(--lp-accent-2); }
#lp-root .lp-split-copy .lp-sub { font-size: 16.5px; opacity: .82; margin-bottom: 18px; max-width: 36em; }
#lp-root .lp-split-copy .lp-stars { margin-bottom: 12px; }
#lp-root .lp-split-copy .lp-cta { max-width: 440px; }
#lp-root .lp-chips { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; margin-top: 12px; }
#lp-root .lp-chip { font-size: 11.5px; line-height: 1.3; opacity: .78; background: #fff; border-radius: 100px; padding: 7px 12px; }
#lp-root .lp-stats { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px; width: 100%; max-width: 520px; margin-top: 26px; }
#lp-root .lp-stat { background: #fff; border-radius: var(--lp-radius); padding: 12px 8px; }
#lp-root .lp-stat strong { display: block; font-family: var(--lp-font-display); font-size: 20px; line-height: 1.15; margin-bottom: 4px; }
#lp-root .lp-stat span { display: block; font-size: 12px; opacity: .7; }
#lp-root .lp-how { padding: 36px 0 8px; }
#lp-root .lp-repeat { text-align: center; padding: 8px 0 40px; }
#lp-root .lp-repeat .lp-cta { max-width: 480px; margin: 12px auto 0; }

/* —— stacked-offer (Obvi-style PDP-as-LP chassis, Flakes tokens) —— */
#lp-root .lp-bar-sticky { position: sticky; top: 0; z-index: 40; }
#lp-root .lp-stack-hero { display: flex; flex-direction: column; background: var(--lp-royal); color: var(--lp-bg); padding: 28px 20px 36px; gap: 22px; }
#lp-root .lp-stack-visual { position: relative; }
#lp-root .lp-stack-visual img { width: 100%; border-radius: 12px; background: var(--lp-gray); }
#lp-root .lp-stack-proof { position: absolute; left: 12px; bottom: 12px; background: #fff; color: var(--lp-text); border-radius: var(--lp-radius); padding: 10px 12px; max-width: 72%; font-size: 12.5px; box-shadow: 0 6px 20px rgb(0 0 0 / 18%); }
#lp-root .lp-stack-proof .lp-name { font-size: 11px; margin-top: 4px; opacity: .7; font-weight: 700; }
#lp-root .lp-stack-copy { text-align: left; }
#lp-root .lp-stack-copy h1 { font-family: var(--lp-font-display); font-size: clamp(30px, 7vw, 46px); line-height: 1.1; color: #fff; margin: 0 0 12px; }
#lp-root .lp-stack-copy h1 .lp-accent { color: var(--lp-accent); }
#lp-root .lp-stack-copy h1 .lp-accent-2 { color: var(--lp-aqua); }
#lp-root .lp-stack-copy .lp-sub { font-size: 16.5px; opacity: .88; margin-bottom: 16px; }
#lp-root .lp-stack-copy .lp-stars { color: var(--lp-accent); margin-bottom: 14px; }
#lp-root .lp-stack-copy .lp-guarantee { color: #fff; opacity: .8; }
#lp-root .lp-tier { position: relative; }
#lp-root .lp-tier-badge { display: inline-block; font-size: 10px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; background: var(--lp-accent); color: var(--lp-bg); border-radius: 100px; padding: 3px 8px; margin-bottom: 6px; }
#lp-root .lp-tier.lp-on .lp-tier-badge { background: var(--lp-accent); }
#lp-root .lp-grid-3 { display: grid; gap: 10px; margin: 18px 0; }
#lp-root .lp-grid-3 > div { background: #fff; border-radius: var(--lp-radius); padding: 16px; }
#lp-root .lp-grid-3 h3 { font-size: 16px; margin-bottom: 6px; }
@media (min-width: 900px) {
  #lp-root .lp-split { flex-direction: row; min-height: calc(100vh - 42px); }
  #lp-root .lp-split-copy { order: 0; width: 50%; justify-content: center; padding: 48px 56px; }
  #lp-root .lp-split-photo { order: 0; width: 50%; }
  #lp-root .lp-split-photo img { height: 100%; min-height: calc(100vh - 42px); }
  #lp-root .lp-stack-hero { flex-direction: row; align-items: center; padding: 48px 56px; gap: 48px; }
  #lp-root .lp-stack-visual, #lp-root .lp-stack-copy { width: 50%; }
  #lp-root .lp-grid-3 { grid-template-columns: 1fr 1fr 1fr; }
}
`;

export const JS = `
(function () {
  var offer = document.getElementById('lp-buy');
  var sticky = document.querySelector('[data-lp-sticky]');
  if (offer && sticky) {
    new IntersectionObserver(function (entries) {
      sticky.classList.toggle('lp-show', !entries[0].isIntersecting && window.scrollY > 400);
    }, { threshold: 0 }).observe(offer);
  }
  function currentItem(btn) {
    var root = btn.closest('#lp-root');
    var on = root && root.querySelector('.lp-tier.lp-on');
    var item = {
      id: Number((on && on.dataset.variant) || btn.dataset.variant),
      quantity: 1
    };
    var plan = (on && on.dataset.sellingPlan) || btn.dataset.sellingPlan;
    if (plan && plan.indexOf('TODO') === -1 && plan !== '') item.selling_plan = Number(plan);
    return item;
  }
  document.querySelectorAll('[data-lp-atc]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      btn.disabled = true;
      var old = btn.textContent;
      btn.textContent = 'Adding…';
      fetch('/cart/add.js', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: [currentItem(btn)] })
      }).then(function (r) {
        if (!r.ok) throw new Error('cart');
        window.location.href = '/checkout';
      }).catch(function () {
        btn.disabled = false;
        btn.textContent = old;
      });
    });
  });
  document.querySelectorAll('.lp-tier').forEach(function (tier) {
    tier.addEventListener('click', function () {
      document.querySelectorAll('.lp-tier').forEach(function (t) { t.classList.remove('lp-on'); });
      tier.classList.add('lp-on');
      var price = document.querySelector('[data-lp-price]');
      var compare = document.querySelector('[data-lp-compare]');
      var stickyP = document.querySelector('[data-lp-sticky-price]');
      if (price) price.textContent = '$' + tier.dataset.price;
      if (compare) {
        if (tier.dataset.compare) { compare.textContent = '$' + tier.dataset.compare; compare.style.display = ''; }
        else { compare.style.display = 'none'; }
      }
      if (stickyP) stickyP.innerHTML = '$' + tier.dataset.price + (tier.dataset.compare ? ' <span class="lp-compare" style="font-size:13px">$' + tier.dataset.compare + '</span>' : '');
    });
  });
  var bar = document.querySelector('[data-lp-bar-rotate]');
  if (bar) {
    var phrases = (bar.getAttribute('data-lp-bar-rotate') || '').split('|').map(function (s) { return s.trim(); }).filter(Boolean);
    if (phrases.length > 1) {
      var i = 0;
      setInterval(function () {
        i = (i + 1) % phrases.length;
        bar.textContent = phrases[i];
      }, 3800);
    }
  }
})();
`;

export const IMG = {
  logo: 'https://www.byeflakes.com/cdn/shop/files/Flakes_Brand-Identity_Logo_0a7f4cab-a68d-412e-b308-2c0501bf21fb.png',
  bundle: 'https://cdn.shopify.com/s/files/1/0665/9106/4385/products/Rectangle152.jpg?v=1677529336',
  onetime: 'https://cdn.shopify.com/s/files/1/0665/9106/4385/products/Rectangle162.jpg?v=1770718851',
  showerT: 'https://cdn.shopify.com/s/files/1/0665/9106/4385/products/220824_MP_FLAKES_PDP_Shower_Terrell_099-2.jpg?v=1770718851',
  showerZ: 'https://cdn.shopify.com/s/files/1/0665/9106/4385/products/220824_MP_FLAKES_PDP_Shower_Zach_190-3.jpg?v=1770718851',
  grey: 'https://cdn.shopify.com/s/files/1/0665/9106/4385/products/220823_MP_FLAKES_PDP_Product_Grey_021_1_-4.jpg?v=1770718851',
  group: 'https://cdn.shopify.com/s/files/1/0665/9106/4385/files/flakesgroupshotwithscalp-Gray.jpg?v=1770718851',
  four: 'https://cdn.shopify.com/s/files/1/0665/9106/4385/files/Untitled-2_54c9ab5d-1df7-4389-86ea-ab6868e08dcc.jpg?v=1770718851',
  ns: 'https://cdn.shopify.com/s/files/1/0665/9106/4385/files/Screenshot2025-11-20at12.46.51PM.png?v=1763662416',
  ns2: 'https://cdn.shopify.com/s/files/1/0665/9106/4385/files/NS-PDP-3.jpg?v=1773864113',
  system: 'https://cdn.shopify.com/s/files/1/0665/9106/4385/files/Screenshot_2025-11-27_at_3.03.22_PM.png?v=1770718758',
  brush: 'https://cdn.shopify.com/s/files/1/0665/9106/4385/products/Rectangle151.jpg?v=1677531326',
  brush2: 'https://cdn.shopify.com/s/files/1/0665/9106/4385/products/Rectangle157.jpg?v=1677531326',
  jason: 'https://www.byeflakes.com/cdn/shop/files/220824_MP_FLAKES_Portrait_Jason_019_da4c380c-7b7b-4aee-98fd-5ff5da20e8cc.jpg?v=1677191037',
  og: 'https://www.byeflakes.com/cdn/shop/files/Screen_Shot_2023-03-02_at_5.50.04_PM.png?v=1680805478',
  colin: 'https://www.byeflakes.com/cdn/shop/files/Colin_Canny_657_3.12.jpg?v=1678403628',
};

export const V = {
  twoSub: '44669449994561',
  twoOnce: '44669450027329',
  fourSub: '47572871479617',
  systemSub: '51041094435137',
  systemOnce: '51448954552641',
  nsSub: '51456907149633',
  brush: '44360127775041',
  plan: 'TODO_SELLING_PLAN_BUNDLE_60DAY',
};

export const REVIEWS = {
  kyle: { q: "Best shampoo and conditioner I’ve ever used. Not only are the smells amazing, but my dandruff is completely gone.", n: "Kyle C." },
  colin: { q: "I've had dandruff for years and have never found a product that worked and that I was proud to display in my shower. Huge fan of this stuff. Smells and works amazing, and the scalp massager is *chef's kiss*.", n: "Colin C." },
  roger: { q: "I'll remember my life in two phases: BF and AF. Before Flakes (hair dandruffy, smelling like mint) After Flakes (hair nourished, smelling like victory)", n: "Roger F." },
  francis: { q: "Got a pre-launch sample. It's legit the most luxurious smelling and feeling shampoo I've ever used. I was using Dr. Squatch before this but this just feels so much more premium. Will switch to this 100%.", n: "Francis F." },
};

export const DOCTRINE = `## Doctrine (encoded on every brief)

**Zach Stuck (@zachmstuck):** ~10 angle pillars; iron congruence (ad headline language = page H1); one page = one pillar; start with listicles, advertorials only after; hybrid = listicle + comparison + shoppable buy box; 48h kill later; pages judged by net-new spend unlocked; Andromeda reads page copy so keep pillar language dense; copy is the bottleneck; ship ugly/80%.

**Cody Plofker:** offer > page; prefer GWP (free scalp brush) over training % off, but match live ad offers when the ad already leads with 20%+brush; ads + page from one brief; listicle first because it's messaging not design; GWP lifts AOV.

**Stefan Georgi (RMBC):** Research → Mechanism → Brief → Copy. Unique mechanism is the spine. Flakes mechanism (from their own ads + FAQ): dandruff is Malassezia fungus feeding on oil, not dry scalp; 2% pyrithione zinc (2x legacy) kills it; oils/moisturizers (and coconut oil) feed it; MCT conditioner doesn't. Lead = call out problem + tease mechanism + contrarian ("you've been told it's dryness") + fascinations. On advertorials do not hard-CTA in the first screen. Discovery/founder story for seb-derm page.

**Carl Weische:** Offer = Angle + Avatar + Mechanism. 3-tier buy box on performance pages (single / duo+brush / complete system+serum). Presell (listicle/advertorial) for cold Meta. 100% ad-to-page congruency. Message-mine review verbatims from brand.md/reference (keep texture). North star later is revenue/user; for this build just make offer + congruency obvious.

**J for Jacob (@jforjacob):** Hormozi value equation on every page — dream outcome, perceived likelihood (stats/reviews/guarantee), time delay (2 washes / 1 week / 1 month timeline they already use in ads), effort/sacrifice (65¢/day from $39 ÷ 60-day sub, less than a derm copay). Pin the strongest relevant reviews at the top of any review block so they don't shuffle.
`;

export function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function img(src, alt, w, h, lazy) {
  const u = src.includes('?') ? `${src}&width=${w}` : `${src}?width=${w}`;
  return `<img class="lp-reason-img" src="${u}" alt="${esc(alt)}" width="${w}" height="${h}"${lazy ? ' loading="lazy"' : ''}>`;
}

export function reviewsHtml(keys) {
  return keys.map((k) => {
    const r = REVIEWS[k];
    return `<div class="lp-review">"${esc(r.q)}"<div class="lp-name">— ${esc(r.n)}, Verified Buyer</div></div>`;
  }).join('\n');
}

export function faqsHtml(faqs) {
  return faqs.map((f) => `<details><summary>${esc(f.q)}</summary><p>${f.a}</p></details>`).join('\n');
}

export function reasonsHtml(reasons) {
  return reasons.map((r, i) => `
    <section class="lp-reason">
      <div>
        <h2><span class="lp-num">${i + 1}.</span> ${r.h}</h2>
        <p>${r.p}</p>
      </div>
      ${img(r.img, r.alt || '', 800, 600, true)}
    </section>`).join('\n');
}

export function valueStrip(dream, likely, time, effort) {
  return `<div class="lp-value">
    <div><strong>Outcome</strong>${esc(dream)}</div>
    <div><strong>Proof</strong>${esc(likely)}</div>
    <div><strong>Timeline</strong>${esc(time)}</div>
    <div><strong>Cost</strong>${esc(effort)}</div>
  </div>`;
}

export function offerBlock(p) {
  const tiers = p.tiers ? `<div class="lp-tiers">
    ${p.tiers.map((t, i) => `<div class="lp-tier${i === (p.defaultTier || 0) ? ' lp-on' : ''}" data-variant="${t.variant}" data-selling-plan="${t.plan || ''}" data-price="${t.price}" data-compare="${t.compare || ''}">
      <strong>${esc(t.name)} — $${t.price}${t.compare ? ` <span class="lp-compare">$${t.compare}</span>` : ''}</strong>
      <span>${esc(t.blurb)}</span>
    </div>`).join('')}
  </div>` : '';
  const compare = p.compare ? `<span class="lp-compare" data-lp-compare>$${p.compare}</span>` : '';
  return `
    <section class="lp-offer" id="lp-buy">
      ${img(p.productImg, p.productName, 800, 600, true).replace('class="lp-reason-img"', 'style="margin:0 auto 8px;max-width:320px"')}
      <h2 class="lp-section-title" style="margin:6px 0">${esc(p.productName)}</h2>
      <div class="lp-price">$<span data-lp-price>${p.price}</span>${compare}</div>
      <div style="font-size:14.5px;opacity:.8">${esc(p.bar)}</div>
      ${tiers}
      <button class="lp-cta" data-lp-atc data-variant="${p.variant}" data-selling-plan="${p.plan || ''}">${esc(p.cta)}</button>
      <div class="lp-guarantee">${p.guarantee}</div>
      <div class="lp-todo">Selling plan ID: ${esc(p.plan || 'none')} — replace TODO via list-products.mjs before publish.</div>
    </section>`;
}

/** Customer-facing buy box. Selling-plan TODO stays on the data attribute only. */
export function buyBox(p) {
  const tiers = p.tiers ? `<div class="lp-tiers">
    ${p.tiers.map((t, i) => `<div class="lp-tier${i === (p.defaultTier || 0) ? ' lp-on' : ''}" data-variant="${t.variant}" data-selling-plan="${t.plan || ''}" data-price="${t.price}" data-compare="${t.compare || ''}">
      ${t.badge ? `<span class="lp-tier-badge">${esc(t.badge)}</span>` : ''}
      <strong>${esc(t.name)} — $${t.price}${t.compare ? ` <span class="lp-compare">$${t.compare}</span>` : ''}</strong>
      <span>${esc(t.blurb)}</span>
    </div>`).join('')}
  </div>` : '';
  const compare = p.compare ? `<span class="lp-compare" data-lp-compare>$${p.compare}</span>` : '';
  return `
    <section class="lp-offer" id="lp-buy">
      ${img(p.productImg, p.productName, 800, 600, true).replace('class="lp-reason-img"', 'style="margin:0 auto 8px;max-width:320px"')}
      <h2 class="lp-section-title" style="margin:6px 0">${esc(p.productName)}</h2>
      <div class="lp-price">$<span data-lp-price>${p.price}</span>${compare}</div>
      <div style="font-size:14.5px;opacity:.8">${esc(p.bar)}</div>
      ${tiers}
      <button class="lp-cta${p.pill ? ' lp-cta-pill' : ''}" data-lp-atc data-variant="${p.variant}" data-selling-plan="${p.plan || ''}">${esc(p.cta)}</button>
      <div class="lp-guarantee">${p.guarantee}</div>
    </section>`;
}

export function howSteps(steps) {
  return `<div class="lp-steps">${steps.map((s) => `<div class="lp-step"><strong>${esc(s.h)}</strong><p>${s.p}</p></div>`).join('')}</div>`;
}

export function statsHtml(stats) {
  return `<div class="lp-stats">${stats.map((s) => `<div class="lp-stat"><strong>${esc(s.n)}</strong><span>${esc(s.l)}</span></div>`).join('')}</div>`;
}

export function chipsHtml(chips) {
  return `<div class="lp-chips">${chips.map((c) => `<div class="lp-chip">${esc(c)}</div>`).join('')}</div>`;
}

export function sticky(p) {
  const compare = p.compare ? ` <span class="lp-compare" style="font-size:13px">$${p.compare}</span>` : '';
  return `<div class="lp-sticky" data-lp-sticky>
    <div>
      <div class="lp-sticky-price" data-lp-sticky-price>$${p.price}${compare}</div>
      <div style="font-size:10px;opacity:.7;max-width:42vw;line-height:1.25">${esc(p.bar || '')}</div>
    </div>
    <button class="lp-cta" data-lp-atc data-variant="${p.variant}" data-selling-plan="${p.plan || ''}">${esc(p.ctaShort || p.cta)}</button>
  </div>`;
}

export function wrap(inner, schemaName) {
  return `{% comment %}
  LP Engine — generated ByeFlakes page. Tokens from brand.md. Claims from brand.md / offers.md / reference/.
  Buy box variant IDs from catalog.json (products.json). Selling plans marked TODO.
{% endcomment %}

<div id="lp-root">
  <style>
    ${FONTS}
    ${CSS}
  </style>
  ${inner}
  <script>
    ${JS}
  </script>
</div>

{% schema %}
{
  "name": "${schemaName}",
  "settings": [],
  "presets": []
}
{% endschema %}
`;
}

/** Customer-facing FAQs. Answers restated from brand.md / reference/faq.html — no operator notes. */
export const CLEAN_FAQS = [
  { q: "What's actually causing the flakes?", a: "A fungus called Malassezia. Flakes keeps it at bay with 2% pyrithione zinc — twice as much as the leading brands — which also treats a wider severity of dandruff." },
  { q: "Is this just another 1% zinc shampoo?", a: "No. Most other shampoos use 1%. Flakes uses 2% so the job gets done. Designed with Dr. Bobby Buka, founder and CEO of The Dermatology Specialists (40+ NYC locations) and Chief Science Officer at Flakes." },
  { q: "Can I skip or cancel?", a: "Yes. Skip, modify, or cancel anytime. Subscriptions ship every 60 days." },
  { q: "What if I'm not pleased?", a: "If you’re not seeing the results, don’t like it, or just are not pleased, email hello@byeflakes.com." },
  { q: "Does it smell like medicine?", a: "Cedar-mint, not tar. Sweet, woodsy and warm. There’s a reason cedar closets are the gold standard." },
];

export function assertNoLeakage(html, slug) {
  const visible = html
    .replace(/\{% comment %\}[\s\S]*?\{% endcomment %\}/g, '')
    .replace(/<style>[\s\S]*?<\/style>/g, '')
    .replace(/<script>[\s\S]*?<\/script>/g, '')
    .replace(/data-selling-plan="[^"]*"/g, '');
  const banned = [
    /brand\.md/i, /Ad Library/i, /Junip/i, /UNVERIFIED/i, /Plofker/i, /\bStuck\b/,
    /TODO/i, /we will not invent/i, /catalog math/i, /ANGLE-PLAN/i, /list-products/i,
  ];
  for (const re of banned) {
    if (re.test(visible)) throw new Error(`${slug}: operator leak ${re} in visible HTML`);
  }
}

export const SHARED_FAQS = [
  { q: "What’s actually causing the flakes?", a: "At the root of all dandruff is a fungus, Malassezia. Flakes keeps it at bay with 2% pyrithione zinc — twice as much as the leading legacy brands — which also treats a wider severity of dandruff. (FAQ, byeflakes.com)" },
  { q: "Is this just another 1% zinc shampoo?", a: "No. Most other shampoos use 1% pyrithione zinc. Flakes uses 2% so the job gets done. Designed with Dr. Bobby Buka, founder/CEO of The Dermatology Specialists (40+ NYC locations) and Chief Science Officer at Flakes." },
  { q: "Can I cancel?", a: "Skip, modify, or cancel anytime. Subscriptions ship every 60 days via Recharge. (brand.md / FAQ)" },
  { q: "What if I don’t like it?", a: "FAQ: “If you’re not seeing the results, don’t like it or just are not pleased, send us an email at hello@byeflakes.com.” Live ads say 30-day money-back — that exact term is <em>not</em> in brand.md (marked UNVERIFIED). We restated the ad offer on pages that pair with those ads and flagged the gap." },
  { q: "Does it smell like medicine?", a: "Cedar-mint, not tar. Site copy: “Sweet, woodsy and warm. There’s a reason cedar closets are the gold standard.” Kyle C.: “Not only are the smells amazing, but my dandruff is completely gone.”" },
];
