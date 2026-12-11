/* ============================================================
   KLARWEG · FIRST-VISIT GUIDE  (public/kw-tour.js)
   ------------------------------------------------------------
   A short step-by-step guide for new learners. Each step lights up
   one real part of the screen and says what it is for, in English
   with one Hinglish line underneath.

     Chapter pages  (chapter/chapter-*.html, added at publish time by
                     scripts/add-app-navigation.mjs): sections, audio,
                     tap-a-word, translation, colour legend, Klarweg AI,
                     Next, account.
     Dashboard app  (dashboard/index.html): next chapter, Today, path,
                     progress, level + goal, search, menu, account.
                     Starts after the 4-question setup is closed.

   Shown once per device per guide (localStorage kw-tour:<id> = v1).
   A "Guide" button (signpost icon) in the top bar replays it.
   Steps whose element is missing or hidden (locked chapter, phone vs
   computer layout) are skipped. Nothing is sent anywhere.

   Calm by design: no confetti, no emoji, no timers. Keys: → / Enter
   next, ← back, Esc closes. Reduced motion = no movement.
   ============================================================ */
(function (global) {
  'use strict';
  var doc = global.document;
  if (!doc || global.KWTour) return;

  var VERSION = 'v1';
  var REDUCED = global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)');
  var PHONE = global.matchMedia && global.matchMedia('(max-width: 899px)');

  function $(s, r) { return (r || doc).querySelector(s); }
  function get(k) { try { return global.localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { global.localStorage.setItem(k, v); } catch (e) {} }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ---------- styles ---------- */
  var CSS = [
    '.kw-tour-block{position:fixed;inset:0;z-index:2147483000;background:transparent}',
    '.kw-tour-spot{position:fixed;z-index:2147483001;border-radius:14px;pointer-events:none;',
    '  box-shadow:0 0 0 2px #1F4E4A,0 0 0 9999px rgba(14,14,16,.55);',
    '  transition:top 280ms cubic-bezier(0.16,1,0.3,1),left 280ms cubic-bezier(0.16,1,0.3,1),width 280ms cubic-bezier(0.16,1,0.3,1),height 280ms cubic-bezier(0.16,1,0.3,1)}',
    '.kw-tour-spot.is-none{top:50%!important;left:50%!important;width:0!important;height:0!important;box-shadow:0 0 0 9999px rgba(14,14,16,.55)}',
    '.kw-tour-card{position:fixed;z-index:2147483002;width:min(360px,calc(100vw - 24px));box-sizing:border-box;padding:24px 24px 16px;',
    '  background:#FFFFFF;color:#0E0E10;border-radius:16px;box-shadow:0 12px 40px rgba(14,14,16,.22);',
    '  font:400 15px/1.5 Inter,system-ui,-apple-system,sans-serif;transition:top 280ms cubic-bezier(0.16,1,0.3,1),left 280ms cubic-bezier(0.16,1,0.3,1)}',
    '.kw-tour-card:focus{outline:none}',
    '.kw-tour-pos{font-family:"JetBrains Mono",ui-monospace,monospace;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#9A9AA0;margin:0 0 8px}',
    '.kw-tour-card h2{font:600 18px/1.3 Inter,system-ui,sans-serif;letter-spacing:-.01em;margin:0 0 8px;color:#0E0E10}',
    '.kw-tour-card p{margin:0 0 8px;color:#5A5A60}',
    '.kw-tour-card p.hi{font-size:14px;color:#5A5A60;font-style:italic;border-left:2px solid #E7E5DE;padding-left:12px;margin-top:8px}',
    '.kw-tour-dots{display:flex;gap:4px;margin:12px 0 16px}',
    '.kw-tour-dots i{height:3px;flex:1;border-radius:2px;background:rgba(14,14,16,.08)}',
    '.kw-tour-dots i.on{background:#1F4E4A}',
    '.kw-tour-row{display:flex;align-items:center;gap:8px}',
    '.kw-tour-row .sp{flex:1}',
    '.kw-tour-card button{font:inherit;cursor:pointer;border-radius:999px;min-height:44px;padding:0 16px}',
    '.kw-tour-skip{border:0;background:none;color:#5A5A60;font-size:14px!important;padding:0 8px!important;text-decoration:underline;text-underline-offset:3px}',
    '.kw-tour-back{border:1px solid rgba(14,14,16,.14);background:#fff;color:#0E0E10}',
    '.kw-tour-next{border:0;background:#1F4E4A;color:#fff;font-weight:600}',
    '.kw-tour-card button:focus-visible{outline:2px solid #1F4E4A;outline-offset:2px}',
    '.kw-tour-help:not(.pill-btn){display:inline-flex;align-items:center;justify-content:center;gap:8px;height:44px;min-width:44px;border-radius:999px;box-sizing:border-box;',
    '  border:1px solid rgba(14,14,16,.14);background:#fff;color:#1F4E4A;font:600 14px Inter,system-ui,sans-serif;cursor:pointer;padding:0 16px 0 12px}',
    '.kw-tour-help:not(.pill-btn) svg{width:18px;height:18px;flex:none}',
    '@media (max-width:599px){.kw-tour-help:not(.pill-btn){padding:0;width:44px}.kw-tour-help:not(.pill-btn) .t{display:none}}',
    '.kw-tour-help:not(.pill-btn):hover{border-color:#1F4E4A}',
    '@media (prefers-reduced-motion: reduce){.kw-tour-spot,.kw-tour-card{transition:none}}'
  ].join('\n');

  /* ---------- steps ----------
     target: CSS selectors, first visible one wins. No target = centred card.
     only: 'phone' | 'desk' to limit a step to one layout. */
  var CUR = '.dash-section:not(.kw-hide) ';
  var GUIDES = {
    chapter: {
      label: 'How this chapter works',
      steps: [
        { title: 'Welcome to your first chapter',
          body: 'A one-minute guide to the chapter page: where everything is and how to move through it.',
          hi: 'Ek minute mein dekho chapter kaise kaam karta hai.' },
        { target: ['.kw-fb-mid', '.dash-nav'],
          title: 'One section at a time',
          body: 'Every chapter has the same sections: Story, Vocabulary, Grammar, Reading, Listening, Speaking, Writing, Exercises, Quiz and Summary. Tap here to see the list and jump to any section.',
          hi: 'Chapter sections mein bata hai. Yahan tap karke koi bhi section kholo.' },
        { target: [CUR + '.story-play-all', CUR + '.kw-play-all'],
          title: 'Listen first',
          body: 'Play the whole conversation with native-speaker audio. Choose 0.75× or 0.5× to slow it down.',
          hi: 'Pehle poori conversation suno. Slow karna ho to 0.75× ya 0.5× chuno.' },
        { target: [CUR + '.rw', CUR + '.de-link'],
          title: 'Tap any German word',
          body: 'You get the meaning in English and Hindi, how to say it, and what the word is doing in the sentence. Save a word to review it later.',
          hi: 'Kisi bhi German word par tap karo: meaning, Hindi aur sentence mein uska role dikhega.' },
        { target: [CUR + '.kw-sb', CUR + '.vword-voice'],
          title: 'Play one line',
          body: 'Repeat a single line as often as you like. Say it out loud after the speaker.',
          hi: 'Ek line baar baar suno aur zor se bolo.' },
        { target: [CUR + '.story-trans-toggle', CUR + '.vocab-trans-all'],
          title: 'Translation when you need it',
          body: 'Try to understand the German first. Then show the translation to check yourself.',
          hi: 'Pehle khud samjho, phir translation se check karo.' },
        { target: ['.grammar-helper-btn'],
          title: 'Why the words have colours',
          body: 'Colours show the job of each word: subject, verb, object and more. Open this legend whenever you forget a colour.',
          hi: 'Har colour ek grammar role hai. Bhool jao to yahan dekho.' },
        { target: ['.kw-ai-fab'],
          title: 'Ask Klarweg AI',
          body: 'Stuck on a rule or a sentence? Ask about this chapter in English or Hindi.',
          hi: 'Kuch samajh na aaye to AI se Hindi ya English mein poochho.' },
        { target: ['.kw-fb-next', '#act-continue'],
          title: 'Next saves your progress',
          body: 'When a section is finished, tap Next. It is marked as done and the next section opens. On a phone you can also swipe left.',
          hi: 'Section khatam ho to Next dabao. Progress save ho jaati hai.' },
        { target: ['#acct-btn'],
          title: 'Your progress and saved words',
          body: 'Open this menu for your profile, chapter progress and the words you saved for review.',
          hi: 'Yahan profile, progress aur saved words milenge.' },
        { target: ['.kw-tour-help'],
          title: 'You are ready',
          body: 'Start with the Story, then go section by section. This Guide button at the top shows these steps again whenever you need them.',
          hi: 'Story se shuru karo. Guide dobara dekhni ho to yeh button dabao.',
          next: 'Start the chapter' }
      ]
    },
    dashboard: {
      label: 'How the dashboard works',
      steps: [
        { title: 'This is your dashboard',
          body: 'Everything you need to study is in one place. Here is a 30-second guide.',
          hi: 'Yeh aapka study home hai. 30 second mein dekho kya kahan hai.' },
        { target: ['.hero'],
          title: 'Your next chapter',
          body: 'This card always shows the chapter to study next. Tap it to continue where you stopped.',
          hi: 'Yahan hamesha agla chapter hota hai. Tap karo aur wahin se shuru karo.' },
        { target: ['.pager-dots'], only: 'phone',
          title: 'Swipe up for more',
          body: 'The dashboard is a stack of screens: Today, Your path, Progress, All levels and Library. Swipe up for the next one. The dots show where you are.',
          hi: 'Upar swipe karo: Today, Path, Progress, Levels, Library. Dots batate hain aap kahan ho.' },
        { target: ['[aria-labelledby="today-title"]'], only: 'desk',
          title: 'Today',
          body: 'A short plan for today: one chapter step, a word review and practice for the skill you chose. Tick each task when you finish it.',
          hi: 'Aaj ka chhota plan. Kaam khatam ho to tick karo.' },
        { target: ['[aria-labelledby="route-title"]'], only: 'desk',
          title: 'Your path',
          body: 'The stages of your level, in order. You can see what is done and what comes next.',
          hi: 'Level ke saare stages, order mein. Kya ho gaya, kya baaki hai.' },
        { target: ['[aria-labelledby="prog-title"]'], only: 'desk',
          title: 'Progress and pace',
          body: 'How much of the level you have finished, and how many chapters a week reach your goal date.',
          hi: 'Kitna ho gaya aur goal tak har hafte kitne chapters chahiye.' },
        { target: ['#lv-select'],
          title: 'Switch level',
          body: 'Change the level the dashboard shows: A1 to C2.',
          hi: 'Yahan se level badlo: A1 se C2.' },
        { target: ['.js-edit-goal'],
          title: 'Change your goal',
          body: 'Change your level, reason, date or focus skill. Your plan updates right away.',
          hi: 'Goal, date ya focus skill kabhi bhi badlo.' },
        { target: ['.topbar .js-explore-link', '.side .js-explore-link'],
          title: 'Search everything',
          body: 'Find any chapter, grammar topic, exam guide or PDF on Klarweg. Try “Dativ” or “Goethe B1”.',
          hi: 'Koi bhi topic search karo, jaise “Dativ” ya “Goethe B1”.' },
        { target: ['.tabs'], only: 'phone',
          title: 'The bar at the bottom',
          body: 'Home, Path (your chapters), Practice, Exam (mock tests) and Library. It is always there.',
          hi: 'Neeche ka bar: Home, Path, Practice, Exam aur Library.' },
        { target: ['.side nav'], only: 'desk',
          title: 'The menu',
          body: 'Chapters, grammar, saved words, practice, mock exams, the placement test, courses and live classes.',
          hi: 'Menu mein chapters, grammar, saved words, practice aur exam hain.' },
        { target: ['.side-foot .who', '.topbar .avatar'],
          title: 'Your account',
          body: 'Sign in to keep your progress and saved words on every device.',
          hi: 'Sign in karo to progress har device par save rahegi.' },
        { target: ['.kw-tour-help'],
          title: 'Ready to start',
          body: 'Open your next chapter from the top card. This Guide button shows these steps again whenever you need them.',
          hi: 'Upar wale card se agla chapter kholo. Guide dobara dekhni ho to yeh button dabao.',
          next: 'Go to my dashboard' }
      ]
    }
  };

  /* ---------- engine ---------- */
  var st = null;

  function visible(el) {
    if (!el) return false;
    var r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return false;
    var cs = global.getComputedStyle(el);
    // opacity is not checked: dashboard cards fade in (.reveal) only once scrolled to
    return cs.visibility !== 'hidden' && cs.display !== 'none';
  }
  /* bottom edge of the sticky bars at the top (chapter topbar + section tabs, dashboard topbar) */
  function safeTop() {
    var y = 0;
    ['.chapter-topbar', '.dash-nav', '.main > .topbar'].forEach(function (s) {
      var el = $(s);
      if (!el || !visible(el)) return;
      var pos = global.getComputedStyle(el).position;
      if (pos === 'fixed' || pos === 'sticky') y = Math.max(y, el.getBoundingClientRect().bottom);
    });
    return y;
  }
  function inView(el) {
    var r = el.getBoundingClientRect();
    return r.top >= safeTop() + 8 && r.bottom <= global.innerHeight - 96;
  }
  function findTarget(step) {
    if (!step.target) return null;
    for (var i = 0; i < step.target.length; i++) {
      var list = doc.querySelectorAll(step.target[i]), first = null;
      for (var j = 0; j < list.length; j++) {
        if (!visible(list[j])) continue;
        if (inView(list[j])) return list[j];   // prefer one already on screen
        if (!first) first = list[j];
      }
      if (first) return first;
    }
    return undefined; // wanted a target, none visible → skip step
  }
  function usable(step) {
    if (step.only === 'phone' && !(PHONE && PHONE.matches)) return false;
    if (step.only === 'desk' && PHONE && PHONE.matches) return false;
    return findTarget(step) !== undefined;
  }

  function injectCSS() {
    if ($('#kw-tour-css')) return;
    var s = doc.createElement('style');
    s.id = 'kw-tour-css';
    s.textContent = CSS;
    doc.head.appendChild(s);
  }

  function build() {
    var block = doc.createElement('div');
    block.className = 'kw-tour-block';
    var spot = doc.createElement('div');
    spot.className = 'kw-tour-spot';
    var card = doc.createElement('div');
    card.className = 'kw-tour-card';
    card.setAttribute('role', 'dialog');
    card.setAttribute('aria-modal', 'true');
    card.setAttribute('aria-labelledby', 'kw-tour-h');
    card.tabIndex = -1;
    doc.body.appendChild(block);
    doc.body.appendChild(spot);
    doc.body.appendChild(card);
    card.addEventListener('click', function (e) {
      if (e.target.closest('.kw-tour-next')) go(1);
      else if (e.target.closest('.kw-tour-back')) go(-1);
      else if (e.target.closest('.kw-tour-skip')) finish();
    });
    return { block: block, spot: spot, card: card };
  }

  function paint() {
    var step = st.steps[st.i], n = st.steps.length;
    var last = st.i === n - 1;
    st.el.card.innerHTML =
      '<p class="kw-tour-pos" aria-live="polite">Step ' + (st.i + 1) + ' of ' + n + '</p>' +
      '<h2 id="kw-tour-h">' + esc(step.title) + '</h2>' +
      '<p>' + esc(step.body) + '</p>' +
      (step.hi ? '<p class="hi" lang="hi-Latn">' + esc(step.hi) + '</p>' : '') +
      '<div class="kw-tour-dots" aria-hidden="true">' + st.steps.map(function (_, j) { return '<i' + (j <= st.i ? ' class="on"' : '') + '></i>'; }).join('') + '</div>' +
      '<div class="kw-tour-row">' +
        (last ? '' : '<button type="button" class="kw-tour-skip">Skip guide</button>') +
        '<span class="sp"></span>' +
        (st.i > 0 ? '<button type="button" class="kw-tour-back">Back</button>' : '') +
        '<button type="button" class="kw-tour-next">' + esc(step.next || (st.i === 0 ? 'Show me' : last ? 'Done' : 'Next')) + '</button>' +
      '</div>';
    var target = findTarget(step);
    st.target = target || null;
    if (target) {
      var pos = global.getComputedStyle(target).position;
      if (pos !== 'fixed' && pos !== 'sticky' && !inView(target)) target.scrollIntoView({ block: 'center', behavior: REDUCED && REDUCED.matches ? 'auto' : 'smooth' });
    }
    place();
    var nb = $('.kw-tour-next', st.el.card);
    if (nb) nb.focus({ preventScroll: true });
  }

  function place() {
    if (!st) return;
    var spot = st.el.spot, card = st.el.card;
    var vw = global.innerWidth, vh = global.innerHeight, pad = 8, gap = 12;
    var cw = card.offsetWidth, ch = card.offsetHeight;
    if (!st.target || !visible(st.target)) {
      spot.classList.add('is-none');
      card.style.left = Math.round((vw - cw) / 2) + 'px';
      card.style.top = Math.round(Math.max(12, (vh - ch) / 2)) + 'px';
      return;
    }
    spot.classList.remove('is-none');
    var r = st.target.getBoundingClientRect();
    var t = Math.max(4, r.top - pad), l = Math.max(4, r.left - pad);
    var w = Math.min(vw - 8, r.width + pad * 2), h = Math.min(vh - 8, r.height + pad * 2);
    if (t + h > vh - 4) h = vh - 4 - t;
    spot.style.top = t + 'px'; spot.style.left = l + 'px';
    spot.style.width = w + 'px'; spot.style.height = Math.max(0, h) + 'px';

    var top;
    if (t + h + gap + ch <= vh - 12) top = t + h + gap;          // below
    else if (t - gap - ch >= 12) top = t - gap - ch;             // above
    else top = (r.top + r.height / 2 > vh / 2) ? 12 : vh - ch - 12; // big target: opposite half
    var left = Math.min(vw - cw - 12, Math.max(12, r.left + r.width / 2 - cw / 2));
    card.style.top = Math.round(top) + 'px';
    card.style.left = Math.round(left) + 'px';
  }

  function go(d) {
    if (!st) return;
    var i = st.i + d;
    if (i >= st.steps.length) return finish();
    if (i < 0) return;
    st.i = i;
    paint();
  }

  function onKey(e) {
    if (!st) return;
    if (e.key === 'Escape') { e.preventDefault(); finish(); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
    else if (e.key === 'Tab') {
      var b = st.el.card.querySelectorAll('button');
      if (!b.length) return;
      var first = b[0], lastB = b[b.length - 1];
      if (e.shiftKey && doc.activeElement === first) { e.preventDefault(); lastB.focus(); }
      else if (!e.shiftKey && doc.activeElement === lastB) { e.preventDefault(); first.focus(); }
      else if (!st.el.card.contains(doc.activeElement)) { e.preventDefault(); first.focus(); }
    }
  }
  var raf = 0;
  function onMove() { if (!raf) raf = global.requestAnimationFrame(function () { raf = 0; place(); }); }

  function start(id) {
    var g = GUIDES[id];
    if (!g || st) return false;
    var steps = g.steps.filter(usable);
    if (steps.length < 4) return false; // page not in its normal state (locked, loading): don't guide
    injectCSS();
    st = { id: id, steps: steps, i: 0, el: build(), back: doc.activeElement };
    doc.addEventListener('keydown', onKey, true);
    global.addEventListener('resize', onMove);
    global.addEventListener('scroll', onMove, true);
    paint();
    return true;
  }

  function finish() {
    if (!st) return;
    set('kw-tour:' + st.id, VERSION);
    doc.removeEventListener('keydown', onKey, true);
    global.removeEventListener('resize', onMove);
    global.removeEventListener('scroll', onMove, true);
    ['block', 'spot', 'card'].forEach(function (k) { st.el[k].remove(); });
    var back = st.back;
    st = null;
    var help = $('.kw-tour-help');
    if (help) help.focus({ preventScroll: true });
    else if (back && back.focus) try { back.focus({ preventScroll: true }); } catch (e) {}
  }

  function seen(id) { return get('kw-tour:' + id) === VERSION; }

  /* ---------- "?" replay button ---------- */
  function addHelp(id, where, before, cls) {
    if (!where || $('.kw-tour-help')) return;
    injectCSS();
    var b = doc.createElement('button');
    b.type = 'button';
    b.className = 'kw-tour-help' + (cls ? ' ' + cls : '');
    b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18"/><path d="M5 5h11l3 2.5L16 10H5z"/><path d="M19 12H8l-3 2.5L8 17h11z"/></svg><span class="t">Guide</span>';
    b.setAttribute('aria-label', GUIDES[id].label);
    b.title = GUIDES[id].label;
    b.addEventListener('click', function () {
      if (id === 'dashboard' && doc.documentElement.classList.contains('paged')) {
        var pg = $('.pager'); if (pg) pg.scrollTo({ top: 0 });
      }
      start(id);
    });
    if (before && before.parentNode === where) where.insertBefore(b, before);
    else if (cls) where.appendChild(b);
    else where.insertBefore(b, where.firstChild);
  }

  /* ---------- page wiring ---------- */
  function when(test, cb, ms) {
    var t0 = Date.now();
    (function tick() {
      if (test()) return cb();
      if (Date.now() - t0 > (ms || 6000)) return;
      global.setTimeout(tick, 150);
    })();
  }

  function initChapter() {
    var actions = $('.chapter-topbar .topbar-actions');
    addHelp('chapter', actions, $('#acct', actions));
    if (seen('chapter')) return;
    // wait until chapter-app has rendered and focus mode has built its bar
    when(function () { return $('.dash-section .section-title') && ($('.kw-fbar') || !$('html.kw-focus-avail')); }, function () {
      global.setTimeout(function () {
        if (seen('chapter')) return;
        // a first visit starts at the Story, where every guided control lives
        var story = $('.dash-nav-item[data-sec="story"]');
        var cur = $('.dash-section:not(.kw-hide)');
        if (story && cur && cur.getAttribute('data-sec') !== 'story' && doc.documentElement.classList.contains('kw-focus')) story.click();
        global.setTimeout(function () { start('chapter'); }, 300);
      }, 700);
    }, 8000);
  }

  function initDashboard() {
    var acts = $('.head .head-actions');
    addHelp('dashboard', acts, null, 'pill-btn');
    if (seen('dashboard')) return;
    var ob = $('#ob');
    function ready() {
      return !(ob && ob.classList.contains('on')) && !doc.documentElement.classList.contains('viewing') && $('.hero') && !/Loading/.test(($('.js-hero-title') || {}).textContent || '');
    }
    function tryStart() { if (!seen('dashboard') && ready()) global.setTimeout(function () { if (ready()) start('dashboard'); }, 500); }
    when(function () { return $('.hero'); }, function () {
      global.setTimeout(function () {
        if (ob && ob.classList.contains('on')) {
          // the 4-question setup is open: begin the guide when it closes
          var mo = new global.MutationObserver(function () {
            if (!ob.classList.contains('on')) { mo.disconnect(); global.setTimeout(tryStart, 400); }
          });
          mo.observe(ob, { attributes: true, attributeFilter: ['class'] });
        } else tryStart();
      }, 900);
    });
  }

  function init() {
    if ($('.chapter-topbar') && $('#dash-sections')) initChapter();
    else if ($('.shell .side') && $('#ob')) initDashboard();
  }

  global.KWTour = { start: start, seen: seen, guides: GUIDES };
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', init); else init();
})(window);
