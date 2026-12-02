/* ============================================================
   KLARWEG · APPROXIMATE USD NEXT TO RUPEE PRICES (kw-currency.js)
   ------------------------------------------------------------
   DISPLAY ONLY. For visitors outside India:
   · course prices (₹1,999 … ₹8,999, Lifetime ₹4,999) are REPLACED
     by the fixed US-dollar price PayPal charges them ($23 … $99).
     These must match amountUsdCents in access/worker/src/products.js
     and usdLabel in kw-products.js.
   · every other rupee amount (live batches, consultations — still
     charged in INR) keeps its ₹ and gets "≈ $NN" after it.
   Anything inside [data-kw-inr] is left alone (an INR checkout).

   India is decided by the visitor's IP country, read from Cloudflare's
   own same-origin /cdn-cgi/trace (loc=XX) — so a VPN counts as abroad.
   If that is unavailable or slow (>1.5s), the browser time zone
   decides (Asia/Kolkata / Asia/Calcutta = India). The answer is kept
   for the visit in sessionStorage. No geolocation prompt.
   Override for testing: ?currency=usd or ?currency=inr
   (remembered for the visit when storage is available).

   RATE is rupees per US dollar, rounded. It is an estimate: the
   learner's card converts at its own rate, so the label says ≈.
   Update it when the rate drifts by more than a few percent.
   ============================================================ */
