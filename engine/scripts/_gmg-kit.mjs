/** Shared CSS/JS/helpers for Gas Monkey Garage lp-* sections.
 *  Tokens from live Dawn theme t/583 (see brands/gasmonkey/reference/theme-tokens.md).
 */

export const FONTS = `
@import url('https://fonts.googleapis.com/css2?family=Passion+One:wght@400;700&family=Rethink+Sans:wght@400;600;700&display=swap');
`;

export const CSS = `
#lp-root {
  --color-background: 233, 233, 233;
  --color-foreground: 18, 18, 18;
  --color-button: 18, 18, 18;
  --color-button-text: 255, 255, 255;
  --font-heading-family: 'Passion One', sans-serif;
  --font-body-family: 'Rethink Sans', sans-serif;
  --lp-bg: #e9e9e9;
  --lp-text: #121212;
  --lp-muted: rgba(18, 18, 18, .62);
  --lp-surface: #f8f6f2;
  --lp-line: #d0d0d0;
  --lp-cta: #48FF00;
  --lp-cta-text: #121212;
  --lp-merch-cta: #FF8C00;
  --lp-merch-cta-text: #000000;
  --lp-neon: #48FF00;
  --lp-promo: #2027b9;
  --lp-timer-bg: #f8f6f2;
  --lp-timer-text: #282828;
  --lp-radius: 12px;
  --lp-merch-radius: 8px;
  --lp-font-body: var(--font-body-family);
  --lp-font-display: var(--font-heading-family);
  font-family: var(--lp-font-body);
  color: var(--lp-text);
  background: var(--lp-bg);
  background: rgb(var(--color-background));
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
}
#lp-root * { box-sizing: border-box; margin: 0; }
#lp-root img { max-width: 100%; height: auto; display: block; border-radius: var(--lp-radius); }
#lp-root .lp-wrap { max-width: 680px; margin: 0 auto; padding: 0 20px; }
#lp-root .lp-wrap-wide { max-width: 920px; margin: 0 auto; padding: 0 20px; }
#lp-root .lp-bar { background: transparent; color: var(--lp-text); text-align: center; padding: 10px 16px; font-size: 13px; font-weight: 700; letter-spacing: .04em; text-transform: uppercase; font-family: var(--lp-font-body); }
#lp-root .lp-bar.lp-bar-neon { background: transparent; color: var(--lp-text); }
#lp-root > .lp-bar[data-lp-bar-rotate] { display: none; }
#lp-root .lp-logo { width: 160px; height: auto; margin: 18px auto 0; display: block; border-radius: 0; }
#lp-root .lp-hero { padding: 28px 0 20px; text-align: center; }
#lp-root .lp-hero h1 { font-family: var(--lp-font-display); font-size: clamp(34px, 9vw, 56px); line-height: .95; margin-bottom: 12px; text-transform: uppercase; color: rgb(var(--color-foreground)); }
#lp-root .lp-hero h1 .lp-accent { color: rgb(var(--color-foreground)); }
#lp-root .lp-hero h1 .lp-neon { color: var(--lp-neon); }
#lp-root .lp-hero p.lp-sub { font-size: 17px; color: var(--lp-muted); margin-bottom: 12px; }
#lp-root .lp-kicker { font-family: var(--lp-font-body); font-size: 12px; letter-spacing: .12em; text-transform: uppercase; color: var(--lp-text); margin-bottom: 10px; font-weight: 700; }
#lp-root .lp-stars { color: var(--lp-text); font-size: 14.5px; font-weight: 600; margin-bottom: 16px; }
#lp-root .lp-value { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin: 16px 0 8px; text-align: left; }
#lp-root .lp-value div { background: var(--lp-surface); border: 1px solid var(--lp-line); border-radius: var(--lp-radius); padding: 10px 12px; font-size: 13px; }
#lp-root .lp-value strong { display: block; font-size: 11px; letter-spacing: .08em; text-transform: uppercase; color: var(--lp-text); margin-bottom: 2px; }
#lp-root .lp-reason { padding: 26px 0; border-top: 1px solid var(--lp-line); }
#lp-root .lp-reason h2 { font-family: var(--lp-font-display); font-size: 26px; line-height: 1.1; margin-bottom: 10px; text-transform: uppercase; }
#lp-root .lp-reason h2 .lp-num { color: var(--lp-neon); }
#lp-root .lp-reason p { margin-bottom: 12px; font-size: 16.5px; color: var(--lp-muted); }
#lp-root .lp-offer { background: var(--lp-surface); border: 1px solid var(--lp-line); border-radius: var(--lp-radius); padding: 24px; margin: 30px 0; text-align: center; }
#lp-root .lp-price { font-size: 28px; font-weight: 700; margin: 10px 0 2px; font-family: var(--lp-font-display); }
#lp-root .lp-compare { text-decoration: line-through; opacity: .5; font-weight: 400; font-size: 19px; margin-left: 8px; }
#lp-root .lp-cta,
#lp-root a.lp-cta,
#lp-root button.lp-cta,
#lp-root .button.lp-cta {
  display: block;
  width: 100%;
  padding: 14px 24px;
  margin-top: 14px;
  background: var(--lp-cta);
  color: var(--lp-cta-text);
  font-family: var(--lp-font-display);
  font-size: 24px;
  font-weight: 700;
  border: 0;
  border-radius: var(--lp-radius);
  cursor: pointer;
  text-align: center;
  text-decoration: none;
  text-transform: uppercase;
  letter-spacing: .02em;
  line-height: 1.1;
}
#lp-root .lp-cta:hover { filter: brightness(1.04); }
#lp-root .lp-cta.lp-cta-neon { background: var(--lp-cta); color: var(--lp-cta-text); }
#lp-root .lp-cta[disabled] { opacity: .7; }
#lp-root .lp-guarantee { font-size: 13px; color: var(--lp-muted); margin-top: 10px; }
#lp-root .lp-legal { font-size: 11.5px; color: var(--lp-muted); line-height: 1.45; margin-top: 12px; }
#lp-root .lp-review { background: var(--lp-surface); border: 1px solid var(--lp-line); border-radius: var(--lp-radius); padding: 18px; margin: 12px 0; font-size: 15.5px; }
#lp-root .lp-review .lp-name { font-weight: 700; font-size: 13.5px; margin-top: 8px; color: var(--lp-muted); }
#lp-root details { background: var(--lp-surface); border: 1px solid var(--lp-line); border-radius: var(--lp-radius); padding: 14px 18px; margin: 8px 0; }
#lp-root details summary { font-weight: 700; cursor: pointer; font-size: 15.5px; }
#lp-root details p { padding-top: 10px; font-size: 15px; color: var(--lp-muted); }
#lp-root .lp-sticky { position: fixed; bottom: 0; left: 0; right: 0; background: #fff; padding: 10px 16px calc(10px + env(safe-area-inset-bottom)); display: flex; gap: 12px; align-items: center; box-shadow: 0 -4px 16px rgb(0 0 0 / 12%); z-index: 50; transform: translateY(110%); transition: transform .25s; border-top: 1px solid var(--lp-line); }
#lp-root .lp-sticky.lp-show { transform: none; }
#lp-root .lp-sticky .lp-cta { margin: 0; padding: 12px 18px; flex: 1; }
#lp-root .lp-sticky .lp-sticky-price { font-weight: 700; font-size: 15px; white-space: nowrap; }
#lp-root .lp-section-title { font-family: var(--lp-font-display); font-size: 30px; text-align: center; margin: 34px 0 8px; text-transform: uppercase; }
#lp-root .lp-tiers { display: grid; gap: 10px; margin: 14px 0; text-align: left; }
#lp-root .lp-tier { border: 2px solid var(--lp-line); border-radius: var(--lp-radius); padding: 12px 14px; cursor: pointer; background: #fff; }
#lp-root .lp-tier.lp-on { border-color: var(--lp-cta); box-shadow: 0 0 0 1px var(--lp-cta); }
#lp-root .lp-tier strong { display: block; font-size: 15px; }
#lp-root .lp-tier span { font-size: 13px; color: var(--lp-muted); }
#lp-root .lp-tier-badge { display: inline-block; font-size: 10px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; background: var(--lp-cta); color: var(--lp-cta-text); border-radius: 100px; padding: 3px 8px; margin-bottom: 6px; }
#lp-root .lp-benefits { display: grid; gap: 10px; margin: 18px 0; }
#lp-root .lp-ben { background: var(--lp-surface); border: 1px solid var(--lp-line); border-radius: var(--lp-radius); padding: 14px 16px; }
#lp-root .lp-ben h3 { font-size: 16px; margin-bottom: 4px; font-family: var(--lp-font-display); text-transform: uppercase; }
#lp-root .lp-steps { counter-reset: step; margin: 16px 0 24px; }
#lp-root .lp-step { counter-increment: step; background: var(--lp-surface); border: 1px solid var(--lp-line); border-radius: var(--lp-radius); padding: 14px 16px 14px 52px; position: relative; margin: 8px 0; }
#lp-root .lp-step::before { content: counter(step); position: absolute; left: 14px; top: 14px; width: 26px; height: 26px; border-radius: 100px; background: var(--lp-cta); color: var(--lp-cta-text); font-weight: 700; font-size: 13px; display: grid; place-items: center; }
#lp-root .lp-stats { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px; width: 100%; margin-top: 22px; }
#lp-root .lp-stat { background: var(--lp-surface); border: 1px solid var(--lp-line); border-radius: var(--lp-radius); padding: 12px 8px; text-align: center; }
#lp-root .lp-stat strong { display: block; font-family: var(--lp-font-display); font-size: 22px; line-height: 1.1; margin-bottom: 4px; color: var(--lp-text); }
#lp-root .lp-stat span { display: block; font-size: 12px; color: var(--lp-muted); }
#lp-root .lp-chips { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; margin-top: 12px; }
#lp-root .lp-chip { font-size: 11.5px; line-height: 1.3; color: var(--lp-text); background: var(--lp-surface); border: 1px solid var(--lp-line); border-radius: 100px; padding: 7px 12px; }
#lp-root .lp-split { display: flex; flex-direction: column; background: var(--lp-bg); }
#lp-root .lp-split-photo { order: -1; position: relative; background: var(--lp-bg); }
#lp-root .lp-split-photo img { width: 100%; height: 46vh; object-fit: cover; border-radius: 0; }
#lp-root .lp-split-copy { padding: 28px 22px 36px; text-align: center; display: flex; flex-direction: column; align-items: center; }
#lp-root .lp-split-copy .lp-logo { margin: 0 0 18px; }
#lp-root .lp-split-copy h1 { font-family: var(--lp-font-display); font-size: clamp(36px, 9vw, 58px); line-height: .95; margin: 0 0 14px; text-transform: uppercase; }
#lp-root .lp-grid-3 { display: grid; gap: 10px; margin: 18px 0; }
#lp-root .lp-grid-3 > div { background: var(--lp-surface); border: 1px solid var(--lp-line); border-radius: var(--lp-radius); padding: 16px; }
#lp-root .lp-grid-3 h3 { font-size: 16px; margin-bottom: 6px; font-family: var(--lp-font-display); text-transform: uppercase; }
#lp-root .lp-size { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; margin: 12px 0; }
#lp-root .lp-size button { background: #fff; color: var(--lp-text); border: 1px solid var(--lp-line); border-radius: 8px; padding: 8px 12px; cursor: pointer; font-family: var(--lp-font-body); font-weight: 700; }
#lp-root .lp-size button.lp-on { border-color: var(--lp-text); background: #000; color: #fff; }
#lp-root .lp-prize { padding: 36px 20px 28px; text-align: center; background: var(--lp-bg); }
#lp-root .lp-prize h2 { font-family: var(--lp-font-display); font-size: clamp(28px, 7vw, 48px); text-transform: uppercase; line-height: .95; margin: 12px 0; }
#lp-root .lp-prize h2 .lp-neon { color: var(--lp-neon); }
#lp-root .lp-prize img { width: 100%; max-width: 980px; margin: 0 auto 16px; border-radius: 8px; }
#lp-root .lp-clock-wrap { background: var(--lp-bg); border-top: 1px solid var(--lp-line); border-bottom: 1px solid var(--lp-line); padding: 28px 16px 32px; text-align: center; }
#lp-root .lp-clock-wrap h2 { font-family: var(--lp-font-display); font-size: clamp(22px, 5vw, 34px); text-transform: uppercase; margin-bottom: 16px; }
#lp-root .lp-clock { display: flex; justify-content: center; gap: 8px; flex-wrap: wrap; }
#lp-root .lp-clock-cell { background: var(--lp-timer-bg); color: var(--lp-timer-text); border-radius: 4px; min-width: 70px; padding: 12px 10px 10px; }
#lp-root .lp-clock-cell strong { display: block; font-family: var(--lp-font-display); font-size: 32px; line-height: 1; color: var(--lp-timer-text); }
#lp-root .lp-clock-cell span { display: block; font-size: 11px; letter-spacing: .1em; color: var(--lp-timer-text); margin-top: 4px; }
#lp-root .lp-how { padding: 36px 0 8px; }
#lp-root .lp-entry-grid { display: grid; gap: 12px; margin: 16px 0 8px; }
#lp-root .lp-entry { text-align: left; }
#lp-root .lp-entry .lp-entry-count { font-family: var(--lp-font-display); font-size: 28px; line-height: 1; color: var(--lp-text); margin: 4px 0 2px; }
#lp-root .lp-merch-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin: 16px 0 28px; }
#lp-root .lp-merch { background: #fff; border: 1px solid var(--lp-line); border-radius: var(--lp-radius); padding: 10px 10px 14px; text-align: center; }
#lp-root .lp-merch img { width: 100%; aspect-ratio: 1; object-fit: contain; background: var(--lp-surface); border-radius: var(--lp-merch-radius); }
#lp-root .lp-merch h3 { font-size: 14px; margin: 10px 0 4px; }
#lp-root .lp-merch .lp-merch-price { font-weight: 700; color: var(--lp-text); margin-bottom: 8px; }
#lp-root .lp-merch .lp-cta,
#lp-root .lp-merch button.lp-cta,
#lp-root .lp-merch .button.lp-cta {
  margin-top: 0;
  padding: 10px 10px;
  font-size: 20px;
  background: var(--lp-merch-cta);
  color: var(--lp-merch-cta-text);
  border-radius: var(--lp-merch-radius);
}
#lp-root .lp-merch .lp-badge { display: inline-block; font-size: 10px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; background: var(--lp-neon); color: #000; border-radius: 100px; padding: 3px 8px; margin-top: 8px; }
#lp-root .lp-winners { display: grid; gap: 12px; margin: 16px 0 28px; }
#lp-root .lp-winner { background: #fff; border: 1px solid var(--lp-line); border-radius: var(--lp-radius); overflow: hidden; }
#lp-root .lp-winner img { width: 100%; height: 160px; object-fit: cover; border-radius: 0; }
#lp-root .lp-winner-body { padding: 12px 14px 16px; }
#lp-root .lp-winner-body .lp-badge { display: inline-block; font-size: 10px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; background: #000; color: #fff; border-radius: 100px; padding: 3px 8px; margin-bottom: 8px; }
#lp-root .lp-winner-body h3 { font-size: 16px; margin-bottom: 4px; }
#lp-root .lp-winner-body p { font-size: 13px; color: var(--lp-muted); }
#lp-root .lp-numbers { padding: 8px 0 36px; }
@media (max-width: 749px) {
  #lp-root .lp-cta,
  #lp-root a.lp-cta,
  #lp-root button.lp-cta { font-size: 20px; }
}
@media (min-width: 768px) {
  #lp-root .lp-hero { padding-top: 40px; }
  #lp-root .lp-reason { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; align-items: center; }
  #lp-root .lp-value { grid-template-columns: repeat(4, 1fr); }
  #lp-root .lp-benefits { grid-template-columns: 1fr 1fr 1fr; }
}
@media (min-width: 900px) {
  #lp-root .lp-split { flex-direction: row; min-height: calc(100vh - 42px); }
  #lp-root .lp-split-copy { order: 0; width: 50%; justify-content: center; padding: 48px 56px; }
  #lp-root .lp-split-photo { order: 0; width: 50%; }
  #lp-root .lp-split-photo img { height: 100%; min-height: calc(100vh - 42px); }
  #lp-root .lp-grid-3 { grid-template-columns: 1fr 1fr 1fr; }
  #lp-root .lp-entry-grid { grid-template-columns: 1fr 1fr; }
  #lp-root .lp-merch-grid { grid-template-columns: 1fr 1fr 1fr 1fr; }
  #lp-root .lp-winners { grid-template-columns: 1fr 1fr 1fr; }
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
    var on = root && (root.querySelector('.lp-tier.lp-on') || root.querySelector('.lp-size button.lp-on'));
    return {
      id: Number((on && on.dataset.variant) || btn.dataset.variant),
      quantity: 1
    };
  }
  document.querySelectorAll('[data-lp-atc]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      btn.disabled = true;
      var old = btn.textContent;
      btn.textContent = 'ADDING…';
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
      var stickyP = document.querySelector('[data-lp-sticky-price]');
      if (price) price.textContent = '$' + tier.dataset.price;
      if (stickyP) stickyP.textContent = '$' + tier.dataset.price;
    });
  });
  document.querySelectorAll('.lp-size button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.lp-size button').forEach(function (b) { b.classList.remove('lp-on'); });
      btn.classList.add('lp-on');
      var price = document.querySelector('[data-lp-price]');
      var stickyP = document.querySelector('[data-lp-sticky-price]');
      if (price) price.textContent = '$' + btn.dataset.price;
      if (stickyP) stickyP.textContent = '$' + btn.dataset.price;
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
  document.querySelectorAll('[data-lp-countdown], [data-lp-chrome-countdown]').forEach(function (clock) {
    var end = Date.parse(clock.getAttribute('data-end') || '');
    function pad(n) { return String(n).padStart(2, '0'); }
    function tick() {
      var d = isNaN(end) ? 0 : Math.max(0, end - Date.now());
      var days = Math.floor(d / 86400000);
      var hrs = Math.floor(d % 86400000 / 3600000);
      var mins = Math.floor(d % 3600000 / 60000);
      var secs = Math.floor(d % 60000 / 1000);
      var map = { '[data-days]': days, '[data-hours]': hrs, '[data-minutes]': mins, '[data-seconds]': secs };
      Object.keys(map).forEach(function (sel) {
        var el = clock.querySelector(sel);
        if (el) el.textContent = pad(map[sel]);
      });
    }
    tick();
    setInterval(tick, 1000);
  });
})();
`;

