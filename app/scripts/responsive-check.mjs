// Responsive check for a page (Manager, 2026-12-07; method in planner T-065).
// Opens the page in headless Chrome at 360/390/768/1024/1440, scrolls it through (so reveals fire), then:
//   - report.json: sideways overflow, elements past the screen edge, text < 14px, tap targets < 44px,
//     stretched images, section heights;
//   - one screenshot per section per width: <out>/<width>/<nn>.png
// Needs the dev server running. Node 20: run with --experimental-websocket.
// Usage: node --experimental-websocket scripts/responsive-check.mjs <url> <out-dir> [section-selector] [widths]
//   e.g. node --experimental-websocket scripts/responsive-check.mjs http://localhost:3000/lab/pages/seo/ ../tmp/seo "main.seo > section"
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const [url, out, sectionSel = "main section", widthsArg] = process.argv.slice(2);
if (!url || !out) { console.error("usage: <url> <out-dir> [section-selector] [widths=360,390,768,1024,1440]"); process.exit(1); }
const SIZES = { 360: 780, 390: 844, 768: 1024, 1024: 768, 1440: 900 };
const widths = (widthsArg || "360,390,768,1024,1440").split(",").map(Number);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const PORT = 9500 + Math.floor(Math.random() * 300);
const chrome = spawn("C:/Program Files/Google/Chrome/Application/chrome.exe", ["--headless=new", "--disable-gpu", "--hide-scrollbars",
  `--remote-debugging-port=${PORT}`, `--user-data-dir=${path.join(process.env.TEMP, "kt-resp-" + Date.now())}`, "about:blank"], { stdio: "ignore" });
for (let i = 0; i < 40; i++) { try { await fetch(`http://127.0.0.1:${PORT}/json/version`); break; } catch { await sleep(250); } }
const t = await (await fetch(`http://127.0.0.1:${PORT}/json/new?about:blank`, { method: "PUT" })).json();
const ws = new WebSocket(t.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener("open", r, { once: true }));
let id = 0; const pending = new Map();
ws.addEventListener("message", (m) => { const d = JSON.parse(m.data); if (d.id && pending.has(d.id)) { pending.get(d.id)(d); pending.delete(d.id); } });
const send = (method, params = {}) => new Promise((res) => { const i = ++id; pending.set(i, (d) => res(d.result || d)); ws.send(JSON.stringify({ id: i, method, params })); });
const evaluate = async (fn, arg) => {
  const r = await send("Runtime.evaluate", { expression: `(${fn})(${JSON.stringify(arg)})`, returnByValue: true, awaitPromise: true });
  if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails).slice(0, 500));
  return r.result.value;
};

