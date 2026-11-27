// Portrait layer: the cut-out illustration (public/me-art.webp) rebuilt as particles.
// They start scattered, gather into the portrait when the page opens, and scatter away from the pointer.
// On the first scroll down they dissolve and the original portrait fades in (scroll back up and they re-form).
// Also starts/stops the scene video.
import { asset } from './asset.js';
const W = 1440, H = 956, DH = 745; // canvas = design frame box; subject height in design units
const STEP = 3, DOT = 2;           // grid spacing and dot size (frame px)
const RADIUS = 120, PUSH = 9, REVEAL = 95; // pointer repel radius/strength; reveal circle radius      // pointer repel radius and strength

export function createPortrait(canvas, plateVid, url = asset('/me-art.webp')) {
  const ctx = canvas.getContext('2d');
  canvas.width = W; canvas.height = H;
  const img = new Image();
  const mq = matchMedia('(prefers-reduced-motion: reduce)');
  let sub, ox, oy, dis = 0, dirx, diry, rev = 0, lx = 0, ly = 0, N = 0, hx, hy, px, py, vx, vy, col, delay, buf, frame, started = false, t = 0;
  const ptr = { x: -1e4, y: -1e4 };
  const maskCv = Object.assign(document.createElement('canvas'), { width: REVEAL * 2, height: REVEAL * 2 }), mask = maskCv.getContext('2d');

  const ready = new Promise((res) => { img.onload = () => { build(); res(); }; img.onerror = res; });
  img.src = url;

  function build() {
    // crop to the visible subject, style it, then keep one particle per STEP grid cell
    const t0 = document.createElement('canvas');
    t0.width = img.width; t0.height = img.height;
    const tx = t0.getContext('2d', { willReadFrequently: true });
    tx.drawImage(img, 0, 0);
    const d = tx.getImageData(0, 0, t0.width, t0.height).data;
    let x0 = t0.width, y0 = t0.height, x1 = 0, y1 = 0;
    for (let i = 3; i < d.length; i += 4) {
      if (d[i] > 40) { const p = i >> 2, x = p % t0.width, y = (p / t0.width) | 0;
        if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    }
    const sw = x1 - x0 + 1, sh = y1 - y0 + 1, DW = Math.round((DH * sw) / sh);
    sub = document.createElement('canvas');
    sub.width = DW; sub.height = DH;
    const sx = sub.getContext('2d', { willReadFrequently: true });
    sx.filter = 'contrast(1.15) saturate(1.25)';
    sx.drawImage(img, x0, y0, sw, sh, 0, 0, DW, DH);
    const s = sx.getImageData(0, 0, DW, DH).data, list = [];
    ox = (W - DW) / 2; oy = H - DH;
    for (let y = 0; y < DH; y += STEP) for (let x = 0; x < DW; x += STEP) if (s[(y * DW + x) * 4 + 3] > 128) list.push(x, y, (y * DW + x) * 4);
    N = list.length / 3;
    [hx, hy, px, py, vx, vy, delay, dirx, diry] = Array.from({ length: 9 }, () => new Float32Array(N));
    col = new Uint8ClampedArray(N * 3);
    for (let i = 0; i < N; i++) {
      hx[i] = ox + list[i * 3] + Math.random() * 2 - 1; hy[i] = oy + list[i * 3 + 1] + Math.random() * 2 - 1; // jitter breaks the grid look
      px[i] = hx[i] + (Math.random() - 0.5) * W * 1.3; py[i] = hy[i] + (Math.random() - 0.5) * H * 1.3; // scattered start
      dirx[i] = Math.random() * 2 - 1; diry[i] = Math.random() * 2 - 1; // each particle drifts its own way while dissolving
      delay[i] = (1 - list[i * 3 + 1] / DH) * 0.5 + Math.random() * 0.5; // bottom gathers first
      col.set([s[list[i * 3 + 2]], s[list[i * 3 + 2] + 1], s[list[i * 3 + 2] + 2]], i * 3);
    }
    buf = ctx.createImageData(W, H);
  }

  function draw(dt) {
    const k = dt * 60, damp = Math.pow(0.86, k), o = buf.data;
    // dissolve progress follows the scroll (first ~10% of a screen), smoothed
    dis += (Math.min(scrollY / (innerHeight * 0.1), 1) - dis) * Math.min(0.4 * k, 1);
    if (dis > 0.995) { ctx.clearRect(0, 0, W, H); ctx.drawImage(sub, ox, oy); return; } // fully dissolved: just the photo
    o.fill(0);
    const a = ((1 - dis) * 255) | 0, drift = dis * 90;
    for (let i = 0; i < N; i++) {
      if (t >= delay[i]) {
        vx[i] += (hx[i] - px[i]) * 0.06 * k; vy[i] += (hy[i] - py[i]) * 0.06 * k;
        const dx = px[i] - ptr.x, dy = py[i] - ptr.y, dd = Math.hypot(dx, dy);
        if (dd < RADIUS && dd > 0.01) { const f = (1 - dd / RADIUS) ** 2 * PUSH * k; vx[i] += (dx / dd) * f; vy[i] += (dy / dd) * f; }
        vx[i] *= damp; vy[i] *= damp;
        px[i] += vx[i] * k; py[i] += vy[i] * k;
      }
      const X = (px[i] + dirx[i] * drift) | 0, Y = (py[i] + diry[i] * drift - dis * 40) | 0;
      if (X < 0 || Y < 0 || X >= W - DOT || Y >= H - DOT) continue;
      const r = col[i * 3], g = col[i * 3 + 1], b = col[i * 3 + 2];
      for (let yy = 0; yy < DOT; yy++) for (let xx = 0, p = ((Y + yy) * W + X) * 4; xx < DOT; xx++, p += 4) { o[p] = r; o[p + 1] = g; o[p + 2] = b; o[p + 3] = a; }
    }
    ctx.putImageData(buf, 0, 0);
    if (dis > 0.005) { ctx.globalAlpha = dis; ctx.drawImage(sub, ox, oy); ctx.globalAlpha = 1; }
    // under the pointer the particles part and the original portrait shows through a soft circle
    const on = ptr.x > -1e3;
    if (on) { lx = ptr.x; ly = ptr.y; }
    rev += ((on ? 1 : 0) - rev) * Math.min(0.25 * k, 1);
    if (rev > 0.01) {
      const R = REVEAL, M = 2 * R;
      mask.clearRect(0, 0, M, M);
      mask.globalCompositeOperation = 'source-over';
      mask.drawImage(sub, lx - ox - R, ly - oy - R, M, M, 0, 0, M, M);
      mask.globalCompositeOperation = 'destination-in';
      const g = mask.createRadialGradient(R, R, R * 0.35, R, R, R);
      g.addColorStop(0, '#000'); g.addColorStop(1, '#0000');
      mask.fillStyle = g; mask.fillRect(0, 0, M, M);
      ctx.globalAlpha = rev; ctx.drawImage(maskCv, lx - R, ly - R); ctx.globalAlpha = 1;
    }
  }

  let last = 0;
  function loop(now) {
    frame = requestAnimationFrame(loop);
    const dt = Math.min((now - last) / 1000, 0.05); last = now;
    if (started) t += dt;
    draw(dt);
  }

  // pointer in canvas coordinates (canvas itself ignores events, so listen on the hero)
  const hero = canvas.closest('#hero') || document;
  hero.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    ptr.x = ((e.clientX - r.left) * W) / r.width; ptr.y = ((e.clientY - r.top) * H) / r.height;
  });
  hero.addEventListener('pointerleave', () => { ptr.x = ptr.y = -1e4; });

  const apply = () => {
    cancelAnimationFrame(frame);
    if (!N) return;
    if (mq.matches) { plateVid.pause(); plateVid.classList.remove('on'); px.set(hx); py.set(hy); dis = 1; draw(0); }
    else { plateVid.play().catch(() => {}); last = performance.now(); frame = requestAnimationFrame(loop); }
  };
  mq.addEventListener('change', apply);
  ready.then(apply);
  return { ready, start: () => { started = true; } };
}
