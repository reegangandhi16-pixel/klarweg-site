/* Klarweg Dictionary (klarweg.co/dictionary). Data: index.json + index-2.json (search) + d/<n>.json (entries, 100 per file), built by
   scripts/build-dictionary.mjs from the klarweg-dictionary export. Klarweg words with all their meanings
   (Hinglish first, Devanagari small). Chapter example sentences only from the free Chapter 1 pages; the
   other examples are dictionary examples written for this page, never paid chapter text. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var fold = function (s) {
    return String(s).toLowerCase().replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u').replace(/ß/g, 'ss')
      .replace(/ae/g, 'a').replace(/oe/g, 'o').replace(/ue/g, 'u').normalize('NFKD').replace(/[̀-ͯ]/g, '').trim();
  };
  var ART = { m: 'der', f: 'die', n: 'das' };
  /* Word-class colours, as on the chapter vocabulary cards (chapter-app.js POS_ROLE). */
  var ROLE = { NOUN: 'r-object', PROPN: 'r-object', NUM: 'r-object', VERB: 'r-verb', AUX: 'r-verb', ADJ: 'r-adjective', ADV: 'r-adverb', INTJ: 'r-adverb', PART: 'r-adverb',
    ADP: 'r-preposition', PRON: 'r-subject', DET: 'r-article', CCONJ: 'r-conjunction', SCONJ: 'r-conjunction' };
  var role = function (e) { return ROLE[e.pos] || ''; };
  var SPK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>';
  var say = function (key, label) { return key ? '<button type="button" class="kd-say" data-a="' + esc(key) + '" data-state="idle" aria-label="Listen: ' + esc(label) + '">' + SPK + '</button>' : ''; };
  /* One player; stop before play, never autoplay. Files: /api/media/ (free word audio). */
  var player = null, playingBtn = null;
  var SLOW = false;
  try { SLOW = localStorage.getItem('kd-slow') === '1'; } catch (e) {}
  function speedBtn() {
    return '<button type="button" class="kd-speed" data-speed aria-pressed="' + SLOW + '" title="Play all audio slower">' +
      '<span aria-hidden="true">🐢</span> Slow audio</button>';
  }
  document.addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-speed]'); if (!b) return;
    SLOW = !SLOW; try { localStorage.setItem('kd-slow', SLOW ? '1' : '0'); } catch (e) {}
    document.querySelectorAll('[data-speed]').forEach(function (x) { x.setAttribute('aria-pressed', String(SLOW)); });
    if (player) player.playbackRate = SLOW ? 0.75 : 1;
  });
  function stop() { if (player) { player.pause(); player = null; } if (playingBtn) { playingBtn.dataset.state = 'idle'; playingBtn = null; } }
  function play(btn) {
    var same = btn === playingBtn; stop(); if (same) return;
    var a = new Audio('/api/media/' + btn.dataset.a.split('/').map(encodeURIComponent).join('/'));
    if (SLOW) { a.playbackRate = 0.75; a.preservesPitch = true; }   // same file, slower: for new listeners
    player = a; playingBtn = btn; btn.dataset.state = 'loading';
    a.addEventListener('playing', function () { if (player === a) btn.dataset.state = 'playing'; });
    a.addEventListener('ended', function () { if (player === a) stop(); });
    a.addEventListener('error', function () { if (player === a) stop(); });
    a.play().catch(function () { if (player === a) stop(); });
  }
  document.addEventListener('click', function (ev) { var b = ev.target.closest('.kd-say'); if (b) { ev.preventDefault(); play(b); } });
  var POS = { NOUN: 'noun', VERB: 'verb', ADJ: 'adjective', ADV: 'adverb', ADP: 'preposition', CCONJ: 'conjunction', SCONJ: 'conjunction', PRON: 'pronoun', DET: 'article', NUM: 'number', INTJ: 'interjection', PART: 'particle', PROPN: 'name', PHRASE: 'phrase', PREP: 'preposition', CONJ: 'conjunction', X: 'word' };
  var D = [], IDX = new Map(), cur = null;
  var chapterName = function (id) {
    var m = id.match(/^(a1|a2|b1|b2|c1|c2)-0?(\d+)-(.*)$/);
    if (!m) return id;
    return m[1].toUpperCase() + ' · Chapter ' + m[2];
  };
  var chLink = function (id) { return '<a href="../chapter/chapter-' + esc(id) + '.html">' + esc(chapterName(id)) + '</a>'; };

  function add(k, i) { if (!k) return; var a = IDX.get(k); if (!a) IDX.set(k, a = []); if (a.indexOf(i) < 0) a.push(i); }
  function build(from) {
    D.forEach(function (e, i) {
      if (i < (from || 0)) return;
      add(fold(e.w), i);
      (e.forms || []).forEach(function (f) { add(fold(f), i); });
      (e.k || []).forEach(function (t) {
        if (/[\u0900-\u097F]/.test(t)) { t.split(/[,;/]/).forEach(function (p) { add(p.replace(/\(.*?\)/g, '').trim(), i); }); return; }
        t.split(/[,;/]/).forEach(function (p) { add(fold(p.replace(/^to /, '').replace(/\(.*?\)/g, '')), i); });
      });
    });
  }
  function search(q) {
    var raw = q.trim(); if (!raw) return [];
    var f = /[ऀ-ॿ]/.test(raw) ? raw : fold(raw);
    var seen = new Set(), out = [];
    var push = function (i) { if (!seen.has(i)) { seen.add(i); out.push(i); } };
    var pos = function (e) {               /* how early the query appears among the meanings (first sense first) */
      var k = e.k || [];
      for (var j = 0; j < k.length && j < 8; j++) {
        var parts = k[j].split(/[,;/]/);
        for (var p = 0; p < parts.length; p++) {
          var x = parts[p].replace(/\(.*?\)/g, '').trim();
          if ((/[\u0900-\u097F]/.test(x) ? x : fold(x.replace(/^to /, ''))) === f) return j;
        }
      }
      return 8;
    };
    var rank = function (i) { var e = D[i]; return (e.w === raw ? 0 : fold(e.w) === f ? 1 : 2) * 100 + pos(e) * 2 + (e.lv ? 0 : 1); };
    (IDX.get(f) || []).slice().sort(function (a, b) { return rank(a) - rank(b) || a - b; }).forEach(push);
    if (out.length < 30) {
      for (var i = 0; i < D.length && out.length < 60; i++) if (fold(D[i].w).indexOf(f) === 0) push(i);
    }
    if (out.length < 30 && f.length > 2) {
      IDX.forEach(function (v, k) { if (out.length < 60 && k.indexOf(f) === 0) v.forEach(push); });
    }
    return out.slice(0, 60);
  }
  function first(e) { return e.m || ''; }
  /* Ding/Wiktionary label abbreviations -> words a learner understands */
  var LB = { 'Br.': 'UK', 'Am.': 'US', 'Aus.': 'Australia', 'coll.': 'informal', 'ugs.': 'informal', 'slang': 'slang', 'sl.': 'slang',
    'poet.': 'poetic', 'geh.': 'formal', 'formal': 'formal', 'fig.': 'figurative', 'übtr.': 'figurative', 'pej.': 'negative', 'hum.': 'humorous',
    'veraltet': 'old', 'obs.': 'old', 'archaic': 'old', 'old-fashioned': 'old', 'literary': 'literary', 'vulg.': 'vulgar', 'Ös.': 'Austria',
    'österr.': 'Austria', 'Schw.': 'Switzerland', 'schweiz.': 'Switzerland', 'Süddt.': 'South Germany', 'südd.': 'South Germany', 'Norddt.': 'North Germany',
    'nordd.': 'North Germany', 'technical': 'technical', 'techn.': 'technical', 'math.': 'maths', 'med.': 'medicine', 'sport': 'sport', 'mus.': 'music',
    'jur.': 'law', 'econ.': 'economics', 'fin.': 'finance', 'comp.': 'computers', 'chem.': 'chemistry', 'biol.': 'biology', 'bot.': 'botany',
    'zool.': 'zoology', 'geogr.': 'geography', 'hist.': 'history', 'pol.': 'politics', 'relig.': 'religion', 'ling.': 'grammar', 'phys.': 'physics',
    'cook.': 'cooking', 'auto': 'cars', 'aviat.': 'aviation', 'naut.': 'sailing', 'mil.': 'military', 'adm.': 'official', 'school': 'school',
    'electr.': 'electrical', 'geol.': 'geology', 'astron.': 'astronomy', 'philos.': 'philosophy', 'psych.': 'psychology', 'agr.': 'farming',
    'transp.': 'transport', 'constr.': 'building', 'rare': 'rare', 'US': 'US', 'UK': 'UK', 'informal': 'informal' };
  function lbName(l) { return LB[l] || LB[l.replace(/\.$/, '')] || null; }
  function enTerm(t) {                      /* "beauteousness [poet.]" -> text + small tag */
    var tags = [], txt = String(t).replace(/\s*\[([^\]]+)\]/g, function (_, l) { var n = lbName(l); if (n && tags.indexOf(n) < 0) tags.push(n); return ''; });
    return esc(txt) + tags.map(function (n) { return ' <span class="kd-tag">' + esc(n) + '</span>'; }).join('');
  }
  function tagList(ls) { var o = []; (ls || []).forEach(function (l) { var n = lbName(l); if (n && o.indexOf(n) < 0) o.push(n); }); return o.map(function (n) { return '<span class="kd-tag">' + esc(n) + '</span>'; }).join(' '); }
  /* verb pattern: jdm. (Dativ) / jdn. (Akkusativ) / jds. (Genitiv) / prepositions in their grammar colours */
  var PREPS = /^(an|auf|aus|bei|durch|für|gegen|in|mit|nach|über|um|unter|von|vor|zu|zwischen|ab|hinter|neben|ohne|wegen|gegenüber)$/;
  function frame(de) {
    return de.split(/\s+/).map(function (t, i, a) {
      var c = /^(jdm|jmdm|jemandem)\.?/.test(t) ? 'c-dat' : /^(jdn|jmdn|jemanden)\.?/.test(t) ? 'c-akk' : /^jds\.?/.test(t) ? 'c-gen'
        : PREPS.test(t) ? 'r-prep' : i === a.length - 1 ? 'r-verb' : '';
      return c ? '<span class="' + c + '">' + esc(t) + '</span>' : esc(t);
    }).join(' ');
  }
  function synList(groups) {
    return '<ul class="kd-syn">' + groups.map(function (g) {
      return '<li>' + g.map(function (o) {
        var tags = (o.lb || []).map(lbName).filter(Boolean);
        var w = HAS[o.w] ? '<a href="' + HAS[o.w] + '" lang="de">' + esc(o.w) + '</a>' : '<span lang="de">' + esc(o.w) + '</span>';
        return w + (tags.length ? ' <span class="kd-tag">' + esc(tags[0]) + '</span>' : '');
      }).join('<span class="kd-dot"> · </span>') + '</li>';
    }).join('') + '</ul><p class="kd-src">Synonyms: OpenThesaurus.de</p>';
  }
  function moreList(items, cls, n) {         /* first n rows, the rest behind a quiet "Show all" */
    var rows = items.map(function (x, i) { return trRow(x, cls, i >= n); }).join('');
    return '<ul class="kd-ph">' + rows + '</ul>' + (items.length > n ? '<button type="button" class="kd-all" data-more>Show all ' + items.length + '</button>' : '');
  }
  function trRow(x, cls, hidden) {
    return '<li class="' + cls + '"' + (hidden ? ' hidden' : '') + '><p class="de" lang="de">' + esc(x.de) + (x.lb && x.lb.length ? ' ' + tagList(x.lb) : '') + '</p>' +
      (x.hg ? '<p class="hg">' + esc(x.hg) + '</p>' : '') + (x.hi ? '<p class="hi" lang="hi">' + esc(x.hi) + '</p>' : '') +
      (x.en ? '<p class="en">' + enTerm(x.en) + '</p>' : '') + '</li>';
  }
  /* Full entries live in d/<letter>.json; fetched once per letter when a word is opened. */
  var SH = {}, HAS = {};
  function shard(k) {
    if (!SH[k]) SH[k] = fetch('d/' + k + '.json?v=11').then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
    return SH[k];
  }
  function head(e) { return (e.g && ART[e.g] ? '<span class="kd-art">' + ART[e.g] + '</span> ' : '') + '<span class="' + role(e) + '">' + esc(e.w) + '</span>'; }

  function list(ids) {
    $('kd-list').innerHTML = ids.length ? ids.map(function (i) {
      var e = D[i];
      return '<li><button type="button" role="option" data-i="' + i + '" aria-selected="' + (i === cur) + '"><span class="w">' + head(e) + '</span><span class="m">' + esc(first(e)) + '</span></button></li>';
    }).join('') : '<li class="kd-empty" style="padding:12px">No word found. Try the German base form (gehen, Haus).</li>';
  }
  var LV_RANK = { A1: 1, A2: 2, B1: 3, B2: 4, C1: 5, C2: 6 };
  function wordTitle(row) {
    var disp = (row.p === 'NOUN' && row.g && ART[row.g] ? ART[row.g] + ' ' : '') + row.w;
    var suffixes = [' meaning in Hindi and English', ' meaning in Hindi', ' — Hindi meaning', ''];
    for (var k = 0; k < suffixes.length; k++) if ((disp + suffixes[k]).length <= 70) return disp + suffixes[k];
    return disp.slice(0, 69).trim() + '…';
  }
  /* Every index row whose word has its own page (/dictionary/<slug>) carries that slug; others keep ?w= URLs. */
  function pageSlug(row) { return row.slug || null; }
  /* nav: 'push' (picked from the list), 'replace' (search), null (initial/back).
     The URL is the word's own page, /dictionary/<slug>; old ?w= links still open
     on /dictionary/ and are left as they are until another word is picked. */
  function show(i, nav, also) {
    stop(); cur = i; var row = D[i];
    document.querySelectorAll('#kd-list button').forEach(function (b) { b.setAttribute('aria-selected', String(+b.dataset.i === i)); });
    if (nav) {
      var slug = pageSlug(row);
      var url = slug ? '/dictionary/' + slug : '/dictionary/?w=' + encodeURIComponent(row.w);
      if (nav === 'push') history.pushState({ kd: slug || row.w }, '', url);
      else history.replaceState({ kd: slug || row.w }, '', url);
      document.title = wordTitle(row);
      var h1 = $('kd-title'); if (h1) h1.textContent = wordTitle(row);
    }
    var ids = also && also.length > 1 ? also : [i];
    Promise.all(ids.map(function (j) { return shard(D[j].s).then(function (rows) { return rows[D[j].i]; }); }))
      .then(function (entries) { if (cur === i) renderMany(entries); })
      .catch(function () { $('kd-entry').innerHTML = '<p class="kd-empty">This entry could not load. Please try again.</p>'; });
  }
  function wlink(c) {
    var k = c.replace(/^(der|die|das)\s+/, '').replace(/\s*\(.*\)$/, '').split(' / ')[0];
    return HAS[k] ? '<a href="' + HAS[k] + '" lang="de">' + esc(c) + '</a>' : '<span lang="de">' + esc(c) + '</span>';
  }
  /* Full verb tables. Simple forms come from the data (by person, with reflexive pronoun, multi-word part and
     separable particle already in place); compound tenses are built here from aux + participle / infinitive. */
  var AUX = {
    haben: { p: ['habe', 'hast', 'hat', 'haben', 'habt', 'haben'], t: ['hatte', 'hattest', 'hatte', 'hatten', 'hattet', 'hatten'],
      k1: ['habe', 'habest', 'habe', 'haben', 'habet', 'haben'], k2: ['hätte', 'hättest', 'hätte', 'hätten', 'hättet', 'hätten'] },
    sein: { p: ['bin', 'bist', 'ist', 'sind', 'seid', 'sind'], t: ['war', 'warst', 'war', 'waren', 'wart', 'waren'],
      k1: ['sei', 'seist', 'sei', 'seien', 'seiet', 'seien'], k2: ['wäre', 'wärst', 'wäre', 'wären', 'wärt', 'wären'] },
    werden: { p: ['werde', 'wirst', 'wird', 'werden', 'werdet', 'werden'], k1: ['werde', 'werdest', 'werde', 'werden', 'werdet', 'werden'],
      k2: ['würde', 'würdest', 'würde', 'würden', 'würdet', 'würden'] }
  };
  var RPS = { mich: 1, dich: 1, sich: 1, uns: 1, euch: 1, mir: 1, dir: 1 };
  var PRON = ['ich', 'du', 'er/sie/es', 'wir', 'ihr', 'sie/Sie'];
  var RP = { acc: ['mich', 'dich', 'sich', 'uns', 'euch', 'sich'], dat: ['mir', 'dir', 'sich', 'uns', 'euch', 'sich'] };
  var OFTEN = { sein: 1, haben: 1, werden: 1, 'können': 1, 'müssen': 1, wollen: 1, sollen: 1, 'dürfen': 1, 'mögen': 1, wissen: 1 };
  function conjTables(e, fa) {
    var c = e.cj, aux = AUX[c.aux], W = AUX.werden, often = OFTEN[c.inf];
    var mid = function (k) { return [c.refl ? RP[c.refl][k] : '', c.pre].filter(Boolean).join(' '); };
    var cmp = function (fin, last) { return fin.map(function (a, k) { return [a, mid(k), last].filter(Boolean).join(' '); }); };
    var auxInf = c.aux;
    var card = function (title, hint, forms, opt) {
      opt = opt || {};
      var pr = opt.pr || PRON;
      return '<div class="kd-tc"><h4>' + title + (opt.common ? ' <span class="kd-often">common</span>' : '') + '</h4>' +
        (hint ? '<p class="kd-th">' + hint + '</p>' : '') + '<table><tbody>' + forms.map(function (f, k) {
          return '<tr><td class="p r-subject" lang="de">' + pr[k] + '</td><td class="f" lang="de">' + f.split(' ').map(function (w) { return '<span class="' + (RPS[w] && c.refl ? 'r-object' : 'r-verb') + '">' + esc(w) + '</span>'; }).join(' ') + (opt.bang ? '!' : '') + '</td><td class="s">' + (opt.audio ? say(fa[f], pr[k].split('/')[0] + ' ' + f) : '') + '</td></tr>';
        }).join('') + '</tbody></table></div>';
    };
    var tabs = [];
    tabs.push(['Indikativ',
      card('Präsens', 'present · abhi / aadat: <i>main karta hoon</i>', c.p, { audio: 1, common: 1 }) +
      card('Präteritum', often ? 'simple past · is verb ke liye bolne mein bhi common' : 'simple past · zyada likhne mein (kahani, news)', c.t, { audio: 1, common: often }) +
      card('Perfekt', 'past · bolne mein sabse common: <i>maine kiya</i>', cmp(aux.p, c.pII), { common: !often || c.inf === 'wissen' }) +
      card('Plusquamperfekt', 'past se pehle ka past: <i>maine kar liya tha</i>', cmp(aux.t, c.pII)) +
      card('Futur I', 'future: <i>main karunga</i>', cmp(W.p, c.inf)) +
      card('Futur II', 'future mein poora ho chuka hoga: <i>maine kar liya hoga</i>', cmp(W.p, c.pII + ' ' + auxInf))]);
    tabs.push(['Konjunktiv',
      (c.k2 ? card('Konjunktiv II', 'agar / kaash / polite: <i>main karta</i>', c.k2, { common: often }) : '') +
      card('würde + Infinitiv', 'Konjunktiv II bolchaal mein: <i>main karta (agar…)</i>', cmp(W.k2, c.inf), { common: !often }) +
      card('Konjunktiv II Plusquamperfekt', 'agar past mein hota: <i>maine kiya hota</i>', cmp(aux.k2, c.pII), { common: 1 }) +
      card('Konjunktiv I', 'indirect speech (news): <i>usne kaha ki wo karta hai</i>', c.k1) +
      card('Konjunktiv I Perfekt', 'indirect speech, past: <i>usne kaha ki usne kiya</i>', cmp(aux.k1, c.pII)) +
      card('Konjunktiv I Futur', 'indirect speech, future', cmp(W.k1, c.inf))]);
    if (c.imp) tabs.push(['Imperativ', card('Imperativ', 'order / request', c.imp, { pr: ['du', 'ihr', 'Sie'], bang: 1, common: 1 })]);
    var sich = c.refl ? 'sich ' : '';
    var nf = [['Infinitiv', sich + [c.pre, c.inf].filter(Boolean).join(' ')], ['Infinitiv Perfekt', sich + [c.pre, c.pII, auxInf].filter(Boolean).join(' ')],
      ['zu-Infinitiv', sich + c.zu], ['Partizip I', c.pI], ['Partizip II', c.pII]];
    tabs.push(['Infinitiv & Partizip', '<div class="kd-tc kd-nf"><table><tbody>' + nf.map(function (r) {
      return '<tr><td class="p">' + r[0] + '</td><td class="f" lang="de"><span class="r-verb">' + esc(r[1]) + '</span></td></tr>';
    }).join('') + '</tbody></table></div>']);
    var id = 'kd-cj-' + (++CJN);
    return '<section class="kd-conj" aria-label="Conjugation"><h3>Conjugation</h3>' +
      (c.prep ? '<p class="kd-th">Used with <b lang="de">' + esc(c.prep) + '</b>: <i lang="de">ich ' + esc(c.p[0]) + ' ' + esc(c.prep) + ' …</i></p>' : '') +
      (c.note ? '<p class="kd-th" lang="de">' + esc(c.note) + '</p>' : '') +
      '<div class="kd-ctabs" role="tablist">' + tabs.map(function (t, k) {
        return '<button type="button" role="tab" id="' + id + '-t' + k + '" aria-controls="' + id + '-p' + k + '" aria-selected="' + (k === 0) + '">' + t[0] + '</button>';
      }).join('') + '</div>' + tabs.map(function (t, k) {
        return '<div class="kd-cpanel" role="tabpanel" id="' + id + '-p' + k + '" aria-labelledby="' + id + '-t' + k + '"' + (k ? ' hidden' : '') + '><div class="kd-conj-grid">' + t[1] + '</div></div>';
      }).join('') +
      '<p class="kd-src">Forms are built by Klarweg’s grammar rules from the forms taught in the course.</p></section>';
  }
  var CJN = 0;
  document.addEventListener('click', function (ev) {
    var b = ev.target.closest('.kd-ctabs [role=tab]'); if (!b) return;
    var bar = b.parentNode;
    bar.querySelectorAll('[role=tab]').forEach(function (t) {
      var on = t === b; t.setAttribute('aria-selected', String(on)); document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
  });
  /* Declension: nouns (4 cases × singular / plural, from the data) and adjective endings (standard grammar, from the
     attributive stem). Adjective-like nouns (der Deutsche / ein Deutscher) use the adjective endings. */
  var CASES = [['Nominativ', 'subject · kaun?'], ['Akkusativ', 'object · kisko / kya?'], ['Dativ', 'kisko / kisse? (mit, zu, bei…)'], ['Genitiv', 'kiska?']];
  var DEF = { m: ['der', 'den', 'dem', 'des'], f: ['die', 'die', 'der', 'der'], n: ['das', 'das', 'dem', 'des'], p: ['die', 'die', 'den', 'der'] };
  var IND = { m: ['ein', 'einen', 'einem', 'eines'], f: ['eine', 'eine', 'einer', 'einer'], n: ['ein', 'ein', 'einem', 'eines'], p: ['keine', 'keine', 'keinen', 'keiner'] };
  var END = {
    weak: { m: ['e', 'en', 'en', 'en'], f: ['e', 'e', 'en', 'en'], n: ['e', 'e', 'en', 'en'], p: ['en', 'en', 'en', 'en'] },
    mixed: { m: ['er', 'en', 'en', 'en'], f: ['e', 'e', 'en', 'en'], n: ['es', 'es', 'en', 'en'], p: ['en', 'en', 'en', 'en'] },
    strong: { m: ['er', 'en', 'em', 'en'], f: ['e', 'e', 'er', 'er'], n: ['es', 'es', 'em', 'en'], p: ['e', 'e', 'en', 'er'] }
  };
  var caseCell = function (k) { return '<th scope="row"><span class="kd-case">' + CASES[k][0] + '</span><span class="kd-ch">' + CASES[k][1] + '</span></th>'; };
  var nf = function (art, form) { return (art ? '<span class="kd-art">' + art + '</span> ' : '') + '<span lang="de">' + esc(form) + '</span>'; };
  function grid(cols, cell) {
    return '<div class="kd-tbw"><table class="kd-dk"><thead><tr><th></th>' + cols.map(function (c) { return '<th scope="col">' + c + '</th>'; }).join('') +
      '</tr></thead><tbody>' + CASES.map(function (_, k) { return '<tr>' + caseCell(k) + cols.map(function (_, j) { return '<td>' + cell(j, k) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
  }
  function declTables(e) {
    var d = e.dk, body = '', hint = '';
    if (d && d.adj) {
      var g = e.g || 'm', S = d.adj, cols = ['with der/die/das', 'with ein/eine'], keys = [['weak', DEF, g], ['mixed', IND, g]];
      if (g !== 'n') { cols.push('plural'); keys.push(['weak', DEF, 'p']); }
      hint = 'Ye noun adjective ki tarah badalta hai: <i lang="de">der ' + esc(S) + 'e</i> lekin <i lang="de">ein ' + esc(S) + (g === 'f' ? 'e' : g === 'n' ? 'es' : 'er') + '</i>.';
      body = grid(cols, function (j, k) { var t = keys[j]; return nf(t[1][t[2]][k], S + END[t[0]][t[2]][k]); });
    } else if (d) {
      var c2 = [], fn = [];
      if (d.sg) { c2.push('Singular'); fn.push(function (k) { return nf(DEF[e.g][k], d.sg[k].join(' / ')); }); }
      if (d.pl) { c2.push('Plural'); fn.push(function (k) { return nf(DEF.p[k], d.pl[k].join(' / ')); }); }
      if (d.sg && e.g !== 'f' && d.sg[3][0] !== e.w) hint = 'Genitiv singular mein noun badalta hai: <i lang="de">des ' + esc(d.sg[3][0]) + '</i>.';
      if (d.sg && d.sg[1][0] !== e.w) hint = '<b>n-Deklination:</b> nominativ ke alawa har case mein <i lang="de">-' + esc(d.sg[1][0].slice(e.w.length)) + '</i> lagta hai: <i lang="de">den ' + esc(d.sg[1][0]) + '</i>.';
      if (d.pl && d.pl[2][0] !== d.pl[0][0]) hint += (hint ? ' ' : '') + 'Dativ plural mein <i lang="de">-n</i>: <i lang="de">den ' + esc(d.pl[2][0]) + '</i>.';
      body = grid(c2, function (j, k) { return fn[j](k); });
    } else return '';
    return '<section class="kd-decl" aria-label="Declension"><h3>Declension · cases</h3>' + (hint ? '<p class="kd-th">' + hint + '</p>' : '') + body + '</section>';
  }
  function adjTables(e) {
    var S = e.ad, G = ['m', 'f', 'n', 'p'], cols = ['maskulin', 'feminin', 'neutrum', 'plural'];
    var tabs = [['der/die/das', 'Article ke baad ending chhoti (-e / -en): <i lang="de">der ' + esc(S) + 'e Mann</i>', DEF, 'weak'],
      ['ein/eine', 'ein ke baad gender dikhana padta hai: <i lang="de">ein ' + esc(S) + 'er Mann</i>', IND, 'mixed'],
      ['ohne Artikel', 'Article na ho to adjective hi case dikhata hai: <i lang="de">' + esc(S) + 'er Wein</i>', null, 'strong']];
    var id = 'kd-ad-' + (++CJN);
    return '<section class="kd-conj kd-decl" aria-label="Adjective endings"><h3>Adjective endings</h3><div class="kd-ctabs" role="tablist">' +
      tabs.map(function (t, k) { return '<button type="button" role="tab" id="' + id + '-t' + k + '" aria-controls="' + id + '-p' + k + '" aria-selected="' + (k === 0) + '">' + t[0] + '</button>'; }).join('') + '</div>' +
      tabs.map(function (t, k) {
        return '<div class="kd-cpanel" role="tabpanel" id="' + id + '-p' + k + '" aria-labelledby="' + id + '-t' + k + '"' + (k ? ' hidden' : '') + '><p class="kd-th">' + t[1] + '</p>' +
          grid(cols, function (j, c) { return nf(t[2] ? t[2][G[j]][c] : '', S + END[t[3]][G[j]][c]); }) + '</div>';
      }).join('') + '</section>';
  }
  function entryHTML(e) {
    var g = [];
    if (e.pos === 'NOUN' && e.g) g.push('<b>Gender</b> <span class="de"><span class="kd-art">' + ART[e.g] + '</span> ' + esc(e.w) + '</span>');
    var fa = e.fa || {};
    if (e.cmp) g.push('<b>Comparison</b> <span class="de"><span class="r-adjective">' + esc(e.cmp[0]) + '</span> · <span class="r-adjective">' + esc(e.cmp[1]) + '</span></span>');
    if (e.npl && !e.pl) g.push('<b>Plural</b> <span class="kd-npl">usually no plural</span>');
    else if (e.pl) g.push('<b>Plural</b> <span class="de"><span class="kd-art">die</span> <span class="r-object">' + esc(e.pl) + '</span></span>' + say(fa[e.pl], 'die ' + e.pl) +
      (e.npl ? ' <span class="kd-npl">rare' + (e.pln ? ': ' + esc(e.pln.charAt(0).toLowerCase() + e.pln.slice(1)) : '') + '</span>' : (e.pln ? ' <span class="kd-npl">' + esc(e.pln) + '</span>' : '')));
    var conj = e.cj ? conjTables(e, fa) : '';
    var senses = e.senses.map(function (s) {
      var exs = (s.ex || []).map(function (x) { return { de: x.de, hg: x.hing, en: x.en }; }).concat(s.ai || []);
      var ex = exs.slice(0, 2).map(function (x) {
        var au = x.au || {};
        return '<div class="kd-ex"><p class="de" lang="de">' + esc(x.de) + say(au.de, x.de) + '</p>' + (x.hg ? '<p class="t hg">' + esc(x.hg) + '</p>' : '') +
          (x.hi ? '<p class="t hi" lang="hi">' + esc(x.hi) + say(au.hi, x.hi) + '</p>' : '') + (x.en ? '<p class="t">' + esc(x.en) + say(au.en, x.en) + '</p>' : '') + '</div>';
      }).join('');
      var lock = (s.locked || []).length ? '<p class="kd-lock">More examples in ' + s.locked.map(chLink).join(', ') + '</p>' : '';
      var hg = (s.hg || []).length ? s.hg : null;
      return '<li><p class="kd-hg">' + esc((hg || s.hi || s.en || []).join(', ')) + (s.p && POS[s.p] ? '<span class="kd-lb kd-pos">' + esc(POS[s.p]) + '</span>' : '') + (s.lb ? '<span class="kd-lb">' + esc(s.lb) + '</span>' : '') + '</p>' +
        (hg && (s.hi || []).length ? '<p class="kd-hi" lang="hi">' + esc(s.hi.join(', ')) + '</p>' : (!hg && (s.hi || []).length ? '' : '')) +
        ((s.en || []).length ? '<p class="kd-en">' + s.en.map(enTerm).join('; ') + ((s.x || []).length ? '<span class="kd-x">; ' + s.x.map(enTerm).join('; ') + '</span>' : '') + '</p>' : '') +
        (s.note ? '<p class="kd-note">' + esc(s.note) + '</p>' : '') + ex + lock + '</li>';
    }).join('');
    var cap = function (f) { return e.pos === 'NOUN' ? f.charAt(0).toUpperCase() + f.slice(1) : f; };
    var forms = Array.from(new Set((e.forms || []).map(cap))).filter(function (f) { return f.toLowerCase() !== e.w.toLowerCase(); });
    return '<div class="kd-head"><h2 lang="de">' + head(e) + '</h2>' + say(e.a, (e.g && ART[e.g] ? ART[e.g] + ' ' : '') + e.w) +
      (e.ipa ? '<span class="kd-ipa">/' + esc(e.ipa) + '/</span>' : '') + '<span class="kd-meta">' + esc(POS[e.pos] || '') + '</span>' +
      (e.lv ? '<span class="kd-lvl" title="First taught at this level">' + esc(e.lv) + '</span>' : '') + speedBtn() + '</div>' +
      (g.length ? '<div class="kd-gram">' + g.join(' · ') + '</div>' : '') +
      (e.tip ? '<p class="kd-tip"><b>Klarweg tip</b> ' + esc(e.tip) + '</p>' : '') +
      '<ol class="kd-senses">' + senses + '</ol>' +
      (e.tb || []).map(function (t) {
        return '<section class="kd-sec kd-tb" aria-label="' + esc(t.title) + '"><h3>' + esc(t.title) + '</h3><div class="kd-tbw"><table><thead><tr>' +
          t.cols.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('') + '</tr></thead><tbody>' +
          t.rows.map(function (r) { return '<tr>' + r.map(function (c, k) { return k ? '<td lang="de">' + esc(c) + '</td>' : '<th scope="row">' + esc(c) + '</th>'; }).join('') + '</tr>'; }).join('') +
          '</tbody></table></div></section>';
      }).join('') +
      ((e.mk || []).length ? '<section class="kd-sec" aria-label="Common mistakes"><h3>Common mistakes</h3><ul class="kd-mk">' + e.mk.map(function (m) {
        return '<li><p class="kd-wrong" lang="de"><span aria-hidden="true">✗</span> ' + esc(m.wrong) + '</p><p class="kd-right" lang="de"><span aria-hidden="true">✓</span> ' + esc(m.right) + '</p><p class="kd-why">' + esc(m.hg) + '</p></li>';
      }).join('') + '</ul></section>' : '') +
      ((e.more || []).length ? '<p class="kd-more"><b>More English</b> ' + e.more.map(enTerm).join('; ') + '</p>' : '') + conj + (e.dk ? declTables(e) : '') + (e.ad ? adjTables(e) : '') +
      ((e.fr || []).length ? '<section class="kd-sec" aria-label="How to use"><h3>How to use</h3><ul class="kd-ph kd-fr">' + e.fr.map(function (x) {
        return '<li><p class="de" lang="de">' + frame(x.de) + '</p><p class="en">' + enTerm(x.en) + '</p></li>'; }).join('') +
        '</ul><p class="kd-src"><span class="c-dat">jdm.</span> = jemandem (Dativ) · <span class="c-akk">jdn.</span> = jemanden (Akkusativ) · etw. = etwas</p></section>' : '') +
      ((e.sy || []).length ? '<section class="kd-sec" aria-label="Synonyms"><h3>Synonyms</h3>' + synList(e.sy) + '</section>' : '') +
      ((e.ph || []).length ? '<section class="kd-sec" aria-label="Phrases"><h3>Phrases and idioms</h3>' + moreList(e.ph, 'kd-phr', 6) + '</section>' : '') +
      ((e.dx || []).length ? '<section class="kd-sec" aria-label="More example sentences"><h3>More example sentences</h3>' + moreList(e.dx, 'kd-exr', 3) + '</section>' : '') +
      ((e.cp || []).length ? '<section class="kd-sec" aria-label="Compounds"><h3>Compounds</h3><p class="kd-cp">' + e.cp.map(function (c) { return HAS[c] ? '<a href="' + HAS[c] + '" lang="de">' + esc(c) + '</a>' : '<span lang="de">' + esc(c) + '</span>'; }).join('') + '</p></section>' : '') +
      ((e.fam || []).length || (e.opp || []).length ? '<section class="kd-sec" aria-label="Word family"><h3>Word family</h3>' +
        ((e.fam || []).length ? '<p class="kd-cp">' + e.fam.map(wlink).join('') + '</p>' : '') +
        ((e.opp || []).length ? '<p class="kd-opp"><b>Opposite</b> ' + e.opp.map(wlink).join('') + '</p>' : '') + '</section>' : '') +
      ((e.ch || []).length ? '<p class="kd-ch">Taught in ' + e.ch.map(chLink).join(', ') + '</p>' : '') +
      '<p class="kd-report"><button type="button" data-report>Found a mistake? Report it</button></p>' +
      (forms.length ? '<p class="kd-forms">Forms: ' + forms.slice(0, 24).map(function (f) { return '<span lang="de">' + esc(f) + '</span>'; }).join(', ') + '</p>' : '');
  }
  function render(e) { CUR = e; $('kd-entry').innerHTML = entryHTML(e); }
  /* A shared-slug page holds every entry for that slug; keep them all after hydration. */
  function renderMany(entries) {
    CUR = entries[0];
    $('kd-entry').innerHTML = entries.map(entryHTML).join('<hr style="border:0;border-top:1px solid var(--hairline-light);margin:28px 0">');
  }
  var LASTQ = null;
  function run(q, keep) {
    LASTQ = q;
    var ids = search(q);
    list(ids);
    if (ids.length) show(ids[0], keep ? null : 'replace');
    else $('kd-entry').innerHTML = '<p class="kd-empty">No match for “' + esc(q) + '”.</p>';
  }
  var t;
  $('kd-q').addEventListener('input', function () { clearTimeout(t); var v = this.value; t = setTimeout(function () { run(v); }, 120); });
  /* correction button: loads the shared Klarweg report form (report/kw-report.js) on first use */
  function reportWord(e, btn) {
    var go = function () { if (window.KW_Report && window.KW_Report.openWord) window.KW_Report.openWord(e.w, e.lv, e.w + (e.pos ? ' (' + (POS[e.pos] || e.pos) + ')' : ''), btn); };
    if (window.KW_Report) return go();
    var sc = document.createElement('script');
    sc.src = '../report/kw-report.js?v=3'; sc.async = true; sc.onload = go;
    sc.onerror = function () { btn.textContent = 'Could not open the form. Please try again.'; };
    document.head.appendChild(sc);
  }
  var CUR = null;
  $('kd-entry').addEventListener('click', function (ev) {
    var r = ev.target.closest('[data-report]'); if (r && CUR) { reportWord(CUR, r); return; }
    var b = ev.target.closest('[data-more]'); if (!b) return;
    b.previousElementSibling.querySelectorAll('li[hidden]').forEach(function (li) { li.hidden = false; }); b.remove();
  });
  $('kd-list').addEventListener('click', function (ev) { var b = ev.target.closest('button[data-i]'); if (b) show(+b.dataset.i, 'push'); });
  $('kd-try').innerHTML = 'Try: ' + ['Zug', 'stehen', 'ging', 'ghar', 'घर', 'book', 'Häuser'].map(function (w) { return '<button type="button">' + w + '</button>'; }).join('');
  $('kd-try').addEventListener('click', function (ev) { if (ev.target.tagName === 'BUTTON') { $('kd-q').value = ev.target.textContent; run(ev.target.textContent); } });

  /* Two index files, both requested at once: index.json (Klarweg chapter words) is enough to start; index-2.json (the
     other ~18k words) is added when it arrives, and the open word / result list is refreshed if it was waiting for it. */
  var getJSON = function (u) { return fetch(u).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }); };
  var rowOf = function (r) { return { w: r.w, slug: r.slug, pos: r.p, g: r.g, lv: r.lv, forms: r.f, k: r.k, m: r.m, s: r.s, i: r.i }; };
  var I2 = getJSON('index-2.json?v=1');
  getJSON('index.json?v=13').then(function (d) {
    D = d.map(rowOf); build(0);
    var links = function () {
      /* word -> slug of its own page; the primary entry (lowest level) wins */
      var best = {};
      D.forEach(function (r) {
        var rank = LV_RANK[r.lv] || 9;
        var slug = pageSlug(r);
        if (slug && (!best[r.w] || rank < best[r.w].rank)) best[r.w] = { slug: slug, rank: rank };
      });
      Object.keys(best).forEach(function (w) { HAS[w] = best[w].slug; });
      var lv = D.filter(function (e) { return e.lv; }).length;
      $('kd-stats').textContent = D.length.toLocaleString('en-IN') + ' headwords · ' + lv.toLocaleString('en-IN') + ' with their Klarweg level (A1–C2)';
    };
    links();
    var bySlug = function (slug) {
      var ids = [];
      D.forEach(function (r, i) { if (pageSlug(r) === slug) ids.push(i); });
      ids.sort(function (a, b) { return (LV_RANK[D[a].lv] || 9) - (LV_RANK[D[b].lv] || 9) || a - b; });
      return ids;
    };
    var openSlug = function (slug) {
      var ids = bySlug(slug);
      if (!ids.length) return false;
      var i = ids[0];
      $('kd-q').value = D[i].w;
      list(search(D[i].w));
      document.title = wordTitle(D[i]);
      var h1 = $('kd-title'); if (h1) h1.textContent = wordTitle(D[i]);
      show(i, null, ids);
      return true;
    };
    window.addEventListener('popstate', function () {
      var m = location.pathname.match(/\/dictionary\/([a-z0-9][a-z0-9-]*)$/);
      if (m && openSlug(m[1])) return;
      var w0 = new URLSearchParams(location.search).get('w');
      if (w0) { $('kd-q').value = w0; run(w0, true); return; }
      /* Back to /dictionary/ itself: show the dictionary home again, not the last word. */
      document.title = 'German–Hindi–English Dictionary — Klarweg';
      var h1 = $('kd-title'); if (h1) h1.textContent = 'German–Hindi–English Dictionary';
      $('kd-q').value = 'Haus';
      run('Haus', true);
    });
    var exact = function (q) {
      var f = fold(q);
      return cur != null && D[cur] && (fold(D[cur].w) === f || (D[cur].forms || []).some(function (x) { return fold(x) === f; }));
    };
    /* A word page sets window.KD_W to its slug; /dictionary/?w=<word> still works. */
    var waiting = !!window.KD_W && !openSlug(window.KD_W);
    if (!window.KD_W) { var w = new URLSearchParams(location.search).get('w') || 'Haus'; $('kd-q').value = w; run(w, true); }
    I2.then(function (d2) {
      var n = D.length; D = D.concat(d2.map(rowOf)); build(n); links();
      if (waiting) { if (!openSlug(window.KD_W)) $('kd-entry').innerHTML = '<p class="kd-empty">This entry could not load. Please try again.</p>'; return; }
      var q = $('kd-q').value;
      if (!q || q !== LASTQ) return;                    /* the user is typing: the next search sees all words */
      if (exact(q)) list(search(q)); else run(q, true);  /* keep the open word; otherwise show the better match */
    }).catch(function () { /* the Klarweg words still work */ });
  }).catch(function () { $('kd-entry').innerHTML = '<p class="kd-empty">The dictionary could not load. Please refresh the page.</p>'; });
})();