export const IMG = {
  logo: 'https://www.gasmonkeygarage.com/cdn/shop/files/gas-monkey_1.png?v=1761008480',
  zr1x: 'https://www.gasmonkeygarage.com/cdn/shop/files/CORVETTE-ZR1X-_-MYSTERY-TRUCK---300XDESKTOP.png',
  zr1xMobile: 'https://www.gasmonkeygarage.com/cdn/shop/files/CORVETTE-ZR1X-_-MYSTERY-TRUCK---300XMOBILE.png',
  classic: 'https://cdn.shopify.com/s/files/1/3099/2682/products/CLASSIC-MONKEY_BK_BACK_MAINwithbackground.png?v=1708098882',
  asphalt: 'https://cdn.shopify.com/s/files/1/3099/2682/files/GMG-Thick-Smell-of-Asphalt-Tee-Back.png?v=1780332164',
  bundle: 'https://cdn.shopify.com/s/files/1/3099/2682/products/GMG-CAR-CARE-PRODUCT-11.png?v=1708093960',
  premium: 'https://cdn.shopify.com/s/files/1/3099/2682/files/premiumbundle.png?v=1717527703',
  cleaner: 'https://cdn.shopify.com/s/files/1/3099/2682/products/GMG-ALL-PURPOSE.png?v=1708093917',
  ceramic: 'https://cdn.shopify.com/s/files/1/3099/2682/products/GMG-CERAMIC-DETAIL.png?v=1708093978',
  vip: 'https://cdn.shopify.com/s/files/1/3099/2682/files/QUICK_ENTRY_-_BLACK_DIAMOND.png?v=1765936075',
  value: 'https://cdn.shopify.com/s/files/1/3099/2682/files/WhatsAppImage2025-10-30at4.29.49AM.jpg?v=1761780857',
  hoodie: 'https://cdn.shopify.com/s/files/1/3099/2682/files/GMG-Thick-Smell-of-Asphalt-Hoodie-Back.png?v=1780524964',
  hauln: 'https://cdn.shopify.com/s/files/1/3099/2682/files/HaulinAceSSBack_bf6081c9-4d21-45d8-a0e4-428eff51fcf2.png?v=1739572662',
  skull: 'https://cdn.shopify.com/s/files/1/3099/2682/products/skulllogotee.png?v=1708105095',
  demon: 'https://cdn.shopify.com/s/files/1/3099/2682/files/demonteegreenback.png?v=1709310619',
  flying: 'https://cdn.shopify.com/s/files/1/3099/2682/products/FLYING-MONKEY_BL_BACK_MAINwithbackground.png?v=1708101736',
  richards: 'https://cdn.shopify.com/s/files/1/3099/2682/products/richardsfavoriteMockFrontv5.png?v=1708103489',
};

