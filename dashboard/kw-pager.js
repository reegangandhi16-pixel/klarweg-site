/* ============================================================
   KLARWEG · DASHBOARD PAGER  (dashboard/kw-pager.js)
   ------------------------------------------------------------
   Phone (< 900px): the dashboard home becomes a stack of full
   screens. One swipe up = the next screen, like an app; there is
   no long page to scroll. A screen whose content is taller than
   the phone scrolls inside itself, and the next swipe at its end
   moves on to the next screen.

     1 Continue   greeting + the next chapter
     2 Today      today's plan + coming up (live class, mock exam)
     3 Route      the stages of the current level
     4 Progress   level progress, goal pace, practise by skill
     5 Levels     all levels (+ install card)
     6 Library    everything on Klarweg: search + sections

   Computer (>= 900px): the normal two-column dashboard; this
   script moves nothing there. Crossing the breakpoint (rotating a
   tablet, resizing) puts every card back where it was.

   The cards are moved, not copied, so every listener the
   dashboard script attached keeps working. Nothing is stored or
   sent anywhere.
   ============================================================ */
(function (global) {
  'use strict';
  var doc = global.document;
  var MQ = global.matchMedia('(max-width: 899px)');
  var REDUCED = global.matchMedia('(prefers-reduced-motion: reduce)');

  var SCREENS = [
    { id: 'continue', label: 'Continue', parts: ['.wrap > .head', '.hero'] },
    { id: 'today',    label: 'Today',    parts: ['[aria-labelledby="today-title"]', '.js-upnext'] },
    { id: 'route',    label: 'Your route', parts: ['[aria-labelledby="route-title"]'] },
    { id: 'goal',     label: 'Progress & goal', parts: ['[aria-labelledby="prog-title"]', '[aria-labelledby="goal-title"]', '[aria-labelledby="quick-title"]'] },
    { id: 'levels',   label: 'All levels', parts: ['[aria-labelledby="levels-title"]', '.js-install'] },
    { id: 'library',  label: 'Library',  parts: ['#explore'] }
  ];

  var st = { on: false, pager: null, dots: null, homes: [], current: 0, io: null };

  function $(s, r) { return (r || doc).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); }

  function build() {
    var wrap = $('.wrap');
    if (!wrap || st.on) return;
    st.on = true;
    st.homes = [];
    var pager = doc.createElement('div');
    pager.className = 'pager';
    pager.setAttribute('role', 'region');
    pager.setAttribute('aria-label', 'Dashboard, one screen at a time');
    SCREENS.forEach(function (s, i) {
      var sec = doc.createElement('section');
      sec.className = 'screen';
      sec.id = 'scr-' + s.id;
      sec.setAttribute('aria-label', s.label + ' (' + (i + 1) + ' of ' + SCREENS.length + ')');
      var inner = doc.createElement('div');
      inner.className = 'screen-in';
      s.parts.forEach(function (sel) {
        var el = $(sel, wrap);
        if (!el) return;
        st.homes.push({ el: el, parent: el.parentNode, next: el.nextSibling });
        inner.appendChild(el);
      });
      if (i === 0) {
        var hint = doc.createElement('p');
        hint.className = 'swipe-hint';
        hint.innerHTML = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5-5 5 5"/></svg>Swipe up for today’s plan';
        inner.appendChild(hint);
      }
      sec.appendChild(inner);
      pager.appendChild(sec);
    });
    wrap.insertBefore(pager, wrap.firstChild);
    st.pager = pager;

    var dots = doc.createElement('nav');
    dots.className = 'pager-dots';
    dots.setAttribute('aria-label', 'Dashboard screens');
    dots.innerHTML = SCREENS.map(function (s, i) {
      return '<button type="button" data-i="' + i + '" aria-label="' + s.label + '"><span></span></button>';
    }).join('');
    dots.addEventListener('click', function (e) {
      var b = e.target.closest('[data-i]');
      if (b) go(+b.getAttribute('data-i'));
    });
    doc.body.appendChild(dots);
    st.dots = dots;

    doc.documentElement.classList.add('paged');

    if ('IntersectionObserver' in global) {
      st.io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) mark($$('.screen', pager).indexOf(e.target)); });
      }, { root: pager, threshold: 0.55 });
      $$('.screen', pager).forEach(function (s) { st.io.observe(s); });
    }
    mark(0);
    var h = global.location.hash.replace('#', '');
    if (h === 'explore') go(SCREENS.length - 1, true);
  }

  function teardown() {
    if (!st.on) return;
    st.on = false;
    if (st.io) st.io.disconnect();
    // put every card back exactly where it was, last moved first
    for (var i = st.homes.length - 1; i >= 0; i--) {
      var h = st.homes[i];
      if (h.next && h.next.parentNode === h.parent) h.parent.insertBefore(h.el, h.next); else h.parent.appendChild(h.el);
    }
    st.homes = [];
    if (st.pager) st.pager.remove();
    if (st.dots) st.dots.remove();
    st.pager = st.dots = null;
    doc.documentElement.classList.remove('paged');
  }

  function mark(i) {
    if (i < 0) return;
    st.current = i;
    if (!st.dots) return;
    $$('button', st.dots).forEach(function (b, j) {
      if (j === i) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
    });
    // Tabs: "Library" lights up on the last screen, "Today" elsewhere
    var lib = $('.tabs .js-tab-library'), home = $('.tabs .js-tab-home');
    if (lib && home && !doc.documentElement.classList.contains('viewing')) {
      var onLib = i === SCREENS.length - 1;
      if (onLib) { lib.setAttribute('aria-current', 'page'); home.removeAttribute('aria-current'); }
      else { home.setAttribute('aria-current', 'page'); lib.removeAttribute('aria-current'); }
    }
  }

  function go(i, instant) {
    if (!st.on) return false;
    i = Math.max(0, Math.min(SCREENS.length - 1, i));
    var s = $$('.screen', st.pager)[i];
    if (!s) return false;
    st.pager.scrollTo({ top: s.offsetTop, behavior: instant || REDUCED.matches ? 'auto' : 'smooth' });
    mark(i);
    return true;
  }

  function goTo(id) {
    for (var i = 0; i < SCREENS.length; i++) if (SCREENS[i].id === id) return go(i);
    return false;
  }

  function sync() { if (MQ.matches) build(); else teardown(); }

  function init() {
    sync();
    if (MQ.addEventListener) MQ.addEventListener('change', sync); else MQ.addListener(sync);
    // "Today" tab while already on the dashboard: back to the first screen, no reload
    doc.addEventListener('click', function (e) {
      if (!st.on || !e.target.closest) return;
      var viewing = doc.documentElement.classList.contains('viewing');
      if (e.target.closest('.tabs .js-tab-library')) {
        // Library while a page is open: back to the dashboard, on the Library screen
        if (viewing && global.KWAppViewer) { global.KWAppViewer.close(); goTo('library'); }
        else goTo('library');
        return;
      }
      if (!e.target.closest('.tabs .js-tab-home') || viewing) return;
      e.preventDefault();
      go(0);
    });
    doc.addEventListener('keydown', function (e) {
      if (!st.on || e.metaKey || e.ctrlKey || e.altKey) return;
      var el = doc.activeElement, tag = el && el.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (el && el.isContentEditable)) return;
      if (e.key === 'PageDown') { e.preventDefault(); go(st.current + 1); }
      if (e.key === 'PageUp') { e.preventDefault(); go(st.current - 1); }
    });
  }

  global.KWPager = { go: go, goTo: goTo, isOn: function () { return st.on; } };
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', init); else init();
})(window);
