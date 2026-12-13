// The session page: a 3-hour clock that walks through every block in order.

import { initPage, $, esc, ICON, fillIcons, isLessonDone } from '../assets/js/common.js';
import { SESSION, COURSE_ID, EXAM_TIPS, startMinutes, blockHref, TOTAL_MIN } from './data/blocks.js';
import { clock, fmtClock, TOTAL_MS } from './clock.js';
import { fmt } from './drills.js';

initPage();

const START = startMinutes();
const lessonCount = SESSION.filter((b) => b.kind !== 'break').length;
let lastBlockId = clock.started() ? clock.current()?.block.id : null;
let confirmingReset = false;

const minLabel = (m) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;

function renderTips() {
  $('#tips').innerHTML = EXAM_TIPS.map((t) => `<div class="idea"><b>${esc(t.k)}</b><span>${fmt(t.v)}</span></div>`).join('');
}

function renderTimeline() {
  const cur = clock.started() ? clock.current() : null;
  const curIndex = cur ? cur.index : (clock.started() ? SESSION.length : -1);
  const done = SESSION.filter((b) => b.kind !== 'break' && isLessonDone(COURSE_ID, b.id)).length;
  $('#planMeta').textContent = `${TOTAL_MIN / 60} hours · ${lessonCount} blocks · ${done} done`;
  $('#timeline').innerHTML = SESSION.map((b, i) => {
    const isBreak = b.kind === 'break';
    const isDone = !isBreak && isLessonDone(COURSE_ID, b.id);
    const now = i === curIndex;
    const cls = ['slot', isBreak ? 'is-break' : '', now ? 'is-now' : '', i < curIndex ? 'is-past' : '', isDone ? 'is-done' : ''].join(' ');
    return `<article class="${cls}">
      <div class="slot__time">${minLabel(START[b.id])}<small>${b.min} min</small></div>
      <div class="slot__body">
        <span class="slot__title">${esc(b.title)}
          ${b.lec ? `<span class="tag">${esc(b.lec)}</span>` : ''}
          ${now ? '<span class="now-tag">Now</span>' : ''}
          ${isDone ? `<span class="done-tick">${ICON.check(12)} Done</span>` : ''}
        </span>
        ${isBreak ? '' : `<span class="slot__lead">${fmt(b.lead)}</span>`}
      </div>
      <div class="slot__actions">
        ${now ? '' : `<button class="btn btn--ghost" type="button" data-jump="${b.id}" title="Move the clock to ${minLabel(START[b.id])}">Jump here</button>`}
        ${isBreak ? '' : `<a class="btn ${now ? 'btn--primary' : ''}" href="${esc(blockHref(b))}">${isDone ? 'Review' : 'Open'} ${ICON.right(16)}</a>`}
      </div>
    </article>`;
  }).join('');
}

function renderActions() {
  const started = clock.started();
  const running = clock.running();
  const cur = started ? clock.current() : null;
  if (confirmingReset) {
    $('#actions').innerHTML = `<span style="font-weight:600">Reset the clock to 0:00?</span>
      <button class="btn btn--sun" type="button" data-act="reset-yes">Reset</button>
      <button class="btn btn--ghost" type="button" data-act="reset-no">Cancel</button>`;
    return;
  }
  const target = cur ? cur.block : SESSION[0];
  $('#actions').innerHTML = `
    ${running
      ? `<button class="btn" type="button" data-act="pause">Pause</button>`
      : `<button class="btn btn--sun btn--lg" type="button" data-act="start">${started ? 'Resume' : 'Start the clock'}</button>`}
    ${cur && target.kind !== 'break' ? `<a class="btn btn--primary btn--lg" href="${esc(blockHref(target))}">Open ${esc(target.title)} ${ICON.right(18)}</a>` : ''}
    ${!started && target.kind !== 'break' ? `<a class="btn btn--lg" href="${esc(blockHref(target))}">Look at block 1 first</a>` : ''}
    ${cur ? '<button class="btn btn--ghost" type="button" data-act="skip">Skip to next block</button>' : ''}
    ${started ? '<button class="btn btn--ghost" type="button" data-act="reset">Reset</button>' : ''}`;
}

