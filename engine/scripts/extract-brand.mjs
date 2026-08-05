#!/usr/bin/env node
// Extract brand tokens from a live site: CSS custom properties, @font-face
// families, hex color frequency, border radii. First draft of brand.md data.
//   node engine/scripts/extract-brand.mjs https://www.example.com [> tokens.json]
const url = process.argv[2];
if (!url) { console.error('Usage: node engine/scripts/extract-brand.mjs <url>'); process.exit(1); }

const UA = 'Mozilla/5.0 (compatible; brand-extractor/1.0)';
const fetchText = async (u) => {
  const res = await fetch(u, { headers: { 'User-Agent': UA } });
  if (!res.ok) throw new Error(`${res.status} on ${u}`);
  return res.text();
};

const html = await fetchText(url);
const origin = new URL(url).origin;

// Inline <style> blocks + linked same-site stylesheets
const styleBlocks = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map(m => m[1]);
const cssLinks = [...html.matchAll(/<link[^>]+rel=["']?stylesheet["']?[^>]*>/gi)]
  .map(m => m[0].match(/href=["']?([^"' >]+)/)?.[1])
  .filter(Boolean)
  .map(href => href.startsWith('//') ? 'https:' + href : href.startsWith('http') ? href : origin + href)
  .slice(0, 8);
const sheets = (await Promise.allSettled(cssLinks.map(fetchText)))
  .filter(r => r.status === 'fulfilled').map(r => r.value);
const allCss = [...styleBlocks, ...sheets].join('\n');

// CSS custom properties (dedup, keep first definition)
const customProps = {};
for (const m of allCss.matchAll(/--([a-zA-Z0-9-_]+)\s*:\s*([^;}]+)/g)) {
  if (!(m[1] in customProps)) customProps[m[1]] = m[2].trim();
}

// @font-face families + srcs
const fontFaces = [...allCss.matchAll(/@font-face\s*{([^}]+)}/g)].map(m => {
  const block = m[1];
  return {
    family: block.match(/font-family\s*:\s*["']?([^"';]+)/)?.[1]?.trim(),
    weight: block.match(/font-weight\s*:\s*([^;]+)/)?.[1]?.trim(),
    src: [...block.matchAll(/url\(["']?([^"')]+)/g)].map(u => u[1]),
  };
}).filter(f => f.family);

// Hex color frequency (top 15)
const hexCounts = {};
for (const m of (allCss + html).matchAll(/#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b/g)) {
  const hex = '#' + m[1].toLowerCase();
  hexCounts[hex] = (hexCounts[hex] || 0) + 1;
}
const topColors = Object.entries(hexCounts).sort((a, b) => b[1] - a[1]).slice(0, 15)
  .map(([hex, count]) => ({ hex, count }));

// Border radii frequency
const radiusCounts = {};
for (const m of allCss.matchAll(/border-radius\s*:\s*([^;}]+)/g)) {
  const v = m[1].trim();
  radiusCounts[v] = (radiusCounts[v] || 0) + 1;
}

// Shopify fingerprint
const themeMatch = html.match(/Shopify\.theme\s*=\s*({[^}]+})/);
const googleFonts = [...html.matchAll(/fonts\.googleapis\.com\/css2?\?[^"']+/g)].map(m => m[0]);

console.log(JSON.stringify({
  url,
  extractedAt: new Date().toISOString(),
  shopifyTheme: themeMatch ? JSON.parse(themeMatch[1]) : null,
  customProperties: customProps,
  fontFaces,
  googleFonts,
  topColors,
  borderRadii: Object.entries(radiusCounts).sort((a, b) => b[1] - a[1]).slice(0, 10),
  stylesheetsScanned: cssLinks,
}, null, 2));
