// Exercise cards for the Java OOP course: multiple choice, fill in the blank, find the mistake,
// trace the output, write from scratch, and the spoken "present your project" questions.
// Each card keeps its answer in a store (localStorage for blocks, memory for the mock exam)
// and redraws itself after every answer.

import { esc, shuffle, ICON, burst } from '../assets/js/common.js';

/* ---------- Stores ---------- */

export function createStore(key) {
  let data = {};
  try { data = JSON.parse(localStorage.getItem(key)) || {}; } catch { data = {}; }
  const persist = () => { try { localStorage.setItem(key, JSON.stringify(data)); } catch { /* storage blocked */ } };
  return {
    get: (kind, id) => data[kind]?.[id],
    set: (kind, id, val) => { (data[kind] ||= {})[id] = val; persist(); },
    del: (kind, id) => { if (data[kind]) delete data[kind][id]; persist(); },
    clear: (kind, ids) => { ids.forEach((id) => { if (data[kind]) delete data[kind][id]; }); persist(); },
  };
}

export function memoryStore() {
  const data = {};
  return {
    get: (kind, id) => data[kind]?.[id],
    set: (kind, id, val) => { (data[kind] ||= {})[id] = val; },
    del: (kind, id) => { if (data[kind]) delete data[kind][id]; },
    clear: () => {},
  };
}

/* ---------- Text and code ---------- */

