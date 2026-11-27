import { content as c } from './content.js';
import { asset } from './asset.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[m]);
const link = (label, url) => (url ? `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(label)}</a>` : esc(label));
// Opens a Gmail compose window (new tab) instead of the system mail app.
export const gmail = (to, subject = '', body = '') => `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
const tip = (d) => (d ? `<p class="tip">${esc(d)}</p>` : '');
// tone alternates dark/cream bands so each section reads as its own scene
const sec = (id, label, title, body, cls = '', tone = 'dark') =>
  `<div class="band ${tone}"><section id="${id}" class="sec ${cls}" data-t="${esc(label)}"><p class="eyebrow mono reveal">${esc(label)}</p>${title ? `<h2 class="reveal">${esc(title)}</h2>` : ''}${body}</section></div>`;

// Shared flow: numbered nodes on a line that draws itself; detail pops on hover/focus. item = [num, title, keyword, detail, live]
const flow = (items, cls = '') =>
  `<ol class="flow reveal ${cls}" style="--c:${items.length}">${items.map(([n, t, k, d, live], i) =>
    `<li class="hv${live ? ' live' : ''}" style="--i:${i}" tabindex="0"><span class="num"${/^[\d.]+%$/.test(n) ? ` data-count="${parseFloat(n)}"` : ''}>${esc(n)}</span><strong>${esc(t)}</strong><em>${esc(k)}</em>${tip(d)}</li>`).join('')}</ol>`;
// Photo: the whole image always shows (contain) over a blurred copy of itself, so any orientation looks intentional.
// Click opens the lightbox; photos sharing a group `g` can be paged through.
const fig = (src0, alt, cap = '', g = '', src = asset(src0)) =>
  `<figure class="fig"><button type="button" class="zoom" data-g="${esc(g)}" data-src="${esc(src)}" data-cap="${esc(cap || alt)}" aria-label="${esc(alt)}" style="--img:url('${esc(src)}')"><img src="${esc(src)}" alt="${esc(alt)}" loading="lazy"></button>${cap ? `<figcaption class="mono dim">${esc(cap)}</figcaption>` : ''}</figure>`;
// Strip of photos at natural proportions; photos = [[src, caption, alt?], ...]. An empty list renders nothing.
const gallery = (photos = [], g) => (photos.length ? `<div class="gal reveal">${photos.map(([src, cap, alt]) => fig(src, alt || cap, cap, g)).join('')}</div>` : '');
const chip = (t, d, cls = '') => `<li class="chip hv ${cls}" tabindex="0">${t}${tip(d)}</li>`;

const about = sec('about', c.ui.labels.about, '',
  `<p class="statement reveal">${c.about.statement}</p>
   <div class="stats big-stats">${c.about.stats.map(([n, l]) => `<div class="stat reveal"><b data-count="${n}">${esc(n)}</b><span class="mono">${esc(l)}</span></div>`).join('')}</div>`, '', 'cream');

// Pinned scenes: the section sticks to the screen and each scroll stretch reveals one step.
const steps = c.idea.steps;
const idea = sec('idea', c.ui.labels.idea, c.idea.title,
  `<div class="pin" style="--n:${steps.length}"><div class="stick">
     <div class="scene">${steps.map(([n, t, k, d], i) => `<article class="step${i ? '' : ' on'}"><span class="mono">${esc(n)}</span><h3>${esc(t)}</h3><p class="kw">${esc(k)}</p><p class="det">${esc(d)}</p></article>`).join('')}</div>
     <div class="bars">${steps.map(([, t], i) => `<button type="button" data-i="${i}" aria-label="${esc(t)}"></button>`).join('')}<i></i></div>
   </div></div>`);

const g = c.experience.gymini, t = c.experience.tulips;
const exp = sec('experience', c.ui.labels.experience, c.experience.title,
  `<article class="case reveal">
     <header><span class="tag mono">${esc(c.ui.caseStudy)}</span><h3>${esc(g.name)} <small class="mono">${esc(g.role)} · ${esc(g.period)}</small></h3></header>
     <div class="ba"><span class="mono dim">${esc(c.ui.before)}</span><ul class="chips">${g.before.map(([x, d]) => chip(esc(x), d, 'x')).join('')}</ul><span class="arrow" aria-hidden="true">${c.ui.arrow}</span><span class="chip win">${esc(g.after)}</span></div>
     ${flow(g.journey)}
     <div class="stats">${g.facts.map(([b, l, d]) => `<div class="stat hv" tabindex="0"><b>${esc(b)}</b><span class="mono">${esc(l)}</span>${tip(d)}</div>`).join('')}</div>
     ${gallery(g.photos, 'gymini')}
   </article>
   <article class="case reveal">
     <header><h3>${esc(t.name)} <small class="mono">${esc(t.role)}</small></h3></header>
     ${flow(t.timeline, 'tight')}
     <ul class="chips">${t.points.map((p) => chip(esc(p))).join('')}</ul>
     <div class="ba"><span class="mono dim">${esc(c.ui.shipped)}</span><ul class="chips">${t.shipped.map((p) => chip(esc(p), '', 'win')).join('')}</ul></div>
     ${gallery(t.photos, 'tulips')}
   </article>`, '', 'cream');

const proof = sec('proof', c.ui.labels.proof, c.achievements.title,
  `<div class="wins">${c.achievements.items.map(([r, h, o, d, img]) => `<article class="res reveal">${img ? fig(img, h, '', 'wins') : ''}<div class="res-txt"><span class="rank">${esc(r)}</span><h3>${esc(h)}</h3><p class="mono dim">${esc(o)}</p>${d ? `<p class="det">${esc(d)}</p>` : ''}</div></article>`).join('')}</div>`);

const progs = c.certifications.groups.filter((x) => x.programs), certs = c.certifications.groups.filter((x) => !x.programs);
const count = (gs) => gs.reduce((n, x) => n + x.items.length, 0);
const certHtml = sec('certs', c.ui.labels.certs, c.certifications.title,
  `<p class="big reveal"><b data-count="${count(certs)}">${count(certs)}</b> ${esc(c.ui.certificates)} <b data-count="${count(progs)}">${count(progs)}</b> ${esc(c.ui.programs)}</p>
   ${c.certifications.groups.map((gr) => `<div class="grp reveal"><h3>${esc(gr.org)}</h3><ul class="chips">${gr.items
     .map(([n, d, u, x, img]) => chip(`${img ? `<img class="bdg" src="${esc(asset(img))}" alt="" loading="lazy">` : ""}${link(n, u)}${d ? ` <span class="dim">${esc(d)}</span>` : ''}`, x, gr.programs ? 'pgm' : '')).join('')}</ul></div>`).join('')}`, '', 'cream');

const edu = sec('education', c.ui.labels.education, c.education.title, flow(c.education.items));

const ct = c.contact;
const f = ct.fields;
const contact = sec('contact', c.ui.labels.contact, ct.title,
  `${flow(ct.steps)}
   <form id="meet" class="reveal" novalidate>
     <label>${esc(f.name)}<input name="name" required autocomplete="name" /></label>
     <label>${esc(f.email)}<input name="email" type="email" required autocomplete="email" /></label>
     <label class="wide">${esc(f.topic)}<textarea name="topic" rows="4" required></textarea></label>
     <label class="wide">${esc(f.when)}<input name="when" required /></label>
     <input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" />
     <button class="btn" type="submit">${esc(ct.button)}</button>
     <p id="meet-msg" class="mono" role="status"></p>
   </form>
   <p class="mini-links mono reveal">${[`<a href="${gmail(ct.email)}" target="_blank" rel="noopener">${esc(c.ui.email)}</a>`, ...ct.links.map(([l, u, dl]) => (dl ? `<a href="${esc(asset(u))}" download="Huthaifa-Eneizat-CV.pdf">${esc(l)}</a>` : link(l, u)))].join(' · ')}</p>
   <img class="brand reveal" src="${asset('/logo-full.webp')}" alt="${esc(c.name)}" loading="lazy">`, 'contact', 'cream');

// Endpoint comes from VITE_FORM_ENDPOINT (Formspree/Web3Forms, TODO). Without it, fall back to a Gmail compose window.
function initForm() {
  const form = document.getElementById('meet'), msg = document.getElementById('meet-msg');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const data = Object.fromEntries(new FormData(form));
    if (data.website) { msg.textContent = ct.thanks; return; } // honeypot: bots get a fake success
    const url = import.meta.env.VITE_FORM_ENDPOINT;
    if (!url) {
      const body = `Name: ${data.name}