export const V = {
  value: '45161554084038',
  bronze: '44454917570758',
  silver: '44454917701830',
  gold: '44454918619334',
  platinum: '44454922420422',
  diamond: '45147970928838',
  vip: '45361749721286',
  classicS: '7668579532847',
  classicM: '7668579500079',
  classicL: '7668579467311',
  classicXL: '7668579434543',
  classic2: '7668579401775',
  classic3: '7668579369007',
  classic4: '7832222269487',
  classic5: '7832222662703',
  bundle: '41706650796230',
  premium: '43409670734022',
  apc: '41718350971078',
  ceramic: '41718353264838',
  asphaltS: '45892465590470',
  hoodieS: '45912651169990',
  haulnS: '44447762579654',
  skullS: '42667672895686',
  demonS: '43201403683014',
  flyingS: '31966739562594',
  richardsS: '7831568744495',
};

export const REVIEWS = {
  scott: { q: "Received my GMG shirt within just a few days. It fits perfect and look cool. Still waiting to receive that call from Richard...", n: "Scott W." },
  mike: { q: "I love it! Its very good quality and my wife is already trying to steal it from me. I will be ordering again.", n: "Mike M." },
  jame: { q: "Always amazing supporting our troops! This is my fav tee and can't wait to order another one!", n: "Jame T." },
  ron: { q: "Get you some of that Sauce ! I ordered the 3 pack and they all taste excellent ! Can't go wrong with the purchase !", n: "Ron H." },
};

