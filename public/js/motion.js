// The two motions CSS can't do alone: numbers counting up when they come into view, and the opening
// following the pointer. Everything is already readable without this file; it only adds movement.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const lang = document.documentElement.lang === 'en' ? 'en-GB' : 'id-ID';
  const fmt = new Intl.NumberFormat(lang, { notation: 'compact', maximumFractionDigits: 1 });
  const ease = (x) => 1 - Math.pow(1 - x, 3);

  const count = (el) => {
    const to = Number(el.dataset.count);
    const final = el.textContent;
    el.style.minWidth = el.offsetWidth + 'px'; // the number grows as it counts; hold its final width
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / 1400, 1);
      el.textContent = p < 1 ? fmt.format(Math.round(to * ease(p))) : final;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const seen = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { seen.unobserve(e.target); count(e.target); }
  }, { threshold: 0.6 });
  document.querySelectorAll('[data-count]').forEach((el) => seen.observe(el));

  if (matchMedia('(pointer: fine)').matches) {
    for (const el of document.querySelectorAll('[data-pointer]')) {
      // set on the moving layers only, so each frame restyles two elements, not the whole section
      const layers = el.querySelectorAll('[data-parallax]');
      const set = (x, y) => layers.forEach((l) => { l.style.setProperty('--px', x); l.style.setProperty('--py', y); });
      let frame = 0;
      el.addEventListener('pointermove', (e) => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
          const r = el.getBoundingClientRect();
          set((((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3), (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
        });
      });
      el.addEventListener('pointerleave', () => { cancelAnimationFrame(frame); set(0, 0); });
    }
  }
}
