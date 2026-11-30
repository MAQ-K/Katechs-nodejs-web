import { useEffect } from "react";

// Makes the app-development phones read as 3D objects instead of flat cards (owner, 2026-11-30).
// The orbit is the ORIGINAL component (components/AppDev/AppOrbit via HpNew/AppServices), so instead of
// forking it, this adds depth layers to each phone after render:
//   .ph3-layer × DEPTH — titanium slices stacked behind the screen, 1px apart → the visible rim/thickness
//   .ph3-back          — the back panel (dark glass + camera bump), seen when a phone turns away
// Styled in ./overrides.js. The phones' keys never change, so React leaves these extra children alone.
const DEPTH = 12;

const build = () => {
  document.querySelectorAll(".hpo #app-dev .app-orbit-phone").forEach((phone) => {
    if (phone.querySelector(".ph3-back")) return;
    for (let z = 1; z <= DEPTH; z++) {
      const layer = document.createElement("span");
      layer.className = "ph3-layer";
      layer.setAttribute("aria-hidden", "true");
      layer.style.setProperty("--z", z);
      phone.appendChild(layer);
    }
    const back = document.createElement("span");
    back.className = "ph3-back";
    back.setAttribute("aria-hidden", "true");
    back.style.setProperty("--z", DEPTH + 0.5);
    back.innerHTML = '<span class="ph3-cam"></span>';
    phone.appendChild(back);
  });
};

export default function usePhones3d() {
  useEffect(() => {
    build();
    const t = setTimeout(build, 800); // the orbit can mount after first paint
    return () => clearTimeout(t);
  }, []);
}