export const LEGAL = 'NO PURCHASE NECESSARY. Ends 8/10/2026. Must be: i) a legal US resident of the 48) contiguous United States or DC and age of majority or ii) a legal resident of Canada (excl.Quebec) and age of majority at time of entry. Subject to Official Rules available here. Void where prohibited.';

export const LEGAL_SHARED = 'Subject to Official Rules available at sharedsweeps.com/rules. Void where prohibited. Sponsored By Shared Sweeps.';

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
    return `<div class="lp-review">"${esc(r.q)}"<div class="lp-name">— ${esc(r.n)}</div></div>`;
  }).join('\n');
}

export function faqsHtml(faqs) {
  return faqs.map((f) => `<details><summary>${esc(f.q)}</summary><p>${f.a}</p></details>`).join('\n');
}

export function statsHtml(stats) {
  return `<div class="lp-stats">${stats.map((s) => `<div class="lp-stat"><strong>${esc(s.n)}</strong><span>${esc(s.l)}</span></div>`).join('')}</div>`;
}

export function chipsHtml(chips) {
  return `<div class="lp-chips">${chips.map((c) => `<div class="lp-chip">${esc(c)}</div>`).join('')}</div>`;
}

export function howSteps(steps) {
  return `<div class="lp-steps">${steps.map((s) => `<div class="lp-step"><strong>${esc(s.h)}</strong><p>${s.p}</p></div>`).join('')}</div>`;
}

