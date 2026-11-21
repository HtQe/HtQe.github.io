// LOADING … 100% → [ START ] circle, plus a Skip link. Resolves with { sound }.
const $ = (id) => document.getElementById(id);

export function runLoader(ready) {
  return new Promise((resolve) => {
    const fill = $('ld-fill'), pct = $('ld-pct'), box = $('loader');
    let over = false;
    const done = (sound) => {
      over = true;
      box.classList.add('out');
      document.body.classList.remove('loading');
      setTimeout(() => box.remove(), 700);
      resolve({ sound });
    };
    $('skip').addEventListener('click', () => done(false));

    // Fake progress, but never reaches 100 until the engine (photo) is ready.
    let p = 0, ok = false;
    ready.then(() => (ok = true));
    const t0 = performance.now();
    (function tick(now) {
      if (over) return; // Skip pressed: the loader DOM is gone
      const target = Math.min((now - t0) / 1200, 1) * (ok ? 1 : 0.9);
      p += (target - p) * 0.2;
      const v = Math.round(p * 100);
      fill.style.width = v + '%';
      pct.textContent = v + '%';
      if (ok && v >= 99) {
        done(false); // no START gate: enter the site directly, sound stays opt-in via the pill
        return;
      }
      requestAnimationFrame(tick);
    })(t0);
  });
}
