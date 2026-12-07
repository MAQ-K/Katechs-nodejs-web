// Builds, from data.js: (1) the content source page per service (content/<folder>/<file>) with title, meta,
// canonical and JSON-LD; (2) the wireframe proposal per service (new-design-system/wireframes/<key>/02-proposal.html).
// Usage: node gen.js <repoRoot>
const fs = require("fs");
const path = require("path");
const pages = require("./data");
const ROOT = process.argv[2];
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const plain = (s) => s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1");
const richA = (s) => esc(s).replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
const richU = (s) => esc(s).replace(/\[([^\]]+)\]\(([^)]+)\)/g, "<u>$1</u>");

/* ---------------- 1. content source page ---------------- */
function jsonLd(p) {
  const base = p.url;
  const graph = [
    { "@type": "Service", "@id": base + "#service", name: p.service.name, serviceType: p.service.type, url: base,
      provider: { "@id": "https://katechs.com/#organization" },
      areaServed: [{ "@type": "Country", name: "مصر" }, { "@type": "Country", name: "المملكة العربية السعودية" }, { "@type": "Place", name: "دول الخليج" }],
      ...(p.service.offers.length ? { offers: p.service.offers.map(([n, pr, d]) => ({ "@type": "Offer", name: n, description: d, price: pr, priceCurrency: "EGP", availability: "https://schema.org/InStock" })) } : {}) },
    { "@type": "WebPage", "@id": base + "#webpage", url: base, name: p.title, inLanguage: "ar", about: { "@id": base + "#service" },
      breadcrumb: { "@id": base + "#breadcrumb" }, dateModified: "[YYYY-MM-DD]" },
    { "@type": "BreadcrumbList", "@id": base + "#breadcrumb", itemListElement: p.crumb.map((n, i) => ({ "@type": "ListItem", position: i + 1, name: n, item: i ? base : "https://katechs.com/" })) },
    { "@type": "FAQPage", "@id": base + "#faq", mainEntity: p.faq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: plain(f.a) } })) },
  ];
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }, null, 1);
}

function contentSection(s) {
  const o = [`<section id="${s.id}">`, `<span class="eyebrow">${esc(s.eyebrow)}</span>`, `<h2>${esc(s.title)}</h2>`];
  if (s.lead) o.push(`<p class="lead">${richA(s.lead)}</p>`);
  if (s.search) o.push(`<form class="domain-search"><input placeholder="${esc(s.search.placeholder)}" aria-label="${esc(s.search.placeholder)}"><p class="ph">${esc(s.search.placeholder)}</p><button type="button">${esc(s.search.btn)}</button></form>`);
  if (s.kind === "paths") {
    o.push('<div class="paths">');
    s.options.forEach((op) => {
      o.push(`<article><h3>${esc(op.name)}</h3>${op.tag ? `<p class="tag">${esc(op.tag)}</p>` : ""}<p class="fit"><small>${esc(s.fitLabel)}</small> ${esc(op.fit)}</p><dl>`);
      op.facts.forEach((f, i) => o.push(`<dt>${esc(s.labels[i])}</dt><dd>${esc(f)}</dd>`));
      o.push("</dl></article>");
    });
    o.push("</div>");
  }
  if (s.kind === "packages") {
    o.push('<div class="plans">');
    s.plans.forEach((pl) => {
      o.push(`<article>${pl.badge ? `<p class="badge">${esc(pl.badge)}</p>` : ""}<h3>${esc(pl.name)}</h3><p>${esc(pl.sum)}</p>`);
      o.push(pl.price ? `<p class="price"><b>${esc(pl.price)}</b> <span>${esc(pl.cur)}</span> <span>${esc(pl.per)}</span></p>${pl.sub ? `<p class="small">${esc(pl.sub)}</p>` : ""}` : `<p class="price">${esc(pl.priceText)}</p>`);
      o.push("<ul>" + pl.features.map((f) => `<li>${esc(f)}</li>`).join("") + `</ul><a class="btn" href="${pl.btn[1]}">${esc(pl.btn[0])}</a></article>`);
    });
    o.push("</div>");
  }
  if (s.kind === "work") o.push('<div class="work">' + s.cards.map((c) => `<article><p class="img">${esc(c.img)}</p><h3>${esc(c.name)}</h3><p>${esc(c.meta)}</p></article>`).join("") + "</div>");
  if (s.kind === "why") {
    s.paras.forEach((t) => o.push(`<p>${richA(t)}</p>`));
    if (s.points) o.push("<ul class=\"points\">" + s.points.map((it) => `<li><h3>${esc(it.t)}</h3><p>${richA(it.d)}</p></li>`).join("") + "</ul>");
    const r = s.rating;
    o.push(`<aside class="rating"><p>${esc(r.label)}</p><p class="big">${esc(r.value)}</p><p>${esc(r.from)}</p><a href="[رابط ملف جوجل]">${esc(r.btn)}</a></aside>`);
  }
  if (s.items) o.push(`<ol class="${s.kind === "process" ? "steps" : "items"}">` + s.items.map((it) => `<li><h3>${esc(it.t)}</h3><p>${richA(it.d)}</p></li>`).join("") + "</ol>");
  if (s.chips) o.push(`<p class="chips">${esc(s.chipsLabel)}</p><ul class="chips">` + s.chips.map((c) => `<li>${esc(c)}</li>`).join("") + "</ul>");
  if (s.note) o.push(`<p class="note">${richA(s.note)}</p>`);
  o.push("</section>");
  return o.join("\n");
}

