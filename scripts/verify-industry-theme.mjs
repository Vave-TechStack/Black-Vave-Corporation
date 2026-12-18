const BASE = "http://localhost:3000";

// Mirrors src/data/industries/*.ts — kept literal so this runs on plain Node.
const INDUSTRIES = [
  ["healthcare", "#E4687C"],
  ["education", "#6D8CFB"],
  ["financial-services", "#2FBE9C"],
  ["retail-ecommerce", "#F0933F"],
  ["publishing", "#A97BF0"],
  ["manufacturing", "#4FB6D8"],
  ["real-estate", "#CB9159"],
  ["professional-services", "#93A7BC"],
  ["agriculture", "#5FBF4A"],
  ["startups-smes", "#B4D93B"],
  ["enterprise-organizations", "#5A93E8"],
];

let failures = 0;
const fail = (label, extra) => {
  failures++;
  console.log(`FAIL ${label}${extra ? ` — ${extra}` : ""}`);
};

// 1) Per-industry theme wrapper + accent var + artwork on each detail page.
for (const [slug, accent] of INDUSTRIES) {
  const res = await fetch(`${BASE}/industries/${slug}`);
  if (!res.ok) { fail(`${slug} HTTP`, String(res.status)); continue; }
  const html = await res.text();

  if (!html.includes(`data-industry-theme="${slug}"`)) {
    fail(`${slug} theme wrapper`, "data-industry-theme missing");
  }
  if (!html.includes(`--color-accent:${accent}`)) {
    fail(`${slug} accent var`, `${accent} not inlined`);
  }
  if (!html.includes(`art-${slug}-stroke`)) fail(`${slug} artwork`, "stroke gradient def missing");
  if (!html.includes(`art-${slug}-grid`)) fail(`${slug} artwork`, "grid pattern def missing");
  if (!html.includes(`art-${slug}-glow`)) fail(`${slug} artwork`, "glow gradient def missing");
  // Motif must be present, not just the defs.
  if (!/<svg[^>]*viewBox="0 0 400 320"/.test(html)) fail(`${slug} artwork`, "svg element missing");

  // Content completeness re-check.
  for (const [label, needle] of [
    ["FAQPage", '"@type":"FAQPage"'],
    ["BreadcrumbList", '"@type":"BreadcrumbList"'],
    ["Service", '"@type":"Service"'],
  ]) {
    if (!html.includes(needle)) fail(`${slug} schema`, `${label} missing`);
  }
  const faqCount = (html.match(/"@type":"Question"/g) || []).length;
  if (faqCount !== 6) fail(`${slug} FAQs`, `found ${faqCount}, expected 6`);
  const productCount = (html.match(/"@type":"Offer"/g) || []).length;
  if (productCount !== 6) fail(`${slug} products`, `found ${productCount}, expected 6`);
}

// 2) All 11 cards on /industries, each carrying its own accent.
const index = await (await fetch(`${BASE}/industries`)).text();
let cards = 0;
for (const [slug, accent] of INDUSTRIES) {
  const hasHref = index.includes(`href="/industries/${slug}"`);
  const hasAccent = index.includes(`--color-accent:${accent}`);
  if (hasHref && hasAccent) cards++;
  else fail(`/industries card ${slug}`, `href=${hasHref} accent=${hasAccent}`);
}
console.log(`/industries cards themed: ${cards}/${INDUSTRIES.length}`);

// 3) Accent uniqueness — no two industries share a palette.
const accents = INDUSTRIES.map(([, a]) => a);
const unique = new Set(accents).size;
console.log(`unique accents: ${unique}/${accents.length}`);
if (unique !== accents.length) fail("accent uniqueness", `${unique} distinct`);

// 4) Header/footer must NOT be re-themed (they sit outside the page wrapper).
const hc = await (await fetch(`${BASE}/industries/healthcare`)).text();
const headerIdx = hc.indexOf("<header");
const themeIdx = hc.indexOf('data-industry-theme="healthcare"');
const footerIdx = hc.lastIndexOf("<footer");
const headerOutside = headerIdx !== -1 && themeIdx !== -1 && headerIdx < themeIdx;
const footerOutside = footerIdx !== -1 && themeIdx !== -1 && themeIdx < footerIdx;
console.log(`header keeps global theme: ${headerOutside}`);
console.log(`footer keeps global theme: ${footerOutside}`);
if (!headerOutside) fail("header theming", "header is inside the themed wrapper");
if (!footerOutside) fail("footer theming", "footer is inside the themed wrapper");

console.log(failures === 0 ? "\nALL CHECKS PASSED" : `\n${failures} FAILURE(S)`);