#!/usr/bin/env node
/**
 * Generator: 5 unpublished navy PDP-CRO ByeFlakes pages.
 * Live Flakes PDP look + Gruns #offers buy-box weight.
 * Does not publish. Run: node engine/scripts/build-byeflakes-pdp-cro.mjs
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  IMG, V, DOCTRINE, CLEAN_FAQS,
  reviewsHtml, faqsHtml, esc, assertNoLeakage,
} from './_lp-kit.mjs';

const ROOT = join(import.meta.dirname, '../../brands/byeflakes/pages');

const BAR = 'END DANDRUFF & GET 30% OFF + Free shipping / Free scalp brush with auto-renew';
const STARS = '★★★★★';
const PLAN = '10267787585'; // live PDP snapshot reference/pdp.html
const TRAVEL = '49691955921217'; // live PDP travel checkbox
const OFFER = 'END DANDRUFF & GET 30% OFF + Free shipping / Free scalp brush with auto-renew';

const GALLERY = [
  { src: 'https://www.byeflakes.com/cdn/shop/files/Rectangle152_19f61f3e-246d-49c6-b816-1661d65910f1.jpg?v=1770718851', alt: 'Flakes shampoo, conditioner, and scalp brush' },
  { src: IMG.grey, alt: 'Flakes bottles on grey' },
  { src: IMG.showerT, alt: 'Flakes in the shower' },
  { src: IMG.showerZ, alt: 'Washing with Flakes' },
  { src: IMG.group, alt: 'Flakes Complete Bundle with scalp brush' },
];

const SHAMPOO_IMG = 'https://www.byeflakes.com/cdn/shop/files/product-shampoo.png?v=1675875020';
const COND_IMG = 'https://www.byeflakes.com/cdn/shop/files/product-conditioner.png?v=1675875020';

const FONTS = `
@font-face { font-family: 'banana-grotesk'; src: url('https://www.byeflakes.com/cdn/shop/t/17/assets/BananaGrotesk-Regular.woff2') format('woff2'); font-display: swap; }
@font-face { font-family: 'gt-alpina'; src: url('https://cdn.shopify.com/s/files/1/0665/9106/4385/files/GT-Alpina-Standard-Light.woff2') format('woff2'); font-weight: 300; font-display: swap; }
@font-face { font-family: 'gt-alpina-tw'; src: url('https://cdn.shopify.com/s/files/1/0665/9106/4385/files/GT-Alpina-Typewriter-Regular.woff2') format('woff2'); font-display: swap; }
`;

const CSS = `
#lp-root {
  --lp-accent: #EE5E3E;
  --lp-accent-2: #00B0B9;
  --lp-aqua: #71E9F1;
  --lp-bg: #0C2340;
  --lp-royal: #0B2F48;
  --lp-denim: #003A70;
  --lp-ink: #F2F1EC;
  --lp-muted: #9BB0C4;
  --lp-card: #12324F;
  --lp-card-on: #16405F;
  --lp-radius: 6px;
  --lp-font-body: 'banana-grotesk', system-ui, sans-serif;
  --lp-font-display: 'gt-alpina', Georgia, serif;
  --lp-font-tw: 'gt-alpina-tw', ui-monospace, monospace;
  font-family: var(--lp-font-body);
  color: var(--lp-ink);
  background: var(--lp-bg);
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
}
#lp-root * { box-sizing: border-box; margin: 0; }
#lp-root img { max-width: 100%; height: auto; display: block; }
#lp-root .lp-bar {
  background: var(--lp-denim);
  color: #fff;
  text-align: center;
  padding: 10px 16px;
  font-size: 12.5px;
  font-weight: 600;
  letter-spacing: .03em;
  text-decoration: underline;
  text-underline-offset: 3px;
}
#lp-root .lp-angle {
  padding: 28px 20px 8px;
  text-align: center;
  max-width: 820px;
  margin: 0 auto;
}
#lp-root .lp-kicker {
  font-family: var(--lp-font-tw);
  font-size: 12px;
  letter-spacing: .1em;
  text-transform: uppercase;
  color: var(--lp-aqua);
  margin-bottom: 10px;
}
#lp-root .lp-angle h2 {
  font-family: var(--lp-font-display);
  font-size: clamp(28px, 6vw, 42px);
  line-height: 1.12;
  color: #fff;
  margin-bottom: 10px;
}
#lp-root .lp-angle p { color: var(--lp-muted); font-size: 16.5px; max-width: 38em; margin: 0 auto; }
#lp-root .lp-pdp-hero {
  display: flex;
  flex-direction: column;
  gap: 22px;
  padding: 18px 16px 28px;
  max-width: 1180px;
  margin: 0 auto;
}
#lp-root .lp-gallery { display: flex; flex-direction: column; gap: 12px; }
#lp-root .lp-thumbs {
  display: flex;
  gap: 8px;
  order: 2;
  overflow-x: auto;
  padding-bottom: 4px;
}
#lp-root .lp-thumb {
  width: 56px;
  height: 56px;
  border-radius: 100px;
  overflow: hidden;
  border: 2px solid transparent;
  padding: 0;
  background: var(--lp-royal);
  cursor: pointer;
  flex: 0 0 auto;
}
#lp-root .lp-thumb img { width: 100%; height: 100%; object-fit: cover; }
#lp-root .lp-thumb.lp-on { border-color: var(--lp-accent-2); }
#lp-root .lp-stage {
  position: relative;
  order: 1;
  border-radius: 8px;
  overflow: hidden;
  background: var(--lp-royal);
}
#lp-root .lp-stage > img { width: 100%; aspect-ratio: 4/3; object-fit: cover; }
#lp-root .lp-badges {
  position: absolute;
  left: 10px;
  top: 10px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  align-items: flex-start;
}
#lp-root .lp-badges span {
  background: rgba(12, 35, 64, .82);
  color: #fff;
  border: 1px solid var(--lp-accent-2);
  border-radius: 100px;
  padding: 5px 10px;
  font-size: 11px;
  font-weight: 600;
}
#lp-root .lp-gift-pill {
  position: absolute;
  right: 10px;
  bottom: 10px;
  background: var(--lp-accent-2);
  color: #0C2340;
  border-radius: 100px;
  padding: 7px 12px;
  font-size: 12px;
  font-weight: 700;
  max-width: 70%;
}
#lp-root .lp-buy { color: var(--lp-ink); }
#lp-root .lp-proof {
  font-size: 13.5px;
  color: var(--lp-aqua);
  margin-bottom: 8px;
}
#lp-root .lp-proof .lp-stars { color: var(--lp-accent); letter-spacing: 1px; }
#lp-root .lp-buy h1 {
  font-family: var(--lp-font-display);
  font-size: clamp(30px, 6vw, 44px);
  line-height: 1.08;
  color: #fff;
  margin-bottom: 8px;
}
#lp-root .lp-price-row {
  display: flex;
  align-items: baseline;
  gap: 10px;
  margin-bottom: 12px;
}
#lp-root .lp-price { font-size: 28px; font-weight: 700; color: #fff; }
#lp-root .lp-compare { text-decoration: line-through; opacity: .45; font-weight: 400; font-size: 18px; }
#lp-root .lp-day { color: var(--lp-aqua); font-weight: 700; font-size: 14px; }
#lp-root .lp-checks { list-style: none; margin: 0 0 16px; padding: 0; }
#lp-root .lp-checks li {
  position: relative;
  padding: 4px 0 4px 22px;
  font-size: 14.5px;
}
#lp-root .lp-checks li::before {
  content: "✓";
  position: absolute;
  left: 0;
  color: var(--lp-accent-2);
  font-weight: 700;
}
#lp-root .lp-tiers { display: grid; gap: 10px; margin: 4px 0 14px; }
#lp-root .lp-tier {
  position: relative;
  border: 2px solid #1d4a6c;
  border-radius: 8px;
  padding: 14px 14px 12px;
  background: var(--lp-card);
  cursor: pointer;
  overflow: hidden;
}
#lp-root .lp-tier.lp-on {
  border-color: var(--lp-accent-2);
  background: var(--lp-card-on);
  box-shadow: 0 0 0 1px var(--lp-accent-2);
}
#lp-root .lp-ribbon {
  display: none;
  background: #0A3A2A;
  color: #fff;
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: .08em;
  text-transform: uppercase;
  padding: 6px 12px;
  margin: -14px -14px 10px;
}
#lp-root .lp-tier.lp-on .lp-ribbon { display: block; }
#lp-root .lp-tier-top { display: flex; justify-content: space-between; gap: 10px; align-items: flex-start; }
#lp-root .lp-tier-name { font-size: 15.5px; font-weight: 700; color: #fff; }
#lp-root .lp-tier-sub { display: block; font-size: 13px; color: var(--lp-muted); margin-top: 2px; }
#lp-root .lp-tier-price { text-align: right; white-space: nowrap; }
#lp-root .lp-tier-price strong { display: block; font-size: 20px; color: #fff; }
#lp-root .lp-tier-list { margin: 10px 0 0; padding: 0 0 0 18px; font-size: 13px; color: var(--lp-ink); }
#lp-root .lp-tier-list li { margin: 3px 0; }
#lp-root .lp-otp-only { display: none; }
#lp-root.lp-is-otp .lp-otp-only { display: block; }
#lp-root .lp-addon {
  display: flex;
  gap: 10px;
  align-items: flex-start;
  background: var(--lp-royal);
  border: 1px solid #1d4a6c;
  border-radius: 8px;
  padding: 12px 14px;
  margin: 8px 0;
  font-size: 14px;
  cursor: pointer;
}
#lp-root .lp-addon input { margin-top: 3px; accent-color: var(--lp-accent-2); }
#lp-root .lp-addon strong { display: block; color: #fff; }
#lp-root .lp-addon span { display: block; color: var(--lp-aqua); font-size: 12.5px; margin-top: 2px; }
#lp-root .lp-cta {
  display: block;
  width: 100%;
  padding: 18px 24px;
  margin-top: 14px;
  background: var(--lp-accent);
  color: #fff;
  font-family: var(--lp-font-body);
  font-size: 17px;
  font-weight: 700;
  border: 0;
  border-radius: var(--lp-radius);
  cursor: pointer;
  text-align: center;
  text-decoration: none;
}
#lp-root .lp-cta:hover { filter: brightness(1.06); }
#lp-root .lp-cta[disabled] { opacity: .7; }
#lp-root .lp-otp-link {
  margin-top: 10px;
  font-size: 13.5px;
  color: var(--lp-muted);
  text-align: center;
}
#lp-root .lp-otp-link button {
  background: none;
  border: 0;
  color: var(--lp-accent);
  font: inherit;
  font-weight: 700;
  text-decoration: underline;
  cursor: pointer;
  padding: 0;
}
#lp-root .lp-ship { text-align: center; font-size: 13px; color: var(--lp-aqua); margin-top: 8px; }
#lp-root .lp-auto { text-align: center; font-size: 12.5px; color: var(--lp-accent-2); margin-top: 6px; font-weight: 700; }
#lp-root .lp-mbg-note { text-align: center; font-size: 13.5px; margin-top: 10px; color: var(--lp-ink); }
#lp-root .lp-triad {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 8px;
  margin-top: 16px;
  text-align: center;
}
#lp-root .lp-triad div {
  font-size: 11.5px;
  line-height: 1.3;
  color: var(--lp-muted);
  padding: 8px 4px;
}
#lp-root .lp-triad strong { display: block; color: #fff; font-size: 12px; margin-bottom: 4px; }
#lp-root .lp-tabs { margin-top: 22px; }
#lp-root .lp-tab-row { display: flex; gap: 16px; border-bottom: 1px solid #1d4a6c; }
#lp-root .lp-tab {
  background: none;
  border: 0;
  color: var(--lp-muted);
  font: inherit;
  font-size: 14px;
  padding: 8px 0;
  cursor: pointer;
}
#lp-root .lp-tab.lp-on { color: #fff; border-bottom: 2px solid #fff; }
#lp-root .lp-tab-panel { display: none; padding: 12px 0 0; font-size: 15px; color: var(--lp-ink); }
#lp-root .lp-tab-panel.lp-on { display: block; }
#lp-root .lp-tab-panel li { margin: 6px 0 6px 18px; }
#lp-root .lp-ticker {
  overflow: hidden;
  background: var(--lp-royal);
  padding: 12px 0;
  white-space: nowrap;
}
#lp-root .lp-ticker-track {
  display: inline-block;
  animation: lp-marquee 28s linear infinite;
  color: #fff;
  font-size: 13px;
  letter-spacing: .08em;
  text-transform: uppercase;
}
#lp-root .lp-ticker-track span { color: var(--lp-accent-2); margin: 0 18px; }
@keyframes lp-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
#lp-root .lp-both {
  padding: 40px 20px 20px;
  max-width: 1100px;
  margin: 0 auto;
}
#lp-root .lp-both h2 {
  font-family: var(--lp-font-display);
  font-size: clamp(28px, 6vw, 44px);
  color: #fff;
  margin-bottom: 8px;
}
#lp-root .lp-both > p { color: var(--lp-muted); margin-bottom: 18px; max-width: 34em; }
#lp-root .lp-both-grid { display: grid; gap: 12px; }
#lp-root .lp-card {
  background: #E8E7E3;
  color: #0C2340;
  border-radius: 12px;
  padding: 18px;
}
#lp-root .lp-card img { max-width: 160px; margin: 0 auto 10px; }
#lp-root .lp-card h3 { font-family: var(--lp-font-display); font-size: 22px; margin-bottom: 6px; }
#lp-root .lp-card p { font-size: 14.5px; }
#lp-root .lp-card a { color: var(--lp-accent-2); font-weight: 700; display: inline-block; margin-top: 8px; }
#lp-root .lp-wrap { max-width: 760px; margin: 0 auto; padding: 8px 20px 110px; }
#lp-root .lp-section-title {
  font-family: var(--lp-font-display);
  font-size: 26px;
  text-align: center;
  color: #fff;
  margin: 34px 0 8px;
}
#lp-root .lp-review {
  background: var(--lp-card);
  border-radius: var(--lp-radius);
  padding: 18px;
  margin: 12px 0;
  font-size: 15.5px;
}
#lp-root .lp-review .lp-name { font-weight: 700; font-size: 13.5px; margin-top: 8px; opacity: .75; }
#lp-root details {
  background: var(--lp-card);
  border-radius: var(--lp-radius);
  padding: 14px 18px;
  margin: 8px 0;
}
#lp-root details summary { font-weight: 700; cursor: pointer; font-size: 15.5px; }
#lp-root details p { padding-top: 10px; font-size: 15px; color: var(--lp-muted); }
#lp-root .lp-sticky {
  position: fixed;
  bottom: 0; left: 0; right: 0;
  background: var(--lp-royal);
  padding: 10px 16px calc(10px + env(safe-area-inset-bottom));
  display: flex;
  gap: 12px;
  align-items: center;
  box-shadow: 0 -4px 16px rgb(0 0 0 / 28%);
  z-index: 50;
  transform: translateY(110%);
  transition: transform .25s;
}
#lp-root .lp-sticky.lp-show { transform: none; }
#lp-root .lp-sticky .lp-cta { margin: 0; padding: 14px 18px; flex: 1; }
#lp-root .lp-sticky-price { font-weight: 700; font-size: 15px; white-space: nowrap; color: #fff; }
@media (min-width: 900px) {
  #lp-root .lp-pdp-hero { flex-direction: row; align-items: flex-start; padding: 28px 32px 40px; gap: 40px; }
  #lp-root .lp-gallery { width: 50%; flex-direction: row; position: sticky; top: 16px; }
  #lp-root .lp-thumbs { flex-direction: column; order: 0; overflow: visible; }
  #lp-root .lp-stage { flex: 1; order: 0; }
  #lp-root .lp-buy { width: 50%; }
  #lp-root .lp-both-grid { grid-template-columns: 1fr 1fr; }
  #lp-root .lp-both.lp-both-3 .lp-both-grid { grid-template-columns: 1fr 1fr 1fr; }
}
`;

const JS = `
(function () {
  var root = document.getElementById('lp-root');
  if (!root) return;
  var offer = document.getElementById('lp-buy');
  var sticky = root.querySelector('[data-lp-sticky]');
  if (offer && sticky) {
    new IntersectionObserver(function (entries) {
      sticky.classList.toggle('lp-show', !entries[0].isIntersecting && window.scrollY > 400);
    }, { threshold: 0 }).observe(offer);
  }
  function selectedTier() {
    return root.querySelector('.lp-tier.lp-on');
  }
  function syncPrice(tier) {
    var price = root.querySelector('[data-lp-price]');
    var compare = root.querySelector('[data-lp-compare]');
    var day = root.querySelector('[data-lp-day]');
    var stickyP = root.querySelector('[data-lp-sticky-price]');
    if (price) price.textContent = '$' + tier.dataset.price;
    if (compare) {
      if (tier.dataset.compare) { compare.textContent = '$' + tier.dataset.compare; compare.style.display = ''; }
      else { compare.style.display = 'none'; }
    }
    if (day) day.textContent = tier.dataset.day ? '$' + tier.dataset.day + '/day' : '';
    if (stickyP) {
      stickyP.innerHTML = '$' + tier.dataset.price + (tier.dataset.compare ? ' <span class="lp-compare">$' + tier.dataset.compare + '</span>' : '');
    }
    root.classList.toggle('lp-is-otp', tier.dataset.otp === '1');
  }
  function collectItems() {
    var on = selectedTier();
    var items = [];
    var item = { id: Number(on.dataset.variant), quantity: 1 };
    var plan = on.dataset.sellingPlan;
    if (plan && plan.indexOf('TODO') === -1 && plan !== '') item.selling_plan = Number(plan);
    items.push(item);
    var travel = root.querySelector('[data-lp-travel]');
    if (travel && travel.checked) items.push({ id: Number(travel.dataset.variant), quantity: 1 });
    var brush = root.querySelector('[data-lp-brush]');
    if (brush && brush.checked && on.dataset.otp === '1') {
      items.push({ id: Number(brush.dataset.variant), quantity: 1 });
    }
    return items;
  }
  root.querySelectorAll('[data-lp-atc]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      btn.disabled = true;
      var old = btn.textContent;
      btn.textContent = 'Adding…';
      fetch('/cart/add.js', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: collectItems() })
      }).then(function (r) {
        if (!r.ok) throw new Error('cart');
        window.location.href = '/checkout';
      }).catch(function () {
        btn.disabled = false;
        btn.textContent = old;
      });
    });
  });
  root.querySelectorAll('.lp-tier').forEach(function (tier) {
    tier.addEventListener('click', function () {
      root.querySelectorAll('.lp-tier').forEach(function (t) { t.classList.remove('lp-on'); });
      tier.classList.add('lp-on');
      syncPrice(tier);
    });
  });
  var otpLink = root.querySelector('[data-lp-otp]');
  if (otpLink) {
    otpLink.addEventListener('click', function () {
      var otp = root.querySelector('.lp-tier[data-otp="1"]');
      if (otp) otp.click();
    });
  }
  root.querySelectorAll('.lp-thumb').forEach(function (thumb) {
    thumb.addEventListener('click', function () {
      root.querySelectorAll('.lp-thumb').forEach(function (t) { t.classList.remove('lp-on'); });
      thumb.classList.add('lp-on');
      var stage = root.querySelector('[data-lp-stage]');
      if (stage && thumb.dataset.lpSrc) {
        stage.src = thumb.dataset.lpSrc;
        stage.alt = thumb.dataset.lpAlt || stage.alt;
      }
    });
  });
  root.querySelectorAll('.lp-tab').forEach(function (tab) {
    tab.addEventListener('click', function () {
      var name = tab.dataset.tab;
      root.querySelectorAll('.lp-tab').forEach(function (t) { t.classList.toggle('lp-on', t === tab); });
      root.querySelectorAll('.lp-tab-panel').forEach(function (p) {
        p.classList.toggle('lp-on', p.dataset.tab === name);
      });
    });
  });
  var start = selectedTier();
  if (start) syncPrice(start);
})();
`;

function wrap(inner, schemaName) {
  return `{% comment %}
  LP Engine — PDP-CRO ByeFlakes page. Navy live-PDP chassis. Gruns-weight buy box.
  Variant IDs from catalog.json / reference/pdp.html. Selling plan on data-selling-plan only.
{% endcomment %}

<div id="lp-root" class="lp-pdp">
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

function imgUrl(src, w) {
  return src.includes('?') ? `${src}&width=${w}` : `${src}?width=${w}`;
}

function galleryHtml(giftPill) {
  const thumbs = GALLERY.map((g, i) => `
      <button type="button" class="lp-thumb${i === 0 ? ' lp-on' : ''}" data-lp-src="${imgUrl(g.src, 1200)}" data-lp-alt="${esc(g.alt)}">
        <img src="${imgUrl(g.src, 200)}" alt="${esc(g.alt)}" width="56" height="56"${i ? ' loading="lazy"' : ''}>
      </button>`).join('');
  return `
    <div class="lp-gallery">
      <div class="lp-thumbs">${thumbs}
      </div>
      <div class="lp-stage">
        <img data-lp-stage src="${imgUrl(GALLERY[0].src, 1200)}" alt="${esc(GALLERY[0].alt)}" width="1200" height="900">
        <div class="lp-badges">
          <span>Dermatologist designed</span>
          <span>Dr. Bobby Buka</span>
          <span>Million+ bottles sold</span>
        </div>
        <div class="lp-gift-pill">${esc(giftPill)}</div>
      </div>
    </div>`;
}

function tierHtml(t, on) {
  const planAttr = t.plan ? ` data-selling-plan="${t.plan}"` : '';
  const otpAttr = t.otp ? ' data-otp="1"' : '';
  const compare = t.compare ? `<span class="lp-compare">$${t.compare}</span>` : '';
  const list = (t.perks || []).map((p) => `<li>${esc(p)}</li>`).join('');
  return `
        <div class="lp-tier${on ? ' lp-on' : ''}" data-variant="${t.variant}"${planAttr} data-price="${t.price}"${t.compare ? ` data-compare="${t.compare}"` : ''} data-day="${t.day}"${otpAttr}>
          ${t.ribbon ? `<div class="lp-ribbon">${esc(t.ribbon)}</div>` : ''}
          <div class="lp-tier-top">
            <div>
              <span class="lp-tier-name">${esc(t.name)}</span>
              <span class="lp-tier-sub">${esc(t.sub)}</span>
            </div>
            <div class="lp-tier-price">${compare}<strong>$${t.price}</strong><span class="lp-day">$${t.day}/day</span></div>
          </div>
          ${list ? `<ul class="lp-tier-list">${list}</ul>` : ''}
        </div>`;
}

function buyBoxHtml(p) {
  const defaultIdx = p.defaultTier ?? 0;
  const defaultTier = p.tiers[defaultIdx];
  const tabs = `
      <div class="lp-tabs">
        <div class="lp-tab-row">
          <button type="button" class="lp-tab lp-on" data-tab="description">Description</button>
          <button type="button" class="lp-tab" data-tab="how-to">How to Use</button>
          <button type="button" class="lp-tab" data-tab="ingredients">Key Ingredients</button>
        </div>
        <div class="lp-tab-panel lp-on" data-tab="description"><p>${p.description}</p></div>
        <div class="lp-tab-panel" data-tab="how-to">${p.howto}</div>
        <div class="lp-tab-panel" data-tab="ingredients">${p.ingredients}</div>
      </div>`;
  return `
    <section class="lp-buy" id="lp-buy">
      <div class="lp-proof"><span class="lp-stars">${STARS}</span> 4.39 from 1,545 reviews · 1M+ bottles · 300,000+ customers</div>
      <h1>Flakes Complete Bundle</h1>
      <div class="lp-price-row">
        <span class="lp-price" data-lp-price>$${defaultTier.price}</span>
        <span class="lp-compare" data-lp-compare>${defaultTier.compare ? '$' + defaultTier.compare : ''}</span>
        <span class="lp-day" data-lp-day>$${defaultTier.day}/day</span>
      </div>
      <ul class="lp-checks">
        ${p.checks.map((c) => `<li>${esc(c)}</li>`).join('')}
      </ul>
      <div class="lp-tiers">
        ${p.tiers.map((t, i) => tierHtml(t, i === defaultIdx)).join('')}
      </div>
      <label class="lp-addon">
        <input type="checkbox" data-lp-travel data-variant="${TRAVEL}">
        <span><strong>${esc(p.travelTitle)}</strong><span>${esc(p.travelSub)}</span></span>
      </label>
      <label class="lp-addon lp-otp-only">
        <input type="checkbox" data-lp-brush data-variant="${V.brush}">
        <span><strong>${esc(p.brushTitle)}</strong><span>${esc(p.brushSub)}</span></span>
      </label>
      <button class="lp-cta" data-lp-atc data-variant="${defaultTier.variant}"${defaultTier.plan ? ` data-selling-plan="${defaultTier.plan}"` : ''}>Add to cart</button>
      <p class="lp-otp-link">Not ready to commit? <button type="button" data-lp-otp>Choose a bundle to buy once</button></p>
      <p class="lp-ship">Ships in 3-5 Business Days Due to High Demand</p>
      <p class="lp-auto">Savings + free shipping ($5 value) auto-applied on auto-renew</p>
      <p class="lp-mbg-note">30-day money-back guarantee. Not pleased? Email hello@byeflakes.com.</p>
      <div class="lp-triad">
        <div><strong>30-day money-back</strong>Email hello@byeflakes.com</div>
        <div><strong>Dermatologist designed</strong>Dr. Bobby Buka</div>
        <div><strong>Free shipping</strong>$5 value on auto-renew</div>
      </div>
      ${tabs}
    </section>`;
}

function tickerHtml() {
  const items = ['Dermatologist designed and tested', 'No sulfates or harsh ingredients', '100% Natural Fragrance', '2% Pyrithione Zinc'];
  const row = items.map((t) => `${esc(t)}<span>✷</span>`).join('');
  return `<div class="lp-ticker"><div class="lp-ticker-track">${row}${row}</div></div>`;
}

function bothHtml(extraCard) {
  const serum = extraCard ? `
        <div class="lp-card">
          <img src="${imgUrl(IMG.ns, 400)}" alt="Night Shift serum" width="400" height="400" loading="lazy">
          <h3>Night Shift Serum</h3>
          <p>Clock in at night, wake up better. Salicylic acid, hyaluronic acid, saw palmetto, biotin, copper peptides. No gimmicks. No stickiness.</p>
        </div>` : '';
  return `
  <section class="lp-both${extraCard ? ' lp-both-3' : ''}">
    <h2>Why you need both.</h2>
    <p>2-in-1 formulas cut corners and don’t give your scalp what it needs.</p>
    <div class="lp-both-grid">
      <div class="lp-card">
        <img src="${imgUrl(SHAMPOO_IMG, 400)}" alt="Anti-Dandruff Shampoo" width="400" height="400" loading="lazy">
        <h3>Anti-Dandruff Shampoo</h3>
        <p>Our shampoo uses 2x more of the best-in-class active ingredient, pyrithione zinc, than legacy brands to fight dandruff at its source. Cooling peppermint after.</p>
      </div>
      <div class="lp-card">
        <img src="${imgUrl(COND_IMG, 400)}" alt="Moisturizing Conditioner" width="400" height="400" loading="lazy">
        <h3>Moisturizing Conditioner</h3>
        <p>Infused with MCT oil — restores hair health and adds an extra layer of dandruff defense. Not papery. Not a 2-in-1.</p>
      </div>${serum}
    </div>
  </section>`;
}

function stickyHtml(price, compare) {
  return `<div class="lp-sticky" data-lp-sticky>
    <div>
      <div class="lp-sticky-price" data-lp-sticky-price>$${price}${compare ? ` <span class="lp-compare">$${compare}</span>` : ''}</div>
      <div style="font-size:10px;opacity:.7;max-width:42vw;line-height:1.25">${esc(BAR)}</div>
    </div>
    <button class="lp-cta" data-lp-atc>Add to cart</button>
  </div>`;
}

const SUB_PERKS = [
  'Free shipping ($5 value)',
  'Free scalp brush with first shipment ($15 value)',
  'Ships every 60 days',
  'Skip, modify, or cancel anytime',
  '30-day money-back guarantee',
];

const GWP_PERKS = [
  'FREE GIFT: scalp brush with first shipment ($15 value)',
  'Free shipping ($5 value)',
  'Ships every 60 days',
  'Skip, modify, or cancel anytime',
  '30-day money-back guarantee',
];

const DESC = 'The one-two punch: Our cooling peppermint shampoo formulated with pyrithione zinc (not the ineffective stuff other brands use) and our moisturizing conditioner with MCT oil that leaves your hair healthy not papery (like with 2-in-1s), are finally together…in separate bottles.';
const HOWTO = `<ol><li>Wet your hair.</li><li>Use a quarter-size dollop (or two if you have a mane) of shampoo.</li><li>Let sit for 1 minute and rinse.</li><li>Repeat with conditioner. Keep this up and your dandruff will be gone in no time.</li></ol><p>Pro tip: Scrub in Flakes with a scalp brush, it’s like getting “noogies” from an angel.</p>`;
const INGS = `<ul><li>2% Pyrithione Zinc: The best-in-class anti-fungal ingredient that stops dandruff at its source.</li><li>Peppermint Oil: Natural anti-inflammatory and soothes irritation on the scalp.</li><li>Tea Tree Oil: Natural anti-fungal and anti-inflammatory.</li><li>MCT Oil: Natural moisturizer, anti-fungal, and anti-inflammatory.</li></ul><p>No sulfates. No parabens. No harsh ingredients. Designed with dermatologists.</p>`;

function coreTiers(gwp, otpSerum) {
  const perks = gwp ? GWP_PERKS : SUB_PERKS;
  const otp = otpSerum
    ? {
      name: 'One-time purchase',
      sub: 'Shampoo, Conditioner & Serum · no auto-renew',
      price: '124',
      day: '2.07',
      variant: V.systemOnce,
      otp: true,
      perks: ['Add the $15 scalp brush below — one-time does not include it', 'Ships once'],
    }
    : {
      name: 'One-time purchase',
      sub: 'Shampoo & Conditioner · no auto-renew',
      price: '49',
      day: '0.82',
      variant: V.twoOnce,
      otp: true,
      perks: gwp
        ? ['Does not include the free gift — add the $15 brush below', 'Ships once']
        : ['Add the $15 scalp brush below — one-time does not include it', 'Ships once'],
    };
  return [
    {
      ribbon: gwp ? 'MOST POPULAR: FREE $15 BRUSH + 20% OFF' : 'MOST POPULAR: GET 20% OFF',
      name: 'Shampoo & Conditioner',
      sub: 'Auto-Renew & Save 20%',
      price: '39',
      compare: '49',
      day: '0.65',
      variant: V.twoSub,
      plan: PLAN,
      perks,
    },
    {
      ribbon: gwp ? 'BEST VALUE: FREE $15 BRUSH + 30% OFF' : 'BEST VALUE: GET 30% OFF',
      name: 'Shampoo, Conditioner & Serum',
      sub: 'Auto-Renew & Save 30%',
      price: '86',
      compare: '124',
      day: '1.43',
      variant: V.systemSub,
      plan: PLAN,
      perks,
    },
    otp,
  ];
}

const FAQS = [
  { q: "What's actually causing the flakes?", a: CLEAN_FAQS[0].a },
  { q: 'Is this just another 1% zinc shampoo?', a: CLEAN_FAQS[1].a },
  { q: 'Can I skip or cancel?', a: CLEAN_FAQS[2].a },
  { q: 'What if I’m not pleased?', a: '30-day money-back guarantee. If you’re not seeing the results, don’t like it, or just are not pleased, email hello@byeflakes.com.' },
  { q: 'Do I get the scalp brush?', a: 'Auto-renew includes a free scalp brush with your first shipment ($15 value). One-time orders can add the brush in the box.' },
  { q: 'Does it smell like medicine?', a: CLEAN_FAQS[4].a },
];

function renderPage(p) {
  const defaultTier = p.tiers[p.defaultTier ?? 0];
  const angle = p.angle
    ? `<section class="lp-angle"><p class="lp-kicker">${esc(p.angle.kicker)}</p><h2>${p.angle.h2}</h2><p>${p.angle.p}</p></section>`
    : '';
  const inner = `
  <div class="lp-bar">${esc(BAR)}</div>
  ${angle}
  <div class="lp-pdp-hero">
    ${galleryHtml(p.giftPill)}
    ${buyBoxHtml(p)}
  </div>
  ${tickerHtml()}
  ${bothHtml(p.serumCard)}
  <div class="lp-wrap">
    <h2 class="lp-section-title">Real reviews. Real scalps.</h2>
    <section>${reviewsHtml(p.reviews)}</section>
    <h2 class="lp-section-title">Questions, answered</h2>
    <section>${faqsHtml(p.faqs || FAQS)}</section>
  </div>
  ${stickyHtml(defaultTier.price, defaultTier.compare)}`;
  return wrap(inner, `LP ${p.slug}`);
}

const BUY_SHARED = {
  checks: [
    'Works for 95% of customers',
    '2% pyrithione zinc — 2× leading brands',
    'Free shipping ($5 value) on auto-renew',
    '30-day money-back guarantee',
  ],
  travelTitle: 'Add a travel set to your bundle +$19',
  travelSub: '50% off Travel Size on first shipment ($10 savings)',
  brushTitle: 'Add the $15 scalp brush',
  brushSub: 'One-time orders do not include the free brush',
  description: DESC,
  howto: HOWTO,
  ingredients: INGS,
  reviews: ['kyle', 'colin', 'roger', 'francis'],
};

const PAGES = [];

function add(meta, html) {
  assertNoLeakage(html, meta.slug);
  const visible = html
    .replace(/\{% comment %\}[\s\S]*?\{% endcomment %\}/g, '')
    .replace(/<style>[\s\S]*?<\/style>/g, '')
    .replace(/<script>[\s\S]*?<\/script>/g, '');
  if (/live PDP|chassis|Sterling|Gruns|operator/i.test(visible)) {
    throw new Error(`${meta.slug}: meta language leaked into visible HTML`);
  }
  PAGES.push({ meta, html });
}

add({
  slug: 'pdp-buybox-core',
  pillar: '9 / routine/system',
  archetype: 'pdp-cro',
  offer: OFFER,
  avatar: 'PDP / bundle traffic — buy-box test',
  awareness: 'Most aware / product-aware',
  h1s: ['Flakes Complete Bundle', 'END DANDRUFF & GET 30% OFF + Free shipping', 'Auto-Renew & Save 20%'],
  ad: 'Sterling 2026-08-17 — navy pixel-perfect PDP + Gruns-weight buy box. Core template.',
  replaces: 'Live /products/flakes-complete-bundle control-beater. Does not overwrite listicles or hero-split pages.',
}, renderPage({
  slug: 'pdp-buybox-core',
  giftPill: 'Free scalp brush with auto-renew',
  defaultTier: 0,
  tiers: coreTiers(false),
  ...BUY_SHARED,
}));

add({
  slug: 'pdp-buybox-gwp',
  pillar: '9 / offer test (GWP)',
  archetype: 'pdp-cro',
  offer: OFFER,
  avatar: 'Offer testers — free-gift framing',
  awareness: 'Solution-aware',
  h1s: ['Flakes Complete Bundle', 'Free $15 scalp brush with auto-renew', 'Get 20% Off + Free Gift'],
  ad: 'Sterling 2026-08-17 — same chassis; brush framed as a free gift (OTP add-on + sub GWP).',
  replaces: 'GWP framing test vs pdp-buybox-core. Same navy PDP. Does not overwrite gwp-brush-hero or stacked-brush-gwp.',
}, renderPage({
  slug: 'pdp-buybox-gwp',
  giftPill: 'FREE GIFT: $15 scalp brush with auto-renew',
  defaultTier: 0,
  tiers: coreTiers(true),
  ...BUY_SHARED,
  brushTitle: 'Add the $15 gift — the brush',
  brushSub: 'One-time does not include the free gift. Add it here.',
  checks: [
    'FREE GIFT: $15 scalp brush with auto-renew',
    'Works for 95% of customers',
    'Free shipping ($5 value) on auto-renew',
    '30-day money-back guarantee',
  ],
}));

add({
  slug: 'pdp-buybox-serum',
  pillar: '9 / routine/system',
  archetype: 'pdp-cro',
  offer: OFFER,
  avatar: 'AOV $65 — Night Shift default',
  awareness: 'Most aware / system buyers',
  h1s: ['Flakes Complete Bundle', 'Shampoo, Conditioner & Serum', 'Auto-Renew & Save 30%'],
  ad: 'Sterling 2026-08-17 — Best Value / Night Shift serum as the default selected path (AOV $65 energy).',
  replaces: 'Serum-default test vs pdp-buybox-core. Same navy chassis. Does not overwrite system-routine.',
}, renderPage({
  slug: 'pdp-buybox-serum',
  giftPill: 'Free scalp brush with auto-renew',
  defaultTier: 1,
  serumCard: true,
  tiers: coreTiers(false, true),
  ...BUY_SHARED,
  description: 'The one-two-three punch: Cooling peppermint shampoo with real pyrithione zinc, a moisturizing MCT oil conditioner (no papery 2-in-1 feel), and now a lightweight serum to support a healthier scalp and thicker hair. Finally, a full routine—in separate bottles—that actually works.',
}));

add({
  slug: 'pdp-navy-fungus',
  pillar: '3 / mechanism (Malassezia)',
  archetype: 'pdp-cro',
  offer: OFFER,
  avatar: 'Problem-aware men cycling Head & Shoulders',
  awareness: 'Problem-aware',
  h1s: ['You’ve been told dandruff is dryness. It’s a fungus.', 'Flakes Complete Bundle', 'End Dandruff Forever.'],
  ad: 'Sterling 2026-08-17 — fungus-not-dryness angle above the SAME Gruns-weight buy box.',
  replaces: 'Navy PDP format vs fungus-not-dryness listicle. Does not overwrite that page.',
}, renderPage({
  slug: 'pdp-navy-fungus',
  giftPill: 'Free scalp brush with auto-renew',
  defaultTier: 0,
  angle: {
    kicker: 'It’s not dryness',
    h2: 'You’ve been told dandruff is dryness. It’s a fungus.',
    p: 'Malassezia feeds on oil. 2% pyrithione zinc kills it. MCT conditions without coconut oil’s buffet. That’s why 2-in-1s fail — they moisturize the fungus.',
  },
  tiers: coreTiers(false),
  ...BUY_SHARED,
}));

add({
  slug: 'pdp-navy-zinc',
  pillar: '3 / 2x zinc + Dr. Buka',
  archetype: 'pdp-cro',
  offer: OFFER,
  avatar: 'Skeptics who say nothing works',
  awareness: 'Solution-aware, burned',
  h1s: ['2x more pyrithione zinc than leading brands', 'Flakes Complete Bundle', 'Designed with Dr. Bobby Buka'],
  ad: 'Sterling 2026-08-17 — 2x zinc / Buka / derm angle above the SAME Gruns-weight buy box.',
  replaces: 'Navy PDP format vs 2x-zinc-derm and hero-split-zinc. Does not overwrite those pages.',
}, renderPage({
  slug: 'pdp-navy-zinc',
  giftPill: 'Free scalp brush with auto-renew',
  defaultTier: 0,
  angle: {
    kicker: 'Dermatologist designed',
    h2: '2x more pyrithione zinc than leading brands.',
    p: '2% — double the typical 1%. Designed with Dr. Bobby Buka, founder and CEO of The Dermatology Specialists (40+ NYC locations) and Chief Science Officer at Flakes.',
  },
  tiers: coreTiers(false),
  ...BUY_SHARED,
  checks: [
    'Designed with Dr. Bobby Buka',
    '2% pyrithione zinc — 2× leading brands',
    'Works for 95% of customers',
    '30-day money-back guarantee',
  ],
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
- **H1 candidates:**
  1. ${meta.h1s[0]}
  2. ${meta.h1s[1]}
  3. ${meta.h1s[2]}
- **Chosen H1:** Buy box H1 is always **Flakes Complete Bundle** (live PDP). Angle pages put candidate #1 in the band above the same box.
- **Mechanism spine:** Malassezia fungus feeding on oil — not dryness; 2% pyrithione zinc (2× typical 1%) kills it; MCT conditioner moisturizes without coconut-oil’s buffet.
- **Buy box:** Most Popular Two Bottles \`${V.twoSub}\` @ $39 / $49. Best Value system \`${V.systemSub}\` @ $86 / $124. OTP \`${V.twoOnce}\` @ $49. Travel addon \`${TRAVEL}\` +$19. Brush \`${V.brush}\` @ $15 (OTP add-on). Selling plan on \`data-selling-plan\` only: \`${PLAN}\` (from live PDP snapshot).
- **Reviews:** Homepage verbatims only (Kyle, Colin, Roger, Francis).
- **CTA:** Add to cart.
- **Status:** draft in repo only. Do not run push-page.mjs. Do not publish.

${DOCTRINE}
`;
  writeFileSync(join(dir, 'brief.md'), brief);
  writeFileSync(join(dir, 'section.liquid'), html);
  writeFileSync(join(dir, 'template.json'), JSON.stringify({
    layout: 'theme',
    sections: { main: { type: `lp-${meta.slug}` } },
    order: ['main'],
  }, null, 2) + '\n');

  const row = `| 2026-08-17 | ${meta.slug} | ${meta.pillar} | ${meta.archetype} | ${meta.offer} | repo draft — not pushed | — | awaiting ads |`;
  if (!index.includes(`| ${meta.slug} |`)) newRows.push(row);
}

if (newRows.length) {
  index = index.replace('\n\nLog every page here', `\n${newRows.join('\n')}\n\nLog every page here`);
  writeFileSync(indexPath, index);
}

console.log(`Wrote ${PAGES.length} pdp-cro pages → ${ROOT}`);
