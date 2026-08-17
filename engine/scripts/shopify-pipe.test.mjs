#!/usr/bin/env node
// Local pipe tests. No live Shopify Admin API.
//   node engine/scripts/shopify-pipe.test.mjs
import { spawnSync } from 'node:child_process';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { assertNoLeakage } from './_gmg-kit.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const node = process.execPath;
let failed = 0;

function run(script, argv, extraEnv = {}) {
  return spawnSync(node, [join(ROOT, 'engine/scripts', script), ...argv], {
    encoding: 'utf8',
    env: {
      ...process.env,
      SHOPIFY_STORE_DOMAIN: '',
      SHOPIFY_ADMIN_TOKEN: '',
      LP_ALLOW_PUBLISH: '',
      ...extraEnv,
    },
  });
}

function ok(cond, msg) {
  if (cond) console.log(`ok  ${msg}`);
  else {
    console.error(`FAIL ${msg}`);
    failed += 1;
  }
}

const doctor = run('shopify-doctor.mjs', []);
ok(doctor.status === 0, 'doctor no-env exits 0');
ok(/not connected/i.test(doctor.stdout), 'doctor no-env says not connected');
ok(/Gas Monkey Garage first/i.test(doctor.stdout), 'doctor prints GMG-first setup');
ok(/write_themes/.test(doctor.stdout) && /read_themes/.test(doctor.stdout), 'doctor lists theme scopes');
ok(/gmg-tee-classic/.test(doctor.stdout) && /dry-run/.test(doctor.stdout), 'doctor names dry-run flow');
ok(!/themeFilesUpsert|pageCreate|pageUpdate/.test(doctor.stdout + doctor.stderr), 'doctor output has no mutations');

const dry = run('push-page.mjs', ['gasmonkey', 'gmg-tee-classic', '--dry-run']);
ok(dry.status === 0, 'dry-run gmg-tee-classic exits 0');
ok(/DRY RUN/i.test(dry.stdout), 'dry-run banner');
ok(/sections\/lp-gmg-tee-classic\.liquid/.test(dry.stdout), 'dry-run names section file');
ok(/templates\/page\.lp-gmg-tee-classic\.json/.test(dry.stdout), 'dry-run names page template');
ok(/no Shopify API/i.test(dry.stdout), 'dry-run states no API');
ok(!/Live theme/i.test(dry.stdout), 'dry-run does not query a live theme');
ok(!/themeFilesUpsert|pageCreate/.test(dry.stdout), 'dry-run does not claim a write');

const dryHome = run('push-page.mjs', ['gasmonkey', 'gysot-home', '--dry-run']);
ok(dryHome.status === 0, 'dry-run gysot-home exits 0');
ok(/page\.lp-gysot-home\.json/.test(dryHome.stdout), 'gysot-home is a page template');
ok(/not a homepage replacement/i.test(dryHome.stdout), 'gysot-home dry-run says not homepage');

const pub = run('push-page.mjs', ['gasmonkey', 'gmg-tee-classic', '--publish']);
ok(pub.status !== 0, '--publish without LP_ALLOW_PUBLISH exits nonzero');
ok(/Refusing --publish/i.test(pub.stderr + pub.stdout), '--publish refused');

const pubDry = run('push-page.mjs', ['gasmonkey', 'gmg-tee-classic', '--publish', '--dry-run']);
ok(pubDry.status !== 0, '--publish --dry-run still refused without LP_ALLOW_PUBLISH');

const indexSlug = run('push-page.mjs', ['gasmonkey', 'index', '--dry-run']);
ok(indexSlug.status !== 0, 'slug index is refused');

const pagesDir = join(ROOT, 'brands/gasmonkey/pages');
for (const slug of ['gmg-entries-zr1x', 'gmg-tee-classic', 'gmg-car-care', 'gysot-home']) {
  const dir = join(pagesDir, slug);
  ok(existsSync(join(dir, 'brief.md')), `${slug} brief.md`);
  ok(existsSync(join(dir, 'section.liquid')), `${slug} section.liquid`);
  ok(existsSync(join(dir, 'template.json')), `${slug} template.json`);
  ok(existsSync(join(dir, 'mock.html')), `${slug} mock.html`);
  const tpl = JSON.parse(readFileSync(join(dir, 'template.json'), 'utf8'));
  ok(tpl.sections?.main?.type === `lp-${slug}`, `${slug} template type lp-${slug}`);
  ok(!JSON.stringify(tpl).includes('index'), `${slug} template is not index`);
  const liquid = readFileSync(join(dir, 'section.liquid'), 'utf8');
  try {
    assertNoLeakage(liquid, slug);
    ok(true, `${slug} no operator leak in visible copy`);
  } catch (e) {
    ok(false, e.message);
  }
}

ok(!existsSync(join(pagesDir, 'gysot-home', 'index.json')), 'no index.json under gysot-home');
const all = readdirSync(pagesDir, { recursive: true }).map(String);
ok(!all.some((f) => f.includes('templates/index') || f.endsWith('index.json')), 'no templates/index in GMG pages');

const cfg = JSON.parse(readFileSync(join(ROOT, 'brands/gasmonkey/config.json'), 'utf8'));
ok(cfg.storeDomain === 'gasmonkeygarage.com', 'config.json storeDomain is gasmonkeygarage.com');
ok(!cfg.shopifyAdminToken, 'config.json has empty credentials');

const docs = readFileSync(join(ROOT, 'engine/SHOPIFY.md'), 'utf8');
ok(/Gas Monkey Garage first/i.test(docs), 'SHOPIFY.md says GMG first');
ok(/not ByeFlakes/i.test(docs), 'SHOPIFY.md says not ByeFlakes first');
ok(/gysot-home/.test(docs) && /not a homepage/i.test(docs), 'SHOPIFY.md documents gysot-home as a page');

const gysot = readFileSync(join(pagesDir, 'gysot-home/section.liquid'), 'utf8');
const gysotHtml = gysot.replace(/<style>[\s\S]*?<\/style>/g, '').replace(/<script>[\s\S]*?<\/script>/g, '');
const order = ['class="lp-hero', 'id="lp-prize"', 'data-lp-countdown', 'How to enter', 'id="lp-buy"', 'class="lp-merch-grid"', 'Past Winners', 'class="lp-numbers"'];
let last = -1;
let orderOk = true;
for (const marker of order) {
  const i = gysotHtml.indexOf(marker);
  if (i < 0 || i < last) orderOk = false;
  last = i;
}
ok(orderOk, 'gysot-home section order: hero → prize → countdown → how-to-enter → tiers → merch → winners → numbers');
ok(/Easy Entries/.test(gysot) && /999\.99/.test(gysot), 'gysot-home has Easy Entries ladder');
ok(/GET YOU SOME OF THAT/.test(gysot) && /GYSOT/.test(gysot), 'gysot-home is GYSOT-voiced');
const gysotFiles = [
  join(pagesDir, 'gysot-home/brief.md'),
  join(pagesDir, 'gysot-home/section.liquid'),
  join(pagesDir, 'gysot-home/template.json'),
  join(pagesDir, 'gysot-home/mock.html'),
];
const bannedMark = /80eighty|\beighty\b|dream car giveaway|quickentry/i;
for (const f of gysotFiles) {
  const txt = readFileSync(f, 'utf8');
  ok(!bannedMark.test(txt), `${f.split('/').slice(-2).join('/')} has no competitor marks`);
}

if (failed) {
  console.error(`\n${failed} failed`);
  process.exit(1);
}
console.log('\nshopify-pipe tests passed (no live API)');
