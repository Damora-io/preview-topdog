/* Top Dog Reno: phone menu and the projects gallery (filter + viewer). The film is film-engine.js, the header and
   theme are site.js. Each part runs only if its markup is on the page. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // phone menu
  const btn = $('.menu'), nav = $('#nav');
  if (btn && nav) {
    const set = (open) => { nav.classList.toggle('open', open); btn.setAttribute('aria-expanded', open ? 'true' : 'false'); };
    btn.addEventListener('click', () => set(!nav.classList.contains('open')));
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
    addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('open')) { set(false); btn.focus(); } });
    matchMedia('(min-width: 901px)').addEventListener('change', (m) => { if (m.matches) set(false); });
  }

  // projects: filters
  const work = $('[data-work]');
  if (work) {
    const btns = $$('[data-filter]');
    btns.forEach((b) => b.addEventListener('click', () => {
      btns.forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
      const k = b.dataset.filter;
      $$('.item', work).forEach((it) => { it.hidden = !(k === 'all' || it.dataset.kind === k); });
    }));
  }

  // projects: viewer
  const dlg = $('[data-viewer]');
  if (dlg && dlg.showModal) {
    const im = $('img', dlg), cap = $('figcaption span', dlg);
    let from = null;
    $$('[data-full]').forEach((b) => b.addEventListener('click', () => {
      from = b; im.src = b.dataset.full; im.alt = b.dataset.cap; cap.textContent = b.dataset.cap; dlg.showModal();
    }));
    $('[data-close]', dlg).addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('close', () => { if (from) from.focus(); });
  }
})();
