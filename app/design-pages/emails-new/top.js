// The service-page TOP (owner, 2026-12-06): breadcrumb hero + sticky sub-nav. Planned as the shared top of
// every service page (email first, then SEO, web services…). Scoped under .epo.
//  1. hero a bit shorter (less padding, smaller title, tighter gaps)
//  2. a hero link to a section on the page (e.g. "اختر خطتك" → #plans) glides there like the sub-nav does
import { useHeroGlide as glide } from "../service-top";

const H = ".epo .cn-root.cn-root > .cn-hero";

export const TOP_CSS = `
${H} { padding-bottom: 64px !important; }
${H}::after { height: 44px !important; }
${H} h1 { margin-top: 18px !important; font-size: 40px !important; }
${H} p.cn-sub { margin-top: 12px !important; }
${H} .cn-ctas { margin-top: 24px !important; }
${H} .cn-trust { margin-top: 16px !important; }
@media (min-width: 992px) { ${H} { padding-top: calc(16px + 120px) !important; } }
@media (max-width: 720px) {
  ${H} { padding-bottom: 52px !important; }
  ${H} h1 { font-size: 30px !important; }
}
`;

export const useHeroGlide = (scope) => glide(scope + " .cn-hero"); // shared: ../service-top.js