/** Escape, then turn `code` spans into <code>. */
export const fmt = (s) => esc(s).replace(/`([^`]+)`/g, '<code class="ic">$1</code>');

const KW = new Set('abstract break case catch class default do else extends final for if implements import interface new null private protected public return static super switch this throw throws try while true false instanceof'.split(' '));
const PRIM = new Set(['int', 'double', 'boolean', 'char', 'long', 'float', 'void']);
const TOK = /(\/\/[^\n]*)|("(?:[^"\\\n]|\\.)*")|('(?:[^'\\\n]|\\.)')|\b([A-Za-z_]\w*)\b|\b(\d+(?:\.\d+)?)\b/g;

/** Java highlighting with strings, comments and numbers (the shared one only does keywords and types). */
export function hl(code) {
  let out = '';
  let last = 0;
  let m;
  TOK.lastIndex = 0;
  while ((m = TOK.exec(code))) {
    out += esc(code.slice(last, m.index));
    if (m[1]) out += `<span class="tk-com">${esc(m[1])}</span>`;
    else if (m[2] || m[3]) out += `<span class="tk-str">${esc(m[2] || m[3])}</span>`;
    else if (m[4]) {
      if (KW.has(m[4])) out += `<span class="tk-kw">${m[4]}</span>`;
      else if (PRIM.has(m[4]) || /^[A-Z]/.test(m[4])) out += `<span class="tk-ty">${m[4]}</span>`;
      else out += m[4];
    } else if (m[5]) out += `<span class="tk-num">${m[5]}</span>`;
    last = TOK.lastIndex;
  }
  return out + esc(code.slice(last));
}

export const codeHTML = (code, bar = '') =>
  `<div class="code">${bar ? `<div class="code__bar"><span class="code__dot"></span><span class="code__dot"></span>${esc(bar)}</div>` : ''}<pre><code>${hl(code)}</code></pre></div>`;

const outputHTML = (text, label) =>
  `<div class="code code--out"><div class="code__bar"><span class="code__dot"></span><span class="code__dot"></span>${esc(label)}</div><pre><code>${esc(text)}</code></pre></div>`;

const norm = (s) => String(s || '').split('\n').map((l) => l.trim().replace(/\s+/g, ' ')).filter(Boolean).join('\n');
const normBlank = (s) => String(s || '').trim().replace(/\s+/g, ' ');
const LETTERS = 'ABCD';

/* ---------- Status ---------- */

/** 'none' | 'right' | 'wrong' (write and checklists: 'none' | 'partial' | 'right'). */
export function status(kind, item, v) {
  switch (kind) {
    case 'mcq': return v == null ? 'none' : v === item.a ? 'right' : 'wrong';
    case 'fill':
      if (!v || !v.checked) return 'none';
      return item.ans.every((acc, i) => acc.includes(normBlank(v.v[i]))) ? 'right' : 'wrong';
    case 'mis': return v == null ? 'none' : item.bad.includes(v) ? 'right' : 'wrong';
    case 'trace': return v && v.res ? v.res : 'none';
    case 'pitch': return v && v.mark ? (v.mark === 'solid' ? 'right' : 'wrong') : 'none';
    case 'write': {
      const n = v && v.checks ? item.checks.filter((_, i) => v.checks[i]).length : 0;
      return n === 0 ? 'none' : n === item.checks.length ? 'right' : 'partial';
    }
    default: return 'none';
  }
}

/* ---------- Cards ---------- */

const optionOrder = new Map(); // item id → display order, fixed for this page load

function stateBadge(s, kind) {
  if (s === 'right') return `<span class="drill__state is-right">${ICON.check(14)} ${kind === 'write' ? 'All ticked' : kind === 'pitch' ? 'Solid' : 'Correct'}</span>`;
  if (s === 'wrong') return `<span class="drill__state is-wrong">${kind === 'pitch' ? 'Practise again' : 'Wrong'}</span>`;
  if (s === 'partial') return '<span class="drill__state">In progress</span>';
  return '';
}

function headHTML(o, kind, s, extra = '') {
  return `<div class="drill__head">
    ${o.label ? `<span class="drill__n">${esc(o.label)}</span>` : ''}
    ${o.topicName ? `<span class="tag">${esc(o.topicName)}</span>` : ''}
    ${extra}
    ${o.exam ? '' : stateBadge(s, kind)}
  </div>`;
}

function fbHTML(right, title, body, retry) {
  return `<div class="feedback ${right ? 'is-right' : 'is-wrong'}" role="status">
    <div class="feedback__body">
      <div class="badge-icon" data-burst>${right ? ICON.check(22) : '<strong style="font-size:22px">!</strong>'}</div>
      <div class="stack" style="gap:6px;min-width:0"><span class="feedback__title">${esc(title)}</span>${body}</div>
    </div>
    ${retry ? '<button class="btn btn--ghost" type="button" data-retry>Try again</button>' : ''}
  </div>`;
}

const el = (html) => {
  const d = document.createElement('div');
  d.innerHTML = html.trim();
  return d.firstElementChild;
};

/**
 * Build one exercise card.
 * o = { store, label?, topicName?, exam? (lock after the first answer), onChange?(status) }
 */
export function drillCard(kind, item, o) {
  const make = { mcq, fill, mis, trace, write, pitch }[kind];
  const card = make(item, o);
  card.classList.add('card', 'card--pad', 'drill');
  card.dataset.kind = kind;
  card.dataset.id = item.id;
  return card;
}

function redraw(card, kind, item, o, celebrate) {
  const fresh = drillCard(kind, item, o);
  card.replaceWith(fresh);
  const s = status(kind, item, o.store.get(kind, item.id));
  if (celebrate && s === 'right') {
    const b = fresh.querySelector('[data-burst]');
    if (b) burst(b);
  }
  o.onChange?.(s, fresh);
  return fresh;
}

function mcq(item, o) {
  const v = o.store.get('mcq', item.id);
  const done = v != null;
  const s = status('mcq', item, v);
  if (!optionOrder.has(item.id)) optionOrder.set(item.id, shuffle(item.o.map((_, i) => i)));
  const order = optionOrder.get(item.id);
  const card = el(`<article>
    ${headHTML(o, 'mcq', s)}
    <p class="drill__q">${fmt(item.q)}</p>
    ${item.code ? codeHTML(item.code) : ''}
    <div class="opts">${order.map((oi, pos) => {
      let cls = '';
      let mark = '';
      if (done) {
        if (oi === item.a) { cls = 'is-right'; mark = `<span class="opt__mark" role="img" aria-label="Correct answer">${ICON.check(22)}</span>`; }
        else if (oi === v) { cls = 'is-wrong'; mark = `<span class="opt__mark" role="img" aria-label="Your answer, incorrect">${ICON.x(22)}</span>`; }
        else cls = 'is-dim';
      }
      return `<button class="opt ${cls}" type="button" data-opt="${oi}" ${done ? 'aria-disabled="true"' : ''}><span class="opt__letter">${LETTERS[pos]}</span><span class="opt__text">${fmt(item.o[oi])}</span>${mark}</button>`;
    }).join('')}</div>
    ${done ? fbHTML(s === 'right', s === 'right' ? 'Correct' : `Not quite. The answer is ${LETTERS[order.indexOf(item.a)]}.`, `<span>${fmt(item.e)}</span>`, !o.exam) : ''}
  </article>`);
  card.querySelectorAll('.opt').forEach((b) => b.addEventListener('click', () => {
    if (o.store.get('mcq', item.id) != null) return;
    o.store.set('mcq', item.id, Number(b.dataset.opt));
    redraw(card, 'mcq', item, o, true);
  }));
  card.querySelector('[data-retry]')?.addEventListener('click', () => {
    o.store.del('mcq', item.id);
    optionOrder.delete(item.id);
    redraw(card, 'mcq', item, o);
  });
  return card;
}

function fill(item, o) {
  const v = o.store.get('fill', item.id) || { v: [], checked: false, shown: false };
  const s = status('fill', item, v);
  const locked = o.exam && v.checked;
  const body = item.code.split(/(\{\{\d+\}\})/).map((part) => {
    const m = part.match(/^\{\{(\d+)\}\}$/);
    if (!m) return hl(part);
    const i = Number(m[1]);
    const w = Math.max(...item.ans[i].map((a) => a.length)) + 2;
    const cls = v.checked ? (item.ans[i].includes(normBlank(v.v[i])) ? 'is-ok' : 'is-no') : '';
    return `<input class="blank ${cls}" data-i="${i}" style="width:${w}ch" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Blank ${i + 1}" value="${esc(v.v[i] || '')}" ${locked ? 'disabled' : ''}>`;
  }).join('');
  const answers = item.ans.map((a, i) => `<li>Blank ${i + 1}: <code class="ic">${esc(a[0])}</code>${a.length > 1 ? ` (also accepted: ${a.slice(1).map((x) => `<code class="ic">${esc(x)}</code>`).join(', ')})` : ''}</li>`).join('');
  const card = el(`<article>
    ${headHTML(o, 'fill', s)}
    <p class="drill__q">${fmt(item.q)}</p>
    <div class="code"><pre><code>${body}</code></pre></div>
    ${locked ? '' : `<div class="row" style="gap:10px">
      <button class="btn btn--primary" type="button" data-check>Check</button>
      ${o.exam ? '' : `<button class="btn" type="button" data-show>${v.shown ? 'Hide answers' : 'Show answers'}</button>`}
    </div>`}
    ${v.checked ? fbHTML(s === 'right', s === 'right' ? 'All blanks correct' : (o.exam ? 'Not quite.' : 'Some blanks are wrong. Fix the orange ones and check again.'), o.exam && s !== 'right' ? `<ul class="plain">${answers}</ul>` : '', false) : ''}
    ${v.shown && !o.exam ? `<div class="reveal"><strong>Answers</strong><ul class="plain">${answers}</ul></div>` : ''}
  </article>`);
  const read = () => {
    const cur = o.store.get('fill', item.id) || { v: [], checked: false, shown: false };
    card.querySelectorAll('input.blank').forEach((inp) => { cur.v[Number(inp.dataset.i)] = inp.value; });
    return cur;
  };
  card.querySelectorAll('input.blank').forEach((inp) => {
    inp.addEventListener('input', () => {
      const cur = read();
      const wasChecked = cur.checked;
      cur.checked = false;
      o.store.set('fill', item.id, cur);
      inp.classList.remove('is-ok', 'is-no');
      if (wasChecked) o.onChange?.('none', card);
    });
    inp.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); card.querySelector('[data-check]')?.click(); }
    });
  });
  card.querySelector('[data-check]')?.addEventListener('click', () => {
    const cur = read();
    if (!cur.v.some((x) => normBlank(x))) { card.querySelector('input.blank')?.focus(); return; }
    cur.checked = true;
    o.store.set('fill', item.id, cur);
    redraw(card, 'fill', item, o, true);
  });
  card.querySelector('[data-show]')?.addEventListener('click', () => {
    const cur = read();
    cur.shown = !cur.shown;
    o.store.set('fill', item.id, cur);
    redraw(card, 'fill', item, o);
  });
  return card;
}