Email: ${data.email}
Preferred time: ${data.when}

${data.topic}`;
      window.open(gmail(ct.email, 'Meeting request', body), '_blank', 'noopener');
      return;
    }
    msg.textContent = ct.sending;
    try {
      const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
      if (!r.ok) throw new Error(r.status);
      form.reset();
      msg.textContent = ct.thanks;
    } catch {
      msg.innerHTML = `${esc(ct.error)} <a href="${gmail(ct.email)}" target="_blank" rel="noopener">${esc(ct.email)}</a>`;
    }
  });
}

function countUp(el) {
  const to = parseFloat(el.dataset.count), d = (el.dataset.count.split('.')[1] || '').length, s = el.textContent.endsWith('%') ? '%' : '', t0 = performance.now();
  (function f(t) {
    const k = Math.min((t - t0) / 1200, 1);
    el.textContent = (to * (1 - (1 - k) ** 3)).toFixed(d) + s;
    if (k < 1) requestAnimationFrame(f);
  })(t0);
}

// Tracking aids: top progress bar, side dots, active nav link.
function initTracker() {
  const secs = [...document.querySelectorAll('.sec')];
  const bar = Object.assign(document.createElement('i'), { className: 'prog' });
  const dots = Object.assign(document.createElement('nav'), { className: 'dots', ariaLabel: 'Sections' });
  dots.innerHTML = secs.map((s) => `<a href="#${s.id}" data-t="${s.dataset.t}" aria-label="${s.dataset.t}"></a>`).join('');
  document.body.append(bar, dots);
  addEventListener('scroll', () => {
    bar.style.transform = `scaleX(${scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)})`;
    dots.classList.toggle('show', scrollY > innerHeight * 0.6);
  }, { passive: true });
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    document.querySelectorAll('.dots a, .links a').forEach((a) => a.classList.toggle('on', a.getAttribute('href') === `#${e.target.id}`));
  }), { rootMargin: '-45% 0px -50% 0px' });
  secs.forEach((s) => io.observe(s));
}