function contentPage(p) {
  const f = p.faq, q = p.quote;
  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.desc)}">
<link rel="canonical" href="${p.url}">
<meta property="og:type" content="website">
<meta property="og:locale" content="ar_EG">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.desc)}">
<meta property="og:url" content="${p.url}">
<meta property="og:image" content="https://katechs.com/[صورة المشاركة 1200x630].jpg">
<script type="application/ld+json">
${jsonLd(p)}
</script>
<!-- Manager draft, 2026-12-07. Plain content page: text, order and headings only, no design.
     SEO notes (keywords, where they sit, facts to confirm): SEO-NOTES.md beside this file. -->
<style>
body{font-family:Tahoma,sans-serif;max-width:860px;margin:0 auto;padding:24px;line-height:1.8;color:#222;background:#fafafa}
section{padding:28px 0;border-top:1px solid #ddd} .eyebrow{font-size:13px;font-weight:700;color:#777}
h1 span{display:block;font-size:.6em;color:#555} .lead{color:#444} .note{background:#f0f0f0;padding:8px 12px}
.plans,.paths,.work{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px}
article,aside{background:#fff;padding:16px;border:1px solid #e3e3e3} .price b{font-size:28px} .badge{color:#b8860b;font-weight:700}
ul.chips{display:flex;gap:8px;list-style:none;padding:0} ul.chips li{background:#fff;border:1px solid #ddd;padding:2px 10px}
.domain-search .ph{display:none} details{border-bottom:1px solid #ddd;padding:8px 0} summary{font-weight:700;cursor:pointer}
label{display:block;margin:6px 0}
</style>
</head>
<body>
<header>
<nav class="crumb" aria-label="مسار التنقل">${p.crumb.map((c, i) => (i ? " ‹ " : "") + `<span>${esc(c)}</span>`).join("")}</nav>
</header>
<main>
<section id="hero">
<h1>${esc(p.h1[0])} <span>${esc(p.h1[1])}</span></h1>
<p class="lead">${esc(p.lead)}</p>
<p class="ctas">${p.ctas.map(([t, h]) => `<a class="btn" href="${h}">${esc(t)}</a>`).join(" ")}</p>
<ul class="trust">${p.trust.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
</section>
${p.sections.map(contentSection).join("\n")}
<section id="faq">
<span class="eyebrow">${esc(f.eyebrow)}</span>
<h2>${esc(f.title)}</h2>
<p class="small">${esc(f.updated)}</p>
${f.items.map((it) => `<details><summary>${esc(it.q)}</summary><p>${richA(it.a)}</p></details>`).join("\n")}
</section>
<section id="quote">
<h2>${esc(q.title)}</h2>
<p>${esc(q.text)}</p>
<a class="btn" href="[رابط واتساب]">${esc(q.wa)}</a>
<form>
${q.fields.map((l, i) => i === 3 ? `<label>${esc(l)}<select>${q.options.map((op) => `<option>${esc(op)}</option>`).join("")}</select></label>` : `<label>${esc(l)}<input></label>`).join("\n")}
<button type="button">${esc(q.submit)}</button>
</form>
</section>
</main>
<footer></footer>
</body>
</html>
`;
}

/* ---------------- 2. wireframe proposal ---------------- */
const salla = fs.readFileSync(path.join(ROOT, "new-design-system/wireframes/salla-store/02-proposal.html"), "utf8");
const BASE_CSS = salla.slice(salla.indexOf("<style>") + 7, salla.indexOf("</style>"));
const EXTRA_CSS = `
  /* ---------- shared by the 3 pages below (app, marketing, hosting) ---------- */
  .chips{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:22px}.chips .chip{background:#fff;border-radius:8px;padding:6px 14px;font-weight:700;font-size:14px}
  .chips .clabel{font-weight:700;color:var(--ink2);font-size:14px}
  .ltiles{display:grid;grid-template-columns:1fr 1fr;gap:14px}.ltiles > div{border:1px solid #cfcfcf;border-radius:12px;padding:18px 20px}
  .ltiles b{display:block;font-size:17px;margin-bottom:2px}
  .rows.two{display:grid;grid-template-columns:1fr 1fr;gap:0 48px}.rows.two li:nth-child(2){border:0}
  .lbl{font:600 11px Segoe UI,Arial;color:#777;direction:ltr;display:block;text-align:center;margin-top:6px} body.no-ann .lbl{display:none}
  .navy .lbl{color:#bbb} .navy .eyebrow{color:#bdbdbd}
  .tl.five{grid-template-columns:repeat(5,1fr)} .tl.three{grid-template-columns:repeat(3,1fr)}
  .tl p{font-size:15px}
  .pkg .unit{font-size:15px;color:var(--ink2);font-weight:700}
  .wk{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:36px}
  .points{list-style:none;margin-top:18px} .points li{padding:10px 0;border-top:1px solid var(--line)} .points b{display:block}
  .opts{grid-column:1/-1;font-size:12px;color:var(--ink3)}
  .qrow{background:#fff;border-radius:16px;padding:18px 24px;margin-bottom:12px;border:0;box-shadow:0 1px 2px rgba(0,0,0,.06),0 2px 6px rgba(0,0,0,.04)}
  .fgrid{display:grid;grid-template-columns:repeat(4,1fr);background:#fff;border-radius:16px;margin-top:36px;overflow:hidden}
  .fgrid > div{padding:28px 24px;border-inline-start:1px solid var(--line);border-top:1px solid var(--line);display:grid;gap:6px;align-content:start}
  .fgrid > div:nth-child(-n+4){border-top:0} .fgrid > div:nth-child(4n+1){border-inline-start:0}
  .fgrid .ico,.pcards .ico{width:30px;height:30px;border-radius:6px;border:2px solid #888}
  .darkband{background:#0b0b0b;color:#fff} .darkband h2{color:#fff} .darkband .lead,.darkband .small{color:#bbb} .darkband .eyebrow{color:#bbb}
  .pband{display:grid;grid-template-columns:1fr 1fr 1fr;gap:32px;align-items:center}
  .pband .phones{display:flex;gap:10px;justify-content:center}.pband .phones .ph{width:130px;height:260px;border-radius:22px;background:#3a3a3a}
  .pcards{display:grid;gap:12px}.pcards > div{display:grid;grid-template-columns:42px 1fr;gap:12px;align-items:center;padding:14px;border-radius:14px;border:1px solid rgba(255,255,255,.15)}
  .pcards .ico{border-color:#bbb} .pcards b{display:block}
  /* hosting */
  .dsearch{display:flex;gap:8px;background:#fff;border-radius:999px;padding:8px;max-width:760px;margin:34px auto 0;box-shadow:0 10px 30px rgba(0,0,0,.08)}
  .dsearch .in{flex:1;display:flex;align-items:center;padding:0 22px;color:var(--ink3);font-size:17px}
  .dsearch .live{display:none}
  .browser{width:100%;max-width:440px;justify-self:center;padding:12px;gap:9px}
  .browser .bar3{display:flex;gap:5px}.browser .bar3 i{width:9px;height:9px;border-radius:50%;background:#cfcfcf}
  .browser .load{height:4px;background:#e2e2e2;border-radius:2px}.browser .load b{display:block;width:28%;height:100%;background:#7a7a7a}
  .browser .fade{opacity:.35;display:grid;gap:7px}
  .spin{width:46px;height:46px;border-radius:50%;border:4px solid #ddd;border-top-color:#555;margin:6px auto}
  .accts{display:grid;grid-template-columns:repeat(5,15px);gap:5px;height:96px;align-content:end}.accts i{height:15px;border-radius:3px;background:#d0d0d0}.accts i:first-child{background:#6f6f6f}
  .srv{width:96px;display:grid;gap:5px;padding:8px;background:#fff;border-radius:8px;box-shadow:0 8px 22px rgba(0,0,0,.07);margin-top:6px}
  .srv i{height:16px;border-radius:3px;background:#e6e6e6;position:relative}.srv i::after{content:"";position:absolute;left:6px;top:5px;width:6px;height:6px;border-radius:50%;background:#7a7a7a}
  .move{display:grid;grid-template-columns:170px 1fr 170px;align-items:center;gap:26px;max-width:780px;margin:40px auto 0}
  .move .srv{width:100%;margin:0}.move .old{opacity:.55}
  .move .lane{position:relative;border-top:2px dashed rgba(255,255,255,.45)}
  .move .tok{position:absolute;top:-14px;right:8%;width:28px;height:28px;border-radius:7px;background:#fff}
  .move .site{grid-column:1/-1;justify-self:center;display:flex;align-items:center;gap:10px;background:#fff;border-radius:999px;padding:8px 16px}
  .move .site i{width:10px;height:10px;border-radius:50%;background:#555}.move .site s{display:block;width:120px;height:8px;border-radius:4px;background:#ddd}
  .checkcard{max-width:420px;justify-self:center;width:100%;padding:18px;gap:12px}
  .checkcard .ck{display:grid;grid-template-columns:22px 1fr;gap:10px;align-items:center}.checkcard .ck b{width:22px;height:22px;border-radius:6px;border:2px solid #9a9a9a}
  .checkcard .ck.on b{background:#555;border-color:#555}
  /* marketing */
  .funnel{display:grid;gap:10px;justify-items:center;width:100%;max-width:440px;justify-self:center}
  .funnel i{display:block;height:50px;border-radius:8px;background:#d6d6d6}.funnel i:nth-child(1){width:100%}.funnel i:nth-child(2){width:78%}.funnel i:nth-child(3){width:56%}.funnel i:nth-child(4){width:34%;background:#6f6f6f}
  .post .b{height:110px !important}
  .cm{display:grid;grid-template-columns:22px 1fr;gap:8px;align-items:center}.cm b{width:22px;height:22px;border-radius:50%;background:#d6d6d6}
  .cm.reply{margin-inline-start:28px;padding:6px;border-radius:8px;outline:2px solid #888;background:#fff}
  .report{width:100%;max-width:460px;justify-self:center;padding:18px;gap:12px}
  .bars{display:flex;align-items:flex-end;gap:12px;height:130px;border-bottom:1px solid #ddd}.bars i{flex:1;border-radius:4px 4px 0 0;background:#cfcfcf}
  .bars i:nth-child(1){height:70%}.bars i:nth-child(2){height:45%}.bars i:nth-child(3){height:85%;background:#7a7a7a}.bars i:nth-child(4){height:30%}
  .report svg{width:100%;height:46px}.report .next{height:30px !important;border:1.5px dashed #bdbdbd;background:transparent !important;border-radius:6px !important}
  .chan{display:flex;gap:6px;align-items:flex-end;height:96px}.chan i{width:30px;height:30px;border-radius:8px;background:#d6d6d6}.chan i.on{background:#6f6f6f}.chan .doc{width:56px;height:74px}
  /* app */
  .phn{width:96px;height:170px;border-radius:18px;padding:12px 9px;gap:6px}
  .phn.dashed{box-shadow:none;border:1.5px dashed #bdbdbd;background:transparent}.phn.dashed i{background:transparent;border:1.5px dashed #c8c8c8}
  .path .pdraw{display:flex;justify-content:center}
  .plat3 .vis{height:190px;display:flex;align-items:center;justify-content:center;gap:12px;margin-bottom:18px}
  .plat3 .code1{width:44px;height:30px;border-radius:6px;background:#3a3a3a}
  .morph{position:relative;width:230px;height:420px;justify-self:center}
  .morph .phn{position:absolute;inset:0;width:100%;height:100%;border-radius:30px;padding:18px 14px;gap:10px}
  .morph .phn.top{clip-path:inset(0 0 48% 0)}
  .morph .phn i.b{height:90px}
  .eq{display:flex;align-items:center;justify-content:center;gap:12px;margin-top:34px;flex-wrap:wrap}.eq i{display:block;width:84px;height:54px;border-radius:10px;background:#fff;box-shadow:0 6px 16px rgba(0,0,0,.06)}
  .eq i.res{background:#6f6f6f;width:110px}.eq em{font-style:normal;font-weight:700;font-size:22px;color:var(--ink3)}
  .apps{display:flex;gap:8px;align-items:flex-end;height:96px}.apps .phn{width:52px;height:92px;border-radius:10px;padding:6px;gap:4px}
  .apps .dash2{width:96px;height:64px;padding:6px;gap:4px;border-radius:8px}
  @media (max-width:900px){body{overflow-x:hidden}.fgrid,.pband{grid-template-columns:1fr !important}.fgrid > div{border-inline-start:0 !important;border-top:1px solid var(--line) !important}.split,.pkgs,.path,.facts,.tl,.form,.cta.qt,.move{grid-template-columns:1fr !important}.split{gap:32px}.side-title{position:static}.pkg.best{transform:none}.ring .ph{width:150px}.ring .s1,.ring .s5{display:none}.cta{padding:28px}.band h1{font-size:30px}.subnav ul{flex-wrap:nowrap;overflow-x:auto;justify-content:flex-start}.subnav li{white-space:nowrap}.path .pdraw{justify-content:flex-start}.dsearch{border-radius:16px;flex-direction:column}.morph{width:200px;height:360px}.rows.two,.ltiles,.wk,.move{grid-template-columns:1fr}.tl.five,.tl.three{grid-template-columns:1fr}}
`;

const wfHead = (s, center) => `<div class="${center ? "center" : ""}"><span class="eyebrow">${esc(s.eyebrow)}</span><h2>${esc(s.title)}</h2>${s.lead ? `<p class="lead">${richU(s.lead)}</p>` : ""}</div>`;
const rows = (items, two) => `<ol class="rows${two ? " two" : ""}">` + items.map((it, i) => `<li><span class="n">${i + 1}</span><div><b>${esc(it.t)}</b><span class="muted">${richU(it.d)}</span></div></li>`).join("") + "</ol>";
const ltiles = (items) => '<div class="ltiles">' + items.map((it) => `<div><b>${esc(it.t)}</b><span class="muted">${richU(it.d)}</span></div>`).join("") + "</div>";
const chips = (s) => s.chips ? `<div class="chips"><span class="clabel">${esc(s.chipsLabel)}</span>${s.chips.map((c) => `<span class="chip">${esc(c)}</span>`).join("")}</div>` : "";
const note = (s) => s.note ? `<p class="note-line">${richU(s.note)}</p>` : "";
const ann = (n, title, text) => `<div class="ann"><b>S${n} · ${title}</b>${text}</div>`;
const patTag = (t) => `<span class="pat-tag">pattern: ${t}</span>`;
const sk = (inner, cls = "") => `<span class="sk ${cls}">${inner}</span>`;
const bars = (n) => Array.from({ length: n }, (_, i) => `<i${i % 3 === 2 ? ' class="s"' : ""}></i>`).join("");

function plansHtml(s, n) {
  const draw = {
    site: `<div class="size">${sk('<i class="d"></i><i class="b"></i><i></i><i class="s"></i>')}</div>`,
    accounts: `<div class="accts">${"<i></i>".repeat(25)}</div>`,
    server: `<div class="srv"><i></i><i></i><i></i><i></i></div>`,
    one: `<div class="chan"><i class="on"></i><i></i></div>`,
    multi: `<div class="chan"><i class="on"></i><i class="on"></i><i class="on"></i><i></i></div>`,
    corp: n === "app"
      ? `<div class="apps">${sk('<i class="d"></i><i class="b"></i><i></i>', "phn")}${sk('<i class="d"></i><i></i><i class="s"></i><i></i>', "dash2")}</div>`
      : `<div class="chan"><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i>${sk('<i class="d"></i><i></i><i class="s"></i>', "doc")}</div>`,
    two: `<div class="apps">${sk('<i class="d"></i><i class="b"></i><i></i>', "phn")}${sk('<i class="d"></i><i class="b"></i><i></i>', "phn")}</div>`,
  };
  if (n === "app") draw.one = `<div class="apps">${sk('<i class="d"></i><i class="b"></i><i></i>', "phn")}</div>`;
  return `<div class="pkgs">` + s.plans.map((pl) => `<div class="pkg${pl.badge ? " best" : ""}">${pl.badge ? `<span class="badge">${esc(pl.badge)}</span>` : ""}${draw[pl.draw]}<h3>${esc(pl.name)}</h3><span class="muted">${esc(pl.sum)}</span>` +
    (pl.price ? `<strong>${esc(pl.price)} <small>${esc(pl.cur)}</small> <span class="unit">${esc(pl.per)}</span></strong>${pl.sub ? `<span class="small">${esc(pl.sub)}</span>` : ""}` : `<span class="quote-price">${esc(pl.priceText)}</span>`) +
    `<ul class="ticks">${pl.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul><span class="btn ${pl.badge ? "pri" : "sec2"}">${esc(pl.btn[0])}</span></div>`).join("") + "</div>";
}

const tlDraw = {
  brief: sk('<i class="d"></i><i></i><i class="s"></i><i></i>', "brief"),
  wf: sk('<i class="b"></i><i></i><i class="s"></i>', "wf"),
  code: sk('<i></i><i class="s"></i><i></i><i class="xs"></i>', "code"),
  live: sk('<i class="d"></i><i class="b"></i><i class="s"></i>', "live"),
  bars: sk('<span class="bars" style="height:46px;border:0"><i></i><i></i><i></i><i></i></span>'),
  plan: sk('<i class="d"></i><i></i><i></i><i class="s"></i><i class="xs"></i>', "brief"),
  check: sk('<i class="d s"></i><i></i><i class="c"></i>'),
  srv: '<span class="srv" style="width:110px;margin:0 0 14px"><i></i><i></i><i></i></span>',
};
function timeline(s, draws, cls) {
  return `<ol class="tl ${cls}">` + s.items.map((it, i) => `<li>${draws ? tlDraw[draws[i]] : ""}<span class="dot">${i + 1}</span><b>${esc(it.t)}</b><p class="muted">${richU(it.d)}</p></li>`).join("") + "</ol>";
}

function why(s, n) {
  const r = s.rating;
  return `<section class="sec alt screen pat pat-squares">${patTag("nested squares")}<div class="wrap split">
  ${ann(n, "Why Katechs", "Text | white rating tile (same as the other service pages).")}
  <div><span class="eyebrow">${esc(s.eyebrow)}</span><h2>${esc(s.title)}</h2>${s.paras.map((t) => `<p class="lead">${richU(t)}</p>`).join("")}${s.points ? '<ul class="points">' + s.points.map((p) => `<li><b>${esc(p.t)}</b><span class="muted">${richU(p.d)}</span></li>`).join("") + "</ul>" : ""}</div>
  <div class="tile"><span class="eyebrow">${esc(r.label)}</span><strong>${esc(r.value)}</strong><p class="muted">${esc(r.from)}</p><span class="btn pri" style="margin-top:16px">${esc(r.btn)}</span></div>
</div></section>`;
}
function work(s, n, what) {
  return `<section class="sec"><div class="wrap">
  ${ann(n, "Our work", `The real-project carousel (as on the other service pages), filled with ${what}. The 3 placeholder cards below are the content file's slots. No pattern.`)}
  ${wfHead(s, true)}
  <div class="ring"><div class="ph s1"><span>مشروع</span></div><div class="ph s2"><span>مشروع</span></div><div class="ph s3"><span>مشروع (اضغط للتكبير)</span></div><div class="ph s4"><span>مشروع</span></div><div class="ph s5"><span>مشروع</span></div></div>
  <div class="wk">${s.cards.map((c) => `<div><div class="ph" style="aspect-ratio:4/3"><span>${esc(c.img)}</span></div><b>${esc(c.name)}</b><p class="small">${esc(c.meta)}</p></div>`).join("")}</div>
</div></section>`;
}
function faqQuote(p, n) {
  const f = p.faq, q = p.quote;
  return `<section class="sec"><div class="wrap">
  ${ann(n, "FAQ — the design system main FAQ (2026-12-07)", "The old app page FAQ, now the system default: heading centred above, one column of white rows (radius 16, thin shadow) that lift on hover. The same questions feed the FAQPage JSON-LD.")}
  <div class="center" style="margin-bottom:36px"><span class="eyebrow">${esc(f.eyebrow)}</span><h2>${esc(f.title)}</h2><p class="small">${esc(f.updated)}</p></div>
  <div style="max-width:820px;margin:0 auto">${f.items.map((it, i) => `<details class="faq qrow"${i ? "" : " open"}><summary>${esc(it.q)}</summary><p>${richU(it.a)}</p></details>`).join("\n    ")}</div>
</div></section>

<section style="padding:0 0 96px"><div class="wrap"><div class="cta qt" style="position:relative">
  ${ann(n + 1, "CTA (#quote)", "White tile with the short form (as on the other pages): text + WhatsApp | form. Labels = Manager draft.")}
  <div><h2>${esc(q.title)}</h2><p class="muted" style="margin:10px 0 22px">${esc(q.text)}</p><span class="btn sec2">${esc(q.wa)}</span></div>
  <div class="form">${q.fields.map((l, i) => `<span class="fld${i === 4 ? " full tall" : ""}">${esc(l)}</span>`).join("")}<span class="opts">${q.options.map(esc).join(" · ")}</span><span class="btn pri full">${esc(q.submit)}</span></div>
</div></div></section>`;
}

// page-specific sections (each page's own idea)
const SECTIONS = {
  hosting: (s, n) => ({
    get domain() { return `<section class="sec screen pat pat-grid">${patTag("grid lines")}<div class="wrap">
  ${ann(n, "Domain search — the page's first move", "Big search bar first (the top transactional keywords: حجز دومين / شراء دومين / البحث عن نطاق). Extensions as 8px chips. Then the 3 ways in, as 3 columns. Search = real WHMCS domain lookup (to wire).")}
  ${wfHead(s, true)}
  <div class="dsearch"><span class="in">${esc(s.search.placeholder)}</span><span class="btn pri">${esc(s.search.btn)}</span></div>
  ${chips(s).replace('class="chips"', 'class="chips" style="justify-content:center"')}
  <div class="grid g3" style="margin-top:44px">${s.items.map((it, i) => `<div><span class="hub-n" style="font-weight:700;color:var(--ink3)">0${i + 1}</span><h3>${esc(it.t)}</h3><p class="muted">${richU(it.d)}</p></div>`).join("")}</div>
  ${note(s)}
</div></section>`; },
    get "why-hosting"() { return `<section class="sec alt screen pat pat-dots">${patTag("dot block")}<div class="wrap split">
  ${ann(n, "Why hosting matters", "4 numbered rows | a drawn browser stuck loading: the bar crawls, the page stays faded, a spinner turns. Shows the problem, no fake numbers (the sheet's 7% stat was dropped: no source).")}
  <div>${wfHead(s)}${rows(s.items)}</div>
  ${sk(`<span class="bar3"><i></i><i></i><i></i></span><span class="load"><b></b></span><span class="spin"></span><span class="fade"><i class="d s"></i><i class="b"></i><span class="row"><i></i><i></i><i></i></span><i></i><i class="s"></i></span>`, "browser")}
</div></section>`; },
    get features() { return `<section class="sec screen"><div class="wrap">
  ${ann(n, "Features — the old 'مميزات استضافة KATECHS' section (owner)", "Same look as the live hosting page: one white panel cut into cells by thin lines, each cell = line icon + title + text. Our 7 features; the 8th cell holds the 'fits' chips. The eyebrow keeps the old title.")}
  ${wfHead(s, true)}
  <div class="fgrid">${s.items.map((it) => `<div><span class="ico"></span><b>${esc(it.t)}</b><span class="muted">${richU(it.d)}</span></div>`).join("")}<div>${chips(s)}</div></div>
</div></section>`; },
    get packages() { return `<section class="sec alt" id="packages"><div class="wrap">
  ${ann(n, "Packages", "3 plans, ج.م only. Each draws its size: one site / 25 client accounts / its own server. Middle raised (badge from the current page). Buttons → /hosting-order.")}
  ${wfHead(s, true)}${plansHtml(s, "hosting")}${note(s)}
</div></section>`; },
    get transfer() { return `<section class="sec navy pat pat-dashed screen"><div class="wrap">
  ${ann(n, "Free transfer — the page's navy section", "The page's idea: 'your site never goes down'. A token travels from the old server to ours while the site pill below stays lit the whole time. Then the 5 steps as a timeline.")}
  ${wfHead(s, true)}
  <div class="move"><span class="srv old"><i></i><i></i><i></i></span><span class="lane"><span class="tok"></span></span><span class="srv"><i></i><i></i><i></i></span><span class="site"><i></i><s></s></span></div>
  <span class="lbl">old host → Katechs · the site stays live</span>
  ${timeline(s, null, "five")}
</div></section>`; },
    get choose() { return `<section class="sec screen pat pat-grid">${patTag("grid lines")}<div class="wrap split">
  ${ann(n, "How to choose", "Holds the 'أفضل شركة استضافة مواقع' keyword as a guide, not a claim. 5 rows | a drawn checklist that ticks itself on view.")}
  <div>${wfHead(s)}${rows(s.items)}</div>
  ${sk(s.items.map((_, i) => `<span class="ck${i < 3 ? " on" : ""}"><b></b><i></i></span>`).join(""), "checkcard")}
</div></section>`; },
    get why() { return why(s, n); },
  }),
  "digital-marketing": (s, n) => ({
    get benefits() { return `<section class="sec screen pat pat-dots">${patTag("dot block")}<div class="wrap split">
  ${ann(n, "Why digital marketing", "4 numbered rows | a drawn funnel: reach → visits → messages → orders; the last bar is dark. Bars narrow in on view.")}
  <div>${wfHead(s)}${rows(s.items)}</div>
  <span class="funnel"><i></i><i></i><i></i><i></i></span>
</div></section>`; },
    get services() { return `<section class="sec alt screen pat pat-grid">${patTag("grid lines")}<div class="wrap">
  ${ann(n, "Services", "Title, then the 7 services as numbered rows in 2 columns (no cards). SEO row links out to the SEO page.")}
  ${wfHead(s)}${rows(s.items, true)}
</div></section>`; },
    get social() { return `<section class="sec screen pat pat-cross">${patTag("plus marks")}<div class="wrap split">
  ${ann(n, "Social media management", "Holds the 'إدارة صفحات السوشيال ميديا' keyword. A drawn phone: one post, comments, and our reply drops in on view. Platforms as 8px chips.")}
  ${sk(`<i class="d s"></i><span class="post"><i class="b"></i></span><i></i><i class="s"></i><span class="cm"><b></b><i></i></span><span class="cm"><b></b><i class="s"></i></span><span class="cm reply"><b></b><i></i></span>`, "mphone")}
  <div>${wfHead(s)}${rows(s.items)}${chips(s)}</div>
</div></section>`; },
    get process() { return `<section class="sec navy pat pat-dashed screen"><div class="wrap">
  ${ann(n, "How we work — the page's navy section", "The page's idea: 'a plan before an ad'. 5 steps on a timeline, each with what you get: brief, competitor bars, the written plan, the live campaign, the report.")}
  ${wfHead(s, true)}${timeline(s, ["brief", "bars", "plan", "live", "check"], "five")}
</div></section>`; },
    get reports() { return `<section class="sec alt screen pat pat-grid">${patTag("grid lines")}<div class="wrap split">
  ${ann(n, "Reports", "A drawn monthly report: spend per channel (bars), cost per lead going down (line), next month's plan (dashed row) | 3 numbered rows.")}
  ${sk(`<i class="d s"></i><span class="bars"><i></i><i></i><i></i><i></i></span><svg viewBox="0 0 200 46" preserveAspectRatio="none"><polyline points="0,8 50,14 100,22 150,30 200,38" fill="none" stroke="#555" stroke-width="2"/></svg><i class="next"></i>`, "report")}
  <div>${wfHead(s)}${rows(s.items)}</div>
</div></section>`; },
    get packages() { return `<section class="sec" id="packages"><div class="wrap">
  ${ann(n, "Packages", "3 plans, no price yet (quote). Each draws its reach: 1 channel / several / all + a report. Middle raised.")}
  ${wfHead(s, true)}${plansHtml(s, "mk")}
</div></section>`; },
    get work() { return work(s, n, "campaign results (once real cases exist)"); },
    get why() { return why(s, n); },
  }),
  "app-development": (s, n) => ({
    get custom() { return `<section class="sec screen pat pat-dots">${patTag("dot block")}<div class="wrap">
  ${ann(n, "Custom or ready-made", "The online-store 'paths' rows (owner liked them, no table): ours = raised white tile with a drawn, designed phone; ready-made = faded, a dashed template phone. 'Fits' line big, 4 small facts.")}
  ${wfHead(s, true)}
  <div class="paths">${s.options.map((op, i) => `<div class="path${i ? "" : " ours"}"><span class="pdraw">${i ? sk('<i class="d"></i><i class="b"></i><i></i><i class="s"></i>', "phn dashed") : sk('<i class="d"></i><i class="b"></i><span class="row"><i></i><i></i><i></i></span><i class="s"></i>', "phn")}</span><div><h3>${esc(op.name)}</h3>${op.tag ? `<span class="small">${esc(op.tag)}</span>` : ""}<p class="fit"><small>${esc(s.fitLabel)}</small>${esc(op.fit)}</p></div><div class="facts">${op.facts.map((f, k) => `<div><small>${esc(s.labels[k])}</small><b>${esc(f)}</b></div>`).join("")}</div></div>`).join("")}</div>
  ${note(s)}
</div></section>`; },
    get platforms() { return `<section class="sec darkband screen"><div class="wrap">
  ${ann(n, "Platforms — the old app page section (owner); the page's dark section", "Reused as it is from the live /services/app-development/ (the homepage app band): streak backdrop, the 3D phone orbit in the middle, text on the right, the 3 platforms as glass cards on the left. Our text in it. It replaces the navy section on this page.")}
  <div class="pband"><div>${wfHead(s)}<span class="btn pri" style="margin-top:18px;background:#fff;color:#000">اطلب دراسة مجانية</span></div><div class="phones"><span class="ph"></span><span class="ph"></span></div><div class="pcards">${s.items.map((it) => `<div><span class="ico"></span><span><b>${esc(it.t)}</b><span class="small">${richU(it.d)}</span></span></div>`).join("")}</div></div>
</div></section>`; },
    get services() { return `<section class="sec screen pat pat-cross">${patTag("plus marks")}<div class="wrap split">
  ${ann(n, "What we do — the page's idea", "'See it before it's built': a big phone whose screen is half dashed wireframe, half designed; on view the designed half wipes down over the wireframe. 6 numbered rows beside it.")}
  <div>${wfHead(s)}${rows(s.items, true)}</div>
  <span class="morph">${sk('<i class="d"></i><i class="b"></i><span class="row"><i></i><i></i><i></i></span><i></i><i class="s"></i><i class="b"></i>', "phn dashed")}${sk('<i class="d"></i><i class="b"></i><span class="row"><i></i><i></i><i></i></span><i></i><i class="s"></i><i class="b"></i>', "phn top")}</span>
</div></section>`; },
    get process() { return `<section class="sec screen pat pat-cross">${patTag("plus marks")}<div class="wrap">
  ${ann(n, "How we work", "4 steps on a timeline; under each, what you get: the written scope, dashed screens, code, the app live on the store. Not navy here: the platforms band is this page's dark section.")}
  ${wfHead(s, true)}${timeline(s, ["brief", "wf", "code", "live"], "")}
</div></section>`; },
    get cost() { return `<section class="sec alt screen pat pat-grid">${patTag("grid lines")}<div class="wrap">
  ${ann(n, "What an app costs", "Holds 'تكلفة انشاء تطبيق'. No prices: the 4 factors as bordered tiles, then a drawn sum: 4 blocks + … = your quote (dark block).")}
  ${wfHead(s, true)}
  <div class="grid g4" style="margin-top:36px">${s.items.map((it) => `<div style="border:1px solid #cfcfcf;border-radius:12px;padding:18px 20px"><b style="display:block;font-size:17px">${esc(it.t)}</b><span class="muted">${richU(it.d)}</span></div>`).join("")}</div>
  <div class="eq"><i></i><em>+</em><i></i><em>+</em><i></i><em>+</em><i></i><em>=</em><i class="res"></i></div>
</div></section>`; },
    get packages() { return `<section class="sec" id="packages"><div class="wrap">
  ${ann(n, "Packages", "3 plans, quote-based (no prices exist). Each draws its size: one phone / two phones / phone + dashboard. Middle raised.")}
  ${wfHead(s, true)}${plansHtml(s, "app")}
</div></section>`; },
    get work() { return work(s, n, "real app screens (phones)"); },
    get why() { return why(s, n); },
  }),
};

function wireframe(p) {
  const subnav = p.sections.map((s) => s.eyebrow).concat(p.faq.eyebrow);
  let n = 2;
  const body = p.sections.map((s) => SECTIONS[p.key](s, n++)[s.id]).join("\n\n");
  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Wireframe · ${p.key} · 02 proposal</title>
<link rel="stylesheet" href="../wf.css">
<style>${BASE_CSS}${EXTRA_CSS}</style>
</head>
<body>
<div style="position:fixed;top:80px;right:16px;z-index:50;background:#2B2B2B;color:#fff;padding:6px 12px;border-radius:6px;font:600 12px Segoe UI,Arial">02 · PROPOSAL (new content, same design as the other service pages)</div>
<header class="top"><div class="wrap">
  <span class="logo">KATECHS <small style="font-weight:400;font-size:11px">WEBSITE SOLUTIONS</small></span>
  <nav class="nav"><span>عن الشركة</span><span>دومين واستضافة</span><span>بريد إلكتروني</span><span>مواقع ويب</span><span>تطبيقات الموبايل</span><span>سيو</span><span>تسويق إلكتروني</span></nav>
  <span class="btn pri" style="min-height:40px">الدعم الفني</span>
</div></header>

<!-- S1 -->
<section class="band"><div class="wrap">
  ${ann(1, "Shared service top", "Same as the other service pages: photo band, breadcrumb, H1 (keyword first), sub, 2 buttons, 3 trust lines. Sub-nav pills below.")}
  <div class="crumb">${p.crumb.map(esc).join(" ‹ ")}</div>
  <h1>${esc(p.h1[0])}<br><span style="font-size:.62em">${esc(p.h1[1])}</span></h1>
  <p>${esc(p.lead)}</p>
  <div class="ctas"><span class="btn pri">${esc(p.ctas[0][0])}</span><span class="btn sec2">${esc(p.ctas[1][0])}</span></div>
  <div class="trust">${p.trust.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
</div></section>
<nav class="subnav"><ul>${subnav.map((l, i) => `<li${i ? "" : ' class="on"'}>${esc(l)}</li>`).join("")}</ul></nav>

${body}

${faqQuote(p, n)}

<footer><div class="wrap grid g4"><div><b style="color:#fff">KATECHS</b></div><div></div><div></div><div></div></div></footer>
<span class="wa">WA</span>
<button class="ann-toggle" onclick="document.body.classList.toggle('no-ann')">Notes on / off</button>
</body>
</html>
`;
}

for (const p of Object.values(pages)) {
  const cdir = path.join(ROOT, "content", p.folder);
  fs.mkdirSync(cdir, { recursive: true });
  fs.writeFileSync(path.join(cdir, p.file), contentPage(p));
  const wdir = path.join(ROOT, "new-design-system/wireframes", p.key);
  fs.mkdirSync(wdir, { recursive: true });
  fs.writeFileSync(path.join(wdir, "02-proposal.html"), wireframe(p));
  console.log("wrote", p.folder + "/" + p.file, "+ wireframes/" + p.key + "/02-proposal.html");
}
