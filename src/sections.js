import { content as c } from './content.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[m]);
const link = (label, url) => (url ? `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(label)}</a>` : esc(label));
const tip = (d) => (d ? `<p class="tip">${esc(d)}</p>` : '');
// tone alternates dark/cream bands so each section reads as its own scene
const sec = (id, label, title, body, cls = '', tone = 'dark') =>
  `<div class="band ${tone}"><section id="${id}" class="sec ${cls}" data-t="${esc(label)}"><p class="eyebrow mono reveal">${esc(label)}</p>${title ? `<h2 class="reveal">${esc(title)}</h2>` : ''}${body}</section></div>`;

// Shared flow: numbered nodes on a line that draws itself; detail pops on hover/focus. item = [num, title, keyword, detail, live]
const flow = (items, cls = '') =>
  `<ol class="flow reveal ${cls}" style="--c:${items.length}">${items.map(([n, t, k, d, live], i) =>
    `<li class="hv${live ? ' live' : ''}" style="--i:${i}" tabindex="0"><span class="num"${/^[\d.]+%$/.test(n) ? ` data-count="${parseFloat(n)}"` : ''}>${esc(n)}</span><strong>${esc(t)}</strong><em>${esc(k)}</em>${tip(d)}</li>`).join('')}</ol>`;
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
   </article>
   <article class="case reveal">
     <header><h3>${esc(t.name)} <small class="mono">${esc(t.role)}</small></h3></header>
     ${flow(t.timeline, 'tight')}
     <ul class="chips">${t.points.map((p) => chip(esc(p))).join('')}</ul>
     <div class="ba"><span class="mono dim">${esc(c.ui.shipped)}</span><ul class="chips">${t.shipped.map((p) => chip(esc(p), '', 'win')).join('')}</ul></div>
   </article>`, '', 'cream');

const proof = sec('proof', c.ui.labels.proof, c.achievements.title,
  `<div class="grid cols3">${c.achievements.items.map(([r, h, o, d, img], i) => `<article class="card hv reveal" style="--i:${i}" tabindex="0">${img ? `<img class="shot" src="${esc(img)}" alt="${esc(h)}" loading="lazy">` : ""}<span class="rank">${esc(r)}</span><h3>${esc(h)}</h3><p class="mono dim">${esc(o)}</p>${tip(d)}</article>`).join('')}</div>`);

const progs = c.certifications.groups.filter((x) => x.programs), certs = c.certifications.groups.filter((x) => !x.programs);
const count = (gs) => gs.reduce((n, x) => n + x.items.length, 0);
const certHtml = sec('certs', c.ui.labels.certs, c.certifications.title,
  `<p class="big reveal"><b data-count="${count(certs)}">${count(certs)}</b> ${esc(c.ui.certificates)} <b data-count="${count(progs)}">${count(progs)}</b> ${esc(c.ui.programs)}</p>
   ${c.certifications.groups.map((gr) => `<div class="grp reveal"><h3>${esc(gr.org)}</h3><ul class="chips">${gr.items
     .map(([n, d, u, x, img]) => chip(`${img ? `<img class="bdg" src="${esc(img)}" alt="" loading="lazy">` : ""}${link(n, u)}${d ? ` <span class="dim">${esc(d)}</span>` : ''}`, x, gr.programs ? 'pgm' : '')).join('')}</ul></div>`).join('')}`, '', 'cream');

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
   <p class="links mono reveal">${[`<a href="mailto:${esc(ct.email)}">${esc(c.ui.email)}</a>`, ...ct.links.map(([l, u]) => link(l, u))].join(' · ')}</p>
   <img class="brand reveal" src="/logo-full.webp" alt="${esc(c.name)}" loading="lazy">`, 'contact', 'cream');

// Endpoint comes from VITE_FORM_ENDPOINT (Formspree/Web3Forms, TODO). Without it, fall back to mailto.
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
      location.href = `mailto:${ct.email}?subject=${encodeURIComponent('Meeting request')}&body=${encodeURIComponent(body)}`;
      return;
    }
    msg.textContent = ct.sending;
    try {
      const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
      if (!r.ok) throw new Error(r.status);
      form.reset();
      msg.textContent = ct.thanks;
    } catch {
      msg.innerHTML = `${esc(ct.error)} <a href="mailto:${esc(ct.email)}">${esc(ct.email)}</a>`;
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

export function renderSections() {
  document.getElementById('sections').innerHTML = about + idea + exp + proof + certHtml + edu + contact;
  document.getElementById('footer').textContent = c.footer;
  initForm();
  initTracker();
  initPin();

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
