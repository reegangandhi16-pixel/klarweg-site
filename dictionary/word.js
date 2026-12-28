/* Klarweg Dictionary word page (design v3): audio + karaoke, Slow, save/recent (this device), practice, visuals,
   compact header, header search, report. Pages: dictionary/<slug>.html (scripts/build-dictionary.mjs). */
{
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)) || []; } catch (e) { return []; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode: keep in page only */ } },
  };
  const W = document.body.dataset.w;

  /* audio: one player, never autoplay; Slow plays everything at 0.75 */
  let player = null, playing = null, slow = store.get('kd-slow')[0] === 1;
  const stop = () => { if (player) player.pause(); if (playing) playing.dataset.state = ''; player = playing = null; };
  const play = (btn, key) => {
    const same = btn === playing; stop(); if (same || !key) return;
    player = new Audio('/api/media/' + key.split('/').map(encodeURIComponent).join('/'));
    player.playbackRate = slow ? 0.75 : 1; playing = btn; btn.dataset.state = 'play';
    const line = btn.closest('.kara'), tks = line ? $$('.tk', line) : [];
    if (tks.length) {
      // no word timings for these clips: spread the words over the clip by length, with a pause after punctuation
      const wt = tks.map((t) => t.textContent.length + 1 + (/[,.;:!?–]$/.test(t.textContent) ? 4 : 0)), sum = wt.reduce((a, b) => a + b, 0);
      let acc = 0; const at = wt.map((w) => (acc += w) / sum);
      player.ontimeupdate = () => {
        const d = player.duration; if (!d) return;
        const f = (player.currentTime - d * 0.06) / (d * 0.9);
        const k = f < 0 ? -1 : at.findIndex((x) => f <= x);
        tks.forEach((t, i) => t.classList.toggle('now', i === k));
      };
    }
    const clear = () => tks.forEach((t) => t.classList.remove('now'));
    player.onended = player.onerror = () => { clear(); if (playing === btn) stop(); };
    player.onpause = clear;
    player.play().catch(stop);
  };
  document.addEventListener('click', (ev) => {
    const b = ev.target.closest('.say'); if (b) { play(b, b.dataset.a); return; }
    if (ev.target.closest('.d-play')) play(ev.target.closest('.d-play'), document.body.dataset.a);
  });
  const sl = $('.slow');
  if (sl) { sl.setAttribute('aria-pressed', String(slow)); sl.onclick = () => { slow = !slow; sl.setAttribute('aria-pressed', String(slow)); store.set('kd-slow', [slow ? 1 : 0]); if (player) player.playbackRate = slow ? 0.75 : 1; }; }

  /* show more */
  $$('.more').forEach((b) => b.onclick = () => { const sec = b.closest('.sec'); $$('[data-more]', sec).forEach((x) => x.hidden = false); b.remove(); });

  /* verb tense tabs */
  $$('.tabs').forEach((tl) => tl.addEventListener('click', (ev) => {
    const b = ev.target.closest('button'); if (!b) return;
    $$('button', tl).forEach((x) => x.setAttribute('aria-selected', String(x === b)));
    $$('.conj', tl.parentElement).forEach((p) => p.hidden = p.dataset.t !== b.dataset.t);
  }));

  /* saved words + recently viewed (on this device) */
  const page = location.pathname.split('/').pop();
  const saved = () => store.get('kd-saved');
  const paint = () => {
    const on = saved().some((x) => x.w === W);
    $$('.save,.d-save').forEach((b) => { b.setAttribute('aria-pressed', String(on)); });
    const s = $('.save span'); if (s) s.textContent = on ? 'Saved' : 'Save word';
    const d = $('.d-save'); if (d) d.textContent = on ? '★ Saved' : '☆ Save';
    const list = (id, xs) => { const ul = document.getElementById(id); if (ul) ul.innerHTML = xs.map((x) => `<li><a href="${x.p}" lang="de"></a></li>`).join(''); if (ul) $$('a', ul).forEach((a, i) => a.textContent = xs[i].w); };
    list('saved', saved().slice(0, 30)); list('recent', store.get('kd-recent').filter((x) => x.w !== W).slice(0, 8));
  };
  const toast = (t) => { const el = $('.toast'); if (!el) return; el.textContent = t; el.classList.add('show'); clearTimeout(toast.h); toast.h = setTimeout(() => el.classList.remove('show'), 2200); };
  const toggle = (ev) => {
    let s = saved(); const had = s.some((x) => x.w === W);
    s = had ? s.filter((x) => x.w !== W) : [{ w: W, p: page, m: document.body.dataset.m }, ...s].slice(0, 200); store.set('kd-saved', s); paint();
    const b = ev && ev.currentTarget; if (b && !had) { b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); }
    toast(had ? 'Removed from your saved words' : `Saved · ${W} is in your saved words`);
  };
  $$('.save,.d-save').forEach((b) => b.onclick = toggle);
  if (W) store.set('kd-recent', [{ w: W, p: page }, ...store.get('kd-recent').filter((x) => x.w !== W)].slice(0, 20));
  paint();
  const mine = $('#mine'); if (mine && (saved().length || store.get('kd-recent').length)) mine.hidden = false;

  /* practice */
  const quiz = $('.quiz');
  if (quiz) {
    let done = 0, right = 0; const n = +quiz.dataset.n;
    quiz.addEventListener('click', (ev) => {
      const b = ev.target.closest('.opts button'); if (!b) return;
      const q = b.closest('.q'); if (q.dataset.done) return; q.dataset.done = 1; done++;
      const ok = b.dataset.ok === '1'; if (ok) right++;
      $$('.opts button', q).forEach((x) => { if (x.dataset.ok === '1') x.classList.add('right'); else if (x === b) x.classList.add('wrong'); x.disabled = x !== b && x.dataset.ok !== '1'; });
      const why = $('.why', q); if (why) why.hidden = false;
      if (done === n) $('.score', quiz).textContent = right === n ? `${right}/${n} — you know ${W}.` : `${right}/${n}. Save the word and try again tomorrow.`;
    });
  }

  /* on-this-page: mark the section in view */
  const links = $$('.jump a');
  if ('IntersectionObserver' in window && links.length) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) links.forEach((a) => a.classList.toggle('on', a.hash === '#' + e.target.id)); }), { rootMargin: '-30% 0px -60% 0px' });
    links.forEach((a) => { const s = document.getElementById(a.hash.slice(1)); if (s) io.observe(s); });
  }

  /* ---- v3: visuals, compact header, progress, reveal ---- */
  document.documentElement.classList.add('js');
  const start = (v) => { v.classList.remove('on'); void v.offsetWidth; v.classList.add('on'); if (v.classList.contains('cases')) cycle(v); };
  const vio = 'IntersectionObserver' in window ? new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) { start(x.target); vio.unobserve(x.target); } }), { threshold: 0.35 }) : null;
  $$('[data-vis]').forEach((v) => { if (vio) vio.observe(v); else v.classList.add('on'); const a = $('.again', v); if (a) a.onclick = () => start(v); });

  /* article: tap a case; the forms that differ from the nominative are underlined */
  function showCase(v, c) {
    const g = $('.cs-g', v), F = JSON.parse(g.dataset.forms);
    $$('.cs-tabs button', v).forEach((b) => b.setAttribute('aria-selected', String(+b.dataset.c === c)));
    $$('.cs-t .de', v).forEach((el, i) => { const f = F[c][i]; if (el.textContent !== f) { el.textContent = f; el.classList.remove('chg'); void el.offsetWidth; el.classList.add('chg'); } el.classList.toggle('diff', f !== F[0][i]); });
  }
  function cycle(v) {
    clearInterval(v._t); let c = 0; showCase(v, 0);
    v._t = setInterval(() => { c++; if (c > 3) { clearInterval(v._t); showCase(v, 0); return; } showCase(v, c); }, 1300);
  }
  $$('.cases').forEach((v) => $('.cs-tabs', v).addEventListener('click', (ev) => { const b = ev.target.closest('button'); if (!b) return; clearInterval(v._t); showCase(v, +b.dataset.c); }));

  /* compact header with the word once the big word scrolls away */
  const top = $('.top'), h1 = $('h1');
  if (top && h1 && 'IntersectionObserver' in window) new IntersectionObserver(([x]) => top.classList.toggle('stuck', !x.isIntersecting && x.boundingClientRect.top < 0)).observe(h1);

  /* reading progress */
  const prog = $('.prog');
  if (prog) { let q = 0; addEventListener('scroll', () => { if (q) return; q = requestAnimationFrame(() => { q = 0; const h = document.documentElement.scrollHeight - innerHeight; prog.style.setProperty('--p', (h > 0 ? Math.min(100, scrollY / h * 100) : 0) + '%'); }); }, { passive: true }); }

  /* sections below the fold fade up once */
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const rio = new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) { x.target.classList.add('in'); rio.unobserve(x.target); } }), { rootMargin: '0px 0px -8% 0px' });
    $$('.sec,.rail .box,.rail .learn').forEach((s) => { if (s.getBoundingClientRect().top > innerHeight) { s.classList.add('rv'); rio.observe(s); } });
  }

  /* report a mistake: the shared Klarweg report form (report/kw-report.js), loaded on first use */
  document.addEventListener('click', (ev) => {
    const btn = ev.target.closest('[data-report]'); if (!btn) return;
    const d = document.body.dataset, go = () => window.KW_Report && window.KW_Report.openWord && window.KW_Report.openWord(d.w, d.lv, d.w + (d.p ? ` (${d.p})` : ''), btn);
    if (window.KW_Report) return go();
    const sc = document.createElement('script'); sc.src = '../report/kw-report.js?v=3'; sc.async = true; sc.onload = go;
    sc.onerror = () => { btn.textContent = 'Could not open the form. Please try again.'; };
    document.head.appendChild(sc);
  });

  /* search: the dictionary index (index.json, then index-2.json) loads on first use; results link to word pages */
  const fold = (s) => String(s).toLowerCase().replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u').replace(/ß/g, 'ss').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').trim();
  let rows = null, loading = null;
  const ART = { m: 'der', f: 'die', n: 'das' };
  // Search and saved entries keep their original spelling and identity.
  const nounText = ({ w, g }) => ART[g] && w.startsWith(ART[g] + ' ') ? w.slice(4) : w;
  const load = () => loading || (loading = Promise.all(['index.json?v=13', 'index-2.json?v=1'].map((u) => fetch(u).then((r) => r.json()).catch(() => []))).then(([a, b]) => { rows = a.concat(b); }));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const parts = (k) => String(k).split(/[,;/]/).map((x) => x.replace(/\(.*?\)|\[.*?\]/g, '').replace(/^\s*to\s+/i, '').trim()).filter(Boolean);
  const find = (v, n = 8) => {
    const raw = v.trim(), lower = raw.toLowerCase(), f = fold(v), dev = /[\u0900-\u097F]/.test(v); if (!f) return [];
    const hit = [];
    for (const r of rows) {
      let s = 9;
      const fw = fold(r.w);
      // A literal inflection such as wurde comes before a loose match like Würde.
      if (r.w === raw) s = 0;
      else if (r.f?.includes(raw)) s = 1;
      else if (r.w.toLowerCase() === lower) s = 2;
      else if (fw === f) s = 3;
      else if ((r.f || []).some((x) => fold(x) === f)) s = 4;
      else if ((r.k || []).some((k) => parts(k).some((x) => (dev ? x === raw : fold(x) === f)))) s = 5;
      else if (fw.startsWith(f)) s = 6;
      if (s < 9) hit.push([s + (r.lv ? 0 : 0.5) + Math.min(fw.length, 40) / 100, r]);
    }
    return hit.sort((a, b) => a[0] - b[0]).slice(0, n).map((x) => x[1]);
  };
  const href = (r) => (r.slug ? r.slug : './?w=' + encodeURIComponent(r.w));
  const exactSlug = (v, hits) => {
    const first = hits[0];
    if (!first?.slug || first.w !== v.trim()) return null;
    return hits.some(r => r.w === first.w && r.slug !== first.slug) ? null : first.slug;
  };
  const POSN = { NOUN: 'noun', VERB: 'verb', ADJ: 'adjective', ADV: 'adverb', ADP: 'preposition', CONJ: 'conjunction', CCONJ: 'conjunction', SCONJ: 'conjunction', PRON: 'pronoun', DET: 'article', NUM: 'number', INTJ: 'interjection', PART: 'particle', PROPN: 'name', PHRASE: 'phrase' };
  const q = $('#q'), sug = $('#sug');
  if (q && sug) {
    let sel = -1, items = [];
    const show = () => {
      const v = q.value; if (!v.trim()) { sug.hidden = true; q.setAttribute('aria-expanded', 'false'); return; }
      if (!rows) { load().then(show); return; }
      items = find(v); sel = -1;
      sug.innerHTML = items.length ? items.map((r) => `<li><a role="option" href="${esc(href(r))}"><span class="sw" lang="de">${r.g && ART[r.g] ? ART[r.g] + ' ' : ''}${esc(nounText(r))}</span><span class="sm">${esc(r.m)}</span></a></li>`).join('')
        : '<li class="se">No word found. Try another spelling or the base form.</li>';
      sug.hidden = false; q.setAttribute('aria-expanded', 'true');
    };
    let t = 0;
    q.addEventListener('focus', load, { once: true });
    q.addEventListener('input', () => { sel = -1; clearTimeout(t); t = setTimeout(show, 90); });
    q.addEventListener('keydown', (ev) => {
      const as = $$('a[role=option]', sug);
      if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') { ev.preventDefault(); if (!as.length) return; sel = (sel + (ev.key === 'ArrowDown' ? 1 : -1) + as.length) % as.length; as.forEach((a, i) => a.setAttribute('aria-selected', String(i === sel))); }
      else if (ev.key === 'Enter') {
        ev.preventDefault();
        if (sel >= 0 && as[sel]) location.href = as[sel].href;
        else if (q.value.trim()) location.href = exactSlug(q.value, items) || './?w=' + encodeURIComponent(q.value.trim());
      }
      else if (ev.key === 'Escape') { sug.hidden = true; q.setAttribute('aria-expanded', 'false'); }
    });
    document.addEventListener('click', (ev) => { if (!ev.target.closest('.find')) { sug.hidden = true; q.setAttribute('aria-expanded', 'false'); } });
  }

  /* home: big search, ?w= links, word of the day */
  const hq = $('#hq'), hres = $('#hres');
  if (hq && hres) {
    const run = (v, jump) => {
      if (!v.trim()) { hres.hidden = true; return; }
      if (!rows) { hres.hidden = false; hres.innerHTML = '<li class="se">Loading the dictionary…</li>'; load().then(() => run(v, jump)); return; }
      const res = find(v, 12);
      const target = jump && exactSlug(v, res);
      if (target) { location.replace(target); return; }
      hres.hidden = false;
      hres.innerHTML = res.length ? res.map((r) => `<li><a href="${esc(href(r))}"><span class="sw" lang="de">${r.g && ART[r.g] ? `<span class="art g-${r.g}">${ART[r.g]}</span> ` : ''}${esc(nounText(r))}</span><span class="sp">${esc(POSN[r.p] || '')}${r.lv ? ' · ' + r.lv : ''}</span><span class="sm">${esc(r.m)}</span></a></li>`).join('')
        : `<li class="se">No word found for “${esc(v)}”. Try the German spelling, or English / Hinglish.</li>`;
    };
    let t = 0;
    hq.addEventListener('focus', load, { once: true });
    hq.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => run(hq.value), 90); });
    hq.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') { ev.preventDefault(); clearTimeout(t); run(hq.value, true); } });
    $$('.try button').forEach((b) => b.onclick = () => { hq.value = b.textContent; run(hq.value); hq.focus(); });
    const w0 = new URLSearchParams(location.search).get('w');
    if (w0) { hq.value = w0; run(w0, true); }
  }
  const wod = $('#wod'), wd = $('#wod-data');
  if (wod && wd) {
    try {
      const F = JSON.parse(wd.textContent), day = Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5), x = F[day % F.length];
      if (x) {
        wod.href = x.s;
        const src = $('source', wod), img = $('img', wod);
        if (src) src.srcset = x.i + '-800.avif'; if (img) img.src = x.i + '-800.webp';
        $('.wod-w', wod).innerHTML = (x.g ? `<span class="art g-${x.g}">${ART[x.g]}</span> ` : '') + `<span class="w">${esc(nounText(x))}</span>`;
        $('.wod-m', wod).textContent = x.m;
      }
    } catch (e) { /* keep the built-in word */ }
  }
}
