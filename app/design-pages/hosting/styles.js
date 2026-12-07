// HS_CSS: the hosting page's own sections (domain search, the old-page feature grid). Scoped under main.hs.
export const HS_CSS = `
.hs .hs-search { display: flex; gap: 8px; max-width: 720px; min-height: 68px; margin: 36px auto 0; background: var(--eds-surface); border-radius: 999px; overflow: hidden; box-shadow: var(--eds-raise); }
.hs .hs-search input { flex: 1; min-width: 0; border: 0; background: transparent; padding: 0 22px; font: inherit; font-size: 17px; color: var(--eds-heading); outline: none; }
.hs .hs-search input::placeholder { color: var(--eds-disabled); }
.hs .hs-search:focus-within { box-shadow: var(--eds-raise), 0 0 0 2px var(--eds-navy); }
.hs .hs-search .eds-btn { flex: none; align-self: stretch; margin: 0; padding-inline: 40px; border-radius: 0; font-size: 17px; }
.hs .hs-search .eds-btn:active { transform: none; }
.hs .hs-search .eds-btn:focus-visible { outline-offset: -5px; }
.hs .hs-domain .kit-chips { margin-top: 18px; }
.hs .hs-three .hub-rows { display: grid; grid-template-columns: repeat(3, 1fr); column-gap: 40px; margin-top: 44px; }
.hs .hs-three .hub-rows > li, .hs .hs-three .hub-rows > li + li { border-top: 1px solid rgba(15,23,42,.08); }

/* the old hosting page's feature grid, on the design system: white panel, hairlines, bar grows on hover */
.hs .hs-fgrid { list-style: none; display: grid; grid-template-columns: repeat(4, 1fr); margin: 40px 0 0; padding: 0; background: var(--eds-surface); border-radius: 16px; box-shadow: var(--eds-raise-light); overflow: hidden; }
.hs .hs-fgrid > li { position: relative; padding: 30px 26px; display: grid; gap: 8px; align-content: start; border-inline-start: 1px solid rgba(15,23,42,.08); border-top: 1px solid rgba(15,23,42,.08); transition: background .25s var(--eds-ease); }
.hs .hs-fgrid > li:nth-child(-n+4) { border-top: 0; }
.hs .hs-fgrid > li:nth-child(4n+1) { border-inline-start: 0; }
.hs .hs-fgrid > li::before { content: ""; position: absolute; top: 0; inset-inline-start: 0; width: 3px; height: 0; background: var(--eds-navy); transition: height .3s var(--eds-ease); }
.hs .hs-fgrid > li:not(.hs-fit):hover { background: rgba(10,31,68,.03); }
.hs .hs-fgrid > li:not(.hs-fit):hover::before { height: 100%; }
.hs .hs-fgrid i.bx { font-size: 30px; color: var(--eds-navy); margin-bottom: 8px; transition: transform .3s var(--eds-ease); }
.hs .hs-fgrid > li:hover i.bx { transform: scale(1.1); }
.hs .hs-fgrid .eds-h3 { margin: 0; font-size: 18px; }
.hs .hs-fgrid .eds-p { margin: 0; font-size: 15px; }
.hs .hs-fgrid .hs-fit { display: flex; flex-wrap: wrap; gap: 8px; align-content: center; background: #F7F7F7; }
.hs .hs-fgrid .hs-fit .kit-chips-label { width: 100%; }
.hs .hs-fgrid .hs-fit .kit-chip { box-shadow: none; border: 1px solid rgba(15,23,42,.1); }
.hs .hs-fgrid > li.seo-rv:not(.seo-in) { opacity: 0; transform: translateY(14px); }
.hs .hs-fgrid > li.seo-rv { transition: opacity .5s var(--eds-ease), transform .5s var(--eds-ease), background .25s var(--eds-ease); }
.hs .hs-transfer .kit-move { margin: 8px auto 44px; }

@media (prefers-reduced-motion: reduce) {
  .hs .hs-fgrid > li, .hs .hs-fgrid > li::before, .hs .hs-fgrid i.bx { transition: none; }
}
@media (max-width: 991px) {
  .hs .hs-fgrid { grid-template-columns: 1fr 1fr; }
  .hs .hs-fgrid > li { border-inline-start: 0; border-top: 1px solid rgba(15,23,42,.08); }
  .hs .hs-fgrid > li:nth-child(2n) { border-inline-start: 1px solid rgba(15,23,42,.08); }
  .hs .hs-fgrid > li:nth-child(-n+2) { border-top: 0; }
  .hs .hs-three .hub-rows { grid-template-columns: 1fr; }
}
@media (max-width: 575px) {
  .hs .hs-fgrid { grid-template-columns: 1fr; }
  .hs .hs-fgrid > li:nth-child(2n) { border-inline-start: 0; }
  .hs .hs-fgrid > li:nth-child(2) { border-top: 1px solid rgba(15,23,42,.08); }
  .hs .hs-search { border-radius: 16px; flex-direction: column; }
  .hs .hs-search input { padding: 18px 16px; }
  .hs .hs-search .eds-btn { min-height: 52px; }
}
`;