function showAlarm(prev, next) {
  const box = $('#alarm');
  if (!next) {
    box.innerHTML = `<div class="alarm"><div><strong>Three hours done.</strong>Check your mock exam score, then rest. Sleep helps more than another hour of drills.</div></div>`;
    return;
  }
  box.innerHTML = `<div class="alarm">
    <div><strong>Time's up for ${esc(prev.title)}.</strong>Next: ${esc(next.title)} (${next.min} min).</div>
    ${next.kind === 'break' ? '' : `<a class="btn btn--primary" href="${esc(blockHref(next))}">Open ${esc(next.title)} ${ICON.right(16)}</a>`}
  </div>`;
  document.title = `Time's up · ${next.title}`;
}

function tick() {
  const ms = clock.started() ? clock.elapsed() : 0;
  const cur = clock.started() ? clock.current(ms) : null;
  $('#elapsed').innerHTML = `${fmtClock(Math.min(ms, TOTAL_MS), true)} <small>/ 3:00:00</small>`;
  const pct = Math.min(100, (ms / TOTAL_MS) * 100);
  $('#bar span').style.width = `${pct}%`;
  $('#bar').setAttribute('aria-valuenow', String(Math.round(pct)));

  if (!clock.started()) {
    $('#nowLabel').textContent = 'Up first';
    $('#nowTitle').textContent = SESSION[0].title;
    $('#nowMeta').textContent = `${SESSION[0].min} minutes · ${SESSION[0].split}`;
  } else if (!cur) {
    $('#nowLabel').textContent = 'Finished';
    $('#nowTitle').textContent = 'Session complete';
    $('#nowMeta').textContent = 'You made it through all three hours.';
  } else {
    const next = SESSION[cur.index + 1];
    $('#nowLabel').textContent = clock.running() ? 'Now' : 'Paused on';
    $('#nowTitle').textContent = cur.block.title;
    $('#nowMeta').textContent = `${fmtClock(cur.leftMs)} left${next ? ` · then ${next.title}` : ''}`;
  }

  const id = cur ? cur.block.id : clock.started() ? 'end' : null;
  if (id !== lastBlockId) {
    if (lastBlockId && clock.running()) {
      const prev = SESSION.find((b) => b.id === lastBlockId);
      if (prev) showAlarm(prev, cur?.block || null);
    }
    lastBlockId = id;
    renderTimeline();
    renderActions();
  }
}

$('#actions').addEventListener('click', (e) => {
  const b = e.target.closest('[data-act]');
  if (!b) return;
  const act = b.dataset.act;
  if (act === 'start') clock.start();
  if (act === 'pause') clock.pause();
  if (act === 'skip') {
    const cur = clock.current();
    const next = cur && SESSION[cur.index + 1];
    if (next) { clock.jumpTo(next.id); lastBlockId = next.id; } else { clock.jumpTo(SESSION[SESSION.length - 1].id); }
    $('#alarm').innerHTML = '';
  }
  if (act === 'reset') confirmingReset = true;
  if (act === 'reset-no') confirmingReset = false;
  if (act === 'reset-yes') { confirmingReset = false; clock.reset(); lastBlockId = null; $('#alarm').innerHTML = ''; document.title = '3-hour session · Java OOP · Exam Lab'; }
  renderActions();
  renderTimeline();
  tick();
});

$('#timeline').addEventListener('click', (e) => {
  const b = e.target.closest('[data-jump]');
  if (!b) return;
  clock.jumpTo(b.dataset.jump);
  if (!clock.running()) clock.start();
  lastBlockId = b.dataset.jump;
  $('#alarm').innerHTML = '';
  renderTimeline();
  renderActions();
  tick();
});

renderTips();
renderTimeline();
renderActions();
tick();
setInterval(tick, 1000);
fillIcons();
