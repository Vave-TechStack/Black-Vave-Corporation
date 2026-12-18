// Drives headless Chrome over CDP to verify real browser behaviour.
const CDP = "http://localhost:9222";
const APP = "http://localhost:3000";

async function newTarget() {
  const r = await fetch(`${CDP}/json/new?about:blank`, { method: "PUT" });
  return r.json();
}

class Session {
  constructor(ws) { this.ws = ws; this.id = 0; this.pending = new Map(); this.handlers = []; }
  static async open(wsUrl) {
    const ws = new WebSocket(wsUrl);
    const s = new Session(ws);
    await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
    ws.onmessage = (e) => {
      const msg = JSON.parse(e.data);
      if (msg.id && s.pending.has(msg.id)) {
        const { resolve, reject } = s.pending.get(msg.id);
        s.pending.delete(msg.id);
        msg.error ? reject(new Error(JSON.stringify(msg.error))) : resolve(msg.result);
      } else if (msg.method) {
        s.handlers.forEach((h) => h(msg));
      }
    };
    return s;
  }
  send(method, params = {}) {
    const id = ++this.id;
    this.ws.send(JSON.stringify({ id, method, params }));
    return new Promise((resolve, reject) => this.pending.set(id, { resolve, reject }));
  }
  on(fn) { this.handlers.push(fn); }
  close() { this.ws.close(); }
}

async function evaluate(s, expression) {
  const r = await s.send("Runtime.evaluate", {
    expression, returnByValue: true, awaitPromise: true,
  });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.text + " :: " + expression.slice(0, 120));
  return r.result.value;
}

async function goto(s, path) {
  await s.send("Page.enable");
  await s.send("Page.navigate", { url: APP + path });
  // Poll for readiness rather than a fixed sleep.
  for (let i = 0; i < 100; i++) {
    const ready = await evaluate(s, "document.readyState === 'complete' && !!document.body");
    if (ready) break;
    await new Promise((r) => setTimeout(r, 100));
  }
  // Let Framer Motion finish so Reveal content is at final opacity.
  await evaluate(s, "new Promise(r => setTimeout(r, 900))");
}

let failures = 0;
const ok = (label, cond, extra = "") => {
  if (!cond) failures++;
  console.log(`${cond ? "OK  " : "FAIL"} ${label}${extra ? ` — ${extra}` : ""}`);
};

// ---------------------------------------------------------------- insights
const t1 = await newTarget();
const s1 = await Session.open(t1.webSocketDebuggerUrl);
await goto(s1, "/insights");

const filterResult = await evaluate(s1, `(async () => {
  const btns = [...document.querySelectorAll('button')].filter(b =>
    ['All','AI','Cloud','Automation'].includes(b.textContent.trim()));
  const cardCount = () => document.querySelectorAll('a[href^="/insights/"]').length;
  const before = cardCount();
  const results = [];
  for (const label of ['AI','Cloud','Automation','All']) {
    const b = btns.find(x => x.textContent.trim() === label);
    if (!b) { results.push(label + ':MISSING'); continue; }
    b.click();
    await new Promise(r => setTimeout(r, 450));
    results.push(label + ':' + cardCount());
  }
  return { before, results, total: btns.length };
})()`);

console.log(`\n/insights cards before filtering: ${filterResult.before}`);
console.log(`filter buttons found: ${filterResult.total}`);
console.log(`counts after each filter: ${filterResult.results.join(", ")}`);
ok("insights filters are wired", filterResult.total >= 4);
ok("AI filter changes result set", !filterResult.results[0].endsWith(`:${filterResult.before}`));
ok("All filter restores full set", filterResult.results[3].endsWith(`:${filterResult.before}`));
s1.close();

// ------------------------------------------------------- industry theming
const t2 = await newTarget();
const s2 = await Session.open(t2.webSocketDebuggerUrl);
// Artwork is lg-and-up, so drive this pass at a desktop viewport.
await s2.send("Emulation.setDeviceMetricsOverride", {
  width: 1440, height: 900, deviceScaleFactor: 1, mobile: false,
});

const EXPECTED = {
  healthcare: "#E4687C", education: "#6D8CFB", "financial-services": "#2FBE9C",
  "retail-ecommerce": "#F0933F", publishing: "#A97BF0", manufacturing: "#4FB6D8",
  "real-estate": "#CB9159", "professional-services": "#93A7BC", agriculture: "#5FBF4A",
  "startups-smes": "#B4D93B", "enterprise-organizations": "#5A93E8",
};

