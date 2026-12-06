import { useEffect, useLayoutEffect, useState } from "react";

const useIso = typeof window === "undefined" ? useEffect : useLayoutEffect;

// Fade-up on scroll. Only elements BELOW the first screen get hidden (no flash above the fold), and
// only after JS runs, so the text is always in the HTML. --i staggers siblings. Reduced motion: off (CSS).
export function useReveal(rootSel, targets) {
  useIso(() => {
    const root = document.querySelector(rootSel);
    if (!root) return undefined;
    const els = Array.from(root.querySelectorAll(targets));
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("seo-in");
          io.unobserve(e.target);
        }),
      { rootMargin: "0px 0px -12% 0px" }
    );
    els.forEach((el) => {
      // Already on screen: show it. (Also clears a "seo-rv" left by an earlier run of this effect — a hot reload
      // or React's double effect in dev — which otherwise kept that element hidden for good.)
      if (el.getBoundingClientRect().top < window.innerHeight) {
        if (el.classList.contains("seo-rv")) el.classList.add("seo-in");
        return;
      }
      const sibs = Array.from(el.parentElement.children).filter((c) => c.matches(targets));
      el.style.setProperty("--i", Math.min(sibs.indexOf(el), 8));
      el.classList.add("seo-rv");
      io.observe(el);
    });
    return () => {
      io.disconnect();
      els.forEach((el) => el.classList.contains("seo-rv") && !el.classList.contains("seo-in") && el.classList.remove("seo-rv"));
    };
  }, [rootSel, targets]);
}

// 0..1 how far the page has been read (for the top progress bar).
export function useReadProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        setP(h > 0 ? Math.min(1, window.scrollY / h) : 0);
      });
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);
  return p;
}
