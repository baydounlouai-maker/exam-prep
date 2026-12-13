// One block of the session: block.html?b=<id>. Key ideas, then drills grouped by type,
// then a class to write from scratch. The "project" block practises spoken answers instead.

import { initPage, $, esc, ICON, fillIcons, markLessonDone, isLessonDone } from '../assets/js/common.js';
import { SESSION, COURSE_ID, blockById, blockHref } from './data/blocks.js';
import { TOPIC_NAMES, MCQ, FILL, MISTAKES, TRACE, WRITE, PITCH, PITCH_CHECKLIST } from './data/bank.js';
import { createStore, drillCard, status, fmt } from './drills.js';
import { mountClockChip, fmtClock } from './clock.js';

initPage();

const id = new URLSearchParams(location.search).get('b');
const block = blockById(id);
if (!block || block.kind === 'break' || block.href) {
  location.replace(block?.href || 'session.html');
  throw new Error('Not a block page');
}

const store = createStore('examlab:java-oop:answers');
const lessons = SESSION.filter((b) => b.kind !== 'break');
const index = lessons.indexOf(block);
const prev = lessons[index - 1];
const next = lessons[index + 1];
const inBlock = (item) => block.topics.includes(item.t);

document.title = `${block.title} · Java OOP · Exam Lab`;
mountClockChip($('#clock'), block.id);

/* ---------- What this block contains ---------- */

const SECTIONS = block.id === 'project'
  ? [{ kind: 'pitch', title: 'Questions graders ask', note: 'Answer out loud about your own project, then compare.', items: PITCH, prefix: 'P' }]
  : [
    { kind: 'mcq', title: 'Multiple choice', note: 'Pick one. The explanation shows up right away.', items: MCQ.filter(inBlock), prefix: 'Q' },
    { kind: 'fill', title: 'Fill in the blank', note: 'Type the missing word in each box, then press Check. Java is case-sensitive.', items: FILL.filter(inBlock), prefix: 'F' },
    { kind: 'mis', title: 'Find the mistake', note: 'Each snippet has one mistake. Click its line.', items: MISTAKES.filter(inBlock), prefix: 'M' },
    { kind: 'trace', title: 'Trace the output', note: 'Work it out on paper first, then type the output.', items: TRACE.filter(inBlock), prefix: 'T' },
  ].filter((s) => s.items.length);

const writes = block.id === 'project' ? [] : WRITE.filter(inBlock);
const scored = SECTIONS.flatMap((s) => s.items.map((item) => ({ kind: s.kind, item })));

/* ---------- Page ---------- */

$('#main').innerHTML = `
  <div class="stack rise" style="gap:10px">
    <span class="eyebrow">Block ${index + 1} of ${lessons.length} · ${esc(block.lec)} · ${block.min} min</span>
    <h1 class="page-title">${esc(block.title)}</h1>
    <p class="lead">${fmt(block.lead)}</p>
    ${block.split ? `<span class="chip" style="align-self:flex-start">${esc(block.split)}</span>` : ''}
  </div>
  <section class="panel progress-panel" aria-label="Your progress in this block">
    <div class="row row--between"><span id="progText"></span><span id="progRight"></span></div>
    <div class="bar" role="progressbar" aria-label="Block progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" id="bar"><span></span></div>
  </section>
  <div id="intro"></div>
  <div id="sections" class="stack" style="gap:26px"></div>
  <div id="done"></div>
  <nav class="block-nav" aria-label="Blocks">
    ${prev ? `<a class="btn" href="${esc(blockHref(prev))}">${ICON.left(16)} ${esc(prev.title)}</a>` : '<span></span>'}
    <span class="row" style="gap:10px">
      <button class="btn btn--ghost" type="button" id="resetBlock">Clear my answers</button>
      ${next ? `<a class="btn btn--primary" href="${esc(blockHref(next))}">${esc(next.title)} ${ICON.right(16)}</a>` : ''}
    </span>
  </nav>`;

/* ---------- Intro: key ideas, or the presenting checklist + run-through ---------- */