export function valueStrip(dream, likely, time, effort) {
  return `<div class="lp-value">
    <div><strong>Outcome</strong>${esc(dream)}</div>
    <div><strong>Proof</strong>${esc(likely)}</div>
    <div><strong>Now</strong>${esc(time)}</div>
    <div><strong>From</strong>${esc(effort)}</div>
  </div>`;
}

export function sticky(p) {
  return `<div class="lp-sticky" data-lp-sticky>
    <div>
      <div class="lp-sticky-price" data-lp-sticky-price>$${p.price}</div>
      <div style="font-size:10px;opacity:.7;max-width:42vw;line-height:1.25">${esc(p.bar || '')}</div>
    </div>
    <button class="button lp-cta${p.neon ? ' lp-cta-neon' : ''}" data-lp-atc data-variant="${p.variant}">${esc(p.ctaShort || p.cta)}</button>
  </div>`;
}

export function wrap(inner, schemaName) {
  return `{% comment %}
  LP Engine — generated Gas Monkey Garage PAGE (not a homepage).
  Theme writes if ever pushed: sections/lp-*.liquid + templates/page.lp-*.json only.
  Never templates/index*. Never assign as the store homepage.
  Tokens from reference/theme-tokens.md (live Dawn t/583). Claims from brand.md / offers.md / reference/.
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

export function mockHtml(inner, title) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)} — in-repo preview (not live)</title>
  <link rel="stylesheet" href="https://www.gasmonkeygarage.com/cdn/shop/t/583/assets/base.css">
  <link rel="stylesheet" href="https://www.gasmonkeygarage.com/cdn/shop/t/583/assets/custom.css">
  <style>
    :root {
      --color-background: 233, 233, 233;
      --color-foreground: 18, 18, 18;
      --color-button: 18, 18, 18;
      --color-button-text: 255, 255, 255;
      --font-heading-family: 'Passion One', sans-serif;
      --font-body-family: 'Rethink Sans', sans-serif;
      --gradient-background: #e9e9e9;
    }
    html, body { margin: 0; background: #e9e9e9; color: #121212; font-family: 'Rethink Sans', sans-serif; }
    .lp-live-chrome { position: sticky; top: 0; z-index: 40; }
    .lp-live-promo {
      background: #2027b9;
      background-image: repeating-linear-gradient(135deg, rgba(255,255,255,.06) 0 10px, transparent 10px 20px);
      color: #fff;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 14px 22px;
      padding: 10px 16px;
      text-align: center;
    }
    .lp-live-promo-copy { display: flex; flex-direction: column; gap: 2px; }
    .lp-live-promo-copy strong {
      font-family: 'Passion One', sans-serif;
      font-size: 22px;
      font-weight: 700;
      letter-spacing: .02em;
      text-transform: uppercase;
      line-height: 1;
    }
    .lp-live-promo-copy span { font-size: 12px; font-weight: 700; letter-spacing: .04em; text-transform: uppercase; }
    .lp-live-timer { display: flex; gap: 6px; align-items: center; }
    .lp-live-digit {
      background: #f8f6f2;
      color: #282828;
      border-radius: 4px;
      min-width: 36px;
      padding: 4px 6px;
      font-family: 'Passion One', sans-serif;
      font-size: 18px;
      font-weight: 700;
      line-height: 1;
    }
    .lp-live-header {
      background: #000;
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      padding: 10px 20px;
    }
    .lp-live-header img { height: 42px; width: auto; display: block; }
    .lp-live-header nav { display: flex; gap: 18px; }
    .lp-live-header .list-menu__item {
      color: #fff;
      text-decoration: none;
      font-family: 'Rethink Sans', sans-serif;
      font-weight: 700;
      font-size: 13px;
      text-transform: uppercase;
    }
    #lp-root > .lp-bar[data-lp-bar-rotate] { display: none; }
  </style>
</head>
<body>
<div class="lp-live-chrome">
  <div class="lp-live-promo">
    <div class="lp-live-promo-copy">
      <strong>ALL ORDERS GET 350X EASY ENTRIES</strong>
      <span>1,250 HP | FASTER THAN ANY HYPERCAR | ENTER TO WIN ZR1X</span>
    </div>
    <div class="lp-live-timer" data-lp-chrome-countdown data-end="2026-08-18T23:59:59">
      <span class="lp-live-digit" data-days>00</span>
      <span class="lp-live-digit" data-hours>00</span>
      <span class="lp-live-digit" data-minutes>00</span>
      <span class="lp-live-digit" data-seconds>00</span>
    </div>
  </div>
  <header class="lp-live-header">
    <a href="https://www.gasmonkeygarage.com/"><img src="https://www.gasmonkeygarage.com/cdn/shop/files/gas-monkey_1.png?v=1761008480" alt="Gas Monkey Garage" width="160" height="62"></a>
    <nav>
      <a class="list-menu__item" href="https://www.gasmonkeygarage.com/collections/all-1">Shop</a>
      <a class="list-menu__item" href="https://www.gasmonkeygarage.com/collections/easy-entries">Easy Entries</a>
      <a class="list-menu__item" href="https://www.gasmonkeygarage.com/collections/car-care">Car Care</a>
    </nav>
  </header>
</div>
${inner}
</body>
</html>
`;
}