for (const [slug, accent] of Object.entries(EXPECTED)) {
  await goto(s2, `/industries/${slug}`);
  const r = await evaluate(s2, `(() => {
    const wrap = document.querySelector('[data-industry-theme]');
    const cs = getComputedStyle(wrap);
    const svg = document.querySelector('svg[viewBox="0 0 400 320"]');
    const svgBox = svg ? svg.getBoundingClientRect() : null;
    // Accent utilities must resolve to the industry colour, not global gold.
    const stat = document.querySelector('[data-industry-theme] p.text-accent');
    const statColor = stat ? getComputedStyle(stat).color : null;
    const headerLink = document.querySelector('header a');
    const headerColor = headerLink ? getComputedStyle(headerLink).color : null;
    return {
      slug: wrap.getAttribute('data-industry-theme'),
      accent: cs.getPropertyValue('--color-accent').trim(),
      light: cs.getPropertyValue('--color-accent-light').trim(),
      dark: cs.getPropertyValue('--color-accent-dark').trim(),
      artW: svgBox ? Math.round(svgBox.width) : 0,
      artH: svgBox ? Math.round(svgBox.height) : 0,
      artVisible: svgBox ? svgBox.width > 0 && getComputedStyle(svg).display !== 'none' : false,
      statColor, headerColor,
    };
  })()`);

  const hexToRgb = (h) => {
    const n = parseInt(h.slice(1), 16);
    return `rgb(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255})`;
  };
  const statMatches = r.statColor === hexToRgb(accent);
  ok(
    `${slug} accent applied`,
    r.slug === slug && r.accent === accent && statMatches,
    `var=${r.accent} stat=${r.statColor} expect=${hexToRgb(accent)}`
  );
  ok(
    `${slug} artwork painted`,
    r.artVisible && r.artW > 100 && r.artH > 100,
    `${r.artW}x${r.artH}`
  );
  // Header must NOT take the industry accent (stays global gold #C8A060-ish).
  ok(
    `${slug} header stays global`,
    r.headerColor !== hexToRgb(accent),
    `header=${r.headerColor}`
  );
}
s2.close();

// ------------------------------------------------------------ responsive
const t3 = await newTarget();
const s3 = await Session.open(t3.webSocketDebuggerUrl);
const WIDTHS = [375, 768, 1024, 1280, 1600];

for (const w of WIDTHS) {
  await s3.send("Emulation.setDeviceMetricsOverride", {
    width: w, height: 900, deviceScaleFactor: 1, mobile: w < 768,
  });
  await goto(s3, "/industries/agriculture");

  const r = await evaluate(s3, `(() => {
    const de = document.documentElement;
    const overflow = de.scrollWidth - de.clientWidth;
    const hero = document.querySelector('section');
    const art = document.querySelector('svg[viewBox="0 0 400 320"]');
    const artBox = art ? art.getBoundingClientRect() : null;
    // Any element pushing past the viewport?
    const culprits = [];
    for (const el of document.querySelectorAll('body *')) {
      const b = el.getBoundingClientRect();
      if (b.width > 0 && b.right > de.clientWidth + 2) {
        culprits.push(el.tagName + '.' + (el.className || '').toString().slice(0, 30) + ' right=' + Math.round(b.right));
      }
    }
    // Tap targets. The visually-hidden skip link is excluded: it is 1px until
    // focused by design, and is not a pointer affordance.
    const small = [];
    for (const el of document.querySelectorAll('a,button')) {
      if ((el.textContent || '').includes('Skip to main content')) continue;
      const b = el.getBoundingClientRect();
      if (b.width === 0 || b.height === 0) continue;
      if (b.height < 24) small.push((el.textContent||'').trim().slice(0,24) + ' h=' + Math.round(b.height));
    }
    return { overflow, culprits: culprits.slice(0, 5), small: small.slice(0, 5), smallCount: small.length,
             artVisible: artBox ? artBox.width > 0 : false, heroH: Math.round(hero.getBoundingClientRect().height) };
  })()`);

  ok(`${w}px no horizontal overflow`, r.overflow <= 0, `overflow=${r.overflow}px`);
  ok(`${w}px nothing past viewport`, r.culprits.length === 0, r.culprits.join(" | "));
  ok(`${w}px tap targets >= 24px`, r.smallCount === 0, r.small.join(" | "));
  console.log(`     art visible: ${r.artVisible}, hero height: ${r.heroH}px`);
}
s3.close();

console.log(failures === 0 ? "\nALL BROWSER CHECKS PASSED" : `\n${failures} FAILURE(S)`);