(function (global) {
  'use strict';
  if (global.KWCurrency) return;

  var RATE = 95;            // ₹ per US$ (approx., Dec 2026)
  /* rupee course price → fixed USD price charged through PayPal */
  var FIXED = { 1999: 23, 2999: 35, 3999: 45, 4999: 55, 7999: 89, 8999: 99, 30994: 346 };
  var KEY = 'kw-currency';
  var GEO_KEY = 'kw-geo';           // 'IN' | other ISO country, per visit
  var GEO_TIMEOUT = 1500;
  var EXACT = /^₹\s?(\d{1,3}(?:,\d{2,3})*|\d+)$/;
  /* Any rupee amount inside running text: ₹499, ₹1,999, ₹ 16,000, ₹1,00,000.
     Not followed by another digit or a decimal part we would cut off. */
  var INLINE = /₹\s?(\d{1,3}(?:,\d{2,3})+|\d+)(?![\d.,]\d)/g;

  function override() {
    var v = '';
    try {
      var m = /[?&]currency=(usd|inr)\b/i.exec(global.location.search || '');
      if (m) { v = m[1].toLowerCase(); global.sessionStorage.setItem(KEY, v); }
      else v = global.sessionStorage.getItem(KEY) || '';
    } catch (e) { /* storage blocked: URL override still applies */ }
    return v;
  }

  function inIndia() {
    try {
      var tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
      return tz === 'Asia/Kolkata' || tz === 'Asia/Calcutta';
    } catch (e) { return true; } // unknown → keep the page as it is
  }

  function cachedCountry() {
    try { return global.sessionStorage.getItem(GEO_KEY) || ''; } catch (e) { return ''; }
  }

  /* Resolves with an ISO country code, or '' when unknown. */
  function lookupCountry() {
    var c = cachedCountry();
    if (c) return Promise.resolve(c);
    if (typeof global.fetch !== 'function') return Promise.resolve('');
    var timer;
    var timeout = new Promise(function (resolve) { timer = global.setTimeout(function () { resolve(''); }, GEO_TIMEOUT); });
    var req = global.fetch('/cdn-cgi/trace', { credentials: 'omit', cache: 'no-store' })
      .then(function (r) { return r.ok ? r.text() : ''; })
      .then(function (t) {
        var m = /^loc=([A-Z]{2})$/m.exec(t || '');
        var code = m && m[1] !== 'XX' && m[1] !== 'T1' ? m[1] : '';
        if (code) { try { global.sessionStorage.setItem(GEO_KEY, code); } catch (e) {} }
        return code;
      }, function () { return ''; });
    return Promise.race([req, timeout]).then(function (v) { global.clearTimeout(timer); return v; });
  }

  function showUsd() {
    var o = override();
    if (o) return o === 'usd';
    var c = cachedCountry();
    if (c) return c !== 'IN';
    return !inIndia();
  }

  function usdLabel(inr) {
    var usd = Math.max(1, Math.round(inr / RATE));
    return '≈ $' + usd;
  }

  function injectStyle(doc) {
    if (doc.getElementById('kw-usd-style')) return;
    var s = doc.createElement('style');
    s.id = 'kw-usd-style';
    s.textContent = '.kw-usd{font-size:.72em;font-weight:400;color:var(--ink-secondary,#5A5A60);margin-left:.35em;white-space:nowrap;letter-spacing:0}';
    (doc.head || doc.documentElement).appendChild(s);
  }

  function annotate(root) {
    var doc = global.document;
    var walker = doc.createTreeWalker(root, 4 /* NodeFilter.SHOW_TEXT */, null);
    var hits = [];
    var n;
    while ((n = walker.nextNode())) {
      var p = n.parentNode;
      if (!p || p.nodeType !== 1) continue;
      var tag = p.tagName;
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'TITLE' || tag === 'OPTION' || tag === 'TEXTAREA') continue;
      if (p.classList && p.classList.contains('kw-usd')) continue;
      if (p.closest && p.closest('[data-kw-inr]')) continue;
      if (n.nodeValue.indexOf('₹') === -1) continue;
      var next = n.nextSibling;
      if (next && next.nodeType === 1 && next.classList && next.classList.contains('kw-usd')) continue;
      hits.push(n);
    }
    hits.forEach(function (n) { mark(doc, n); });
  }

  function usdSpan(doc, inr, inline) {
    var span = doc.createElement('span');
    span.className = 'kw-usd';
    span.textContent = usdLabel(inr);
    span.title = 'Approximate. You are charged in Indian rupees; your card converts at its own rate.';
    return span;
  }

  function fixedUsd(inr) {
    return Object.prototype.hasOwnProperty.call(FIXED, inr) ? '$' + FIXED[inr] : null;
  }

  /* Course prices become their fixed $ price. Any other price on its
     own gets "≈ $NN" after it; amounts inside a sentence get the same
     label right after each amount. */
  function mark(doc, node) {
    var text = node.nodeValue;
    var exact = EXACT.exec(text.trim());
    if (exact) {
      var inr = Number(exact[1].replace(/,/g, ''));
      var fixed = fixedUsd(inr);
      if (fixed) { node.nodeValue = text.replace(/₹\s?[\d,]+/, fixed); return; }
      node.parentNode.insertBefore(usdSpan(doc, inr, false), node.nextSibling);
      return;
    }
    INLINE.lastIndex = 0;
    var parts = [], last = 0, m;
    while ((m = INLINE.exec(text))) {
      var end = m.index + m[0].length;
      var amount = Number(m[1].replace(/,/g, ''));
      var f = fixedUsd(amount);
      if (f) {
        parts.push(doc.createTextNode(text.slice(last, m.index) + f));
      } else {
        parts.push(doc.createTextNode(text.slice(last, end)));
        parts.push(usdSpan(doc, amount, true));
      }
      last = end;
    }
    if (!parts.length) return;
    if (last < text.length) parts.push(doc.createTextNode(text.slice(last)));
    var parent = node.parentNode;
    parts.forEach(function (p) { parent.insertBefore(p, node); });
    parent.removeChild(node);
  }

  function start() {
    if (override() || cachedCountry()) return apply();
    lookupCountry().then(apply, apply);
  }

  function apply() {
    if (!showUsd()) return;
    var doc = global.document;
    injectStyle(doc);
    annotate(doc.body);
    if (typeof global.MutationObserver === 'function') {
      var t = null;
      new global.MutationObserver(function () {
        if (t) return;
        t = global.setTimeout(function () { t = null; annotate(doc.body); }, 50);
      }).observe(doc.body, { childList: true, subtree: true, characterData: true });
    }
  }

  global.KWCurrency = { RATE: RATE, FIXED: FIXED, fixedUsd: fixedUsd, usdLabel: usdLabel, showUsd: showUsd, annotate: annotate, ready: function () { return lookupCountry(); } };

  if (global.document.readyState === 'loading') global.document.addEventListener('DOMContentLoaded', start);
  else start();
})(window);
