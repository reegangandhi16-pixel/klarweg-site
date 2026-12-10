/* ============================================================
   KLARWEG · DASHBOARD  (dashboard/kw-dashboard.js)
   ------------------------------------------------------------
   The learner's home screen. Read-only over learning progress:
   it never writes a chapter record.

   Sources
     - Chapters, phases, links: KW_DASHBOARD_LEVELS, generated from
       the level roadmaps (scripts/build-dashboard-data.mjs).
     - Progress: the chapter's own localStorage record "kw-ch-<id>",
       read through KWRoadmapProgress (same rules as the roadmaps);
       signed in, KWProgressSync.syncAll() first brings this browser
       in line with the account.
     - Access: KWAuth.hasLevel() (server answer). Chapter 1 of every
       level is free. Until auth resolves everything else is locked.

   Stored by this page only (this device, nothing sent anywhere)
     kw-dash-profile  { level, purpose, timeframe, focus, done, setAt }
     kw-dash-today    { day, ticked: { chapter|words|skill: true } }
   ============================================================ */
(function (global) {
  'use strict';
  var doc = global.document;
  var DATA = global.KW_DASHBOARD_LEVELS || {};
  var RP = global.KWRoadmapProgress;
  var ORDER = ['a1', 'a2', 'b1', 'b2', 'c1', 'c2'];
  var PROFILE_KEY = 'kw-dash-profile';
  var TODAY_KEY = 'kw-dash-today';
  var ROOT = '../';

  var SKILL_PAGES = {
    lesen:     { a1: 'german-a1-reading-comprehension.html', a2: 'german-a2-reading-comprehension.html', b1: 'german-b1-reading-comprehension.html', b2: 'german-b2-reading-comprehension.html', c1: 'german-reading-match-headings.html', c2: 'german-reading-match-headings.html' },
    hoeren:    { a1: 'german-a1-listening-practice.html', a2: 'german-a2-listening-practice.html', b1: 'german-b1-listening-key-details.html', b2: 'german-b2-listening-practice.html', c1: 'german-listening-without-subtitles.html', c2: 'german-listening-without-subtitles.html' },
    schreiben: { a1: 'german-email-to-friend.html', a2: 'german-a2-writing-practice-online.html', b1: 'german-b1-writing-prompts.html', b2: 'german-b2-writing-prompts.html', c1: 'german-letter-writing.html', c2: 'german-letter-writing.html' },
    sprechen:  { a1: 'german-self-introduction.html', a2: 'german-a2-speaking-questions.html', b1: 'goethe-b1-speaking-partner-topics.html', b2: 'german-b2-speaking-practice-online.html', c1: 'german-conversation-practice-online.html', c2: 'german-conversation-practice-online.html' }
  };
  var SKILL_LABEL = { lesen: ['Lesen', 'Reading'], hoeren: ['Hören', 'Listening'], schreiben: ['Schreiben', 'Writing'], sprechen: ['Sprechen', 'Speaking'] };
  var PURPOSE_LABEL = { exam: 'Goethe / telc exam', ausbildung: 'Ausbildung or a job', study: 'University in Germany', self: 'For myself' };
  var TIMEFRAME = { '1m': { weeks: 4, label: 'Within a month' }, '3m': { weeks: 12, label: 'In 1 to 3 months' }, '6m': { weeks: 24, label: 'In 3 to 6 months' }, none: { weeks: 0, label: 'No date yet' } };

  var ICON = {
    arrow: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 4l6 6-6 6"/></svg>',
    check: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10.5 8 14.5 16 6"/></svg>',
    lock: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="9" width="12" height="8" rx="2"/><path d="M7 9V6.5a3 3 0 0 1 6 0V9"/></svg>',
    clock: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M10 6v4l3 2"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zm0 0A2 2 0 0 0 6 22h13"/></svg>',
    bookmark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4z"/></svg>',
    lesen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H2zM22 5h-7a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h8z"/></svg>',
    hoeren: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1v-6h3zM3 19a2 2 0 0 0 2 2h1v-6H3z"/></svg>',
    schreiben: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',
    sprechen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10v1a7 7 0 0 0 14 0v-1M12 18v4"/></svg>'
  };

  /* ---------- small helpers ---------- */
  function $(sel, root) { return (root || doc).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || doc).querySelectorAll(sel)); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function pad(n) { return String(n).padStart(2, '0'); }
  function readJSON(key) { try { var v = JSON.parse(global.localStorage.getItem(key) || 'null'); return v && typeof v === 'object' ? v : null; } catch (e) { return null; } }
  function writeJSON(key, v) { try { global.localStorage.setItem(key, JSON.stringify(v)); } catch (e) {} }
  function minutes(d) { var m = /(\d+)\s*min/.exec(d || ''); return m ? +m[1] : 0; }
  function dayKey(d) { d = d || new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function auth() { return global.KWAuth ? global.KWAuth.getState() : { status: 'anonymous', authenticated: false }; }
  function authResolved() { var s = auth().status; return s === 'authenticated' || s === 'anonymous'; }

  /* ---------- progress ---------- */
  function record(href) {
    var id = RP && RP.chapterId(href);
    if (!id) return null;
    try { var r = JSON.parse(global.localStorage.getItem('kw-ch-' + id) || 'null'); return r && typeof r === 'object' ? r : null; } catch (e) { return null; }
  }
  function chapterState(level, c) {
    var free = c.n === 1;
    var locked = !free && !(global.KWAuth && global.KWAuth.hasLevel(DATA[level].code));
    var p = c.href && RP ? RP.read(c.href) : { status: 'not-started', pct: 0 };
    var rec = c.href ? record(c.href) : null;
    var words = 0, xp = 0;
    if (rec) {
      if (rec.learned && typeof rec.learned === 'object') words = Object.keys(rec.learned).filter(function (k) { return rec.learned[k] === true || (rec.learned[k] && typeof rec.learned[k] === 'object'); }).length;
      if (typeof rec.xpEarned === 'number' && isFinite(rec.xpEarned) && rec.xpEarned >= 0 && typeof rec.xpMax === 'number' && rec.xpEarned <= rec.xpMax) xp = rec.xpEarned;
    }
    return { c: c, free: free, locked: locked, status: p.status, pct: p.pct, words: words, xp: xp };
  }
  function levelSummary(level) {
    var L = DATA[level];
    var rows = L.chapters.map(function (c) { return chapterState(level, c); });
    var done = rows.filter(function (r) { return r.status === 'completed'; }).length;
    var prog = rows.filter(function (r) { return r.status === 'in-progress'; }).length;
    var next = rows.filter(function (r) { return r.status === 'in-progress'; })[0] ||
               rows.filter(function (r) { return r.status !== 'completed'; })[0] || null;
    return {
      level: level, L: L, rows: rows, done: done, prog: prog, next: next,
      total: rows.length,
      words: rows.reduce(function (a, r) { return a + r.words; }, 0),
      xp: rows.reduce(function (a, r) { return a + r.xp; }, 0),
      owned: !!(global.KWAuth && global.KWAuth.hasLevel(L.code)),
      touched: done + prog > 0
    };
  }
  function phaseOf(L, n) {
    for (var i = 0; i < L.phases.length; i++) { var r = L.phases[i].range; if (n >= r[0] && n <= r[1]) return i; }
    return 0;
  }

  /* ---------- profile ---------- */
  function profile() { return readJSON(PROFILE_KEY) || {}; }
  function saveProfile(p) { writeJSON(PROFILE_KEY, p); }
  function currentLevel() {
    var p = profile();
    if (p.level && DATA[p.level]) return p.level;
    var touched = ORDER.filter(function (l) { return DATA[l] && levelSummary(l).touched; });
    if (touched.length) return touched[touched.length - 1];
    var owned = ORDER.filter(function (l) { return DATA[l] && global.KWAuth && global.KWAuth.hasLevel(DATA[l].code); });
    return owned.length ? owned[0] : 'a1';
  }

  /* ---------- header ---------- */
  function renderHeader() {
    var now = new Date(), h = now.getHours();
    var hello = h < 11 ? 'Guten Morgen' : h < 18 ? 'Guten Tag' : 'Guten Abend';
    var st = auth();
    var first = st.user && st.user.name ? String(st.user.name).trim().split(/\s+/)[0] : '';
    $('.js-greet').innerHTML = esc(hello) + (first ? ', <em>' + esc(first) + '</em>.' : '.');
    try { $('.js-date').textContent = now.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' }); } catch (e) {}
    $$('.js-avatar').forEach(function (a) { a.textContent = first ? first.charAt(0).toUpperCase() : '?'; });
    var name = $('.js-who-name'), sub = $('.js-who-sub');
    if (st.authenticated) {
      name.textContent = st.user.name || 'Your account';
      var owned = global.KWAuth.ownedLevels();
      sub.textContent = st.hasFullAccess ? 'Lifetime access' : owned.length ? owned.join(' · ') + ' unlocked' : 'Free chapters';
    } else if (authResolved()) {
      name.textContent = 'Guest';
      sub.textContent = 'Sign in to sync progress';
    }
  }

  /* ---------- hero: next chapter ---------- */
  function renderHero(S) {
    var L = S.L, r = S.next;
    var eyebrow = $('.js-hero-eyebrow'), title = $('.js-hero-title'), text = $('.js-hero-text'), meta = $('.js-hero-meta');
    var btn = $('.js-hero-btn'), alt = $('.js-hero-alt'), bar = $('.js-hero-bar');
    alt.textContent = ''; alt.removeAttribute('href'); alt.hidden = true;
    if (!r) {
      eyebrow.textContent = L.code + ' · complete';
      title.innerHTML = 'Every ' + esc(L.code) + ' chapter is <em>done</em>.';
      text.textContent = 'All ' + S.total + ' chapters complete. The next level starts where this one ends.';
      meta.innerHTML = '';
      bar.querySelector('i').style.width = '100%';
      var nxt = ORDER[ORDER.indexOf(S.level) + 1];
      if (nxt && DATA[nxt]) { btn.innerHTML = 'Open ' + DATA[nxt].code + ' ' + ICON.arrow; btn.href = '#'; btn.onclick = function (e) { e.preventDefault(); setLevel(nxt); }; }
      else { btn.innerHTML = 'Review ' + esc(L.code) + ' ' + ICON.arrow; btn.href = ROOT + S.level + '.html'; btn.onclick = null; }
      return;
    }
    btn.onclick = null;
    var c = r.c, ph = L.phases[phaseOf(L, c.n)];
    eyebrow.textContent = (r.status === 'in-progress' ? 'Continue · ' : 'Next · ') + L.code + ' · ' + pad(c.n);
    title.innerHTML = '<em>' + esc(c.title) + '</em>';
    meta.innerHTML = '<span>' + ICON.clock + esc(c.duration || '') + '</span>' +
      (ph ? '<span>' + esc(ph.title) + '</span>' : '') +
      '<span>' + S.done + ' / ' + S.total + ' chapters done</span>';
    var pct = r.status === 'in-progress' ? (r.pct == null ? 5 : r.pct) : 0;
    bar.querySelector('i').style.width = pct + '%';
    bar.setAttribute('aria-valuenow', String(pct));
    if (r.locked) {
      text.textContent = authResolved()
        ? 'This chapter is part of the full ' + L.code + ' course. Chapter 1 stays free.'
        : 'Checking your access…';
      btn.innerHTML = 'Unlock ' + esc(L.code) + ' ' + ICON.arrow;
      btn.href = ROOT + S.level + '.html#pricing';
      var free = S.rows[0];
      if (free && free.c.href) { alt.hidden = false; alt.href = ROOT + free.c.href; alt.innerHTML = (free.status === 'completed' ? 'Revisit' : 'Open') + ' free Chapter 1 ' + ICON.arrow; }
    } else {
      text.textContent = r.status === 'in-progress'
        ? (r.pct != null ? r.pct + '% of this chapter done. Pick up where you stopped.' : 'You started this chapter. Pick up where you stopped.')
        : 'Story, grammar, words and a short quiz, in one chapter.';
      btn.innerHTML = (r.status === 'in-progress' ? 'Continue chapter ' : 'Begin chapter ') + ICON.arrow;
      btn.href = ROOT + c.href;
    }
  }

  /* ---------- route map ---------- */
  var openPhase = null;
  function renderRoute(S) {
    var L = S.L, route = $('.js-route');
    $('.js-route-eyebrow').textContent = L.code + ' · ' + L.name;
    $('.js-route-title').textContent = 'Your route through ' + L.code;
    var here = S.next ? phaseOf(L, S.next.c.n) : L.phases.length - 1;
    if (openPhase == null || openPhase >= L.phases.length) openPhase = here;
    var html = '<span class="fill" aria-hidden="true"></span>';
    L.phases.forEach(function (p, i) {
      var rows = S.rows.filter(function (r) { return r.c.n >= p.range[0] && r.c.n <= p.range[1]; });
      var d = rows.filter(function (r) { return r.status === 'completed'; }).length;
      var cls = d === rows.length ? 'done' : i === here ? 'here' : '';
      html += '<div class="stop ' + cls + (i === openPhase ? ' open-sel' : '') + '" role="listitem">' +
        '<button type="button" data-phase="' + i + '" aria-expanded="' + (i === openPhase) + '" aria-label="Stage ' + (i + 1) + ': ' + esc(p.title) + ', ' + d + ' of ' + rows.length + ' chapters done">' +
        '<span class="dot">' + (cls === 'done' ? ICON.check : pad(i + 1)) + '</span>' +
        (i === here && cls !== 'done' ? '<span class="here-tag">You are here</span>' : '') +
        '<b>' + esc(p.title) + '</b><small>' + d + ' / ' + rows.length + '</small></button></div>';
    });
    route.innerHTML = html;
    $$('button[data-phase]', route).forEach(function (b) {
      b.addEventListener('click', function () { openPhase = +b.getAttribute('data-phase'); renderRoute(S); });
    });
    renderPhaseList(S, openPhase);
    global.requestAnimationFrame(function () { placeFill(route, here); });
    var hereEl = route.querySelectorAll('.stop')[here];
    if (hereEl && route.scrollWidth > route.clientWidth) route.scrollLeft = Math.max(0, hereEl.offsetLeft - route.clientWidth / 2 + hereEl.offsetWidth / 2);
  }
  function placeFill(route, here) {
    var dots = route.querySelectorAll('.dot'), fill = route.querySelector('.fill');
    if (!dots.length || !fill) return;
    var r0 = route.getBoundingClientRect();
    var a = dots[0].getBoundingClientRect(), b = dots[Math.min(here, dots.length - 1)].getBoundingClientRect();
    var left = a.left - r0.left + route.scrollLeft + a.width / 2;
    fill.style.left = left + 'px';
    fill.style.width = Math.max(0, (b.left - a.left)) + 'px';
  }
  function chipHTML(S, r) {
    var c = r.c, cls = '', s = '', href;
    if (r.locked) { cls = 'locked'; s = ICON.lock; href = ROOT + S.level + '.html#pricing'; }
    else {
      href = ROOT + c.href;
      if (r.status === 'completed') { cls = 'done'; s = ICON.check; }
      else if (r.status === 'in-progress') { cls = 'prog'; s = r.pct != null ? r.pct + '%' : 'started'; }
      else s = esc(c.duration || '');
    }
    var state = r.locked ? 'locked' : r.status === 'completed' ? 'completed' : r.status === 'in-progress' ? 'in progress' : 'not started';
    return '<a class="chip ' + cls + '" href="' + href + '" aria-label="Chapter ' + c.n + ': ' + esc(c.title) + ', ' + state + '">' +
      '<span class="n">' + pad(c.n) + '</span><span class="t">' + esc(c.title) + '</span><span class="s">' + s + '</span></a>';
  }
  function renderPhaseList(S, i) {
    var p = S.L.phases[i], box = $('.js-phase-list');
    if (!p) { box.innerHTML = ''; return; }
    var rows = S.rows.filter(function (r) { return r.c.n >= p.range[0] && r.c.n <= p.range[1]; });
    box.innerHTML = '<h3><span>Stage ' + (i + 1) + ' · ' + esc(p.title) + '</span><span class="small muted">Chapters ' + p.range[0] + '–' + p.range[1] + '</span></h3>' +
      '<div class="chips">' + rows.map(function (r) { return chipHTML(S, r); }).join('') + '</div>';
  }

  /* ---------- progress ring ---------- */
  function renderProgress(S) {
    var pct = S.total ? Math.round(S.done / S.total * 100) : 0;
    $('.js-prog-title').textContent = S.L.code + ' progress';
    var C = 2 * Math.PI * 52;
    var ring = $('.js-ring');
    ring.setAttribute('stroke-dasharray', C.toFixed(2));
    ring.setAttribute('stroke-dashoffset', (C * (1 - pct / 100)).toFixed(2));
    $('.js-ring-pct').textContent = pct + '%';
    ring.closest('.ring').setAttribute('aria-label', S.done + ' of ' + S.total + ' ' + S.L.code + ' chapters complete');
    $('.js-st-done').textContent = S.done + ' / ' + S.total;
    $('.js-st-prog').textContent = String(S.prog);
    $('.js-st-words').textContent = String(S.words);
    $('.js-st-left').textContent = String(S.total - S.done);
  }

  /* ---------- today ---------- */
  function todayState() {
    var t = readJSON(TODAY_KEY);
    if (!t || t.day !== dayKey()) t = { day: dayKey(), ticked: {} };
    if (!t.ticked || typeof t.ticked !== 'object') t.ticked = {};
    return t;
  }
  function renderToday(S) {
    var P = profile(), t = todayState();
    var focus = SKILL_PAGES[P.focus] ? P.focus : 'hoeren';
    var tasks = [];
    var r = S.next;
    if (r && !r.locked) tasks.push({ id: 'chapter', icon: ICON.book, title: (r.status === 'in-progress' ? 'Continue ' : 'Begin ') + S.L.code + ' · ' + pad(r.c.n), desc: r.c.title + (r.c.duration ? ' · ' + r.c.duration : ''), href: ROOT + r.c.href });
    else if (r && r.locked) tasks.push({ id: 'chapter', icon: ICON.book, title: 'Revisit Chapter 1', desc: S.rows[0].c.title, href: ROOT + S.rows[0].c.href });
    else tasks.push({ id: 'chapter', icon: ICON.book, title: 'Review a finished chapter', desc: 'Pick any ' + S.L.code + ' chapter from your route', href: ROOT + S.level + '.html' });
    tasks.push(wordsTask());
    tasks.push({ id: 'skill', icon: ICON[focus], title: SKILL_LABEL[focus][0] + ' practice', desc: SKILL_LABEL[focus][1] + ' · ' + S.L.code + ' level', href: ROOT + SKILL_PAGES[focus][S.level] });

    tasks.forEach(function (k) { if (k.done) t.ticked[k.id] = true; });
    var n = tasks.filter(function (k) { return t.ticked[k.id]; }).length;
    $('.js-today-count').textContent = n + ' / ' + tasks.length;
    var box = $('.js-today');
    box.innerHTML = tasks.map(function (k) {
      var on = !!t.ticked[k.id];
      return '<div class="task' + (on ? ' ticked' : '') + '">' +
        '<button class="tick" type="button" data-tick="' + k.id + '" aria-pressed="' + on + '" aria-label="Mark ' + esc(k.title) + ' as done">' + ICON.check + '</button>' +
        '<span class="ic">' + k.icon + '</span>' +
        '<a class="body" href="' + esc(k.href) + '" data-go="' + k.id + '"><div class="tt">' + esc(k.title) + '</div><div class="td">' + esc(k.desc) + '</div></a>' +
        '<span class="go">' + ICON.arrow + '</span></div>';
    }).join('');
    $$('[data-tick]', box).forEach(function (b) {
      b.addEventListener('click', function () {
        var s = todayState(), id = b.getAttribute('data-tick');
        if (s.ticked[id]) delete s.ticked[id]; else s.ticked[id] = true;
        writeJSON(TODAY_KEY, s); renderToday(S);
      });
    });
    // Opening the practice / words task counts as doing it today; the chapter
    // task is ticked by the learner (finishing a chapter takes longer than a click).
    $$('[data-go]', box).forEach(function (a) {
      a.addEventListener('click', function () {
        var id = a.getAttribute('data-go');
        if (id === 'chapter') return;
        var s = todayState(); s.ticked[id] = true; writeJSON(TODAY_KEY, s);
      });
    });
  }

  /* ---------- spaced review of saved words ----------
     The schedule lives on the account (account/review.html grades each
     word and the server sets its next date). The dashboard only reads
     it: how many words are due now, and when the next one comes back. */
  var review = { state: 'idle', due: 0, total: 0, next: null };
  function loadReview() {
    var A = global.KW_Account;
    if (!A || !A.Saved || !auth().authenticated || review.state === 'loading') return;
    review.state = 'loading';
    A.Saved.all().then(function (res) {
      if (!res || !res.ok) { review.state = 'error'; return; }
      var now = Date.now(), due = 0, next = null;
      res.words.forEach(function (w) {
        var d = w.srs && typeof w.srs.due === 'number' ? w.srs.due : now;
        if (d <= now) due++; else if (next == null || d < next) next = d;
      });
      review = { state: 'ok', due: due, total: res.words.length, next: next };
      render();
    }).catch(function () { review.state = 'error'; });
  }
  function inDays(t) {
    var d = Math.round((t - Date.now()) / 86400000);
    return d <= 0 ? 'later today' : d === 1 ? 'tomorrow' : 'in ' + d + ' days';
  }
  function wordsTask() {
    var base = { id: 'words', icon: ICON.bookmark };
    if (!auth().authenticated) return Object.assign(base, { title: 'Review your saved words', desc: 'Sign in: saved words come back right before you forget them', href: ROOT + 'account/saved-words.html' });
    if (review.state !== 'ok') return Object.assign(base, { title: 'Review your saved words', desc: 'Checking what is due…', href: ROOT + 'account/review.html' });
    if (!review.total) return Object.assign(base, { title: 'Save words to review', desc: 'Tap the bookmark on any word in a chapter', href: ROOT + 'account/saved-words.html' });
    if (review.due) return Object.assign(base, { title: 'Review ' + review.due + (review.due === 1 ? ' word' : ' words'), desc: 'Due now · about ' + Math.max(1, Math.ceil(review.due / 6)) + ' min', href: ROOT + 'account/review.html' });
    return Object.assign(base, { title: 'Reviews done', desc: review.total + ' saved · next ' + (review.next ? inDays(review.next) : 'soon'), href: ROOT + 'account/saved-words.html', done: true });
  }

  /* ---------- coming up: next live class + Goethe B1 mock progress ----------
     Read-only, signed in only, from routes the account already serves:
       GET /consult/bookings    ₹100 demo / consultation (same as My Account)
       GET /enrol/enrolments    live courses
       GET /exam/v1/attempts    finished mock exams + Modelltest progress
     Any that fails or is empty simply adds no row; the card hides when
     there is nothing to show. */
  var upnext = { state: 'idle', items: [] };
  var TEACHERS = { 'reegan-gandhi': 'Reegan Gandhi' };
  var MODULE_DE = { lesen: 'Lesen', hoeren: 'Hören', schreiben: 'Schreiben', sprechen: 'Sprechen' };
  function istDate(date, slot) {
    // date "2026-12-12", slot "19:00" in IST → ms
    var p = String(date || '').split('-').map(Number), t = String(slot || '00:00').split(':').map(Number);
    if (p.length !== 3 || p.some(isNaN)) return null;
    return Date.UTC(p[0], p[1] - 1, p[2], (t[0] || 0) - 5, (t[1] || 0) - 30);
  }
  function whenText(ms) {
    var d = new Date(ms), now = new Date();
    var day = Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 86400000);
    var time = d.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' });
    if (day === 0) return 'Today, ' + time;
    if (day === 1) return 'Tomorrow, ' + time;
    return d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' }) + ', ' + time;
  }
  function loadUpnext() {
    var A = global.KWAuth;
    if (!A || !A.request || !auth().authenticated || upnext.state === 'loading') return;
    upnext.state = 'loading';
    var get = function (p) { return A.request(p).catch(function () { return null; }); };
    Promise.all([get('/consult/bookings'), get('/enrol/enrolments'), get('/exam/v1/attempts')]).then(function (r) {
      var items = [], now = Date.now();
      var bookings = (r[0] && r[0].ok && r[0].bookings) || [];
      var next = bookings.filter(function (b) { return b.status === 'confirmed'; })
        .map(function (b) { return { b: b, at: istDate(b.date, b.slotStart) }; })
        .filter(function (x) { return x.at && x.at + 60 * 60000 > now; })
        .sort(function (a, b) { return a.at - b.at; })[0];
      if (next) items.push({ icon: ICON.clock, title: (next.b.kind === 'demo' ? 'Demo class' : 'Live consultation') + ' · ' + whenText(next.at),
        desc: (TEACHERS[next.b.teacherId] || 'Your teacher') + ' · ' + (next.b.durationMinutes || 30) + ' min', href: ROOT + 'live-classes.html?demo_ref=' + encodeURIComponent(next.b.ref) + '#demo' });
      var pend = bookings.filter(function (b) { return b.status === 'pending' || b.status === 'review'; })[0];
      if (!next && pend) items.push({ icon: ICON.clock, title: 'Booking ' + (pend.status === 'review' ? 'being checked' : 'waiting for payment'), desc: 'Reference ' + pend.ref, href: ROOT + 'live-classes.html?demo_ref=' + encodeURIComponent(pend.ref) + '#demo' });
      ((r[1] && r[1].ok && r[1].enrolments) || []).filter(function (e) { return e.status === 'enrolled'; }).slice(0, 1).forEach(function (e) {
        var start = e.startDate ? istDate(e.startDate, '00:00') : null;
        items.push({ icon: ICON.book, title: e.courseTitle || 'Live course', desc: start && start > now ? 'Starts ' + whenText(start).replace(/, .*$/, '') : (e.schedule || 'Enrolled'), href: ROOT + 'live-classes.html?enrol_ref=' + encodeURIComponent(e.ref) + '#courses' });
      });
      var ex = r[2] && r[2].ok ? r[2] : null;
      if (ex) {
        var real = (ex.attempts || []).filter(function (a) { return !a.test_content && a.modules; });
        var last = real[0], mp = ex.mock_progress;
        var desc = '';
        if (last) {
          var parts = last.modules.filter(function (m) { return typeof m.points === 'number'; }).map(function (m) { return (MODULE_DE[m.module] || m.module) + ' ' + m.points + '/' + m.max_points; });
          desc = 'Last: ' + (parts.join(' · ') || 'results pending');
        } else desc = 'Timed like the real exam, all four modules';
        if (mp || last) items.push({ icon: ICON.lesen, title: 'Goethe B1 mock' + (mp ? ' · ' + mp.completed + ' of ' + mp.total + ' done' : ''), desc: desc, href: ROOT + 'exam/index.html' });
      }
      upnext = { state: 'ok', items: items };
      renderUpnext();
    });
  }
  function renderUpnext() {
    var card = $('.js-upnext');
    if (!card) return;
    var items = auth().authenticated ? upnext.items : [];
    card.hidden = !items.length;
    $('.js-upnext-list').innerHTML = items.map(function (k) {
      return '<div class="task"><span class="ic">' + k.icon + '</span>' +
        '<a class="body" href="' + esc(k.href) + '"><div class="tt">' + esc(k.title) + '</div><div class="td">' + esc(k.desc) + '</div></a>' +
        '<span class="go">' + ICON.arrow + '</span></div>';
    }).join('');
  }

  /* ---------- goal ---------- */
  function renderGoal(S) {
    var P = profile(), box = $('.js-goal');
    var tf = TIMEFRAME[P.timeframe];
    var remaining = S.rows.filter(function (r) { return r.status !== 'completed'; });
    var mins = remaining.reduce(function (a, r) { return a + minutes(r.c.duration); }, 0);
    if (!P.done || !tf) {
      box.innerHTML = '<div class="goal-big">Set your <em>goal</em></div><p class="muted small">Four quick questions. Your dashboard then works out a weekly pace for ' + esc(S.L.code) + '.</p>' +
        '<div class="hero-row" style="margin-top:16px"><button class="btn ghost js-goal-set" type="button">Set my goal ' + ICON.arrow + '</button></div>';
      $('.js-goal-set').addEventListener('click', function () { openOnboarding(); });
      return;
    }
    var html;
    if (tf.weeks && remaining.length) {
      var target = new Date(P.setAt || Date.now()); target.setDate(target.getDate() + tf.weeks * 7);
      var weeksLeft = Math.max(1, Math.ceil((target - Date.now()) / (7 * 864e5)));
      var perWeek = Math.ceil(remaining.length / weeksLeft);
      var perDay = Math.max(5, Math.round(mins / (weeksLeft * 7) / 5) * 5);
      var dateStr = target.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
      html = '<div class="goal-big">' + esc(S.L.code) + ' by <em>' + esc(dateStr) + '</em></div>' +
        '<p class="muted small">' + remaining.length + ' chapters to go. About <b>' + perWeek + ' chapter' + (perWeek === 1 ? '' : 's') + ' a week</b>, roughly ' + perDay + ' minutes a day.</p>';
    } else if (!remaining.length) {
      html = '<div class="goal-big">' + esc(S.L.code) + ' <em>complete</em></div><p class="muted small">All chapters done. Time for a mock exam, or the next level.</p>';
    } else {
      html = '<div class="goal-big">' + esc(S.L.code) + ' at <em>your pace</em></div><p class="muted small">' + remaining.length + ' chapters to go, about ' + Math.round(mins / 60) + ' hours of study in total.</p>';
    }
    html += '<dl class="kv"><dt>For</dt><dd>' + esc(PURPOSE_LABEL[P.purpose] || '—') + '</dd><dt>When</dt><dd>' + esc(tf.label) + '</dd><dt>Focus</dt><dd>' + esc(SKILL_PAGES[P.focus] ? SKILL_LABEL[P.focus][0] : '—') + '</dd></dl>';
    box.innerHTML = html;
  }

  /* ---------- levels ---------- */
  function renderLevels(cur) {
    $('.js-levels').innerHTML = ORDER.filter(function (l) { return DATA[l]; }).map(function (l) {
      var S = levelSummary(l), pct = S.total ? Math.round(S.done / S.total * 100) : 0;
      var tag = S.owned ? '<span class="tag own">Unlocked</span>' : '<span class="tag">Ch. 1 free</span>';
      return '<button type="button" class="lv' + (l === cur ? ' cur' : '') + '" data-level="' + l + '" aria-pressed="' + (l === cur) + '">' +
        '<span class="lv-top"><span class="lv-code">' + esc(S.L.code) + '</span>' + tag + '</span>' +
        '<span class="lv-name">' + esc(S.L.name) + '</span>' +
        '<span class="bar" aria-hidden="true"><i style="width:' + pct + '%"></i></span>' +
        '<span class="lv-n">' + S.done + ' / ' + S.total + ' chapters</span></button>';
    }).join('');
    $$('.js-levels [data-level]').forEach(function (b) {
      b.addEventListener('click', function () { setLevel(b.getAttribute('data-level')); global.scrollTo({ top: 0, behavior: 'smooth' }); });
    });
  }

  /* ---------- quick skills ---------- */
  function renderQuick(level) {
    $('.js-quick').innerHTML = ['lesen', 'hoeren', 'schreiben', 'sprechen'].map(function (k) {
      return '<a class="q" href="' + ROOT + SKILL_PAGES[k][level] + '">' + ICON[k] + '<b>' + SKILL_LABEL[k][0] + '</b><small>' + SKILL_LABEL[k][1] + ' · ' + DATA[level].code + '</small></a>';
    }).join('');
  }

  /* ---------- render all ---------- */
  function render() {
    var level = currentLevel();
    var S = levelSummary(level);
    $('#lv-select').value = level;
    $$('.js-path-link').forEach(function (a) { a.href = ROOT + level + '.html'; });
    renderHeader();
    renderHero(S);
    renderRoute(S);
    renderProgress(S);
    renderToday(S);
    renderGoal(S);
    renderLevels(level);
    renderQuick(level);
    renderUpnext();
  }
  function setLevel(l) {
    if (!DATA[l]) return;
    var p = profile(); p.level = l; saveProfile(p);
    openPhase = null;
    render();
  }

  /* ---------- onboarding ---------- */
  var STEPS = ['level', 'purpose', 'timeframe', 'focus', 'done'];
  var ob = { i: 0, answers: {} };
  function openOnboarding() {
    var p = profile();
    ob.i = 0;
    ob.answers = { level: p.level, purpose: p.purpose, timeframe: p.timeframe, focus: p.focus };
    $('#ob').classList.add('on');
    doc.body.style.overflow = 'hidden';
    showStep();
  }
  function closeOnboarding(save) {
    if (save) {
      var p = profile();
      ['level', 'purpose', 'timeframe', 'focus'].forEach(function (k) { if (ob.answers[k]) p[k] = ob.answers[k]; });
      p.done = true; p.setAt = Date.now();
      saveProfile(p);
    } else {
      var q = profile(); q.dismissed = true; saveProfile(q);
    }
    $('#ob').classList.remove('on');
    doc.body.style.overflow = '';
    openPhase = null;
    render();
  }
  function showStep() {
    var key = STEPS[ob.i];
    $$('.ob-step').forEach(function (s) { s.classList.toggle('on', s.getAttribute('data-step') === key); });
    $('.js-ob-bar').style.width = Math.round((ob.i + 1) / STEPS.length * 100) + '%';
    $('.js-ob-back').hidden = ob.i === 0;
    var next = $('.js-ob-next'), hint = $('.js-ob-hint');
    if (key === 'done') {
      var lv = DATA[ob.answers.level];
      var tf = TIMEFRAME[ob.answers.timeframe] || TIMEFRAME.none;
      $('.js-ob-done-lead').textContent = 'Your dashboard now opens on ' + lv.code + ' and suggests ' + SKILL_LABEL[ob.answers.focus][1].toLowerCase() + ' practice every day.';
      $('.js-ob-summary').innerHTML = [
        ['Level', lv.code + ' · ' + lv.name],
        ['For', PURPOSE_LABEL[ob.answers.purpose]],
        ['Ready', tf.label],
        ['Focus', SKILL_LABEL[ob.answers.focus][0] + ' · ' + SKILL_LABEL[ob.answers.focus][1]]
      ].map(function (kv) { return '<div class="sum"><span class="k">' + esc(kv[0]) + '</span><span class="v">' + esc(kv[1]) + '</span></div>'; }).join('');
      next.disabled = false;
      next.innerHTML = 'Open my dashboard ' + ICON.arrow;
      hint.textContent = '';
    } else {
      $$('.opts[data-key="' + key + '"] .opt').forEach(function (o) { o.setAttribute('aria-pressed', String(o.getAttribute('data-v') === ob.answers[key])); });
      next.disabled = !ob.answers[key];
      next.innerHTML = (ob.i === STEPS.length - 2 ? 'Build my plan ' : 'Continue ') + ICON.arrow;
      hint.textContent = ob.answers[key] ? 'Step ' + (ob.i + 1) + ' of 4' : 'Choose one to continue';
    }
    var step = $('.ob-step.on'); if (step) { var h = step.querySelector('h2'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } }
    $('#ob').scrollTop = 0;
  }
  function wireOnboarding() {
    $$('.opts').forEach(function (g) {
      var key = g.getAttribute('data-key');
      $$('.opt', g).forEach(function (o) {
        o.addEventListener('click', function () { ob.answers[key] = o.getAttribute('data-v'); showStep(); });
      });
    });
    $('.js-ob-next').addEventListener('click', function () {
      if (STEPS[ob.i] === 'done') return closeOnboarding(true);
      if (!ob.answers[STEPS[ob.i]]) return;
      ob.i++; showStep();
    });
    $('.js-ob-back').addEventListener('click', function () { if (ob.i > 0) { ob.i--; showStep(); } });
    $('.js-ob-close').addEventListener('click', function () { closeOnboarding(false); });
    doc.addEventListener('keydown', function (e) { if (e.key === 'Escape' && $('#ob').classList.contains('on')) closeOnboarding(false); });
    $('.js-edit-goal').addEventListener('click', openOnboarding);
    $('#lv-select').addEventListener('change', function (e) { setLevel(e.target.value); });
  }

  /* ---------- install as app ---------- */
  function wireInstall() {
    var card = $('.js-install'), btn = $('.js-install-btn'), txt = $('.js-install-text');
    var standalone = (global.matchMedia && global.matchMedia('(display-mode: standalone)').matches) || global.navigator.standalone === true;
    if (standalone) return;
    var deferred = null;
    global.addEventListener('beforeinstallprompt', function (e) {
      e.preventDefault(); deferred = e; card.hidden = false;
    });
    btn.addEventListener('click', function () {
      if (!deferred) return;
      deferred.prompt();
      deferred.userChoice.then(function () { deferred = null; card.hidden = true; }).catch(function () {});
    });
    global.addEventListener('appinstalled', function () { card.hidden = true; });
    var ua = global.navigator.userAgent || '';
    if (/iPhone|iPad|iPod/.test(ua) && /Safari/.test(ua) && !/CriOS|FxiOS/.test(ua)) {
      card.hidden = false; btn.hidden = true;
      txt.textContent = 'In Safari, tap Share, then “Add to Home Screen”. Klarweg then opens full screen, like an app.';
    }
  }

  /* ---------- reveal ---------- */
  function wireReveals() {
    var els = $$('.reveal');
    if (!('IntersectionObserver' in global) || (global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
      els.forEach(function (e) { e.classList.add('in'); }); return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.08 });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---------- init ---------- */
  /* ---------- explore: the whole site, inside the dashboard ----------
     KW_SITE_INDEX ([path, title, section] per public page) is generated
     from sitemap.xml at publish time (scripts/build-site-index.mjs), so new
     pages appear here without touching this file. Loaded on demand. */
  var SECTIONS = [
    ['courses',    'Courses & lessons',      'Levels A1–C2, free chapters, live classes', 'courses.html', '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 4v5"/>'],
    ['grammar',    'Grammar',                'Every topic in order, with Hindi',          'german-grammar.html', '<path d="M4 19.5V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zm0 0A2 2 0 0 0 6 22h13"/><path d="M9 7h6M9 11h4"/>'],
    ['vocab',      'Words & verbs',          'Word guides, verb forms, flashcards',       'german-flashcards.html', '<path d="M6 3h12v18l-6-4-6 4z"/>'],
    ['practice',   'Practice',               'Exercises and quizzes with answers',        'practice/index.html', '<path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"/>'],
    ['situations', 'Everyday situations',    'Conversations, messages, emails',           'german-conversation-practice-online.html', '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>'],
    ['skills',     'Reading, writing, listening', 'Skill practice by level',              null, '<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1v-6h3zM3 19a2 2 0 0 0 2 2h1v-6H3z"/>'],
    ['exams',      'Exams',                  'Goethe, telc, TestDaF: format and practice', 'german-exam-guidance.html', '<path d="M12 3 2 8l10 5 10-5z"/><path d="M6 10.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-5.5"/>'],
    ['books',      'Textbooks & answer keys','Netzwerk, Kontext: answers, transcripts',   'netzwerk-answer-keys.html', '<path d="M2 4h7a3 3 0 0 1 3 3v14a2 2 0 0 0-2-2H2zM22 4h-7a3 3 0 0 0-3 3v14a2 2 0 0 1 2-2h8z"/>'],
    ['downloads',  'PDFs & worksheets',      'Printable study material',                  'downloads/german-pdf-library.html', '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/>'],
    ['guides',     'Guides & study plans',   'Jobs, Ausbildung, visas, how to study',     'resources.html', '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>'],
    ['hindi',      'हिंदी में',               'Klarweg guides written in Hindi',           'hi/index.html', '<path d="M4 5h16M4 12h10M4 19h7"/>']
  ];
  var SEC = {};
  SECTIONS.forEach(function (x) { SEC[x[0]] = { id: x[0], label: x[1], desc: x[2], hub: x[3], icon: x[4] }; });
  var PAGE_SIZE = 24;
  var ex = { rows: null, loading: null, section: null, q: '', shown: PAGE_SIZE };

  function fold(s) {
    return String(s).toLowerCase().replace(/ß/g, 'ss').normalize('NFD').replace(/[̀-ͯ]/g, '');
  }
  function loadIndex() {
    if (ex.rows) return Promise.resolve(ex.rows);
    if (ex.loading) return ex.loading;
    ex.loading = new Promise(function (resolve) {
      function done() {
        var raw = global.KW_SITE_INDEX || [];
        ex.rows = raw.filter(function (r) { return SEC[r[2]]; }).map(function (r) {
          return { path: r[0], title: r[1], sec: r[2], hay: fold(r[1] + ' ' + r[0].replace(/[\/\-.]/g, ' ')) };
        });
        resolve(ex.rows);
      }
      if (global.KW_SITE_INDEX) return done();
      var s = doc.createElement('script');
      s.src = 'kw-site-index.js?v=1';
      s.onload = done;
      s.onerror = function () { ex.loading = null; resolve([]); };
      doc.head.appendChild(s);
    });
    return ex.loading;
  }
  function renderSections() {
    var counts = {};
    (ex.rows || []).forEach(function (r) { counts[r.sec] = (counts[r.sec] || 0) + 1; });
    $('.js-sections').innerHTML = SECTIONS.map(function (x) {
      var c = SEC[x[0]], n = counts[c.id];
      return '<button class="sec" type="button" data-sec="' + c.id + '" aria-pressed="' + (ex.section === c.id) + '" aria-controls="ex-results">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + c.icon + '</svg>' +
        '<span><b' + (c.id === 'hindi' ? ' lang="hi"' : '') + '>' + esc(c.label) + '</b><small>' + esc(c.desc) + '</small>' +
        '<span class="ct">' + (n ? n + ' pages' : '&nbsp;') + '</span></span></button>';
    }).join('');
    if (ex.rows) $('.js-ex-count').textContent = ex.rows.length.toLocaleString('en-IN') + ' pages · everything on Klarweg';
  }
  function highlight(title, terms) {
    var out = esc(title);
    if (!terms.length) return out;
    // mark matches on the folded text, mapped back by position (fold keeps length for Latin text)
    var f = fold(title);
    if (f.length !== title.length) return out;
    var marks = [];
    terms.forEach(function (t) { var i = f.indexOf(t); if (i >= 0) marks.push([i, i + t.length]); });
    if (!marks.length) return out;
    marks.sort(function (a, b) { return a[0] - b[0]; });
    var html = '', pos = 0;
    marks.forEach(function (m) {
      if (m[0] < pos) return;
      html += esc(title.slice(pos, m[0])) + '<mark>' + esc(title.slice(m[0], m[1])) + '</mark>';
      pos = m[1];
    });
    return html + esc(title.slice(pos));
  }
  function renderResults() {
    var box = $('#ex-results');
    var q = fold(ex.q.trim());
    $('#explore').classList.toggle('searching', !!q);
    if (!q && !ex.section) { box.hidden = true; return; }
    box.hidden = false;
    if (!ex.rows) { $('.js-res-sum').textContent = 'Loading pages…'; $('.js-res-list').innerHTML = ''; $('.js-res-more').hidden = true; return; }
    var terms = q ? q.split(/\s+/).filter(Boolean) : [];
    var list = ex.rows.filter(function (r) {
      if (ex.section && r.sec !== ex.section) return false;
      for (var i = 0; i < terms.length; i++) if (r.hay.indexOf(terms[i]) < 0) return false;
      return true;
    });
    if (terms.length) {
      var ft = terms.join(' ');
      list = list.map(function (r) {
        var t = fold(r.title), score = 0;
        if (t.indexOf(ft) === 0) score += 4; else if (t.indexOf(ft) > 0) score += 2;
        terms.forEach(function (w) { if (new RegExp('(^|[^a-z0-9])' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).test(t)) score += 1; });
        return { r: r, s: score - t.length / 1000 };
      }).sort(function (a, b) { return b.s - a.s; }).map(function (x) { return x.r; });
    }
    var sec = ex.section && SEC[ex.section];
    var where = sec ? ' in ' + sec.label : '';
    $('.js-res-sum').textContent = list.length
      ? list.length + (list.length === 1 ? ' page' : ' pages') + where + (q ? ' for “' + ex.q.trim() + '”' : '')
      : '';
    var hub = $('.js-res-hub');
    if (sec && sec.hub && !q) { hub.hidden = false; hub.href = ROOT + sec.hub; hub.innerHTML = 'Open the ' + esc(sec.label) + ' page <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4l6 6-6 6"/></svg>'; }
    else hub.hidden = true;
    $('.js-res-list').innerHTML = list.length ? list.slice(0, ex.shown).map(function (r) {
      return '<li><a href="' + ROOT + esc(r.path) + '"><span class="t"' + (/[ऀ-ॿ]/.test(r.title) ? ' lang="hi"' : '') + '>' + highlight(r.title, terms) + '</span>' +
        (sec ? '' : '<span class="k">' + esc(SEC[r.sec].label) + '</span>') + '</a></li>';
    }).join('') : '<li class="res-empty">Nothing matches' + where + '. Try one word, such as “Dativ”, “B1” or “email”' + (ex.section ? ', or clear the section filter' : '') + '.</li>';
    var more = $('.js-res-more');
    more.hidden = list.length <= ex.shown;
    if (!more.hidden) more.textContent = 'Show more (' + (list.length - ex.shown) + ' left)';
  }
  function wireExplore() {
    var input = $('#ex-q');
    var section = $('#explore');
    function ensure() { loadIndex().then(function () { renderSections(); renderResults(); }); }
    renderSections();
    if ('IntersectionObserver' in global) {
      var io = new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); ensure(); } }, { rootMargin: '400px' });
      io.observe(section);
    } else ensure();
    var t = null;
    input.addEventListener('focus', ensure);
    input.addEventListener('input', function () {
      clearTimeout(t);
      t = setTimeout(function () { ex.q = input.value; ex.shown = PAGE_SIZE; ensure(); }, 80);
    });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { input.value = ''; ex.q = ''; renderResults(); }
      if (e.key === 'Enter') { var first = $('.js-res-list a'); if (first) { if (global.KWAppViewer) global.KWAppViewer.open(first.getAttribute('href')); else global.location.href = first.href; } }
    });
    $('.js-sections').addEventListener('click', function (e) {
      var b = e.target.closest('[data-sec]');
      if (!b) return;
      var id = b.getAttribute('data-sec');
      ex.section = ex.section === id ? null : id;
      ex.shown = PAGE_SIZE;
      $$('.js-sections [data-sec]').forEach(function (x) { x.setAttribute('aria-pressed', String(x.getAttribute('data-sec') === ex.section)); });
      ensure();
    });
    $('.js-res-more').addEventListener('click', function () { ex.shown += PAGE_SIZE * 2; renderResults(); });
    $$('.js-explore-link').forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        section.scrollIntoView({ behavior: global.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
        input.focus({ preventScroll: true });
      });
    });
    doc.addEventListener('keydown', function (e) {
      if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey) return;
      var el = doc.activeElement, tag = el && el.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (el && el.isContentEditable)) return;
      if ($('#ob').classList.contains('on')) return;
      e.preventDefault();
      section.scrollIntoView({ block: 'start' });
      input.focus({ preventScroll: true });
    });
    if (global.location.hash === '#explore') setTimeout(function () { input.focus({ preventScroll: true }); }, 0);
  }

  function init() {
    wireOnboarding();
    wireInstall();
    wireExplore();
    render();
    wireReveals();
    var p = profile();
    if (!p.done && !p.dismissed) openOnboarding();
    global.addEventListener('resize', function () {
      var route = $('.js-route'), here = $('.stop.here', route) || $('.stop:last-child', route);
      if (here) placeFill(route, $$('.stop', route).indexOf(here));
    });
    if (global.KWAuth) {
      global.KWAuth.refresh({ force: true }).then(function (st) {
        render();
        loadReview();
        loadUpnext();
        if (st && st.authenticated && global.KWProgressSync) global.KWProgressSync.syncAll();
      }).catch(function () { render(); });
    }
    global.addEventListener('kw:progress-synced', render);
    global.KWDashboard = {
      render: render,
      loadReview: loadReview,
      loadUpnext: loadUpnext,
      // section label for a page path (clean or .html), once the explore index is loaded
      sectionOf: function (path) {
        if (!ex.rows) return '';
        var p = String(path).replace(/\/$/, '/index.html').replace(/^(?!.*\.html$)(.+)$/, '$1.html');
        for (var i = 0; i < ex.rows.length; i++) if (ex.rows[i].path === p) return SEC[ex.rows[i].sec].label;
        return '';
      }
    };
    loadIndex();
    global.addEventListener('pageshow', function (e) { if (e.persisted) render(); });
  }

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', init); else init();
})(window);
