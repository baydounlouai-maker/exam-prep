// Cheat sheet: searchable revision cards with a "Test me" mode that hides the answers.

import { initPage, $, esc, fillIcons } from '../assets/js/common.js';
import { CARDS, SHEET_GROUPS } from './data/cheatsheet.js';
import { codeHTML } from './drills.js';

initPage();

let query = '';
let group = new URLSearchParams(location.search).get('g') || 'all';
if (group !== 'all' && !SHEET_GROUPS.some((g) => g.id === group)) group = 'all';
let testing = false;

$('#filters').innerHTML = [{ id: 'all', label: 'All' }, ...SHEET_GROUPS]
  .map((g) => `<button class="btn" type="button" aria-pressed="${g.id === group}" data-g="${g.id}">${esc(g.label)}</button>`)
  .join('');

// Escape, highlight the search term, then turn `code` into <code>.
function hi(text) {
  let safe = esc(text);
  if (query) {
    const q = esc(query).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    safe = safe.replace(new RegExp(`(${q})`, 'gi'), '<mark>$1</mark>');
  }
  return safe.replace(/`([^`]+)`/g, '<code class="ic">$1</code>');
}

const linkFor = (c) => (c.block === 'exam'
  ? '<a class="cs__l" href="exam.html">Mock exam →</a>'
  : `<a class="cs__l" href="block.html?b=${c.block}">Drill it →</a>`);

function render() {
  const q = query.toLowerCase();
  const cards = CARDS.filter((c) => (group === 'all' || c.block === group)
    && (!q || c.title.toLowerCase().includes(q) || (c.code || '').toLowerCase().includes(q)
      || c.rows.some(([a, b]) => `${a} ${b}`.toLowerCase().includes(q))));
  $('#count').textContent = `${cards.length} card${cards.length === 1 ? '' : 's'}${testing ? ' · tap a hidden answer to reveal it' : ''}`;
  $('#sheet').innerHTML = cards.length ? cards.map((c) => `<article class="cs${c.block === 'exam' ? ' cs--trap' : ''}">
      <div class="cs__head"><h2>${hi(c.title)}</h2>${linkFor(c)}</div>
      <dl>${c.rows.map(([a, b]) => `<dt>${hi(a)}</dt><dd tabindex="${testing ? 0 : -1}">${hi(b)}</dd>`).join('')}</dl>
      ${c.code ? codeHTML(c.code) : ''}
      ${c.tip ? `<div class="cs__tip">${hi(c.tip)}</div>` : ''}
    </article>`).join('') : '<p class="empty">Nothing matches. Try another word.</p>';
}

$('#q').addEventListener('input', (e) => { query = e.target.value.trim(); render(); });
$('#filters').addEventListener('click', (e) => {
  const b = e.target.closest('[data-g]');
  if (!b) return;
  group = b.dataset.g;
  $('#filters').querySelectorAll('[data-g]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  render();
});
$('#test').addEventListener('click', (e) => {
  testing = !testing;
  e.currentTarget.setAttribute('aria-checked', String(testing));
  document.body.classList.toggle('testing', testing);
  render();
});
const reveal = (dd) => { if (testing && dd) dd.classList.toggle('is-shown'); };
$('#sheet').addEventListener('click', (e) => reveal(e.target.closest('dd')));
$('#sheet').addEventListener('keydown', (e) => {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('dd')) { e.preventDefault(); reveal(e.target); }
});

render();
fillIcons();