function renderIntro() {
  if (block.id !== 'project') {
    $('#intro').innerHTML = `<section class="stack" style="gap:14px" aria-labelledby="ideas-title">
      <div class="section-head"><h2 id="ideas-title">Key ideas</h2><p>Read these in two minutes, then drill.</p></div>
      <div class="ideas">${block.ideas.map((i) => `<div class="idea"><b>${esc(i.k)}</b><span>${fmt(i.v)}</span></div>`).join('')}</div>
      <div class="row" style="gap:10px">
        <a class="btn btn--sun" href="cheatsheet.html?g=${esc(block.id)}">Cheat sheet for this block ${ICON.right(16)}</a>
        ${block.more ? `<a class="btn" href="${esc(block.more.href)}">${esc(block.more.label)} ${ICON.right(16)}</a>` : ''}
      </div>
    </section>`;
    return;
  }
  const ticks = store.get('list', 'pitch') || [];
  $('#intro').innerHTML = `<section class="stack" style="gap:14px" aria-labelledby="ready-title">
      <div class="section-head"><h2 id="ready-title">Before you present</h2><p>Tick what is already true. Fix the rest tonight.</p></div>
      <div class="checks" id="readyList">${PITCH_CHECKLIST.map((c, i) => `<label><input type="checkbox" data-c="${i}" ${ticks[i] ? 'checked' : ''}><span>${fmt(c)}</span></label>`).join('')}</div>
    </section>
    <section class="card card--pad stack" style="gap:14px;margin-top:26px" aria-labelledby="run-title">
      <div class="row row--between"><h2 id="run-title" class="section-title" style="font-size:24px">Full run-through</h2><span class="chip" id="runClock">3:00</span></div>
      <p class="muted">Do this last, out loud, as if the grader is in the room. Aim for three minutes.</p>
      <ol class="steps">
        <li><strong>What it does.</strong> The problem and the main classes, in two sentences.</li>
        <li><strong>The UML tour.</strong> Superclass and subclasses first, then the other relationships.</li>
        <li><strong>Run it.</strong> Read the output and say which class printed each part.</li>
        <li><strong>One decision.</strong> A choice you made, and the alternative you didn't pick.</li>
      </ol>
      <div class="row" style="gap:10px"><button class="btn btn--sun" type="button" id="runBtn">Start 3 minutes</button><button class="btn btn--ghost" type="button" id="runReset">Reset</button></div>
    </section>`;
  $('#readyList').addEventListener('change', (e) => {
    const cb = e.target.closest('[data-c]');
    if (!cb) return;
    const list = store.get('list', 'pitch') || [];
    list[Number(cb.dataset.c)] = cb.checked;
    store.set('list', 'pitch', list);
  });
  let left = 180000;
  let timer = 0;
  let endAt = 0;
  const show = () => {
    $('#runClock').textContent = left > 0 ? fmtClock(left) : 'Time!';
    $('#runClock').classList.toggle('chip--accent', left <= 0);
  };
  $('#runBtn').addEventListener('click', () => {
    if (timer) {
      clearInterval(timer); timer = 0; left = Math.max(0, endAt - Date.now());
      $('#runBtn').textContent = 'Resume';
      return;
    }
    endAt = Date.now() + left;
    $('#runBtn').textContent = 'Pause';
    timer = setInterval(() => {
      left = Math.max(0, endAt - Date.now());
      show();
      if (left <= 0) { clearInterval(timer); timer = 0; $('#runBtn').textContent = 'Start again'; left = 180000; }
    }, 250);
  });
  $('#runReset').addEventListener('click', () => {
    clearInterval(timer); timer = 0; left = 180000; $('#runBtn').textContent = 'Start 3 minutes'; show();
  });
}

/* ---------- Drills ---------- */