function mis(item, o) {
  const v = o.store.get('mis', item.id);
  const done = v != null;
  const s = status('mis', item, v);
  const ok = s === 'right';
  const lines = item.code.split('\n').map((line, i) => {
    const n = i + 1;
    let cls = '';
    if (done) {
      if (n === v) cls = ok ? 'is-pick-right' : 'is-pick-wrong';
      else if (!ok && n === item.bad[0]) cls = 'is-answer';
    }
    return `<button class="mline ${cls}" type="button" data-line="${n}" ${done ? 'disabled' : ''} aria-label="Line ${n}"><span class="ln-no">${n}</span><span>${hl(line) || ' '}</span></button>`;
  }).join('');
  const card = el(`<article>
    ${headHTML(o, 'mis', s, done ? `<span class="kind-chip">${esc(item.kind)}</span>` : '')}
    <p class="drill__q">${done ? 'Find the mistake' : 'Click the line with the mistake.'}</p>
    <div class="code"><div class="mlines">${lines}</div></div>
    ${done ? fbHTML(ok, ok ? `Correct: line ${v}` : `Not quite. It's line ${item.bad[0]} (marked green).`,
      `<span>${fmt(item.e)}</span><span class="muted" style="font-size:14px;font-weight:600">Fix</span>${codeHTML(item.fix)}`, !o.exam) : ''}
  </article>`);
  card.querySelectorAll('.mline').forEach((b) => b.addEventListener('click', () => {
    if (o.store.get('mis', item.id) != null) return;
    o.store.set('mis', item.id, Number(b.dataset.line));
    redraw(card, 'mis', item, o, true);
  }));
  card.querySelector('[data-retry]')?.addEventListener('click', () => { o.store.del('mis', item.id); redraw(card, 'mis', item, o); });
  return card;
}

function trace(item, o) {
  const v = o.store.get('trace', item.id) || { text: '', res: null, shown: false };
  const s = status('trace', item, v);
  const locked = o.exam && v.res;
  const rows = Math.min(12, Math.max(3, item.out.split('\n').length + 1));
  const card = el(`<article>
    ${headHTML(o, 'trace', s)}
    <p class="drill__q">What does this print?${item.note ? ` <span class="muted" style="font-weight:500">${fmt(item.note)}</span>` : ''}</p>
    ${codeHTML(item.code)}
    <label class="field-label" for="tr-${item.id}">Your output</label>
    <textarea class="answer answer--mono" id="tr-${item.id}" rows="${rows}" spellcheck="false" placeholder="One line of output per line" ${locked ? 'disabled' : ''}></textarea>
    ${locked ? '' : `<div class="row" style="gap:10px">
      <button class="btn btn--primary" type="button" data-check>Check</button>
      ${o.exam ? '' : `<button class="btn" type="button" data-show>${v.shown ? 'Hide answer' : 'Show answer'}</button>`}
      <span class="muted" style="font-size:14px">Spacing and blank lines don't matter.</span>
    </div>`}
    ${v.res ? fbHTML(v.res === 'right', v.res === 'right' ? 'Correct' : 'Not quite. Compare with the expected output.', `<span>${fmt(item.e)}</span>`, false) : ''}
    ${(v.shown && !o.exam) || (v.res === 'wrong') ? outputHTML(item.out, 'Expected output') : ''}
  </article>`);
  const ta = card.querySelector('textarea');
  ta.value = v.text || '';
  ta.addEventListener('input', () => {
    const cur = o.store.get('trace', item.id) || { text: '', res: null, shown: false };
    cur.text = ta.value;
    o.store.set('trace', item.id, cur);
  });
  card.querySelector('[data-check]')?.addEventListener('click', () => {
    if (!norm(ta.value)) { ta.focus(); return; }
    const cur = o.store.get('trace', item.id) || { text: '', res: null, shown: false };
    cur.text = ta.value;
    cur.res = norm(ta.value) === norm(item.out) ? 'right' : 'wrong';
    o.store.set('trace', item.id, cur);
    redraw(card, 'trace', item, o, true);
  });
  card.querySelector('[data-show]')?.addEventListener('click', () => {
    const cur = o.store.get('trace', item.id) || { text: ta.value, res: null, shown: false };
    cur.text = ta.value;
    cur.shown = !cur.shown;
    o.store.set('trace', item.id, cur);
    redraw(card, 'trace', item, o);
  });
  return card;
}

function umlBox(c) {
  const sec = (rows) => `<div class="uml__sec">${rows.map((r) => `<div class="uml__row"><span class="vis">${esc(r[0])}</span><span class="uml__txt">${esc(r.slice(2))}</span></div>`).join('')}</div>`;
  return `<div class="uml write-uml__box"><div class="uml__name"><span class="uml__title">${esc(c.name)}</span></div>${sec(c.fields)}${sec(c.methods)}</div>`;
}

function write(item, o) {
  const v = o.store.get('write', item.id) || { code: '', checks: [], shown: false };
  const s = status('write', item, v);
  const ticked = item.checks.filter((_, i) => v.checks[i]).length;
  const uml = item.uml ? `<div class="write-uml" role="img" aria-label="UML: ${esc(item.uml.left.name)} has ${esc(item.uml.mult[1])} ${esc(item.uml.right.name)} (aggregation)">
      ${umlBox(item.uml.left)}
      <div class="write-uml__link"><span class="write-uml__mult">${esc(item.uml.mult[0])}</span><span class="write-uml__mult">${esc(item.uml.mult[1])}</span>
        <svg width="110" height="24" viewBox="0 0 110 24" aria-hidden="true"><line x1="26" y1="12" x2="110" y2="12" stroke-width="2.5"/><polygon points="2,12 14,4 26,12 14,20" stroke-width="2.5" stroke-linejoin="round"/></svg></div>
      ${umlBox(item.uml.right)}
    </div>` : '';
  const card = el(`<article>
    ${headHTML(o, 'write', s, '<span class="kind-chip kind-chip--write">Write from scratch</span>')}
    <h3 class="drill__title">${esc(item.title)}</h3>
    ${uml ? `<div class="write-uml__scroll">${uml}</div>` : ''}
    <ol class="steps">${item.task.map((t) => `<li>${fmt(t)}</li>`).join('')}</ol>
    ${item.test ? `<span class="field-label">Test it with this in main</span>${codeHTML(item.test)}` : ''}
    ${outputHTML(item.out, 'Expected output')}
    <label class="field-label" for="wr-${item.id}">Your answer (or write it on paper)</label>
    <textarea class="answer answer--mono" id="wr-${item.id}" rows="12" spellcheck="false" placeholder="public class …"></textarea>
    <div class="row" style="gap:10px"><button class="btn" type="button" data-show>${v.shown ? 'Hide the model answer' : 'Show the model answer'}</button></div>
    ${v.shown ? codeHTML(item.model, 'Model answer') : ''}
    <div class="reveal"><div class="row row--between"><strong>Mark your answer</strong><span class="tick-score">${ticked}/${item.checks.length}</span></div>
      <div class="checks">${item.checks.map((c, i) => `<label><input type="checkbox" data-c="${i}" ${v.checks[i] ? 'checked' : ''}><span>${fmt(c)}</span></label>`).join('')}</div>
    </div>
  </article>`);
  const ta = card.querySelector('textarea');
  ta.value = v.code || '';
  const cur = () => o.store.get('write', item.id) || { code: ta.value, checks: [], shown: false };
  ta.addEventListener('input', () => { const c = cur(); c.code = ta.value; o.store.set('write', item.id, c); });
  ta.addEventListener('keydown', (e) => {
    if (e.key === 'Tab' && !e.shiftKey) {
      e.preventDefault();
      ta.setRangeText('    ', ta.selectionStart, ta.selectionEnd, 'end');
      ta.dispatchEvent(new Event('input'));
    }
  });
  card.querySelector('[data-show]').addEventListener('click', () => { const c = cur(); c.shown = !c.shown; o.store.set('write', item.id, c); redraw(card, 'write', item, o); });
  card.querySelectorAll('[data-c]').forEach((cb) => cb.addEventListener('change', () => {
    const c = cur();
    c.checks[Number(cb.dataset.c)] = cb.checked;
    o.store.set('write', item.id, c);
    const n = item.checks.filter((_, i) => c.checks[i]).length;
    card.querySelector('.tick-score').textContent = `${n}/${item.checks.length}`;
    const st = status('write', item, c);
    const head = card.querySelector('.drill__head');
    head.querySelector('.drill__state')?.remove();
    head.insertAdjacentHTML('beforeend', stateBadge(st, 'write'));
    o.onChange?.(st, card);
  }));
  return card;
}

function pitch(item, o) {
  const v = o.store.get('pitch', item.id) || { open: false, mark: null };
  const s = status('pitch', item, v);
  const card = el(`<article>
    ${headHTML(o, 'pitch', s)}
    <p class="drill__q drill__q--big">${fmt(item.q)}</p>
    ${v.open ? `<div class="reveal"><strong>A strong answer covers</strong><ul class="plain">${item.covers.map((c) => `<li>${fmt(c)}</li>`).join('')}</ul></div>
      <div class="row" style="gap:10px"><span class="muted" style="font-weight:600">How did you do?</span>
        <button class="btn ${v.mark === 'solid' ? 'btn--primary' : ''}" type="button" data-mark="solid" aria-pressed="${v.mark === 'solid'}">${ICON.check(16)} Solid</button>
        <button class="btn ${v.mark === 'shaky' ? 'btn--sun' : ''}" type="button" data-mark="shaky" aria-pressed="${v.mark === 'shaky'}">Shaky, practise again</button>
      </div>`
    : `<div class="row" style="gap:12px"><span class="muted">Say your answer out loud first, using your own project.</span>
        <button class="btn btn--primary" type="button" data-open>${ICON.eye(16)} Show what to cover</button></div>`}
    <span data-burst class="burst-anchor"></span>
  </article>`);
  card.querySelector('[data-open]')?.addEventListener('click', () => { o.store.set('pitch', item.id, { ...v, open: true }); redraw(card, 'pitch', item, o); });
  card.querySelectorAll('[data-mark]').forEach((b) => b.addEventListener('click', () => {
    o.store.set('pitch', item.id, { ...v, open: true, mark: b.dataset.mark });
    redraw(card, 'pitch', item, o, b.dataset.mark === 'solid');
  }));
  return card;
}
