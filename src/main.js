import './style.css';
import { content } from './content.js';
import { createPortrait } from './man.js';
import { renderSections, gmail } from './sections.js';
import { initSound, showPill } from './sound.js';
import { lang, toggleLang } from './lang.js';

const $ = (id) => document.getElementById(id);
renderSections();
const hero = $('hero');
document.querySelectorAll('[data-copy]').forEach((e) => (e.innerHTML = content.hero.copy[e.dataset.copy].join('<br>')));
$('links').innerHTML = content.ui.nav.map(([id, l]) => `<li><a href="#${id}">${l}</a></li>`).join('');
document.title = content.ui.title;
$('chat').textContent = content.ui.chat;
$('lang').textContent = content.ui.switchTo;
$('lang').addEventListener('click', toggleLang);
$('chat').href = gmail(content.contact.email);
$('chat').target = '_blank';
$('chat').rel = 'noopener';
$('cta').firstElementChild.textContent = content.contact.button;

const ICONS = [
  '<rect x="2" y="8" width="3" height="6" rx="1" fill="currentColor"/><rect x="6.5" y="4.5" width="3" height="9.5" rx="1" fill="currentColor"/><rect x="11" y="2" width="3" height="12" rx="1" fill="currentColor"/>',
  '<path d="M2 14l.9-3.6L11 2.3l2.7 2.7-8.1 8.1z M9.4 3.9l2.7 2.7" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>',
  '<path d="M8 1.5L14.5 8 8 14.5 1.5 8z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><circle cx="8" cy="8" r="2.2" fill="none" stroke="currentColor" stroke-width="1.4"/>',
  '<path d="M2 2h6l6 6-6 6-6-6z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><circle cx="5.2" cy="5.2" r=".9" fill="currentColor"/>',
  '<circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M8 4.5V8l2.5 1.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>',
];
$('badges').innerHTML = content.hero.badges.map((b, i) => `<li><svg viewBox="0 0 16 16" aria-hidden="true">${ICONS[i]}</svg>${b}</li>`).join('');

addEventListener('scroll', () => document.querySelector('.nav').classList.toggle('scrolled', scrollY > 40), { passive: true });

// one-time entrance (skipped for reduced motion); timings from the design spec
function intro() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ease = 'cubic-bezier(.2,.7,.15,1)';
  const go = (sel, from, to, delay, dur, step = 0) =>
    document.querySelectorAll(sel).forEach((el, i) => el.animate([from, to], { delay: delay + i * step, duration: dur, easing: ease, fill: 'backwards' }));
  const show = { opacity: 1, transform: 'none' };
  go('.plate', { opacity: 0, transform: 'scale(1.06)' }, { opacity: 1, transform: 'scale(1)' }, 0, 1600);
  go('.name span', { opacity: 0, filter: 'blur(14px)', transform: 'translateY(40px)' }, { opacity: 1, filter: 'blur(0)', transform: 'none' }, 250, 1400, 160);
  go('.man', { opacity: 0, transform: 'translateY(60px)' }, show, 520, 1500);
  go('.nav > *', { opacity: 0, transform: 'translateY(-12px)' }, show, 700, 900, 90);
  go('.copy', { opacity: 0, transform: 'translateY(14px)', clipPath: 'inset(0 0 100% 0)' }, { ...show, clipPath: 'inset(0 0 0% 0)' }, 1000, 1000, 120);
  go('.badges li', { opacity: 0, transform: 'translateY(10px)' }, show, 1300, 800, 80);
}

const plateVid = document.querySelector('.plate-vid');
plateVid.addEventListener('playing', () => plateVid.classList.add('on'));
const portrait = createPortrait($('man'), plateVid);

initSound($('sound'));

// no loading screen: enter immediately, sound stays opt-in via the pill
$('loader').remove();
document.body.classList.remove('loading');
showPill();
intro();
portrait.ready.then(portrait.start); // particles gather as soon as the portrait is sampled
