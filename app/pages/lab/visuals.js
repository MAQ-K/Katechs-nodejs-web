import React from "react";
import Head from "next/head";
import { labGuard } from "../../utils/labData";

// The visuals plan, page by page (dev only): /lab/visuals/. It reads docs/visuals/NEEDED.md on every load,
// so edit that file, never this page, when the plan changes.

// [name shown, lab route, heading in NEEDED.md, row id of its title image]
const PAGES = [
  ["Homepage", "homepage-original", "Homepage"],
  ["Web services", "hub", "Web services hub", "B3"],
  ["Custom website", "custom-website", "Custom website", "B4"],
  ["WordPress", "wordpress", "WordPress", "B5"],
  ["Online store", "online-store", "Custom online store", "B6"],
  ["Salla store", "salla-store", "Salla store", "B7"],
  ["Email", "emails-new", "New email page", "B2"],
  ["SEO", "seo", "SEO", "B9"],
  ["Hosting", "hosting", "Hosting", "B1"],
  ["App development", "app-development", "App development", "B8"],
  ["Digital marketing", "digital-marketing", "Digital marketing", "B10"],
  ["About us", "about-us", null, "C2"],
  ["Contact", "contact", null, "C2"],
  ["Privacy and terms", "privacy-policy", null, "C2"],
  ["Jobs", "jobs", null, "C2"],
];

const typeOf = (kind) => {
  if (/^keep drawn/i.test(kind)) return "Drawing";
  if (/^video/i.test(kind)) return "Video";
  if (/logos/i.test(kind)) return "Logos";
  if (/real numbers/i.test(kind)) return "Rating";
  if (/mockup/i.test(kind)) return "Mockup";
  if (/screen|campaign/i.test(kind)) return "Screenshot";
  if (/^photo/i.test(kind)) return "Photo";
  return "Image";
};

// "## Heading" blocks, each with rows: # | Section | Must express | Now | Kind | Status
function parse(md) {
  const blocks = {};
  md.split(/^## /m).slice(1).forEach((block) => {
    const [head, ...lines] = block.split(/\r?\n/);
    blocks[head.split(" — ")[0].trim()] = lines
      .filter((l) => /^\|\s*[A-Z]+\d+\s*\|/.test(l))
      .map((l) => {
        const [id, section, show, now, kind, status] = l.split("|").slice(1, -1).map((c) => c.trim());
        return { id, section, show, now, kind, status };
      });
  });
  const titles = blocks["Breadcrumb images"] || [];
  const company = blocks["Company pages"] || [];

  return PAGES.map(([name, route, heading, titleId]) => {
    const rows = [];
    const title = (titleId === "C2" ? company : titles).find((r) => r.id === titleId);
    if (title) rows.push({ ...title, section: "Behind the page title", kind: "Wide image" });
    if (route === "about-us") rows.push(...company.filter((r) => r.id === "C1").map((r) => ({ ...r, section: "من نحن" })));
    rows.push(...(blocks[heading] || []));
    return {
      name,
      route,
      items: rows
        .filter((r) => !r.status.startsWith("placed"))
        .map((r) => ({
          id: r.id,
          section: r.section,
          show: r.show,
          type: typeOf(r.kind),
          optional: /keep drawn\?|optional/.test(r.status),
        })),
    };
  });
}

export default function VisualsPlan({ pages }) {
  return (
    <div className="vp" dir="ltr">
      <Head>
        <title>Visuals plan</title>
        <meta name="robots" content="noindex,nofollow" />
      </Head>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      <nav aria-label="Pages">
        {pages.map((p) => (
          <a key={p.route} href={"#" + p.route}>
            {p.name} <span>{p.items.length}</span>
          </a>
        ))}
      </nav>

      <main>
        <h1>What each page needs</h1>
        {pages.map((p) => (
          <section key={p.route} id={p.route}>
            <header>
              <h2>{p.name}</h2>
              <a href={"/lab/pages/" + p.route + "/"} target="_blank" rel="noreferrer">Open page ↗</a>
            </header>
            <ul>
              {p.items.map((i) => (
                <li key={i.id} className={i.optional ? "opt" : ""}>
                  <em>{i.type}</em>
                  <div>
                    <bdi>{i.section}</bdi>
                    <p>{i.show}</p>
                  </div>
                  {i.optional && <small>optional</small>}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </main>
    </div>
  );
}

const CSS = `
html { scroll-behavior: auto; }
body { background: #0a0e1a !important; }
.floatwhats, .scroll-to-top { display: none !important; }
.vp { display: grid; grid-template-columns: 220px minmax(0, 1fr); gap: 32px; max-width: 1040px; margin: 0 auto; padding: 32px 20px 80px; color: #e8ecf6; text-align: left; font-size: 15px; }
.vp nav { position: sticky; top: 16px; align-self: start; max-height: calc(100vh - 32px); overflow: auto; display: flex; flex-direction: column; }
.vp nav a { display: flex; justify-content: space-between; gap: 8px; padding: 8px 10px; border-radius: 8px; color: #b7c0d8; }
.vp nav a:hover { background: #141a2c; color: #fff; }
.vp nav span { color: #8b96b3; }
.vp h1 { color: #fff; font-size: 28px; font-weight: 700; margin: 0 0 24px; }
.vp section { background: #141a2c; border-radius: 14px; padding: 18px 20px 6px; margin-bottom: 18px; scroll-margin-top: 16px; }
.vp header { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; }
.vp h2 { color: #fff; font-size: 20px; font-weight: 700; margin: 0 0 8px; }
.vp header a { color: #1fd3f9; font-size: 14px; }
.vp ul { list-style: none; margin: 0; padding: 0; }
.vp li { display: grid; grid-template-columns: 96px minmax(0, 1fr) auto; gap: 14px; border-top: 1px solid #273150; padding: 12px 0; }
.vp em { font-style: normal; font-weight: 700; font-size: 14px; color: #1fd3f9; }
.vp bdi { display: block; color: #9aa5c0; font-size: 13px; }
.vp p { color: #fff; font-size: 15px; line-height: 1.6; margin: 0; }
.vp li small { color: #8b96b3; font-size: 12px; }
.vp li.opt em, .vp li.opt p { color: #9aa5c0; }
.vp a:focus-visible { outline: 2px solid #1fd3f9; outline-offset: 2px; }
@media (max-width: 760px) {
  .vp { grid-template-columns: minmax(0, 1fr); gap: 16px; }
  .vp nav { position: static; flex-direction: row; flex-wrap: wrap; max-height: none; gap: 6px; }
  .vp nav a { background: #141a2c; min-height: 44px; align-items: center; }
  .vp li { grid-template-columns: minmax(0, 1fr); gap: 2px; }
}
`;

export async function getServerSideProps() {
  if (labGuard()) return { notFound: true };
  const fs = require("fs");
  const path = require("path");
  const md = fs.readFileSync(path.join(process.cwd(), "..", "docs", "visuals", "NEEDED.md"), "utf8");
  return { props: { pages: parse(md) } };
}