// Runs in the page.
const audit = (sel) => {
  const W = innerWidth, H = innerHeight, mobile = W <= 1024;
  const sections = [...document.querySelectorAll(sel)];
  const secOf = (el) => { const i = sections.findIndex((s) => s.contains(el)); return i < 0 ? "-" : String(i + 1).padStart(2, "0"); };
  const desc = (el) => {
    const c = (el.className && typeof el.className === "string") ? "." + el.className.trim().split(/\s+/).slice(0, 2).join(".") : "";
    const txt = (el.innerText || el.getAttribute("aria-label") || el.alt || "").trim().replace(/\s+/g, " ").slice(0, 40);
    return `[s${secOf(el)}] ${el.tagName.toLowerCase()}${c}${txt ? " «" + txt + "»" : ""}`;
  };
  const visible = (el) => { const r = el.getBoundingClientRect(); if (!r.width || !r.height) return false; const s = getComputedStyle(el); return s.visibility !== "hidden" && s.display !== "none"; };
  // inside a scroller/clipper that itself sits within the screen = intended (carousels, tab bars)
  const clipped = (el) => {
    for (let a = el.parentElement; a && a !== document.body && a !== document.documentElement; a = a.parentElement) {
      const s = getComputedStyle(a);
      if (s.overflowX !== "visible" || s.overflow === "hidden" || s.clipPath !== "none") { const r = a.getBoundingClientRect(); if (r.right <= W + 1 && r.left >= -1) return true; }
    }
    return false;
  };
  const all = [...document.body.querySelectorAll("*")].filter((e) => !["SCRIPT", "STYLE", "NOSCRIPT", "BR"].includes(e.tagName));
  const rep = { width: W, docOverflowX: document.documentElement.scrollWidth - W, bodyOverflowX: document.body.scrollWidth - W, wide: [], smallText: {}, taps: [], stretched: [], sections: [] };
  for (const el of all) {
    if (!visible(el)) continue;
    const r = el.getBoundingClientRect();
    if ((r.right > W + 1 || r.left < -1) && getComputedStyle(el).position !== "fixed" && !clipped(el)) rep.wide.push(`${desc(el)} left=${Math.round(r.left)} right=${Math.round(r.right)}`);
    const hasText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    if (hasText) { const fs = parseFloat(getComputedStyle(el).fontSize); if (fs < 14) { const k = `${fs}px ${desc(el)}`; rep.smallText[k] = 1; } }
    if (el.tagName === "IMG" && el.naturalWidth && getComputedStyle(el).objectFit === "fill") {
      const ratio = (r.width / r.height) / (el.naturalWidth / el.naturalHeight);
      if (Math.abs(ratio - 1) > 0.03) rep.stretched.push(`${desc(el)} x${ratio.toFixed(2)}`);
    }
  }
  if (mobile) for (const el of document.querySelectorAll("a[href], button, input:not([type=hidden]), select, textarea, summary, [role=button], [role=tab]")) {
    if (!visible(el)) continue;
    const r = el.getBoundingClientRect();
    const inline = getComputedStyle(el).display === "inline" && el.closest("p, li") && el.parentElement.innerText.trim().length > el.innerText.trim().length + 10;
    if (inline) continue; // a link inside a sentence
    if (r.height < 44 || r.width < 44) rep.taps.push(`${desc(el)} ${Math.round(r.width)}x${Math.round(r.height)}`);
  }
  rep.smallText = Object.keys(rep.smallText);
  rep.wide = [...new Set(rep.wide)].slice(0, 60);
  sections.forEach((s, i) => { const r = s.getBoundingClientRect(); rep.sections.push({ n: i + 1, id: s.id || "", cls: (s.className || "").toString().slice(0, 40), h: Math.round(r.height), y: Math.round(r.top + scrollY), vh: H }); });
  return rep;
};

const scrollThrough = async () => {
  await evaluate(async () => {
    const step = innerHeight * 0.6;
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); }
    scrollTo(0, 0); await new Promise((r) => setTimeout(r, 400));
  });
};

fs.mkdirSync(out, { recursive: true });
await send("Page.enable");
const report = {};
for (const w of widths) {
  const h = SIZES[w] || 900;
  await send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: 1, mobile: w <= 768 });
  await send("Emulation.setTouchEmulationEnabled", { enabled: w <= 1024, maxTouchPoints: w <= 1024 ? 5 : 0 });
  await send("Page.navigate", { url });
  await sleep(6000);
  await scrollThrough();
  report[w] = await evaluate(audit, sectionSel);
  const dir = path.join(out, String(w)); fs.mkdirSync(dir, { recursive: true });
  // 00 = the first screen as a visitor lands (hero, navbar, sticky bars)
  await evaluate(() => { scrollTo(0, 0); return new Promise((r) => setTimeout(r, 500)); });
  const first = await send("Page.captureScreenshot", { format: "png" });
  if (first.data) fs.writeFileSync(path.join(dir, "00.png"), Buffer.from(first.data, "base64"));
  for (const s of report[w].sections) {
    // scroll the section to the top so sticky bars sit where a visitor sees them, then shoot it whole
    await evaluate((y) => { scrollTo(0, y); return new Promise((r) => setTimeout(r, 500)); }, s.y);
    const height = Math.min(s.h, 6000);
    const shot = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true, clip: { x: 0, y: s.y, width: w, height: Math.max(height, 1), scale: 1 } });
    if (shot.data) fs.writeFileSync(path.join(dir, String(s.n).padStart(2, "0") + ".png"), Buffer.from(shot.data, "base64"));
  }
  const r = report[w];
  console.log(`${w}: overflowX=${r.docOverflowX} wide=${r.wide.length} small=${r.smallText.length} taps=${r.taps.length} stretched=${r.stretched.length} sections=${r.sections.length}`);
}
fs.writeFileSync(path.join(out, "report.json"), JSON.stringify(report, null, 2));
ws.close(); chrome.kill();
process.exit(0);
