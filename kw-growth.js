/* ============================================================
   KLARWEG · CONSENT, OFFER AND REMINDER PROMPTS (kw-growth.js)
   ------------------------------------------------------------
   Added to public pages at publish time by scripts/add-growth.mjs.
   One script, no dependencies, styles injected once.

   What it shows (never more than ONE prompt on screen at a time):
     1. Cookie banner  — first visit, bottom of the screen.
        Accept (green) / Reject (outlined, same size: EU law wants
        both choices equally easy). Analytics (Clarity) and AdSense
        load only after Accept. Re-asked after 12 months.
        Any element with [data-kw-cookie-settings] reopens it.
     2. Offer bar      — slim bar above the navigation on marketing
        and guide pages. Dismiss = hidden for 3 days.
     3. Offer popup    — at most once every 7 days: after 35 s on a
        page and 40 % scroll, or (desktop) when the pointer leaves
        toward the tab bar after 10 s. Never on the first page while
        the cookie banner is still open, never on /lifetime (which has
        its own exit offer), never on chapters, dashboard or account.
     4. Chapter card   — on a chapter page, once the learner reaches
        the end (85 % scroll, 45 s on the page). Once per visit.
     5. Reminder card  — "Get a daily reminder" (Yes green / Not now
        as a quiet link). Only after a real moment of use (end of a
        chapter, or a returning dashboard visit). The browser's own
        permission prompt opens ONLY after "Yes". Shown only when
        PUSH.publicKey is set (needs the push backend) or with
        ?kw-preview=reminder.

   Learners who already own Lifetime never see offers (hint stored
   from KWAccess; this is display only, never access control).

   Honesty rules for the offer copy (Indian CCPA dark-pattern
   guidelines 2023, EU UCPD):
     - the saving is the real one: ₹4,999 vs ₹30,994 for the six
       levels bought separately (= 83 %), shown next to each other;
     - the deadline is OFFER.endsAt. After it passes, all deadline
       wording disappears by itself. Only set a date on which the
       offer really ends.

   Preview / QA: ?kw-preview=cookie|bar|popup|chapter|reminder
   forces that prompt; ?kw-reset=1 forgets every stored choice.
   ============================================================ */