export function assertNoLeakage(html, slug) {
  const visible = html
    .replace(/\{% comment %\}[\s\S]*?\{% endcomment %\}/g, '')
    .replace(/<style>[\s\S]*?<\/style>/g, '')
    .replace(/<script>[\s\S]*?<\/script>/g, '')
    .replace(/data-selling-plan="[^"]*"/g, '');
  const banned = [
    /brand\.md/i, /Ad Library/i, /UNVERIFIED/i, /Plofker/i, /\bStuck\b/,
    /TODO/i, /we will not invent/i, /catalog math/i, /ANGLE-PLAN/i, /list-products/i,
    /operator/i, /Sanjay/i, /human gate/i, /ByeFlakes/i, /byeflakes/i,
    /cream editorial/i, /do not run/i, /not pushed/i,
    /80eighty/i, /\beighty\b/i, /dream car giveaway/i, /quickentry/i,
  ];
  for (const re of banned) {
    if (re.test(visible)) throw new Error(`${slug}: operator leak ${re} in visible HTML`);
  }
}

export const DOCTRINE = `## Doctrine (encoded on every brief)

**Zach Stuck:** one page = one pillar; iron congruence; ship 80%; pages judged by net-new spend unlocked.

**Cody Plofker:** offer > page; start with messaging, not design.

**Safety (Sanjay / GMG):** repo files only until a human looks. First real store action is an unpublished draft Page on a namespaced page template. Never the homepage. Never \`templates/index*\`. Never invent sweepstakes legal. No emails. No writes to Richard Rawlings or Julian Quintaes.
`;
