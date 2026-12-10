/* ============================================================
   KLARWEG · DASHBOARD IN-APP VIEWER  (dashboard/kw-app-viewer.js)
   ------------------------------------------------------------
   Makes /dashboard/ feel like one app: any Klarweg page opened from
   the dashboard (sidebar, tabs, chapters, search results…) loads
   inside the dashboard, next to the sidebar / above the bottom tabs,
   instead of replacing it. The page's own site header and footer are
   hidden inside the viewer; the dashboard is the chrome.

   URL: /dashboard/?p=<path from site root>  (deep-linkable, survives
   reload, works with the browser Back button).

   Stays a normal full page (never framed):
     - account sign-in / password pages (Google sign-in refuses frames)
     - the exam portal (its own full-screen app), admin pages
     - the homepage and the dashboard itself (→ back to dashboard home)
     - a page that has a buy button, once that button is pressed
       (payment windows run on the full page)
   Links to other websites open in a new tab: they leave Klarweg.
   Same origin only; nothing is sent anywhere.
   ============================================================ */
(function (global) {
  'use strict';
  var doc = global.document;
  var SITE = new URL('../', global.location.href);           // site root, e.g. https://klarweg.co/
  var SELF = new URL('./', global.location.href).pathname;   // /dashboard/
  var TOP_ONLY = /^(account\/?(index(\.html)?)?$|account\/(forgot|reset)-password|exam(\/|$)|admin(\/|$)|live-admin|report\/)/;
  var HOME = /^(index(\.html)?)?$/;

  var v = { el: null, frame: null, title: null, sub: null, full: null, open: false, path: null };

  function $(s, r) { return (r || doc).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); }

  /* path relative to the site root, with ?query#hash; null if not ours */
  function rel(url) {
    var u;
    try { u = new URL(url, global.location.href); } catch (e) { return null; }
    if (u.origin !== SITE.origin || u.pathname.indexOf(SITE.pathname) !== 0) return null;
    return u.pathname.slice(SITE.pathname.length) + u.search + u.hash;
  }
  function bare(p) { return p.replace(/[?#].*$/, ''); }
  function isDashboard(p) { return ('/' + bare(p)).indexOf(SELF) === 0 || /^dashboard(\/|$)/.test(bare(p)); }
  function kind(p) {
    if (p == null) return 'external';
    var b = bare(p);
    if (HOME.test(b) || isDashboard(p)) return 'home';
    if (TOP_ONLY.test(b)) return 'top';
    if (/\.(pdf|zip|mp3|m4a|png|jpe?g|webp|json|xml|txt)$/i.test(b)) return 'file';
    return 'app';
  }
  function cleanTitle(t) { return String(t || '').replace(/\s*[|—–·-]\s*Klarweg\s*$/i, '').replace(/^Klarweg\s*[|—–·:-]\s*/i, '').trim() || 'Klarweg'; }

  /* ---------- viewer markup ---------- */
  function build() {
    if (v.el) return;
    v.el = $('.js-viewer');
    v.frame = $('iframe', v.el);
    v.title = $('.js-v-title', v.el);
    v.sub = $('.js-v-sub', v.el);
    v.full = $('.js-v-full', v.el);
    $('.js-v-back', v.el).addEventListener('click', function () { global.history.back(); });
    $('.js-v-close', v.el).addEventListener('click', goHome);
    v.frame.addEventListener('load', onFrameLoad);
  }

  function setLoading(on) { v.el.classList.toggle('loading', !!on); }

  function open(path, how) {
    build();
    var url = new URL(path, SITE).href;
    if (!v.open) {
      v.open = true;
      doc.documentElement.classList.add('viewing');
      v.el.hidden = false;
      v.el.classList.add('blank');              // fade the first page in, no white frame
      if (how !== 'pop') global.history.pushState({ kwv: 1 }, '', '?p=' + encodeURIComponent(path));
      setLoading(true);
      v.frame.src = url;                         // first load of a fresh frame: no extra history entry
    } else if (bare(rel(currentFrameUrl()) || '') !== bare(path) || how !== 'pop') {
      setLoading(true);
      try { v.frame.contentWindow.location.assign(url); } catch (e) { v.frame.src = url; }
    }
    v.path = path;
    v.title.textContent = 'Loading…';
    markNav(path);
  }

  function close() {
    if (!v.open) return;
    v.open = false;
    v.path = null;
    doc.documentElement.classList.remove('viewing');
    v.el.hidden = true;
    // Replace the frame instead of blanking it: a src change would add a history
    // entry and wipe Forward; removing the frame drops its entries cleanly.
    var fresh = v.frame.cloneNode(false);
    fresh.removeAttribute('src');
    fresh.addEventListener('load', onFrameLoad);
    v.frame.parentNode.replaceChild(fresh, v.frame);
    v.frame = fresh;
    markNav(null);
    if (global.KWDashboard && global.KWDashboard.render) global.KWDashboard.render();
  }
  function goHome() {
    close();
    global.history.pushState(null, '', SELF);
    global.scrollTo(0, 0);
  }

  function currentFrameUrl() {
    try { return v.frame.contentWindow.location.href; } catch (e) { return null; }
  }

  /* sidebar / tab highlight: the most specific link that matches the open page */
  function markNav(path) {
    var links = $$('.side a.nav, .tabs a');
    var best = null, bestLen = -1;
    links.forEach(function (a) {
      a.removeAttribute('aria-current');
      if (!path) return;
      var p = rel(a.href);
      if (p == null || kind(p) !== 'app') return;
      var b = bare(p).replace(/(index)?(\.html)?$/, ''), cur = bare(path).replace(/(\.html)?$/, '');
      var hit = cur === b || (b.slice(-1) === '/' && cur.indexOf(b) === 0);
      if (hit && b.length > bestLen) { best = b; bestLen = b.length; }
    });
    links.forEach(function (a) {
      if ((a.getAttribute('href') || '').charAt(0) === '#') return;   // in-page tabs (Library) are marked by the pager
      var p = rel(a.href);
      if (!path) { if (p != null && kind(p) === 'home') a.setAttribute('aria-current', 'page'); return; }
      if (best != null && p != null && bare(p).replace(/(index)?(\.html)?$/, '') === best) a.setAttribute('aria-current', 'page');
    });
  }

  /* ---------- inside the frame ---------- */
  var FRAME_CSS = [
    'html.kw-in-app .kw-app-hide{display:none!important}',
    'html.kw-in-app body{padding-top:0!important}',
    'html.kw-in-app .kw-compact-menu{display:none!important}'
  ].join('\n');

  function hideChrome(d) {
    d.documentElement.classList.add('kw-in-app');
    if (!d.getElementById('kw-in-app-css')) {
      var st = d.createElement('style');
      st.id = 'kw-in-app-css';
      st.textContent = FRAME_CSS;
      (d.head || d.documentElement).appendChild(st);
    }
    var body = d.body;
    if (!body) return;
    // Site header: the bar that holds the main site navigation (chapter pages keep
    // their own top bar: it carries XP and the chapter's account menu).
    if (!d.querySelector('.chapter-topbar')) {
      var navs = $$('nav[aria-label="Main navigation"], nav.nav, header.kw-workshop-header, header.kwm, header.site-header', d);
      navs.forEach(function (n) {
        var el = n.closest('header') || n;
        // climb to the block that sits at the top of the page
        while (el.parentElement && el.parentElement !== body && el.parentElement.children.length <= 2 &&
               el.parentElement.tagName !== 'MAIN' && el.parentElement.tagName !== 'ARTICLE') el = el.parentElement;
        if (el.closest('main, article') && !el.matches('header, .top')) return;
        var r = el.getBoundingClientRect();
        if (r.top + (d.defaultView.scrollY || 0) < 160) el.classList.add('kw-app-hide');
      });
    } else {
      var brand = d.querySelector('.chapter-topbar .topbar-brand');
      if (brand) brand.classList.add('kw-app-hide');
    }
    // Site footer: the one with the legal links.
    $$('footer', d).forEach(function (f) {
      if (f.querySelector('a[href*="privacy"], a[href*="terms"]') || /(^|\s)(footer|kw-workshop-footer)(\s|$)/.test(f.className)) f.classList.add('kw-app-hide');
    });
  }

  function wireFrame(d, w) {
    if (d.__kwApp) return;
    d.__kwApp = true;
    d.addEventListener('click', function (e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      // Payments run on the full page: move there first, the learner presses Buy again.
      var buy = e.target.closest && e.target.closest('[data-kw-buy], [data-enrol-course], [data-book-teacher], [data-book-course]');
      if (buy) {
        e.preventDefault(); e.stopPropagation();
        global.location.href = w.location.href;
        return;
      }
      var a = e.target.closest && e.target.closest('a[href]');
      if (!a) return;
      var href = a.getAttribute('href');
      if (!href || href.charAt(0) === '#' || /^(mailto|tel|javascript):/i.test(href) || a.hasAttribute('download')) return;
      var p = rel(a.href), k = kind(p);
      if (k === 'external') { a.target = '_blank'; a.rel = 'noopener'; return; }
      if (k === 'file') return;
      e.preventDefault();
      if (k === 'home') { goHome(); return; }
      if (k === 'top') { global.location.href = a.href; return; }
      setLoading(true);
      w.location.assign(a.href);                 // stays in the viewer, Back works
    }, true);
  }

  function onFrameLoad() {
    if (!v.open) return;
    setLoading(false);
    v.el.classList.remove('blank');
    var w = v.frame.contentWindow, d;
    try { d = w.document; void d.body; } catch (e) { d = null; }
    if (!d || !w.location || w.location.href === 'about:blank') {
      v.title.textContent = 'This page opens outside the app';
      return;
    }
    var p = rel(w.location.href), k = kind(p);
    if (k === 'home') { close(); global.history.replaceState(null, '', SELF); return; }
    if (k === 'top') { global.location.href = w.location.href; return; }
    hideChrome(d);
    wireFrame(d, w);
    v.path = p;
    v.title.textContent = cleanTitle(d.title);
    var sec = (global.KWDashboard && global.KWDashboard.sectionOf) ? global.KWDashboard.sectionOf(bare(p)) : '';
    v.sub.textContent = sec || '';
    v.sub.hidden = !sec;
    v.full.href = w.location.href;
    global.history.replaceState({ kwv: 1 }, '', '?p=' + encodeURIComponent(p));
    doc.title = cleanTitle(d.title) + ' · Klarweg';
    markNav(p);
    // the page's own title text can change after scripts run (chapters, grammar)
    setTimeout(function () { try { v.title.textContent = cleanTitle(w.document.title); } catch (e) { /* gone */ } }, 800);
  }

  /* ---------- links in the dashboard itself ---------- */
  function onShellClick(e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || a.closest('#ob') || a.closest('.js-viewer') || a.target === '_blank') return;
    var href = a.getAttribute('href');
    if (!href || href.charAt(0) === '#') return;
    var p = rel(a.href), k = kind(p);
    if (k === 'home') { if (v.open) { e.preventDefault(); goHome(); } return; }
    if (k !== 'app') return;                      // top-only, files, other sites: normal link
    e.preventDefault();
    open(p);
  }

  function fromUrl() {
    var p = new URLSearchParams(global.location.search).get('p');
    if (!p) return null;
    p = p.replace(/^\/+/, '');
    if (/^[a-z]+:|\/\//i.test(p) || p.indexOf('..') >= 0) return null;   // only site-relative paths
    return kind(p) === 'app' ? p : null;
  }

  function init() {
    if (!$('.js-viewer')) return;
    doc.addEventListener('click', onShellClick);
    global.addEventListener('popstate', function () {
      var p = fromUrl();
      if (p) open(p, 'pop'); else close();
    });
    var start = fromUrl();
    // deep link (?p=…): put dashboard home underneath, so Back lands on it
    if (start) { global.history.replaceState(null, '', SELF); open(start); }
    else markNav(null);
  }

  global.KWAppViewer = { open: function (p) { var r = rel(new URL(p, SITE).href); if (kind(r) === 'app') open(r); else global.location.href = new URL(p, SITE).href; }, close: goHome };
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', init); else init();
})(window);
