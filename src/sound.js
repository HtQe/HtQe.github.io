import { content } from './content.js';
// Tiny WebAudio blips. Audio only starts after a user gesture (START or the pill).
let ctx, on = false, hum, humGain, pill;

function ensure() {
  if (!ctx) {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    hum = ctx.createOscillator();
    humGain = ctx.createGain();
    humGain.gain.value = 0;
    hum.type = 'triangle';
    hum.connect(humGain).connect(ctx.destination);
    hum.start();
  }
  ctx.resume();
}

function render() {
  pill.textContent = content.ui.sound[on ? 0 : 1];
  pill.setAttribute('aria-pressed', String(on));
}

export function initSound(btn) {
  pill = btn;
  pill.addEventListener('click', () => (on ? mute() : enable()));
}

export function enable() {
  try { ensure(); on = true; } catch { on = false; }
  pill.hidden = false;
  render();
  blip(520, 0.08);
}

function mute() {
  on = false;
  if (humGain) humGain.gain.value = 0;
  render();
}

export function showPill() { pill.hidden = false; render(); }

export function blip(freq = 660, dur = 0.07, vol = 0.05) {
  if (!on) return;
  const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
  o.frequency.value = freq;
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(ctx.destination);
  o.start(t);
  o.stop(t + dur);
}

// Rising hum while the user holds; progress 0..1 sets the pitch.
export function setHold(active, progress) {
  if (!on) return;
  humGain.gain.setTargetAtTime(active ? 0.025 : 0, ctx.currentTime, 0.05);
  hum.frequency.setTargetAtTime(160 + progress * 520, ctx.currentTime, 0.05);
}

export const latchChime = () => [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => blip(f, 0.18, 0.05), i * 90));
