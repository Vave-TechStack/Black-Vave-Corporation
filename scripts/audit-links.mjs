const BASE = "http://localhost:3000";

// Every public route comes straight from the generated sitemap.
const sm = await (await fetch(`${BASE}/sitemap.xml`)).text();
const ROUTE_SET = new Set(
  [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)]
    .map((m) => m[1])
    .map((u) => { try { return new URL(u).pathname.replace(/\/$/, "") || "/"; } catch { return u; } })
);
console.log(`sitemap routes: ${ROUTE_SET.size}`);

// Collect every internal href + in-page anchor target across all routes.
const anchors = new Set();      // "#products"
const internal = new Map();     // path -> [hrefs]
const external = new Set();
let fetchFail = 0;

for (const route of ROUTE_SET) {
  let html;
  try {
    const res = await fetch(`${BASE}${route}`);
    if (!res.ok) { console.log(`  !! ${route} -> HTTP ${res.status}`); fetchFail++; continue; }
    html = await res.text();
  } catch (e) {
    console.log(`  !! ${route} -> ${e.message}`); fetchFail++;
    continue;
  }

  const hrefs = [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
  internal.set(route, hrefs);
  for (const h of hrefs) {
    if (h.startsWith("#") && h.length > 1) anchors.add(h);
    else if (/^https?:\/\//.test(h) && !h.startsWith(BASE)) external.add(h);
  }
}

console.log(`crawled ${internal.size} routes, ${fetchFail} fetch failures`);

// 1) Every internal link must resolve. Page routes are checked against the
//    sitemap; static assets are checked with a real request.
const isAsset = (p) => /\.(css|js|png|jpe?g|svg|ico|webp|woff2?|xml|txt|json)$/i.test(p) || p.startsWith("/_next/");
const broken = [];
const assets = new Set();
for (const [from, hrefs] of internal) {
  for (const h of new Set(hrefs)) {
    if (/^(https?:|mailto:|tel:|#)/.test(h)) continue;
    const path = h.split("#")[0].split("?")[0];
    if (path === "") continue;
    if (isAsset(path)) { assets.add(path); continue; }
    if (!ROUTE_SET.has(path)) broken.push(`${from} -> ${h}`);
  }
}

const deadAssets = [];
for (const a of assets) {
  const r = await fetch(`${BASE}${a}`, { method: "HEAD" });
  if (!r.ok) deadAssets.push(`${a} -> HTTP ${r.status}`);
}
console.log(`\nstatic assets referenced: ${assets.size}, dead: ${deadAssets.length}`);
deadAssets.forEach((d) => console.log(`  ${d}`));
console.log(`broken page links: ${broken.length}`);
broken.forEach((b) => console.log(`  ${b}`));

// 2) Every in-page "#anchor" must exist on the page it links from.
const missingAnchors = [];
for (const [from, hrefs] of internal) {
  const html = await (await fetch(`${BASE}${from}`)).text();
  const ids = new Set([...html.matchAll(/id="([^"]+)"/g)].map((m) => m[1]));
  for (const h of new Set(hrefs)) {
    if (!h.startsWith("#") || h.length < 2) continue;
    const id = h.slice(1);
    if (!ids.has(id)) missingAnchors.push(`${from} ${h}`);
  }
}
console.log(`broken in-page anchors: ${missingAnchors.length}`);
missingAnchors.forEach((a) => console.log(`  ${a}`));

// 3) SSR-only view of <button> controls. React attaches onClick at runtime, so
//    this only flags buttons that are neither a submit, a link wrapper, nor
//    given a hydration hint — real behaviour is verified in-browser separately.
const deadButtons = [];
for (const [from, hrefs] of internal) {
  const html = await (await fetch(`${BASE}${from}`)).text();
  const btns = [...html.matchAll(/<button\b([^>]*)>([\s\S]{0,80}?)<\/button>/g)];
  for (const [, attrs, inner] of btns) {
    if (/disabled/.test(attrs)) continue;
    if (!/onclick|type="submit"|<form/.test(attrs) && !/<a\b/.test(inner)) {
      deadButtons.push(`${from}: ${inner.replace(/<[^>]*>/g, "").trim().slice(0, 40) || "(no label)"}`);
    }
  }
}
console.log(`\nSSR <button> without inline handler/link (needs browser check): ${deadButtons.length}`);
deadButtons.forEach((b) => console.log(`  ${b}`));

console.log(`\nexternal host(s): ${[...new Set([...external].map((u) => new URL(u).host))].join(", ")}`);

const total = broken.length + missingAnchors.length + deadAssets.length + fetchFail;
console.log(total === 0 ? "\nNO DEAD LINKS OR DEAD ASSETS" : `\n${total} ISSUE(S)`);