// KaTechs flat theme: plan tabs, currency, plan helper, mobile section bar.
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const press = (list, on) => list.forEach((b) => b.setAttribute('aria-pressed', b === on));

  // Plan tabs + currency (email page)
  const tabs = $$('[data-tab]'), currencies = $$('[data-currency]');
  let currency = 'egp';
  tabs.forEach((b) => b.addEventListener('click', () => {
    press(tabs, b);
    $$('[data-plans]').forEach((g) => { g.hidden = g.dataset.plans !== b.dataset.tab; });
  }));
  currencies.forEach((b) => b.addEventListener('click', () => {
    press(currencies, b);
    currency = b.dataset.currency;
    $$('[data-egp]').forEach((e) => { e.textContent = e.dataset[currency]; });
    $$('[data-cur]').forEach((e) => { e.textContent = b.textContent; });
    suggest();
  }));

  // Plan helper. Order matters: the first need that is ticked decides the plan.
  const RULES = [
    ['office', 'Business Standard (Microsoft 365)', 6839],
    ['storage', 'Business Standard (Google Workspace)', 8711],
    ['video', 'Business Starter (Google Workspace)', 4199],
    ['docs', 'بريد احترافي + الإنتاجية (كاتكس)', 1559],
  ];
  const seats = $('#seats');
  function suggest() {
    if (!seats) return;
    const n = Math.max(1, parseInt(seats.value, 10) || 1);
    const [, name, price] = RULES.find(([k]) => $(`[data-need="${k}"]`).checked) || [0, 'بريد احترافي (كاتكس)', 1039];
    $('[data-pick-name]').textContent = name;
    $('[data-pick-cost]').textContent = currency === 'sar' ? '[السعر] ر.س' : (price * n).toLocaleString('en-US') + ' ج.م';
    $('[data-pick-seats]').textContent = n;
  }
  if (seats) {
    seats.addEventListener('input', suggest);
    seats.addEventListener('change', () => { seats.value = Math.max(1, parseInt(seats.value, 10) || 1); });
    $$('[data-step]').forEach((b) => b.addEventListener('click', () => {
      seats.value = Math.max(1, (parseInt(seats.value, 10) || 1) + Number(b.dataset.step));
      suggest();
    }));
    $$('[data-need]').forEach((c) => c.addEventListener('change', suggest));
    suggest();
  }

  // Mobile section bar: shows after the hero, under 992px
  const bar = $('.secbar');
  if (bar) {
    const items = $$('[data-go]', bar), list = $('#secbar-list'), now = $('.secbar-now', bar);
    const secs = items.map((b) => document.getElementById(b.dataset.go));
    let i = 0;
    const toggle = (open) => { list.hidden = !open; now.setAttribute('aria-expanded', open); };
    const go = (k) => { toggle(false); secs[k].scrollIntoView(); };
    const track = () => {
      const k = secs.filter((s) => s.getBoundingClientRect().top < 220).length - 1;
      bar.classList.toggle('on', k >= 0);
      i = Math.max(0, k);
      $('b', now).textContent = items[i].textContent;
      $('small', now).textContent = `${i + 1} من ${items.length}`;
      items.forEach((b, n) => b.setAttribute('aria-current', n === i));
      $('[data-prev]', bar).disabled = i === 0;
      $('[data-next]', bar).disabled = i === items.length - 1;
    };
    items.forEach((b, n) => b.addEventListener('click', () => go(n)));
    $('[data-prev]', bar).addEventListener('click', () => go(i - 1));
    $('[data-next]', bar).addEventListener('click', () => go(i + 1));
    now.addEventListener('click', () => toggle(list.hidden));
    addEventListener('scroll', track, { passive: true });
    track();
  }
})();
