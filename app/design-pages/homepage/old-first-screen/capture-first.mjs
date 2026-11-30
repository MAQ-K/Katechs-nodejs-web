// Capture /hp-new/'s first screen 1:1: rendered markup (menu + hero + search strip) and every CSS rule
// that applies to it, resolved and scoped under .ohp-root. Usage: node capture-first.mjs <outDir>
import { spawn } from "node:child_process"; import fs from "node:fs"; import path from "node:path";
const out = process.argv[2];
const PORT = 9500 + Math.floor(Math.random() * 300), sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const c = spawn("C:/Program Files/Google/Chrome/Application/chrome.exe", ["--headless=new", "--disable-gpu", "--hide-scrollbars", `--remote-debugging-port=${PORT}`, `--user-data-dir=${path.join(process.env.TEMP, "kt-cap-" + Date.now())}`, "about:blank"], { stdio: "ignore" });
for (let i = 0; i < 40; i++) { try { await fetch(`http://127.0.0.1:${PORT}/json/version`); break; } catch { await sleep(250); } }
const t = await (await fetch(`http://127.0.0.1:${PORT}/json/new?about:blank`, { method: "PUT" })).json();
const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise((r) => ws.addEventListener("open", r, { once: true }));
let id = 0; const p = new Map(); ws.addEventListener("message", (m) => { const d = JSON.parse(m.data); if (d.id && p.has(d.id)) { p.get(d.id)(d.result); p.delete(d.id); } });
const send = (method, params = {}) => new Promise((res) => { const i = ++id; p.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
await send("Page.enable"); await send("Page.navigate", { url: "http://localhost:3000/hp-new/" }); await sleep(7000);

const fn = () => {
  const nav = document.querySelector("header.hp-topnav");
  const first = document.querySelector(".hp-first-screen");
  const roots = [nav, first];
  const els = roots.flatMap((r) => [r, ...r.querySelectorAll("*")]);
  const classes = new Set(["is-solid", "is-open", "is-active", "is-drifting"]);
  els.forEach((e) => e.classList && e.classList.forEach((c) => classes.add(c)));
  const DYN = /:(hover|focus-visible|focus-within|focus|active|visited|placeholder|-webkit-[a-z-]+|-moz-[a-z-]+)\b/g;
  const PSEUDO = /::?(before|after|placeholder|selection|marker|-webkit-[a-z-]+|-moz-[a-z-]+)(\([^)]*\))?/g;
  const relevant = (sel) => {
    const parts = []; let depth = 0, cur = "";
    for (const ch of sel) { if (ch === "(") depth++; if (ch === ")") depth--; if (ch === "," && !depth) { parts.push(cur); cur = ""; } else cur += ch; }
    parts.push(cur);
    return parts.some((s) => {
      s = s.trim(); if (!s) return false;
      const cls = s.match(/\.[A-Za-z0-9_-]+/g) || [];
      if (cls.length) return cls.every((c) => classes.has(c.slice(1)));
      const bare = s.replace(PSEUDO, "").replace(DYN, "").trim() || "*";
      if (/^(html|body|:root)$/i.test(bare)) return false; // inherited; handled on the wrapper
      try { return els.some((e) => e.matches(bare)); } catch { return false; }
    });
  };
  const abs = (css, base) => css.replace(/url\((['"]?)([^'")]+)\1\)/g, (m, q, u) => (/^(data:|https?:|#)/.test(u) ? m : `url("${new URL(u, base).href.replace(location.origin, "")}")`));
  const out = { css: [], fonts: [], keyframes: {} };
  const walk = (rules, base, wrap) => {
    for (const r of rules) {
      if (r.type === 1) { if (relevant(r.selectorText)) out.css.push(wrap(abs(r.cssText, base))); }
      else if (r.type === 4) { const inner = []; walk(r.cssRules, base, (x) => (inner.push(x), null)); if (inner.length) out.css.push(wrap(`@media ${r.media.mediaText}{${inner.join("\n")}}`)); }
      else if (r.type === 12) { const inner = []; walk(r.cssRules, base, (x) => (inner.push(x), null)); if (inner.length) out.css.push(wrap(`@supports ${r.conditionText}{${inner.join("\n")}}`)); }
      else if (r.type === 7) out.keyframes[r.name] = abs(r.cssText, base);
      else if (r.type === 5) out.fonts.push(abs(r.cssText, base));
    }
  };
  for (const s of document.styleSheets) { try { walk(s.cssRules, s.href || location.href, (x) => x); } catch (e) {} }
  out.css = out.css.filter(Boolean);
  const bs = getComputedStyle(document.body);
  out.body = { fontFamily: bs.fontFamily, fontSize: bs.fontSize, lineHeight: bs.lineHeight, color: bs.color, letterSpacing: bs.letterSpacing, textAlign: bs.textAlign };
  const vars = new Set((out.css.join("").match(/var\(--[A-Za-z0-9_-]+/g) || []).map((v) => v.slice(4)));
  const rs = getComputedStyle(document.documentElement);
  out.vars = [...vars].map((v) => `${v}:${rs.getPropertyValue(v).trim()}`).filter((x) => !x.endsWith(":"));
  out.navH = nav.getBoundingClientRect().height;
  const clean = (el) => { const c = el.cloneNode(true); [c, ...c.querySelectorAll("*")].forEach((e) => { if (!e.matches("img")) e.removeAttribute("style"); }); return c.outerHTML; };
  out.nav = clean(nav); out.first = clean(first);
  return out;
};
const r = await send("Runtime.evaluate", { expression: `(${fn})()`, returnByValue: true });
const o = r.result.value;
if (!o) { console.log(JSON.stringify(r).slice(0, 1000)); process.exit(1); }
// scope every selector under .ohp-root
const scope = (rule) => rule.replace(/(^|})\s*([^@{}][^{}]*)\{/g, (m, b, sel) => {
  const parts = []; let depth = 0, cur = "";
  for (const ch of sel) { if (ch === "(") depth++; if (ch === ")") depth--; if (ch === "," && !depth) { parts.push(cur); cur = ""; } else cur += ch; }
  parts.push(cur);
  return b + parts.map((s) => { s = s.trim(); if (/^(from|to|\d+%)$/.test(s)) return s; return /^(html|body|:root)\b/.test(s) ? s.replace(/^(html|body|:root)/, ".ohp-root") : `.ohp-root ${s}`; }).join(",") + "{";
});
const used = new Set((o.css.join(" ").match(/animation(?:-name)?:[^;}]+/g) || []).join(" ").match(/[A-Za-z_][\w-]*/g) || []);
const kf = Object.entries(o.keyframes).filter(([n]) => used.has(n)).map(([, v]) => v);
const fams = (o.css.join(" ").match(/font-family:[^;}]+/g) || []).join(" ");
const fonts = o.fonts.filter((f) => { const m = f.match(/font-family:\s*["']?([^;"']+)/); return m && fams.includes(m[1]); });
const b = o.body;
const css = [
  `/* /hp-new/ first screen, captured ${new Date().toISOString().slice(0, 10)} from the running page — every rule that applies, scoped under .ohp-root. Regenerate, don't hand-edit. */`,
  ...fonts,
  `.ohp-root{${o.vars.join(";")};font-family:${b.fontFamily};font-size:${b.fontSize};line-height:${b.lineHeight};color:${b.color};text-align:${b.textAlign};direction:rtl}`,
  ...o.css.map(scope),
  ...kf,
].join("\n");
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, "first-screen.css"), css);
fs.writeFileSync(path.join(out, "first-screen.html"), `<div class="ohp-root">\n${o.nav}\n${o.first}\n</div>\n`);
console.log("rules", o.css.length, "keyframes", kf.length, "fonts", fonts.length, "vars", o.vars.length, "navH", o.navH, "css bytes", css.length);
ws.close(); c.kill(); process.exit(0);
