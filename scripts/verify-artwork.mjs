// Geometry sanity check: every painted shape in each industry motif must sit
// inside the 400x320 viewBox, and nothing may be degenerate or invisible.
const CDP = "http://localhost:9222";
const APP = "http://localhost:3000";

const SLUGS = ["healthcare","education","financial-services","retail-ecommerce","publishing",
  "manufacturing","real-estate","professional-services","agriculture","startups-smes",
  "enterprise-organizations"];

async function newTarget() { return (await fetch(`${CDP}/json/new?about:blank`, { method: "PUT" })).json(); }

class S {
  constructor(ws){this.ws=ws;this.id=0;this.p=new Map();}
  static async open(u){
    const ws=new WebSocket(u); const s=new S(ws);
    await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j;});
    ws.onmessage=(e)=>{const m=JSON.parse(e.data); if(m.id&&s.p.has(m.id)){const{res,rej}=s.p.get(m.id);s.p.delete(m.id);m.error?rej(new Error(JSON.stringify(m.error))):res(m.result);}};
    return s;
  }
  send(method,params={}){const id=++this.id;this.ws.send(JSON.stringify({id,method,params}));return new Promise((res,rej)=>this.p.set(id,{res,rej}));}
  async ev(x){const r=await this.send("Runtime.evaluate",{expression:x,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw new Error(r.exceptionDetails.text);return r.result.value;}
}

const t = await newTarget();
const s = await S.open(t.webSocketDebuggerUrl);
await s.send("Page.enable");
await s.send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });

let failures = 0;
for (const slug of SLUGS) {
  await s.send("Page.navigate", { url: `${APP}/industries/${slug}` });
  for (let i = 0; i < 100; i++) {
    if (await s.ev("document.readyState==='complete' && !!document.body")) break;
    await new Promise(r => setTimeout(r, 100));
  }
  await s.ev("new Promise(r=>setTimeout(r,600))");

  const r = await s.ev(`(() => {
    const svg = document.querySelector('svg[viewBox="0 0 400 320"]');
    if (!svg) return { error: 'no svg' };
    const vb = svg.viewBox.baseVal;            // 0 0 400 320
    // getBoundingClientRect() honours every ancestor transform, unlike getBBox().
    const svgRect = svg.getBoundingClientRect();
    const toVB = (el) => {
      const b = el.getBoundingClientRect();
      return {
        x: (b.left - svgRect.left) * (vb.width / svgRect.width),
        y: (b.top - svgRect.top) * (vb.height / svgRect.height),
        w: b.width * (vb.width / svgRect.width),
        h: b.height * (vb.height / svgRect.height),
      };
    };
    const parts = [...svg.querySelectorAll('path,rect,circle,ellipse,line,polyline')]
      .filter(el => !el.closest('defs'));
    // Drop the two full-bleed background rects and the central emblem, both of
    // which are intentionally edge-to-edge or transform-positioned.
    const motif = parts.filter(el => {
      const b = toVB(el);
      if (b.w >= vb.width - 1 && b.h >= vb.height - 1) return false;
      if (b.w > 100 && b.h > 100 && Math.abs(b.x + b.w/2 - 200) < 2 && Math.abs(b.y + b.h/2 - 160) < 2) return false;
      return b.w > 3 || b.h > 3;
    });
    const escaped = [];
    for (const el of motif) {
      const b = toVB(el);
      const over = [];
      if (b.x < -1) over.push('left ' + Math.round(b.x));
      if (b.y < -1) over.push('top ' + Math.round(b.y));
      if (b.x + b.w > vb.width + 1) over.push('right ' + Math.round(b.x + b.w));
      if (b.y + b.h > vb.height + 1) over.push('bottom ' + Math.round(b.y + b.h));
      if (over.length) escaped.push(el.tagName + ' [' + (el.getAttribute('d') || '').slice(0,18) + '] ' + over.join(', '));
    }
    return { total: parts.length, motif: motif.length, escaped };
  })()`);

  if (r.error) { failures++; console.log(`FAIL ${slug} — ${r.error}`); continue; }
  const ok = r.escaped.length === 0 && r.motif >= 8;
  if (!ok) failures++;
  console.log(`${ok ? "OK  " : "FAIL"} ${slug.padEnd(24)} shapes=${String(r.motif).padStart(2)} clipped=${r.escaped.length}`);
  r.escaped.forEach(e => console.log(`       ${e}`));
}
console.log(failures === 0 ? "\nALL MOTIFS WITHIN VIEWBOX" : `\n${failures} FAILURE(S)`);
await fetch(`${CDP}/json/close/${t.id}`).catch(() => {});
s.ws.close();