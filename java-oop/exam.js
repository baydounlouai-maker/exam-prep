// Mock exam: 15 questions drawn from every block (8 multiple choice, 3 fill in the blank,
// 2 find the mistake, 2 trace the output). Each answer locks; 70% clears the course.

import { initPage, $, esc, shuffle, ICON, burst, fillIcons, saveQuizScore } from '../assets/js/common.js';
import { COURSE_ID } from './data/blocks.js';
import { TOPIC_NAMES, MCQ, FILL, MISTAKES, TRACE } from './data/bank.js';
import { memoryStore, drillCard, status, fmt } from './drills.js';
import { mountClockChip } from './clock.js';

initPage();
mountClockChip($('#clock'), 'exam');

const PASS = 70;
const MIX = [['mcq', MCQ, 8], ['fill', FILL, 3], ['mis', MISTAKES, 2], ['trace', TRACE, 2]];

let order = [];
let i = 0;
let store = memoryStore();
let results = [];

const questionTitle = (kind, item) => ({
  mcq: item.q,
  fill: item.q,
  mis: 'Find the mistake',
  trace: 'Trace the output',
}[kind]);

function start() {
  order = shuffle(MIX.flatMap(([kind, bank, n]) => shuffle(bank).slice(0, n).map((item) => ({ kind, item }))));
  store = memoryStore();
  results = [];
  i = 0;
  show();
}

function setHeader() {
  const total = order.length;
  const done = i >= total;
  $('#counter').textContent = done ? 'Done' : `Question ${i + 1} of ${total}`;
  const pct = Math.round((results.length / total) * 100);
  $('#bar span').style.width = `${pct}%`;
  $('#bar').setAttribute('aria-valuenow', String(pct));
  $('#score').textContent = `${results.filter((r) => r.right).length} / ${total}`;
}

function show() {
  setHeader();
  if (i >= order.length) return finish();
  const { kind, item } = order[i];
  const quiz = $('#quiz');
  quiz.innerHTML = '';
  const nav = document.createElement('div');
  nav.className = 'row';
  nav.style.justifyContent = 'flex-end';
  const card = drillCard(kind, item, {
    store,
    exam: true,
    label: `${i + 1}/${order.length}`,
    topicName: TOPIC_NAMES[item.t],
    onChange: (s, fresh) => {
      if (s === 'none' || results.length > i) return;
      results.push({ kind, item, right: s === 'right' });
      setHeader();
      const last = i === order.length - 1;
      nav.innerHTML = `<button class="btn btn--primary btn--lg" type="button">${last ? 'See results' : 'Next question'} ${ICON.right(18)}</button>`;
      fresh.after(nav);
      const btn = nav.querySelector('button');
      btn.focus({ preventScroll: true });
      btn.addEventListener('click', () => { i++; show(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
    },
  });
  card.classList.add('qcard', 'rise');
  quiz.appendChild(card);
}

function finish() {
  const total = order.length;
  const right = results.filter((r) => r.right).length;
  const pct = Math.round((right / total) * 100);
  const best = saveQuizScore(COURSE_ID, pct, PASS, 'exam');
  const passed = pct >= PASS;
  const wrong = results.filter((r) => !r.right);
  const byTopic = {};
  wrong.forEach((r) => { byTopic[r.item.t] = (byTopic[r.item.t] || 0) + 1; });
  const weakest = Object.entries(byTopic).sort((a, b) => b[1] - a[1]).slice(0, 2).map(([t]) => TOPIC_NAMES[t]);

  $('#quiz').innerHTML = `<div class="card card--pad results rise">
    <div class="ring" role="img" aria-label="Score: ${right} of ${total}" style="background:conic-gradient(var(--accent) ${pct}%, var(--tint) 0)">
      <div class="ring__inner">${right}/${total}</div>
    </div>
    <h1 class="qtitle">${passed ? 'Passed. You are ready.' : 'Not yet. Review and try a fresh set.'}</h1>
    <p class="muted">${pct}% · best ${best}%${passed ? '' : ` · you need ${PASS}%`}${weakest.length ? ` · most misses in ${weakest.map(esc).join(' and ')}` : ''}</p>
    ${wrong.length ? `<div class="mistakes"><strong>Review these:</strong>${wrong.map((r) => `<div class="mistake">
      <span class="tag" style="margin-right:6px">${esc(TOPIC_NAMES[r.item.t])}</span>
      <strong>${fmt(questionTitle(r.kind, r.item))}</strong><br>${fmt(r.item.e || 'Blank answers: ' + r.item.ans.map((a) => a[0]).join(', '))}</div>`).join('')}</div>` : ''}
    <div class="row" style="justify-content:center;gap:12px">
      <button class="btn btn--primary" type="button" id="again"><span data-icon="redo"></span> New set of questions</button>
      <a class="btn btn--sun" href="cheatsheet.html">Review the cheat sheet</a>
      <a class="btn" href="session.html">Back to the session</a>
    </div>
  </div>`;
  fillIcons($('#quiz'));
  if (passed) burst($('#quiz .ring'));
  $('#again').addEventListener('click', () => { start(); window.scrollTo({ top: 0 }); });
}

start();