function renderSections() {
  const box = $('#sections');
  box.innerHTML = '';
  SECTIONS.forEach((s) => {
    const sec = document.createElement('section');
    sec.className = 'stack';
    sec.style.gap = '16px';
    sec.innerHTML = `<div class="section-head"><h2>${esc(s.title)} <span class="muted" style="font-size:.7em">${s.items.length}</span></h2><p>${esc(s.note)}</p></div><div class="drills"></div>`;
    const list = sec.querySelector('.drills');
    s.items.forEach((item, i) => list.appendChild(drillCard(s.kind, item, {
      store, label: `${s.prefix}${i + 1}`, topicName: block.topics?.length > 1 ? TOPIC_NAMES[item.t] : '', onChange: update,
    })));
    box.appendChild(sec);
  });
  if (writes.length) {
    const sec = document.createElement('section');
    sec.className = 'stack';
    sec.style.gap = '16px';
    sec.innerHTML = `<div class="section-head"><h2>Write it from scratch</h2><p>${writes.length > 1 ? 'Pick one if you are short on time. ' : ''}Write it the way you would on paper, then tick what you got right.</p></div><div class="drills"></div>`;
    const list = sec.querySelector('.drills');
    writes.forEach((item, i) => list.appendChild(drillCard('write', item, { store, label: `W${i + 1}`, onChange: update })));
    box.appendChild(sec);
  }
}

/* ---------- Progress + completion ---------- */

function update() {
  const states = scored.map(({ kind, item }) => status(kind, item, store.get(kind, item.id)));
  const answered = states.filter((s) => s !== 'none').length;
  const right = states.filter((s) => s === 'right').length;
  const total = scored.length;
  const pct = total ? Math.round((answered / total) * 100) : 0;
  const isPitch = block.id === 'project';
  $('#progText').textContent = `${answered} of ${total} ${isPitch ? 'questions practised' : 'drills answered'}`;
  $('#progRight').textContent = answered ? `${right} ${isPitch ? 'solid' : 'correct'} (${Math.round((right / answered) * 100)}%)` : '';
  $('#bar span').style.width = `${Math.max(pct, 2)}%`;
  $('#bar').setAttribute('aria-valuenow', String(pct));

  const complete = total > 0 && answered === total;
  if (complete) markLessonDone(COURSE_ID, block.id);
  const done = $('#done');
  if (complete) {
    const weak = isPitch ? scored.filter((x, i) => states[i] === 'wrong').length : total - right;
    done.innerHTML = `<section class="card card--pad done-card rise">
      <div class="stack" style="gap:4px"><h2>Block complete</h2>
        <span class="muted">${right} of ${total} ${isPitch ? 'solid' : 'correct'}.${weak ? ` ${isPitch ? 'Go back over the ones marked "practise again".' : 'Use "Try again" on the ones you missed.'}` : ' Nice work.'}</span></div>
      ${next ? `<a class="btn btn--primary btn--lg" href="${esc(blockHref(next))}">Next: ${esc(next.title)} ${ICON.right(18)}</a>` : ''}
    </section>`;
  } else {
    done.innerHTML = isLessonDone(COURSE_ID, block.id) ? '<p class="muted">You already finished this block once. Answer everything again to see a fresh score.</p>' : '';
  }
}

/* ---------- Clear answers ---------- */

let confirming = false;
$('#resetBlock').addEventListener('click', (e) => {
  const btn = e.currentTarget;
  if (!confirming) {
    confirming = true;
    btn.textContent = 'Click again to clear';
    btn.classList.add('btn--sun');
    setTimeout(() => { confirming = false; btn.textContent = 'Clear my answers'; btn.classList.remove('btn--sun'); }, 4000);
    return;
  }
  confirming = false;
  SECTIONS.forEach((s) => store.clear(s.kind, s.items.map((x) => x.id)));
  store.clear('write', writes.map((x) => x.id));
  if (block.id === 'project') store.clear('list', ['pitch']);
  btn.textContent = 'Clear my answers';
  btn.classList.remove('btn--sun');
  renderIntro();
  renderSections();
  update();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ---------- Reading progress bar ---------- */

const bar = $('#scrollbar');
const onScroll = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
};
addEventListener('scroll', onScroll, { passive: true });

renderIntro();
renderSections();
update();
onScroll();
fillIcons();