// Pinned idea scenes: scroll progress inside .pin picks the active step.
function initPin() {
  const pin = document.querySelector('.pin');
  const steps = [...pin.querySelectorAll('.step')], bars = [...pin.querySelectorAll('.bars button')], fill = pin.querySelector('.bars i');
  const span = () => pin.offsetHeight - innerHeight;
  const update = () => {
    const p = Math.min(Math.max(-pin.getBoundingClientRect().top / span(), 0), 0.9999), k = Math.floor(p * steps.length);
    steps.forEach((s, i) => s.classList.toggle('on', i === k));
    bars.forEach((b, i) => b.classList.toggle('done', i <= k));
    fill.style.setProperty('--p', p.toFixed(3));
  };
  addEventListener('scroll', update, { passive: true });
  bars.forEach((b, i) => b.addEventListener('click', () => scrollTo({ top: pin.getBoundingClientRect().top + scrollY + (i + 0.5) / steps.length * span() })));
  update();
}

// One lightbox for every .zoom photo; arrows page through the photos of the same group.
function initLightbox() {
  const d = document.createElement('dialog');
  d.className = 'lb';
  d.innerHTML = '<figure><img alt=""><figcaption class="mono"></figcaption></figure><button class="x" type="button" aria-label="Close">✕</button><button class="p" type="button" aria-label="Previous">‹</button><button class="n" type="button" aria-label="Next">›</button>';
  document.body.append(d);
  const img = d.querySelector('img'), cap = d.querySelector('figcaption');
  let set = [], k = 0;
  const show = (i) => { k = (i + set.length) % set.length; const b = set[k]; img.src = b.dataset.src; img.alt = b.getAttribute('aria-label'); cap.textContent = b.dataset.cap; };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('.zoom');
    if (b) { set = [...document.querySelectorAll('.zoom')].filter((z) => z.dataset.g === b.dataset.g); d.classList.toggle('one', set.length < 2); show(set.indexOf(b)); d.showModal(); }
    else if (e.target === d || e.target.closest('.lb .x')) d.close();
    else if (e.target.closest('.lb .p')) show(k - 1);
    else if (e.target.closest('.lb .n')) show(k + 1);
  });
  d.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') show(k - 1); if (e.key === 'ArrowRight') show(k + 1); });
}

// Tagline reveal: each word of the About statement lights up as it crosses the trigger line (once).
function initStatement() {
  const p = document.querySelector('.statement');
  const wrap = (n) => {
    if (n.nodeType !== 3) return [...n.childNodes].forEach(wrap);
    const f = document.createDocumentFragment();
    n.textContent.split(/(\s+)/).forEach((w) => { if (!w.trim()) return f.append(w); const s = document.createElement('span'); s.className = 'w'; s.textContent = w; f.append(s); });
    n.replaceWith(f);
  };
  [...p.childNodes].forEach(wrap);
  const words = [...p.querySelectorAll('.w')];
  words.forEach((w, i) => w.style.setProperty('--k', Math.min(i, 14)));
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return words.forEach((w) => w.classList.add('on'));
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -30% 0px' });
  words.forEach((w) => io.observe(w));
}

export function renderSections() {
  document.getElementById('sections').innerHTML = about + idea + exp + proof + certHtml + edu + contact;
  document.getElementById('footer').textContent = c.footer;
  initForm();
  initTracker();
  initPin();
  initLightbox();
  initStatement();

  const els = document.querySelectorAll('.reveal');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    els.forEach((e) => e.classList.add('in'));
    return;
  }
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    [e.target, ...e.target.querySelectorAll('[data-count]')].filter((x) => x.dataset.count).forEach(countUp);
    io.unobserve(e.target);
  }), { threshold: 0.12 });
  els.forEach((e) => io.observe(e));
}
