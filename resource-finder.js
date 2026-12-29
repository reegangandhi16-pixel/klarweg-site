/* Search the links already on this page. No network request, query log or storage. */
(function () {
  'use strict';
  const scope = document.currentScript.dataset.finder;
  const main = document.querySelector('main');
  const heading = main && main.querySelector('h1');
  if (!heading || main.querySelector('#lesson-finder')) return;

  const options = {
    resources: ['Find a lesson or worksheet', 'e.g. missed connection, A2 listening'],
    practice: ['Find a practice set', 'e.g. A1 articles, B2 vocabulary'],
    library: ['Find a book, exam or topic', 'e.g. Netzwerk A2, Goethe B1'],
    verbs: ['Look up a verb or one of its forms', 'e.g. sein, gewesen, होना']
  };
  const [label, example] = options[scope];
  const tidy = text => text.replace(/\s+/g, ' ').trim();
  // Keep Hindi vowel signs. Also accept umlauts typed as ae, oe or ue.
  const fold = text => tidy(text.toLowerCase().replace(/ß/g, 'ss')
    .replace(/[äöü]/g, ch => ({ä:'ae', ö:'oe', ü:'ue'})[ch])
    .replace(/[-/,.:()·–—]+/g, ' '));
  const entries = [];
  const seen = new Set();
  const selector = {
    resources: 'section:not(.page-hero) a[href]',
    practice: '.practice-group a[href]',
    library: '#guide-results a[href]',
    verbs: 'table a[href]'
  }[scope];
  for (const link of main.querySelectorAll(selector)) {
    const name = tidy(link.textContent);
    const target = new URL(link.href);
    if (!name || target.origin !== location.origin || target.pathname === location.pathname
        || seen.has(target.pathname) || /\.(pdf|docx?)$/i.test(target.pathname)) continue;
    seen.add(target.pathname);
    const context = scope === 'verbs' ? link.closest('tr').textContent
      : scope === 'practice' ? link.closest('.practice-group').querySelector('h3').textContent
      : scope === 'library' ? link.closest('[data-level]').dataset.level : '';
    const fields = [name, target.pathname.replace(/\.html$/, ''), context];
    const words = fold(fields.join(' '));
    entries.push({ name, href: link.href, key: fold(name), words: words + ' ' + words.replace(/([aou])e/g, '$1') });
  }
  if (!entries.length) return;

  const box = document.createElement('section');
  box.id = 'lesson-finder';
  box.setAttribute('role', 'search');
  box.setAttribute('aria-label', label);
  box.innerHTML = '<label for="lesson-query"></label><div><input id="lesson-query" type="search" maxlength="90" autocomplete="off" aria-controls="lesson-matches">' +
    '<button type="button">Clear</button></div><p role="status"></p><ul id="lesson-matches"></ul>';
  box.querySelector('label').textContent = label;
  const input = box.querySelector('input');
  input.placeholder = example;
  const status = box.querySelector('p');
  const list = box.querySelector('ul');
  const render = () => {
    const q = fold(input.value);
    list.replaceChildren();
    if (!q) { status.textContent = ''; return; }
    const terms = q.split(' ');
    const found = entries.filter(row => terms.every(term => row.words.includes(term)));
    const rank = row => row.key === q ? 0 : row.key.startsWith(q) ? 1 : row.key.includes(q) ? 2 : 3;
    found.sort((a,b) => rank(a) - rank(b));
    const n = found.length;
    status.textContent = !n ? 'No matches. Try a shorter phrase or browse the topics below.'
      : n > 12 ? 'Showing 12 of ' + n + ' matches. Add a word to narrow the list.'
      : n === 1 ? '1 match' : n + ' matches';
    for (const row of found.slice(0,12)) {
      const a = document.createElement('a');
      a.textContent = row.name;
      a.href = row.href;
      const li = document.createElement('li');
      li.append(a);
      list.append(li);
    }
  };
  input.addEventListener('input', render);
  box.querySelector('button').addEventListener('click', () => {
    input.value = '';
    render();
    input.focus();
  });
  (main.querySelector('.pdf-library-intro, .guide-answer, .lede') || heading).after(box);
  if (scope === 'library') {
    const openMethod = () => {
      if (!location.hash.startsWith('#method-')) return;
      const section = document.getElementById(location.hash.slice(1));
      if (section && section.matches('.study-methods details')) section.open = true;
    };
    openMethod();
    window.addEventListener('hashchange', openMethod);
  }
})();
