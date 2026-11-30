// Behaviour of the OLD homepage first screen (/hp-new/), in plain JS, for the captured markup in
// first-screen.html. Mirrors HpNew/HeroNav (transparent → solid at 75% of a screen, burger menu) and
// HpNew/HeroSlider (3 slides, 6 s autoplay, restarts on change, pauses on hover, staggered entrance).
(function () {
  var SLIDES = [ // app/data/home-new/data.js → heroSlides, word for word
    { title: "نجاحك على الإنترنت يبدأ من هنا", text: "كل ما تحتاجه لحضور رقمي قوي في مكان واحد: تصميم، استضافة، بريد، تسويق.", label: "ابدأ مشروعك الآن", href: "/website-order" },
    { title: "موقع يليق باسم عملك", text: "تصميم وتطوير مواقع بمعايير احترافية، مع أداء سريع وتجربة استخدام مدروسة.", label: "تصفّح خدمات الويب", href: "/services" },
    { title: "استضافة سريعة ودعم لا يتأخر", text: "بنية تحتية موثوقة، نسخ احتياطي تلقائي، وفريق دعم يرد عليك فعلاً.", label: "اطّلع على خطط الاستضافة", href: "/services/hosting-services" },
  ];
  var AUTOPLAY_MS = 6000;

  function init() {
    var root = document.querySelector(".ohp-root");
    if (!root) return;

    // ---- menu: transparent on the hero, solid once 75% of a screen has scrolled ----
    var nav = root.querySelector(".hp-topnav");
    var toggle = root.querySelector(".hp-topnav-toggle");
    var panel = root.querySelector(".hp-topnav-panel");
    var frame = null;
    function measure() { frame = null; nav.classList.toggle("is-solid", window.scrollY > window.innerHeight * 0.75); }
    function onScroll() { if (frame === null) frame = requestAnimationFrame(measure); }
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    if (toggle && panel) {
      toggle.addEventListener("click", function () {
        var open = !nav.classList.contains("is-open");
        nav.classList.toggle("is-open", open);
        panel.hidden = !open;
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", open ? "إغلاق القائمة" : "فتح القائمة");
      });
    }

    // ---- hero slider ----
    var hero = root.querySelector(".hp-hero");
    var text = root.querySelector(".hp-hero-text");
    var h1 = text.querySelector("h1"), p = text.querySelector(".hp-hero-lead"), a = text.querySelector(".hp-hero-actions a");
    var dots = Array.prototype.slice.call(root.querySelectorAll(".hp-hero-dots button"));
    var index = 0, paused = false, timer = null;

    function show(i) {
      index = i;
      var s = SLIDES[i];
      h1.textContent = s.title; p.textContent = s.text; a.textContent = s.label; a.setAttribute("href", s.href);
      text.classList.remove("ohp-enter"); void text.offsetWidth; text.classList.add("ohp-enter");
      dots.forEach(function (d, k) {
        var on = k === i;
        d.classList.toggle("is-active", on);
        if (on) d.setAttribute("aria-current", "true"); else d.removeAttribute("aria-current");
        var fill = d.querySelector(".hp-hero-dot-fill"); // restart the 6 s progress bar
        if (fill && on) { fill.style.animation = "none"; void fill.offsetWidth; fill.style.animation = ""; }
      });
      restart();
    }
    function restart() {
      clearInterval(timer);
      if (paused) return;
      timer = setInterval(function () { show((index + 1) % SLIDES.length); }, AUTOPLAY_MS);
    }
    dots.forEach(function (d, k) { d.addEventListener("click", function () { show(k); }); });
    hero.addEventListener("mouseenter", function () { paused = true; clearInterval(timer); });
    hero.addEventListener("mouseleave", function () { paused = false; restart(); });
    show(0);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
