// Portrait layer: the cut-out illustration (public/me-art.webp), cropped to the subject, drawn static on a 2D canvas.
// Also starts/stops the scene video.
const W = 1440, H = 956, DH = 745; // canvas = design frame box; subject height in design units

export function createPortrait(canvas, plateVid, url = '/me-art.webp') {
  const ctx = canvas.getContext('2d');
  canvas.width = W; canvas.height = H;
  const img = new Image();
  let sub, DW;

  const ready = new Promise((res) => { img.onload = () => { prep(); res(); }; img.onerror = res; });
  img.src = url;

  function prep() {
    // bounding box of the visible subject, then a pre-styled copy at final size
    const t = document.createElement('canvas');
    t.width = img.width; t.height = img.height;
    const tx = t.getContext('2d', { willReadFrequently: true });
    tx.drawImage(img, 0, 0);
    const d = tx.getImageData(0, 0, t.width, t.height).data;
    let x0 = t.width, y0 = t.height, x1 = 0, y1 = 0;
    for (let i = 3; i < d.length; i += 4) {
      if (d[i] > 40) { const p = i >> 2, x = p % t.width, y = (p / t.width) | 0;
        if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    }
    const sw = x1 - x0 + 1, sh = y1 - y0 + 1;
    DW = Math.round((DH * sw) / sh);
    sub = document.createElement('canvas');
    sub.width = DW; sub.height = DH;
    const sx = sub.getContext('2d');
    sx.filter = 'contrast(1.15) saturate(1.25)'; // slightly graphic, closer to the illustrated look
    sx.drawImage(img, x0, y0, sw, sh, 0, 0, DW, DH);
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    if (!sub) return;
    ctx.drawImage(sub, (W - DW) / 2, H - DH); // static on purpose: head motion was distracting
  }

  const mq = matchMedia('(prefers-reduced-motion: reduce)');
  const apply = () => {
    draw();
    if (mq.matches) { plateVid.pause(); plateVid.classList.remove('on'); }
    else plateVid.play().catch(() => {});
  };
  mq.addEventListener('change', apply);
  ready.then(apply);
  return { ready };
}
