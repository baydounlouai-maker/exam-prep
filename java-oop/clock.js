// The 3-hour session clock. Its state lives in localStorage, so it keeps running
// while you move between the session page, the blocks and the mock exam.

import { esc } from '../assets/js/common.js';
import { SESSION, startMinutes, TOTAL_MIN, blockHref } from './data/blocks.js';

const KEY = 'examlab:java-oop:clock';
const START = startMinutes();

function read() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s && typeof s.acc === 'number') return s;
  } catch { /* ignore */ }
  return { acc: 0, since: null };
}
function write(s) {
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* storage blocked */ }
}

export const clock = {
  state: read,
  elapsed() {
    const s = read();
    return s.acc + (s.since ? Date.now() - s.since : 0);
  },
  running: () => !!read().since,
  started() { const s = read(); return !!s.since || s.acc > 0; },
  start() { const s = read(); if (!s.since) { s.since = Date.now(); write(s); } },
  pause() { const s = read(); if (s.since) { s.acc += Date.now() - s.since; s.since = null; write(s); } },
  reset() { write({ acc: 0, since: null }); },
  jumpTo(blockId) {
    const s = read();
    s.acc = START[blockId] * 60000;
    if (s.since) s.since = Date.now();
    write(s);
  },
  /** The block at the current time: { block, index, leftMs, startMs } or null once 3 hours are up. */
  current(ms = this.elapsed()) {
    for (let i = 0; i < SESSION.length; i++) {
      const b = SESSION[i];
      const startMs = START[b.id] * 60000;
      const endMs = startMs + b.min * 60000;
      if (ms < endMs) return { block: b, index: i, leftMs: endMs - ms, startMs };
    }
    return null;
  },
};

export const TOTAL_MS = TOTAL_MIN * 60000;

export function fmtClock(ms, withHours = false) {
  const t = Math.max(0, Math.round(ms / 1000));
  const h = Math.floor(t / 3600);
  const m = Math.floor((t % 3600) / 60);
  const s = t % 60;
  const mm = String(m).padStart(withHours || h ? 2 : 1, '0');
  return `${withHours || h ? `${h}:` : ''}${mm}:${String(s).padStart(2, '0')}`;
}

/**
 * The small session chip in the header of a block or the exam.
 * Shows time left in the current block, or where the session is if you're elsewhere.
 */
export function mountClockChip(chip, pageBlockId) {
  const sessionHref = 'session.html';
  const tick = () => {
    if (!clock.started()) {
      chip.innerHTML = `<a href="${sessionHref}">Session clock: not started</a>`;
      chip.className = 'chip clock-chip';
      return;
    }
    const cur = clock.current();
    if (!cur) {
      chip.innerHTML = `<a href="${sessionHref}">3 hours done</a>`;
      chip.className = 'chip clock-chip';
      return;
    }
    const paused = !clock.running();
    const here = cur.block.id === pageBlockId;
    const left = fmtClock(cur.leftMs);
    if (here) {
      chip.innerHTML = `<span class="clock-dot${paused ? ' is-paused' : ''}"></span><a href="${sessionHref}">${paused ? 'Paused · ' : ''}${left} left in this block</a>`;
      chip.className = `chip clock-chip${cur.leftMs < 60000 && !paused ? ' is-late' : ''}`;
    } else {
      chip.innerHTML = `<span class="clock-dot${paused ? ' is-paused' : ''}"></span><a href="${esc(blockHref(cur.block))}">${paused ? 'Paused · ' : ''}Session is on: ${esc(cur.block.title)} · ${left}</a>`;
      chip.className = 'chip clock-chip is-elsewhere';
    }
  };
  tick();
  return setInterval(tick, 1000);
}
