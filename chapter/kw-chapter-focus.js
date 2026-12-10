/* ============================================================
   KLARWEG · CHAPTER FOCUS MODE  (chapter/kw-chapter-focus.js)
   ------------------------------------------------------------
   One chapter section at a time, like an app: Overview → Story →
   Vocabulary → Grammar → … → Quiz → Summary. A bar at the bottom
   says where you are and opens the next section ("Next: Grammar").
   On a phone, a sideways swipe does the same (left = next, right =
   previous). A long section still scrolls inside the page; the
   next section only opens when the learner asks for it.

   Added to every chapter page at publish time
   (scripts/add-app-navigation.mjs); runs after chapter-app.js has
   built the sections. It only shows and hides sections that
   chapter-app.js rendered: progress, quiz, audio and the AI tutor
   are untouched.

   "All sections" in the bar turns it off (remembered on this
   device: kw-focus-off). Reduced motion = no fade.
   Stored on this device only: kw-focus-off, kw-focus-last:<page>.
   ============================================================ */
(function (global) {
  'use strict';
  var doc = global.document;
  var OFF_KEY = 'kw-focus-off';
  var LAST_KEY = 'kw-focus-last:' + global.location.pathname;
  var REDUCED = global.matchMedia('(prefers-reduced-motion: reduce)');

  var st = { on: false, secs: [], i: 0, bar: null, extras: [] };

  function $(s, r) { return (r || doc).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); }
  function get(k) { try { return global.localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { if (v == null) global.localStorage.removeItem(k); else global.localStorage.setItem(k, v); } catch (e) {} }

  var CSS = [
    'html.kw-focus .dash-section.kw-hide,html.kw-focus .kw-focus-extra.kw-hide{display:none!important}',
    'html.kw-focus body{padding-bottom:calc(88px + env(safe-area-inset-bottom))}',
    '.kw-fbar{position:fixed;left:0;right:0;bottom:0;z-index:60;display:none;align-items:center;gap:8px;',
    '  padding:12px 16px calc(12px + env(safe-area-inset-bottom));background:rgba(250,250,247,.94);',
    '  -webkit-backdrop-filter:saturate(1.4) blur(16px);backdrop-filter:saturate(1.4) blur(16px);border-top:1px solid rgba(14,14,16,.08)}',
    'html.kw-focus .kw-fbar{display:flex}',
    '.kw-fbar .kw-fb-in{display:flex;align-items:center;gap:8px;width:100%;max-width:1080px;margin:0 auto}',
    '.kw-fbar button{font:inherit;cursor:pointer;border-radius:999px;min-height:44px;display:inline-flex;align-items:center;justify-content:center;gap:8px;',
    '  transition:transform 150ms cubic-bezier(0.16,1,0.3,1),box-shadow 150ms cubic-bezier(0.16,1,0.3,1)}',
    '.kw-fbar button:hover{transform:translateY(-1px)}',
    '.kw-fbar button:disabled{opacity:.35;cursor:default;transform:none}',
    '.kw-fb-prev{width:44px;padding:0;border:1px solid rgba(14,14,16,.14);background:#fff;color:#0E0E10}',
    '.kw-fb-next{flex:none;padding:0 24px;border:0;background:#1F4E4A;color:#fff;font-weight:600;font-size:15px}',
    '.kw-fb-mid{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px;padding:0 8px}',
    '.kw-fb-mid b{font-size:14px;font-weight:600;color:#0E0E10;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.kw-fb-mid small{font-family:"JetBrains Mono",ui-monospace,monospace;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#9A9AA0}',
    '.kw-fb-dots{position:absolute;left:0;right:0;top:-1px;display:flex;gap:0}',
    '.kw-fb-dots i{flex:1;height:2px;background:rgba(14,14,16,.08)}',
    '.kw-fb-dots i.on{background:#1F4E4A}',
    '.kw-fb-all{border:0;background:none;color:#5A5A60;font-size:13px;padding:0 8px;text-decoration:underline;text-underline-offset:3px}',
    '.kw-fb-next svg,.kw-fb-prev svg{width:16px;height:16px}',
    '@media (max-width:599px){.kw-fbar .kw-fb-all{display:none}.kw-fbar .kw-fb-next{padding:0 16px}.kw-fb-next .lbl{max-width:132px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kw-fb-mid small{white-space:nowrap}}',
    '.kw-focus-toggle{position:fixed;right:16px;bottom:calc(16px + env(safe-area-inset-bottom));z-index:60;display:none;min-height:44px;padding:0 16px;border-radius:999px;',
    '  border:1px solid rgba(14,14,16,.14);background:#fff;color:#1F4E4A;font:600 14px Inter,system-ui,sans-serif;cursor:pointer;box-shadow:0 4px 16px rgba(14,14,16,.08)}',
    'html.kw-focus-avail:not(.kw-focus) .kw-focus-toggle{display:inline-flex;align-items:center}',
    /* section list sheet (tap the section name in the bar) */
    '.kw-fb-mid{background:none;border:0;text-align:left;cursor:pointer;border-radius:12px;min-height:44px}',
    '.kw-fb-mid b::after{content:"";display:inline-block;width:6px;height:6px;margin:0 0 3px 8px;border-right:1.6px solid #5A5A60;border-bottom:1.6px solid #5A5A60;transform:rotate(45deg)}',
    '.kw-fsheet{position:fixed;inset:0;z-index:80;display:none;background:rgba(14,14,16,.32)}',
    '.kw-fsheet.on{display:block}',
    '.kw-fsheet-in{position:absolute;left:0;right:0;bottom:0;max-height:80vh;overflow:auto;background:#FAFAF7;border-radius:24px 24px 0 0;padding:16px 16px calc(16px + env(safe-area-inset-bottom));box-shadow:0 -8px 32px rgba(14,14,16,.12)}',
    '@media (min-width:600px){.kw-fsheet-in{left:50%;right:auto;width:480px;transform:translateX(-50%)}}',
    '.kw-fsheet h2{font:600 13px "JetBrains Mono",ui-monospace,monospace;letter-spacing:.12em;text-transform:uppercase;color:#9A9AA0;margin:8px 8px 12px}',
    '.kw-fsheet ol{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:4px}',
    '.kw-fsheet li button{width:100%;display:flex;align-items:center;gap:12px;min-height:48px;padding:0 12px;border:0;border-radius:12px;background:none;font:500 15px Inter,system-ui,sans-serif;color:#0E0E10;cursor:pointer;text-align:left}',
    '.kw-fsheet li button[aria-current]{background:#fff;box-shadow:0 1px 0 rgba(14,14,16,.06);font-weight:600;color:#1F4E4A}',
    '.kw-fsheet .n{width:24px;font:500 12px "JetBrains Mono",ui-monospace,monospace;color:#9A9AA0}',
    '.kw-fsheet .ok{margin-left:auto;width:20px;height:20px;border-radius:999px;border:1.5px solid rgba(14,14,16,.18)}',
    '.kw-fsheet .ok.done{background:#1F4E4A;border-color:#1F4E4A}',
    '.kw-fsheet .kw-fs-all{margin-top:12px;width:100%;min-height:48px;border-radius:999px;border:1px solid rgba(14,14,16,.14);background:#fff;font:600 15px Inter,system-ui,sans-serif;color:#1F4E4A;cursor:pointer}',
    /* No "Mark complete" box (owner, 2026-12-11): in focus mode Next ticks the
       section (markDone clicks the hidden button, so chapter-app saves it the
       usual way). The whole-page view has no Next, so it keeps the box. */
    'html.kw-focus .section-complete{display:none!important}',
    /* phone: more room for the lesson itself */
    '@media (max-width:899px){',
    '  html.kw-focus .dash-nav{display:none!important}',
    '  html.kw-focus .dash-section{padding-top:24px!important}',
    '  html.kw-focus .section-kicker{display:none!important}',
    '  html.kw-focus .section-head{margin-bottom:16px!important;gap:8px!important}',
    '  html.kw-focus .section-objective{font-size:15px!important;margin-top:4px!important}',
    '  html.kw-focus body{padding-bottom:calc(72px + env(safe-area-inset-bottom))}',
    '  .kw-fbar{padding:8px 12px calc(8px + env(safe-area-inset-bottom))}',
    '  .kw-fb-mid small{display:none}',
    '  .kw-fb-next{min-height:44px}',
    '  html.kw-focus .kw-ai-fab{bottom:calc(76px + env(safe-area-inset-bottom))!important}',
    '  html.kw-focus .grammar-helper-btn{bottom:calc(136px + env(safe-area-inset-bottom))!important}',
    '  html.kw-focus .grammar-helper-panel{bottom:calc(196px + env(safe-area-inset-bottom))!important}',
    '  .kw-focus-toggle{right:auto;left:16px}',
    '}'
  ].join('\n');

  var ARROW_L = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 4l-6 6 6 6"/></svg>';
  var ARROW_R = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 4l6 6-6 6"/></svg>';

  function title(sec) {
    var h = $('.section-title', sec);
    return h ? h.textContent.trim() : (sec.getAttribute('data-sec') || 'Section');
  }

  function stickyOffset() {
    var tb = $('#topbar'), nav = $('.dash-nav');
    return (tb ? tb.offsetHeight : 0) + (nav ? nav.offsetHeight : 0) + 8;
  }

  function buildBar() {
    var bar = doc.createElement('nav');
    bar.className = 'kw-fbar';
    bar.setAttribute('aria-label', 'Chapter sections');
    bar.innerHTML = '<div class="kw-fb-in">' +
      '<button type="button" class="kw-fb-prev" aria-label="Previous section">' + ARROW_L + '</button>' +
      '<button type="button" class="kw-fb-mid" aria-haspopup="dialog" aria-label="All sections of this chapter"><small class="kw-fb-pos"></small><b class="kw-fb-name"></b></button>' +
      '<div class="kw-fb-dots" aria-hidden="true"></div>' +
      '<button type="button" class="kw-fb-all">All sections</button>' +
      '<button type="button" class="kw-fb-next"><span class="lbl">Next</span>' + ARROW_R + '</button>' +
      '</div>';
    $('.kw-fb-prev', bar).addEventListener('click', function () { show(st.i - 1, true); });
    $('.kw-fb-next', bar).addEventListener('click', function () {
      markDone(st.secs[st.i]);
      if (st.i < st.secs.length - 1) { show(st.i + 1, true); return; }
      var nextCh = $('.kw-focus-extra a[href*="chapter-"]:not([href*="#"])');
      if (nextCh) nextCh.click(); else turnOff();
    });
    $('.kw-fb-all', bar).addEventListener('click', turnOff);
    $('.kw-fb-mid', bar).addEventListener('click', openSheet);
    buildSheet();
    $('.kw-fb-dots', bar).innerHTML = st.secs.map(function () { return '<i></i>'; }).join('');
    doc.body.appendChild(bar);
    st.bar = bar;

    var tog = doc.createElement('button');
    tog.type = 'button';
    tog.className = 'kw-focus-toggle';
    tog.textContent = 'One section at a time';
    tog.addEventListener('click', turnOn);
    doc.body.appendChild(tog);
  }

  function paint() {
    var bar = st.bar, n = st.secs.length, i = st.i;
    $('.kw-fb-pos', bar).textContent = 'Section ' + (i + 1) + ' of ' + n;
    $('.kw-fb-name', bar).textContent = (global.matchMedia('(max-width: 899px)').matches ? (i + 1) + '/' + n + ' · ' : '') + title(st.secs[i]);
    $('.kw-fb-prev', bar).disabled = i === 0;
    var last = i === n - 1;
    var nextCh = last && $('.kw-focus-extra a[href*="chapter-"]:not([href*="#"])');
    $('.kw-fb-next .lbl', bar).textContent = last ? (nextCh ? 'Next chapter' : 'Done') : 'Next: ' + title(st.secs[i + 1]);
    $$('.kw-fb-dots i', bar).forEach(function (d, j) { d.classList.toggle('on', j <= i); });
    $$('.dash-nav-item').forEach(function (it) { it.classList.toggle('is-active', it.getAttribute('data-sec') === st.secs[i].getAttribute('data-sec')); });
    var active = $('.dash-nav-item.is-active');
    if (active && active.parentElement) {
      var strip = active.parentElement;
      strip.scrollTo({ left: Math.max(0, active.offsetLeft - strip.clientWidth / 2 + active.offsetWidth / 2), behavior: 'smooth' });
    }
  }

  /* Next = "I've finished this section" (owner, 2026-12-10): tick the
     section's own "Mark complete" so chapter-app saves it exactly as a tap
     would. Never un-ticks; sections without a toggle (the quiz, which counts
     only a real attempt, and auto sections) are left alone. */
  function markDone(sec) {
    try {
      var b = sec && sec.querySelector('.section-complete');
      if (b && !b.classList.contains('is-done')) b.click();
    } catch (e) {}
  }

  /* section list: every section with its done tick, plus the whole-page view */
  function buildSheet() {
    var sh = doc.createElement('div');
    sh.className = 'kw-fsheet';
    sh.setAttribute('role', 'dialog');
    sh.setAttribute('aria-modal', 'true');
    sh.setAttribute('aria-label', 'Chapter sections');
    sh.innerHTML = '<div class="kw-fsheet-in"><h2>Sections</h2><ol></ol>' +
      '<button type="button" class="kw-fs-all">Show the whole chapter on one page</button></div>';
    sh.addEventListener('click', function (e) {
      if (e.target === sh) { closeSheet(); return; }
      var b = e.target.closest('[data-i]');
      if (b) { closeSheet(); show(+b.getAttribute('data-i'), true); return; }
      if (e.target.closest('.kw-fs-all')) { closeSheet(); turnOff(); }
    });
    doc.addEventListener('keydown', function (e) { if (e.key === 'Escape' && sh.classList.contains('on')) closeSheet(); });
    doc.body.appendChild(sh);
    st.sheet = sh;
  }
  function openSheet() {
    var done = {};
    $$('.dash-nav-item').forEach(function (it) { done[it.getAttribute('data-sec')] = it.classList.contains('is-done'); });
    $('ol', st.sheet).innerHTML = st.secs.map(function (s, j) {
      var id = s.getAttribute('data-sec');
      return '<li><button type="button" data-i="' + j + '"' + (j === st.i ? ' aria-current="step"' : '') + '>' +
        '<span class="n">' + String(j + 1).padStart(2, '0') + '</span><span>' + title(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }) + '</span>' +
        '<span class="ok' + (done[id] ? ' done' : '') + '" aria-label="' + (done[id] ? 'done' : 'not done') + '"></span></button></li>';
    }).join('');
    st.sheet.classList.add('on');
    var cur = $('[aria-current]', st.sheet);
    if (cur) cur.focus();
  }
  function closeSheet() {
    st.sheet.classList.remove('on');
    var mid = st.bar && $('.kw-fb-mid', st.bar);
    if (mid) mid.focus();
  }

  function apply() {
    st.secs.forEach(function (s, j) { s.classList.toggle('kw-hide', j !== st.i); });
    st.extras.forEach(function (x) { x.classList.toggle('kw-hide', st.i !== st.secs.length - 1); });
    paint();
    if (global.ScrollTrigger && global.ScrollTrigger.refresh) { try { global.ScrollTrigger.refresh(); } catch (e) {} }
  }

  function show(i, scroll) {
    if (!st.on) return;
    i = Math.max(0, Math.min(st.secs.length - 1, i));
    var changed = i !== st.i;
    st.i = i;
    var run = function () {
      apply();
      if (scroll) {
        var sec = st.secs[i];
        var y = sec.getBoundingClientRect().top + global.pageYOffset - stickyOffset();
        global.scrollTo({ top: Math.max(0, y), behavior: 'auto' });
      }
    };
    if (changed && doc.startViewTransition && !REDUCED.matches) doc.startViewTransition(run); else run();
    var id = st.secs[i].id;
    set(LAST_KEY, id);
    try { global.history.replaceState(global.history.state, '', '#' + id); } catch (e) {}
  }

  function indexOfId(id) {
    for (var j = 0; j < st.secs.length; j++) if (st.secs[j].id === id || st.secs[j].getAttribute('data-sec') === id) return j;
    return -1;
  }

  function turnOn() {
    set(OFF_KEY, null);
    st.on = true;
    doc.documentElement.classList.add('kw-focus');
    show(st.i, true);
  }
  function turnOff() {
    set(OFF_KEY, '1');
    var cur = st.secs[st.i];
    st.on = false;
    doc.documentElement.classList.remove('kw-focus');
    st.secs.concat(st.extras).forEach(function (s) { s.classList.remove('kw-hide'); });
    if (global.ScrollTrigger && global.ScrollTrigger.refresh) { try { global.ScrollTrigger.refresh(); } catch (e) {} }
    if (cur) global.scrollTo({ top: Math.max(0, cur.getBoundingClientRect().top + global.pageYOffset - stickyOffset()) });
  }

  /* jumps that chapter-app.js makes by scrolling (section tabs, Continue, #sec- links) */
  function wireJumps() {
    doc.addEventListener('click', function (e) {
      if (!st.on || !e.target.closest) return;
      var item = e.target.closest('.dash-nav-item');
      if (item) {
        var j = indexOfId(item.getAttribute('data-sec'));
        if (j >= 0) { e.preventDefault(); e.stopImmediatePropagation(); show(j, true); }
        return;
      }
      if (e.target.closest('#act-continue')) {
        var items = $$('.dash-nav-item');
        var target = null;
        for (var k = 0; k < items.length; k++) if (!items[k].classList.contains('is-done') && items[k].getAttribute('data-sec') !== 'overview') { target = items[k].getAttribute('data-sec'); break; }
        var t = indexOfId(target || 'summary');
        if (t >= 0) { e.preventDefault(); e.stopImmediatePropagation(); show(t, true); }
        return;
      }
      var a = e.target.closest('a[href^="#sec-"]');
      if (a) {
        var m = indexOfId(a.getAttribute('href').slice(1));
        if (m >= 0) { e.preventDefault(); show(m, true); }
      }
    }, true);
    global.addEventListener('hashchange', function () {
      if (!st.on) return;
      var j = indexOfId(global.location.hash.slice(1));
      if (j >= 0 && j !== st.i) show(j, true);
    });
  }

  /* phone: sideways swipe = next / previous section */
  function scrollsSideways(el) {
    for (; el && el !== doc.body; el = el.parentElement) {
      if (el.scrollWidth > el.clientWidth + 4) {
        var ox = global.getComputedStyle(el).overflowX;
        if (ox === 'auto' || ox === 'scroll') return true;
      }
    }
    return false;
  }
  function wireSwipe() {
    var host = $('#dash-sections');
    if (!host) return;
    var t0 = null;
    host.addEventListener('touchstart', function (e) {
      if (!st.on || e.touches.length !== 1) { t0 = null; return; }
      var tgt = e.target;
      if (tgt.closest('input, textarea, select, [contenteditable], audio, video, [draggable="true"], .no-swipe') || scrollsSideways(tgt)) { t0 = null; return; }
      t0 = { x: e.touches[0].clientX, y: e.touches[0].clientY, t: Date.now() };
    }, { passive: true });
    host.addEventListener('touchend', function (e) {
      if (!t0 || !st.on) return;
      var p = e.changedTouches[0], dx = p.clientX - t0.x, dy = p.clientY - t0.y, dt = Date.now() - t0.t;
      t0 = null;
      if (dt > 700 || Math.abs(dx) < 72 || Math.abs(dy) > Math.abs(dx) * 0.5) return;
      var sel = global.getSelection && String(global.getSelection());
      if (sel) return;                       // the learner was selecting text
      show(st.i + (dx < 0 ? 1 : -1), true);
    }, { passive: true });
  }

  function start() {
    var host = $('#dash-sections');
    st.secs = host ? $$('.dash-section', host) : [];
    if (st.secs.length < 2 || st.started) return !!st.started;
    st.started = true;
    // cards after the last section (previous / next chapter) show with the last section only
    st.extras = $$(':scope > :not(.dash-section)', host).filter(function (x) { return !x.hasAttribute('data-static-preview'); });
    st.extras.forEach(function (x) { x.classList.add('kw-focus-extra'); });

    var style = doc.createElement('style');
    style.id = 'kw-focus-css';
    style.textContent = CSS;
    doc.head.appendChild(style);
    buildBar();
    wireJumps();
    wireSwipe();
    doc.documentElement.classList.add('kw-focus-avail');

    var fromHash = indexOfId(global.location.hash.slice(1));
    var last = indexOfId(get(LAST_KEY) || '');
    st.i = fromHash >= 0 ? fromHash : last >= 0 ? last : 0;
    if (get(OFF_KEY) === '1') return true;
    st.on = true;
    doc.documentElement.classList.add('kw-focus');
    apply();
    // opened on a later section: bring it into view under the sticky tabs
    if (st.i > 0) setTimeout(function () { show(st.i, true); }, 0);
    return true;
  }

  function boot() {
    if (start()) return;
    var tries = 0;
    var t = setInterval(function () { if (start() || ++tries > 40) clearInterval(t); }, 250);
  }

  global.KWChapterFocus = { show: function (i) { show(i, true); }, on: turnOn, off: turnOff };
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', function () { setTimeout(boot, 0); });
  else setTimeout(boot, 0);
})(window);