(function (w, d) {
  'use strict';
  if (w.KWGrowth) return;

  /* ---------- configuration ---------- */
  var OFFER = {
    endsAt: '2026-12-31T23:59:59+05:30',   // real last day of the offer (IST)
    href: '/lifetime',
    inr: '₹4,999', inrWas: '₹30,994',
    usd: '$55', usdWas: '$346',
    savePct: 83                              // 1 − 4999 / 30994
  };
  var PUSH = {
    publicKey: '',                           // VAPID public key; '' = reminder card off
    subscribeUrl: '/api/push/subscribe',
    swUrl: '/sw.js'
  };
  var DAY = 864e5;
  var K = {
    consent: 'kw-consent', consentAt: 'kw-consent-at',
    barHidden: 'kw-offer-bar-hidden-at', popupAt: 'kw-offer-popup-at',
    chapterSeen: 'kw-offer-chapter-seen', remindAt: 'kw-remind-asked-at',
    lifetime: 'kw-owns-lifetime', views: 'kw-page-views', chViews: 'kw-chapter-views'
  };

  /* ---------- small helpers ---------- */
  function get(k, s) { try { return (s || w.localStorage).getItem(k); } catch (e) { return null; } }
  function set(k, v, s) { try { (s || w.localStorage).setItem(k, String(v)); } catch (e) {} }
  function del(k) { try { w.localStorage.removeItem(k); } catch (e) {} }
  function num(k, s) { return Number(get(k, s)) || 0; }
  function el(tag, attrs, html) {
    var n = d.createElement(tag);
    for (var a in attrs) if (Object.prototype.hasOwnProperty.call(attrs, a)) n.setAttribute(a, attrs[a]);
    if (html != null) n.innerHTML = html;
    return n;
  }
  var path = (w.location.pathname || '/').replace(/\.html$/, '').replace(/\/index$/, '/');
  var qs = w.location.search || '';
  var preview = (/[?&]kw-preview=(\w+)/.exec(qs) || [])[1] || '';
  var reduced = w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (/[?&]kw-reset=1/.test(qs)) for (var key in K) if (Object.prototype.hasOwnProperty.call(K, key)) del(K[key]);

  /* Page kinds */
  var isChapter = /^\/chapter\//.test(path);
  var isDashboard = /^\/dashboard(\/|$)/.test(path);
  var isLifetime = /^\/lifetime\/?$/.test(path);
  var isPrivate = /^\/(account|exam|admin|access|report|checkout)(\/|$)/.test(path);
  var isPolicy = /^\/(privacy|terms|refund-policy|contact)\/?$/.test(path);
  var marketing = !isChapter && !isDashboard && !isPrivate && !isLifetime && !isPolicy;

  /* ---------- price display (India = ₹, abroad = fixed PayPal $) ---------- */
  function abroad() {
    var ov = (/[?&]currency=(usd|inr)\b/i.exec(qs) || [])[1] || get('kw-currency', w.sessionStorage) || '';
    if (ov) return ov.toLowerCase() === 'usd';
    var geo = get('kw-geo', w.sessionStorage);
    if (geo) return geo !== 'IN';
    try {
      var tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
      return !(tz === 'Asia/Kolkata' || tz === 'Asia/Calcutta');
    } catch (e) { return false; }
  }
  function price() { return abroad() ? OFFER.usd : OFFER.inr; }
  function was() { return abroad() ? OFFER.usdWas : OFFER.inrWas; }
  /* data-kw-inr keeps kw-currency.js (if on the page) from rewriting our already-correct amount */
  function priceHtml(cls) {
    return '<span class="' + cls + '" data-kw-inr>' + price() + '</span>';
  }
  function wasHtml() { return '<s class="kwg-was" data-kw-inr>' + was() + '</s>'; }

  /* ---------- deadline ---------- */
  var END = Date.parse(OFFER.endsAt);
  function live() { return isFinite(END) && Date.now() < END; }
  function endLabel() {
    try {
      return new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', timeZone: 'Asia/Kolkata' }).format(new Date(END));
    } catch (e) { return ''; }
  }
  function daysLeft() { return Math.max(0, Math.ceil((END - Date.now()) / DAY)); }
  function deadlineText() {
    if (!live()) return '';
    var n = daysLeft();
    if (n <= 1) return 'Ends today';
    if (n <= 7) return 'Ends in ' + n + ' days';
    return 'Ends ' + endLabel();
  }
  function offerLink(medium) {
    return OFFER.href + '?utm_source=site&utm_medium=' + medium + '&utm_campaign=lifetime';
  }

  /* ---------- Lifetime owners never see offers ---------- */
  function ownsLifetime() { return get(K.lifetime) === '1'; }
  function watchAccess() {
    var A = w.KWAccess;
    if (!A || typeof A.ready !== 'function') return;
    var note = function (s) {
      if (!s) return;
      if (s.hasFullAccess) { set(K.lifetime, '1'); hideOffers(); }
      else if (s.source === 'server' && s.authenticated) del(K.lifetime);
    };
    try { A.ready().then(note); if (A.onAccessChange) A.onAccessChange(note); } catch (e) {}
  }

  /* ---------- styles ---------- */
  var CSS = [
    ':root{--kwg-green:#1F4E4A;--kwg-green-d:#163A37;--kwg-gold:#E9C46A;--kwg-gold-d:#F2D58A;--kwg-teal:#1F4E4A;--kwg-ink:#0E0E10;--kwg-ink2:#5A5A60;--kwg-ink3:#9A9AA0;--kwg-line:rgba(14,14,16,.12);--kwg-ease:cubic-bezier(.16,1,.3,1)}',
    '.kwg,.kwg *{box-sizing:border-box}',
    '.kwg{font-family:Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:var(--kwg-ink);-webkit-font-smoothing:antialiased}',
    '.kwg a{color:inherit}',
    '.kwg-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:0 20px;border-radius:10px;font:600 15px/1 Inter,system-ui,sans-serif;cursor:pointer;text-decoration:none;border:1px solid transparent;transition:transform 150ms var(--kwg-ease),box-shadow 150ms var(--kwg-ease),background 150ms var(--kwg-ease);white-space:nowrap}',
    '.kwg-btn:focus-visible,.kwg-x:focus-visible,.kwg-link:focus-visible{outline:2px solid var(--kwg-ink);outline-offset:3px}',
    '.kwg-yes{background:var(--kwg-green);color:#fff !important;box-shadow:0 1px 2px rgba(0,0,0,.08),0 6px 16px rgba(31,78,74,.28)}',
    '.kwg-yes:hover{background:var(--kwg-green-d);transform:translateY(-1px);box-shadow:0 1px 3px rgba(0,0,0,.1),0 12px 28px rgba(31,78,74,.32)}',
    '.kwg-no{background:#fff;color:var(--kwg-ink2);border-color:rgba(14,14,16,.18)}',
    '.kwg-no:hover{color:var(--kwg-ink);border-color:rgba(14,14,16,.32)}',
    '.kwg-link{background:none;border:0;padding:8px;font:500 14px/1.2 Inter,system-ui,sans-serif;color:var(--kwg-ink3);cursor:pointer;text-decoration:underline;text-underline-offset:3px;text-decoration-color:rgba(14,14,16,.18)}',
    '.kwg-link:hover{color:var(--kwg-ink2)}',
    '.kwg-x{position:absolute;top:10px;right:10px;width:36px;height:36px;border:0;border-radius:50%;background:transparent;color:var(--kwg-ink3);font-size:22px;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center}',
    '.kwg-x:hover{background:rgba(14,14,16,.06);color:var(--kwg-ink)}',
    '.kwg-pill{display:inline-flex;align-items:center;gap:6px;padding:5px 10px;border-radius:999px;font:600 11px/1 "JetBrains Mono",ui-monospace,monospace;letter-spacing:.06em;text-transform:uppercase}',
    '.kwg-dot{width:6px;height:6px;border-radius:50%;background:currentColor;display:inline-block}',
    '.kwg-was{color:var(--kwg-ink3);font-weight:500}',
    '.kwg-save{display:inline-block;padding:4px 8px;border-radius:6px;background:#E8F6EC;color:#146C33;font:700 12px/1 Inter,system-ui,sans-serif}',
    /* enter animations */
    '.kwg-up{transform:translateY(16px);opacity:0;transition:transform 400ms var(--kwg-ease),opacity 400ms var(--kwg-ease)}',
    '.kwg-up.kwg-in{transform:none;opacity:1}',
    '@media (prefers-reduced-motion:reduce){.kwg-up,.kwg-modal,.kwg-backdrop{transition:none !important;transform:none !important}}',

    /* 1. cookie banner */
    '.kwg-cookie{position:fixed;left:16px;right:16px;bottom:16px;z-index:2147483000;max-width:720px;margin:0 auto;background:#fff;border:1px solid var(--kwg-line);border-radius:16px;box-shadow:0 12px 40px rgba(14,14,16,.16);padding:24px;display:flex;align-items:center;gap:24px}',
    '.kwg-cookie p{margin:0;font-size:14px;line-height:1.55;color:var(--kwg-ink2)}',
    '.kwg-cookie p strong{display:block;color:var(--kwg-ink);font-size:15px;margin-bottom:4px}',
    '.kwg-cookie p a{color:var(--kwg-teal);text-decoration:underline;text-underline-offset:2px}',
    '.kwg-cookie-btns{display:flex;gap:12px;flex-shrink:0}',
    '.kwg-cookie .kwg-btn{min-width:112px}',
    '@media (max-width:640px){.kwg-cookie{flex-direction:column;align-items:stretch;gap:16px;left:12px;right:12px;bottom:12px;padding:24px 16px}.kwg-cookie-btns{flex-direction:row-reverse}.kwg-cookie .kwg-btn{flex:1}}',

    /* 2. offer bar */
    '.kwg-bar{position:relative;z-index:60;background:linear-gradient(90deg,#163B38 0%,#1F4E4A 55%,#24605A 100%);color:#fff;font-size:14px;line-height:1.3}',
    '.kwg-bar-in{max-width:1200px;margin:0 auto;padding:8px 48px 8px 16px;display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;text-align:center}',
    '.kwg-bar .kwg-pill{background:rgba(124,231,160,.16);color:#9BF0B8}',
    '.kwg-bar b{font-weight:700}',
    '.kwg-bar .kwg-was{color:rgba(255,255,255,.55)}',
    '.kwg-bar-cta{display:inline-flex;align-items:center;gap:6px;padding:7px 14px;border-radius:999px;background:var(--kwg-gold);color:#163A37 !important;font-weight:600;text-decoration:none;font-size:13px;transition:background 150ms var(--kwg-ease),transform 150ms var(--kwg-ease)}',
    '.kwg-bar-cta:hover{background:var(--kwg-gold-d);transform:translateY(-1px)}',
    '.kwg-bar .kwg-x{top:50%;right:6px;transform:translateY(-50%);color:rgba(255,255,255,.7);width:36px;height:36px}',
    '.kwg-bar .kwg-x:hover{background:rgba(255,255,255,.1);color:#fff}',
    '.kwg-bar-end{color:#FFD58A;font-weight:600}',
    '.kwg-bar.kwg-bar-fixed{position:fixed;top:0;left:0;right:0;z-index:2147482999;transition:transform 240ms var(--kwg-ease)}',
    '.kwg-bar.kwg-bar-tucked{transform:translateY(-100%)}',
    '.kwg-bar-show-m{display:none}',
    '@media (max-width:640px){.kwg-bar{font-size:13px}.kwg-bar-in{flex-wrap:nowrap;gap:8px;padding:8px 40px 8px 12px;justify-content:space-between;text-align:left}.kwg-bar .kwg-pill,.kwg-bar-hide-m{display:none}.kwg-bar-show-m{display:inline}.kwg-bar-cta{flex-shrink:0;padding:6px 12px}.kwg-bar .kwg-x{right:2px}}',

    /* 3. popup */
    '.kwg-backdrop{position:fixed;inset:0;z-index:2147483001;background:rgba(14,14,16,.5);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);opacity:0;transition:opacity 240ms var(--kwg-ease);display:flex;align-items:center;justify-content:center;padding:16px}',
    '.kwg-backdrop.kwg-in{opacity:1}',
    '.kwg-modal{position:relative;width:100%;max-width:440px;max-height:calc(100vh - 32px);overflow:auto;background:#fff;border-radius:20px;box-shadow:0 24px 64px rgba(14,14,16,.28);transform:translateY(16px) scale(.98);transition:transform 400ms var(--kwg-ease)}',
    '.kwg-backdrop.kwg-in .kwg-modal{transform:none}',
    '.kwg-modal:focus{outline:none}',
    '.kwg-modal-top{padding:36px 24px 24px;background:radial-gradient(120% 90% at 0% 0%,#E6F6EB 0%,rgba(230,246,235,0) 60%),radial-gradient(90% 80% at 100% 0%,#FFF3DC 0%,rgba(255,243,220,0) 60%),#FAFAF7;border-bottom:1px solid var(--kwg-line)}',
    '.kwg-modal .kwg-pill{background:#FFF1E0;color:#9A4B00}',
    '.kwg-modal h2{margin:16px 0 8px;font:600 26px/1.15 Fraunces,Georgia,serif;letter-spacing:-.02em;color:var(--kwg-ink)}',
    '.kwg-modal-sub{margin:0;color:var(--kwg-ink2);font-size:15px;line-height:1.5}',
    '.kwg-price{display:flex;align-items:baseline;flex-wrap:wrap;gap:12px;margin-top:16px}',
    '.kwg-price-now{font:700 34px/1 Inter,system-ui,sans-serif;letter-spacing:-.02em;color:var(--kwg-ink)}',
    '.kwg-price-note{width:100%;font-size:12px;color:var(--kwg-ink3);margin-top:2px}',
    '.kwg-modal-body{padding:24px}',
    '.kwg-list{list-style:none;margin:0 0 24px;padding:0;display:grid;gap:12px}',
    '.kwg-list li{display:flex;gap:12px;align-items:flex-start;font-size:15px;line-height:1.45;color:var(--kwg-ink)}',
    '.kwg-list li::before{content:"";flex:0 0 20px;height:20px;border-radius:50%;background:#E8F6EC url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 20 20\'%3E%3Cpath d=\'M6 10.5l2.6 2.5L14 7.5\' fill=\'none\' stroke=\'%23146C33\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'/%3E%3C/svg%3E") center/20px no-repeat;margin-top:1px}',
    '.kwg-modal .kwg-yes{width:100%;min-height:52px;font-size:16px}',
    '.kwg-modal-foot{display:flex;justify-content:center;margin-top:8px}',
    '@media (max-width:640px){.kwg-backdrop{align-items:flex-end;padding:0}.kwg-modal{max-width:none;border-radius:20px 20px 0 0;max-height:92vh;transform:translateY(40px)}.kwg-modal-top{padding:36px 16px 16px}.kwg-modal-body{padding:16px 16px calc(24px + env(safe-area-inset-bottom))}.kwg-modal h2{font-size:23px}}',

    /* 4 + 5. corner cards (chapter offer, reminder) */
    '.kwg-card{position:fixed;right:20px;bottom:20px;z-index:2147483000;width:360px;max-width:calc(100vw - 24px);background:#fff;border:1px solid var(--kwg-line);border-radius:18px;box-shadow:0 16px 48px rgba(14,14,16,.2);padding:24px 24px 16px;overflow:hidden}',
    '.kwg-card::before{content:"";position:absolute;left:0;right:0;top:0;height:4px;background:linear-gradient(90deg,var(--kwg-green),var(--kwg-gold))}',
    '.kwg-card h3{margin:2px 32px 6px 0;font:600 19px/1.25 Fraunces,Georgia,serif;letter-spacing:-.01em}',
    '.kwg-card p{margin:0 0 14px;font-size:14px;line-height:1.5;color:var(--kwg-ink2)}',
    '.kwg-card .kwg-price{margin:0 0 14px}',
    '.kwg-card .kwg-price-now{font-size:24px}',
    '.kwg-card .kwg-yes{width:100%}',
    '.kwg-card-foot{display:flex;justify-content:center;margin-top:4px}',
    '.kwg-icon{width:40px;height:40px;border-radius:12px;background:#E8F6EC;color:#146C33;display:flex;align-items:center;justify-content:center;margin-bottom:12px}',
    '.kwg-toast{position:fixed;left:50%;bottom:24px;z-index:2147483002;transform:translateX(-50%);background:var(--kwg-ink);color:#fff;padding:12px 18px;border-radius:12px;font:500 14px/1.4 Inter,system-ui,sans-serif;box-shadow:0 12px 32px rgba(14,14,16,.3);max-width:calc(100vw - 32px)}',
    '@media (max-width:640px){.kwg-card{left:12px;right:12px;bottom:12px;width:auto;padding:24px 16px calc(16px + env(safe-area-inset-bottom))}}'
  ].join('');
  function styles() {
    if (d.getElementById('kwg-style')) return;
    var s = el('style', { id: 'kwg-style' }); s.textContent = CSS; d.head.appendChild(s);
  }

  /* ---------- one prompt at a time ---------- */
  var active = null;
  /* The first-visit page guide (public/kw-tour.js) has priority. */
  function tourOpen() { var c = d.querySelector('.kw-tour-card'); return !!(c && c.getBoundingClientRect().height > 0); }
  function busy() { return !!active || tourOpen(); }
  /* First visit to a chapter / the dashboard: the guide starts a moment
     after the page renders. Give it up to 10 s to appear, then wait for it
     to close. Pages without a pending guide go after 0.6 s. */
  function whenTourSettled(fn) {
    var id = isChapter ? 'chapter' : (isDashboard ? 'dashboard' : '');
    if (!id || get('kw-tour:' + id)) return w.setTimeout(fn, 600);
    var t0 = Date.now();
    var iv = w.setInterval(function () {
      if (tourOpen()) { w.clearInterval(iv); afterTour(fn); }
      else if (Date.now() - t0 > 10e3 || get('kw-tour:' + id)) { w.clearInterval(iv); fn(); }
    }, 500);
  }
  /* Wait until the guide is closed (checked every 1.5 s), then run fn. */
  function afterTour(fn) {
    if (!tourOpen()) return fn();
    var iv = w.setInterval(function () { if (!tourOpen()) { w.clearInterval(iv); fn(); } }, 1500);
  }
  /* Chapter pages have a fixed bottom bar (.kw-fbar: back / Next chapter).
     Corner cards sit above it instead of covering it. */
  function liftAboveBottomBar(node) {
    if (!node.classList.contains('kwg-card') && !node.classList.contains('kwg-cookie')) return;
    var raf = 0;
    function place() {
      raf = 0;
      if (!node.parentNode) { w.removeEventListener('scroll', onMove); w.removeEventListener('resize', onMove); return; }
      var bar = d.querySelector('.kw-fbar');   // added by kw-chapter-focus.js, possibly after us
      if (!bar) { node.style.bottom = ''; return; }
      var cs = w.getComputedStyle(bar), r = bar.getBoundingClientRect();
      var visible = cs.position === 'fixed' && cs.display !== 'none' && cs.visibility !== 'hidden' &&
        parseFloat(cs.opacity) > 0.1 && r.height > 0 && r.top > w.innerHeight / 2 && r.top < w.innerHeight;
      node.style.bottom = visible ? Math.round(w.innerHeight - r.top + 12) + 'px' : '';
    }
    function onMove() { if (!raf) raf = w.requestAnimationFrame(place); }
    w.addEventListener('scroll', onMove, { passive: true });
    w.addEventListener('resize', onMove);
    place();
    w.setTimeout(onMove, 800); w.setTimeout(onMove, 2500);
    node.style.transition = 'bottom 240ms cubic-bezier(.16,1,.3,1),transform 400ms cubic-bezier(.16,1,.3,1),opacity 400ms cubic-bezier(.16,1,.3,1)';
  }
  function show(node, onClose) {
    styles();
    active = { node: node, onClose: onClose };
    d.body.appendChild(node);
    liftAboveBottomBar(node);
    var anim = node.classList.contains('kwg-backdrop') ? node : node;
    if (reduced) anim.classList.add('kwg-in');
    else w.requestAnimationFrame(function () { w.requestAnimationFrame(function () { anim.classList.add('kwg-in'); }); });
  }
  function close(node) {
    if (!node || !node.parentNode) return;
    node.classList.remove('kwg-in');
    var done = function () { if (node.parentNode) node.parentNode.removeChild(node); };
    if (reduced) done(); else w.setTimeout(done, 260);
    var cb = active && active.node === node ? active.onClose : null;
    active = null;
    if (cb) try { cb(); } catch (e) {}
    w.setTimeout(next, 600);
  }
  function toast(msg) {
    styles();
    var t = el('div', { 'class': 'kwg kwg-toast kwg-up', role: 'status' }, msg);
    d.body.appendChild(t);
    w.requestAnimationFrame(function () { t.classList.add('kwg-in'); });
    w.setTimeout(function () { t.classList.remove('kwg-in'); w.setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 400); }, 3600);
  }

  /* ============================================================
     1. COOKIE CONSENT
     ============================================================ */
  function consent() {
    var v = get(K.consent);
    if ((v === 'granted' || v === 'denied') && Date.now() - num(K.consentAt) < 365 * DAY) return v;
    return '';
  }
  function setConsent(v) {
    set(K.consent, v); set(K.consentAt, Date.now());
    try { w.dispatchEvent(new CustomEvent('kw:consent', { detail: v })); } catch (e) {}
    if (v === 'granted') activateConsentScripts();
    else if (typeof w.clarity === 'function') {
      try { w.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'denied' }); w.clarity('consent', false); } catch (e) {}
    }
  }
  /* Legacy gated AdSense tags on already-published pages: activate on load
     (except dictionary, which carries no ads) so review crawlers and visitors
     see the real tag without a consent click. New publishes emit the normal
     async tag directly (scripts/add-growth.mjs). */
  function activateConsentScripts() {
    if (/^\/dictionary(\/|$)/.test(location.pathname)) return;
    var list = d.querySelectorAll('script[data-kw-consent-src]');
    for (var i = 0; i < list.length; i++) {
      var old = list[i], s = d.createElement('script');
      s.async = true; s.src = old.getAttribute('data-kw-consent-src');
      if (old.getAttribute('crossorigin') != null) s.crossOrigin = old.getAttribute('crossorigin');
      old.parentNode.replaceChild(s, old);
    }
  }
  function cookieBanner(force) {
    if (!force && consent()) return false;
    var n = el('div', { 'class': 'kwg kwg-cookie kwg-up', role: 'region', 'aria-label': 'Cookie consent' },
      '<p><strong>We value your privacy</strong>We use cookies to improve your experience and analyse site traffic. ' +
      'By clicking “Accept”, you consent to our use of cookies. Read our <a href="/privacy#cookies">Privacy Policy</a>.</p>' +
      '<div class="kwg-cookie-btns">' +
        '<button type="button" class="kwg-btn kwg-no" data-a="no">Reject</button>' +
        '<button type="button" class="kwg-btn kwg-yes" data-a="yes">Accept</button>' +
      '</div>');
    n.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('[data-a]');
      if (!a) return;
      setConsent(a.getAttribute('data-a') === 'yes' ? 'granted' : 'denied');
      close(n);
    });
    show(n);
    return true;
  }
  d.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-kw-cookie-settings]');
    if (!t) return;
    e.preventDefault();
    if (active) close(active.node);
    w.setTimeout(function () { cookieBanner(true); }, 300);
  });

  /* ============================================================
     2. OFFER BAR
     ============================================================ */
  var barNode = null;
  function offerBar() {
    if (barNode || ownsLifetime()) return;
    if (preview !== 'bar' && Date.now() - num(K.barHidden) < 3 * DAY) return;
    styles();
    var dl = deadlineText();
    barNode = el('div', { 'class': 'kwg kwg-bar', role: 'region', 'aria-label': 'Offer' },
      '<div class="kwg-bar-in">' +
        (dl ? '<span class="kwg-pill"><span class="kwg-dot"></span>Limited-time offer</span>' : '') +
        '<span><b><span class="kwg-bar-hide-m">All 6 levels, </span>A1 → C2</b> for <b data-kw-inr>' + price() + '</b> ' +
          '<span class="kwg-bar-hide-m">' + wasHtml() + ' · save ' + OFFER.savePct + '%</span>' +
          (dl ? '<span class="kwg-bar-sep"> · </span><span class="kwg-bar-end">' + dl + '</span>'
              : '<span class="kwg-bar-show-m"> · save ' + OFFER.savePct + '%</span>') + '</span>' +
        '<a class="kwg-bar-cta" href="' + offerLink('bar') + '"><span class="kwg-bar-hide-m">See offer</span><span class="kwg-bar-show-m">Offer</span> <span aria-hidden="true">→</span></a>' +
      '</div>' +
      '<button type="button" class="kwg-x" aria-label="Hide offer">×</button>');
    barNode.querySelector('.kwg-x').addEventListener('click', function () {
      set(K.barHidden, Date.now());
      if (barNode && barNode.parentNode) barNode.parentNode.removeChild(barNode);
      barNode = null;
      if (navFix) { navFix(); navFix = null; }
    });
    d.body.insertBefore(barNode, d.body.firstChild);
    fitFixedNav();
  }
  /* Pages whose navigation is position:fixed at top:0 (homepage) would
     cover the bar. There the bar is pinned too, the nav moves down by
     the bar's height, and both slide back once the visitor scrolls. */
  var navFix = null;
  function fitFixedNav() {
    var nav = null, all = d.body.querySelectorAll('nav, header, .nav');
    for (var i = 0; i < all.length && i < 12; i++) {
      var cs = w.getComputedStyle(all[i]);
      if (cs.position === 'fixed' && parseFloat(cs.top) === 0 && all[i].getBoundingClientRect().height > 0) { nav = all[i]; break; }
    }
    if (!nav || !barNode) return;
    var h = barNode.getBoundingClientRect().height;
    var navTop = nav.style.top, padTop = d.body.style.paddingTop;
    var basePad = parseFloat(w.getComputedStyle(d.body).paddingTop) || 0;
    barNode.classList.add('kwg-bar-fixed');
    nav.style.transition = (nav.style.transition ? nav.style.transition + ',' : '') + 'top 240ms cubic-bezier(.16,1,.3,1)';
    function place() {
      var tucked = (w.scrollY || w.pageYOffset) > 80;
      barNode.classList.toggle('kwg-bar-tucked', tucked);
      nav.style.top = tucked ? '0px' : h + 'px';
    }
    d.body.style.paddingTop = (basePad + h) + 'px';
    place();
    w.addEventListener('scroll', place, { passive: true });
    navFix = function () {
      w.removeEventListener('scroll', place);
      nav.style.top = navTop; d.body.style.paddingTop = padTop;
    };
  }
  function hideOffers() {
    if (barNode && barNode.parentNode) barNode.parentNode.removeChild(barNode);
    barNode = null;
    if (navFix) { navFix(); navFix = null; }
    if (active && active.node.getAttribute('data-kind') === 'offer') close(active.node);
  }

  /* ============================================================
     3. OFFER POPUP
     ============================================================ */
  function benefits() {
    return '<ul class="kwg-list">' +
      '<li>Every chapter from A1 to C2, explained the way Hindi speakers think</li>' +
      '<li>Audio for every word, Goethe-style practice and Klarweg AI feedback</li>' +
      '<li>Pay once, no renewals. 7-day money-back guarantee</li>' +
    '</ul>';
  }
  function popup() {
    if (ownsLifetime() || busy()) return false;
    var dl = deadlineText();
    var back = el('div', { 'class': 'kwg kwg-backdrop', 'data-kind': 'offer' });
    var box = el('div', { 'class': 'kwg-modal', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'kwg-pop-h', tabindex: '-1' },
      '<button type="button" class="kwg-x" data-a="x" aria-label="Close">×</button>' +
      '<div class="kwg-modal-top">' +
        '<span class="kwg-pill"><span class="kwg-dot"></span>' + (dl ? 'Limited-time offer · ' + dl : 'Klarweg Lifetime') + '</span>' +
        '<h2 id="kwg-pop-h">Learn German from A1 to C2. One payment.</h2>' +
        '<p class="kwg-modal-sub">Get all six levels for the price of one.</p>' +
        '<div class="kwg-price">' + priceHtml('kwg-price-now') + wasHtml() +
          '<span class="kwg-save">Save ' + OFFER.savePct + '%</span>' +
          '<span class="kwg-price-note">one time · ' + was() + ' if you buy the six levels separately</span></div>' +
      '</div>' +
      '<div class="kwg-modal-body">' + benefits() +
        '<a class="kwg-btn kwg-yes" data-a="go" href="' + offerLink('popup') + '">Get Lifetime access <span aria-hidden="true">→</span></a>' +
        '<div class="kwg-modal-foot"><button type="button" class="kwg-link" data-a="x">No thanks</button></div>' +
      '</div>');
    back.appendChild(box);
    var prevFocus = d.activeElement;
    function shut() { d.removeEventListener('keydown', onKey); close(back); try { prevFocus && prevFocus.focus && prevFocus.focus(); } catch (e) {} }
    function onKey(e) {
      if (e.key === 'Escape') shut();
      if (e.key === 'Tab') {   // keep focus inside the dialog
        var f = box.querySelectorAll('a,button');
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && d.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && d.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    }
    back.addEventListener('click', function (e) {
      if (e.target === back) return shut();
      var a = e.target.closest && e.target.closest('[data-a]');
      if (a && a.getAttribute('data-a') === 'x') shut();
    });
    d.addEventListener('keydown', onKey);
    set(K.popupAt, Date.now());
    show(back);
    w.setTimeout(function () { try { box.focus({ preventScroll: true }); } catch (e) {} }, 50);
    return true;
  }
  function armPopup() {
    if (ownsLifetime()) return;
    if (Date.now() - num(K.popupAt) < 7 * DAY) return;
    var t0 = Date.now(), fired = false;
    function scrolled() {
      var h = d.documentElement.scrollHeight - w.innerHeight;
      return h <= 0 ? 1 : (w.scrollY || w.pageYOffset) / h;
    }
    function tryFire(reason) {
      if (fired || busy() || ownsLifetime()) return;
      if (reason !== 'exit' && !(Date.now() - t0 > 35e3 && scrolled() >= 0.4)) return;
      if (reason === 'exit' && Date.now() - t0 < 10e3) return;
      fired = true;
      cleanup(); popup();
    }
    var iv = w.setInterval(function () { tryFire('time'); }, 2000);
    function onScroll() { tryFire('time'); }
    function onOut(e) { if (!e.relatedTarget && e.clientY <= 4) tryFire('exit'); }
    function cleanup() { w.clearInterval(iv); w.removeEventListener('scroll', onScroll); d.removeEventListener('mouseout', onOut); }
    w.addEventListener('scroll', onScroll, { passive: true });
    if (w.matchMedia && w.matchMedia('(hover: hover) and (pointer: fine)').matches) d.addEventListener('mouseout', onOut);
  }

  /* ============================================================
     4. CHAPTER-END CARD
     ============================================================ */
  function chapterCard() {
    if (ownsLifetime() || busy()) return false;
    var n = el('div', { 'class': 'kwg kwg-card kwg-up', role: 'dialog', 'aria-labelledby': 'kwg-ch-h', 'data-kind': 'offer' },
      '<button type="button" class="kwg-x" data-a="x" aria-label="Close">×</button>' +
      '<h3 id="kwg-ch-h">Enjoyed this chapter?</h3>' +
      '<p>Unlock every chapter from A1 to C2, with audio, practice and AI feedback.</p>' +
      '<div class="kwg-price">' + priceHtml('kwg-price-now') + wasHtml() + '<span class="kwg-save">Save ' + OFFER.savePct + '%</span></div>' +
      '<a class="kwg-btn kwg-yes" href="' + offerLink('chapter-end') + '">Unlock all chapters <span aria-hidden="true">→</span></a>' +
      '<div class="kwg-card-foot"><button type="button" class="kwg-link" data-a="x">Maybe later</button></div>');
    n.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('[data-a]');
      if (a) close(n);
    });
    set(K.chapterSeen, '1', w.sessionStorage);
    show(n, function () { w.setTimeout(function () { reminderCard('chapter'); }, 1200); });
    return true;
  }
  function armChapterEnd(cb) {
    var t0 = Date.now(), done = false;
    function check() {
      if (done) return;
      var h = d.documentElement.scrollHeight - w.innerHeight;
      var p = h <= 0 ? 0 : (w.scrollY || w.pageYOffset) / h;
      if (p >= 0.85 && Date.now() - t0 > 45e3) { done = true; w.removeEventListener('scroll', check); w.clearInterval(iv); cb(); }
    }
    var iv = w.setInterval(check, 3000);
    w.addEventListener('scroll', check, { passive: true });
  }

  /* ============================================================
     5. DAILY REMINDER (web push)
     ============================================================ */
  function pushReady() {
    return 'serviceWorker' in navigator && 'PushManager' in w && 'Notification' in w && w.isSecureContext;
  }
  function b64ToBytes(s) {
    var pad = '='.repeat((4 - s.length % 4) % 4);
    var raw = w.atob((s + pad).replace(/-/g, '+').replace(/_/g, '/'));
    var out = new Uint8Array(raw.length);
    for (var i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
    return out;
  }
  function subscribe() {
    return Notification.requestPermission().then(function (perm) {
      if (perm !== 'granted') return perm;
      if (!PUSH.publicKey) return 'granted';   // preview mode: no backend yet
      return navigator.serviceWorker.register(PUSH.swUrl).then(function (reg) {
        return navigator.serviceWorker.ready.then(function () { return reg; });
      }).then(function (reg) {
        return reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64ToBytes(PUSH.publicKey) });
      }).then(function (sub) {
        var tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
        return fetch(PUSH.subscribeUrl, {
          method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ subscription: sub, timeZone: tz, topic: 'daily-reminder' })
        }).then(function () { return 'granted'; });
      });
    });
  }
  function reminderCard(where) {
    if (busy()) return false;
    var forced = preview === 'reminder';
    if (!forced) {
      if (!PUSH.publicKey || !pushReady()) return false;
      if (Notification.permission !== 'default') return false;
      if (Date.now() - num(K.remindAt) < 7 * DAY) return false;
    }
    var n = el('div', { 'class': 'kwg kwg-card kwg-up', role: 'dialog', 'aria-labelledby': 'kwg-rm-h' },
      '<button type="button" class="kwg-x" data-a="no" aria-label="Close">×</button>' +
      '<div class="kwg-icon" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg></div>' +
      '<h3 id="kwg-rm-h">Never miss a day of German</h3>' +
      '<p>Get one short reminder a day to keep your practice going. You can turn it off any time.</p>' +
      '<button type="button" class="kwg-btn kwg-yes" data-a="yes">Yes, remind me</button>' +
      '<div class="kwg-card-foot"><button type="button" class="kwg-link" data-a="no">Not now</button></div>');
    n.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('[data-a]');
      if (!a) return;
      set(K.remindAt, Date.now());
      var yes = a.getAttribute('data-a') === 'yes';
      close(n);
      if (yes && 'Notification' in w) {
        subscribe().then(function (r) {
          toast(r === 'granted' ? 'Done! We will remind you once a day.' : 'No problem. You can turn reminders on later in your browser settings.');
        }, function () { toast('Could not turn on reminders. Please try again later.'); });
      }
    });
    show(n);
    return true;
  }

  /* ============================================================
     ORCHESTRATION
     ============================================================ */
  var queue = [];
  function next() {
    if (active) return;
    if (tourOpen()) { if (queue.length) afterTour(next); return; }
    var f = queue.shift(); if (f && !f()) next();
  }
  function start() {
    if (isPrivate || !d.body) return;
    watchAccess();
    activateConsentScripts();

    if (isChapter) set(K.chViews, num(K.chViews) + 1);
    set(K.views, num(K.views) + 1);

    /* previews (QA / screenshots) */
    if (preview) {
      if (preview === 'cookie') cookieBanner(true);
      else if (preview === 'bar') offerBar();
      else if (preview === 'popup') popup();
      else if (preview === 'chapter') chapterCard();
      else if (preview === 'reminder') reminderCard('preview');
      return;
    }

    var asked = !consent();
    whenTourSettled(function () { cookieBanner(false); });
    if (marketing) offerBar();

    if (isChapter) {
      armChapterEnd(function () {
        queue.push(function () {
          if (get(K.chapterSeen, w.sessionStorage)) return reminderCard('chapter');
          return chapterCard() || reminderCard('chapter');
        });
        next();
      });
    } else if (isDashboard) {
      if (num(K.views) > 3) w.setTimeout(function () { queue.push(function () { return reminderCard('dashboard'); }); next(); }, 8000);
    } else if (marketing) {
      /* the cookie banner goes first; the popup timer starts after it is answered */
      if (asked) w.addEventListener('kw:consent', function once() { w.removeEventListener('kw:consent', once); armPopup(); });
      else armPopup();
    }
  }

  w.KWGrowth = {
    OFFER: OFFER, PUSH: PUSH,
    openCookieSettings: function () { cookieBanner(true); },
    consent: consent
  };
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', start); else start();
})(window, document);
