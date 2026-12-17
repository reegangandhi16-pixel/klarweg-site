/* Klarweg Dictionary (klarweg.co/dictionary). Data: index.json (search) + d/<letter>.json (entries), built by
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
  function build() {
    D.forEach(function (e, i) {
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
        var w = HAS[o.w] ? '<a href="?w=' + encodeURIComponent(o.w) + '" lang="de">' + esc(o.w) + '</a>' : '<span lang="de">' + esc(o.w) + '</span>';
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
    if (!SH[k]) SH[k] = fetch('d/' + k + '.json?v=10').then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
    return SH[k];
  }
  function head(e) { return (e.g && ART[e.g] ? '<span class="kd-art">' + ART[e.g] + '</span> ' : '') + '<span class="' + role(e) + '">' + esc(e.w) + '</span>'; }

  function list(ids) {
    $('kd-list').innerHTML = ids.length ? ids.map(function (i) {
      var e = D[i];
      return '<li><button type="button" role="option" data-i="' + i + '" aria-selected="' + (i === cur) + '"><span class="w">' + head(e) + '</span><span class="m">' + esc(first(e)) + '</span></button></li>';
    }).join('') : '<li class="kd-empty" style="padding:12px">No Klarweg word found. Try the German base form (gehen, Haus).</li>';
  }
  function show(i, push) {
    stop(); cur = i; var row = D[i];
    document.querySelectorAll('#kd-list button').forEach(function (b) { b.setAttribute('aria-selected', String(+b.dataset.i === i)); });
    if (push) history.replaceState(null, '', '?w=' + encodeURIComponent(row.w));
    shard(row.s).then(function (rows) { if (cur === i) render(rows[row.i]); })
      .catch(function () { $('kd-entry').innerHTML = '<p class="kd-empty">This entry could not load. Please try again.</p>'; });
  }
  function wlink(c) {
    var k = c.replace(/^(der|die|das)\s+/, '').replace(/\s*\(.*\)$/, '').split(' / ')[0];
    return HAS[k] ? '<a href="?w=' + encodeURIComponent(k) + '" lang="de">' + esc(c) + '</a>' : '<span lang="de">' + esc(c) + '</span>';
  }
  function render(e) {
    CUR = e;
    var g = [];
    if (e.pos === 'NOUN' && e.g) g.push('<b>Gender</b> <span class="de"><span class="kd-art">' + ART[e.g] + '</span> ' + esc(e.w) + '</span>');
    var fa = e.fa || {};
    if (e.cmp) g.push('<b>Comparison</b> <span class="de"><span class="r-adjective">' + esc(e.cmp[0]) + '</span> · <span class="r-adjective">' + esc(e.cmp[1]) + '</span></span>');
    if (e.npl && !e.pl) g.push('<b>Plural</b> <span class="kd-npl">usually no plural</span>');
    else if (e.pl) g.push('<b>Plural</b> <span class="de"><span class="kd-art">die</span> <span class="r-object">' + esc(e.pl) + '</span></span>' + say(fa[e.pl], 'die ' + e.pl) +
      (e.npl ? ' <span class="kd-npl">rare' + (e.pln ? ': ' + esc(e.pln.charAt(0).toLowerCase() + e.pln.slice(1)) : '') + '</span>' : (e.pln ? ' <span class="kd-npl">' + esc(e.pln) + '</span>' : '')));
    var conj = '';
    if (e.cj) {
      var PR = ['ich', 'du', 'er/sie/es', 'wir', 'ihr', 'sie/Sie'];
      var tab = function (title, forms) {
        return '<table><caption>' + title + '</caption><tbody>' + forms.map(function (f, k) {
          return '<tr><td class="p r-subject" lang="de">' + PR[k] + '</td><td class="f" lang="de"><span class="r-verb">' + esc(f) + '</span></td><td class="s">' + say(fa[f], PR[k] + ' ' + f) + '</td></tr>';
        }).join('') + '</tbody></table>';
      };
      var pf = e.cj.pf.split(' ');
      conj = '<section class="kd-conj" aria-label="Conjugation"><h3>Conjugation</h3><div class="kd-conj-grid">' +
        tab('Präsens · present', e.cj.p) + tab('Präteritum · simple past', e.cj.t) + '</div>' +
        '<p class="kd-perf"><b>Perfekt</b> <span class="f" lang="de"><span class="r-subject">er</span> <span class="r-verb">' + esc(pf[0]) + '</span> <span class="r-verb">' + esc(pf.slice(1).join(' ')) + '</span></span>' + say(fa[e.cj.pf], 'er ' + e.cj.pf) + '</p>' +
        (e.cj.src === 'rule' ? '<p class="kd-src">Present and past by person are built by rule from the Klarweg forms (' + esc(e.cj.p[2]) + ', ' + esc(e.cj.t[0]) + ', ' + esc(e.cj.pf) + ').</p>' : '') +
        '</section>';
    }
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
    $('kd-entry').innerHTML =
      '<div class="kd-head"><h2 lang="de">' + head(e) + '</h2>' + say(e.a, (e.g && ART[e.g] ? ART[e.g] + ' ' : '') + e.w) +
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
      ((e.more || []).length ? '<p class="kd-more"><b>More English</b> ' + e.more.map(enTerm).join('; ') + '</p>' : '') + conj +
      ((e.fr || []).length ? '<section class="kd-sec" aria-label="How to use"><h3>How to use</h3><ul class="kd-ph kd-fr">' + e.fr.map(function (x) {
        return '<li><p class="de" lang="de">' + frame(x.de) + '</p><p class="en">' + enTerm(x.en) + '</p></li>'; }).join('') +
        '</ul><p class="kd-src"><span class="c-dat">jdm.</span> = jemandem (Dativ) · <span class="c-akk">jdn.</span> = jemanden (Akkusativ) · etw. = etwas</p></section>' : '') +
      ((e.sy || []).length ? '<section class="kd-sec" aria-label="Synonyms"><h3>Synonyms</h3>' + synList(e.sy) + '</section>' : '') +
      ((e.ph || []).length ? '<section class="kd-sec" aria-label="Phrases"><h3>Phrases and idioms</h3>' + moreList(e.ph, 'kd-phr', 6) + '</section>' : '') +
      ((e.dx || []).length ? '<section class="kd-sec" aria-label="More example sentences"><h3>More example sentences</h3>' + moreList(e.dx, 'kd-exr', 3) + '</section>' : '') +
      ((e.cp || []).length ? '<section class="kd-sec" aria-label="Compounds"><h3>Compounds</h3><p class="kd-cp">' + e.cp.map(function (c) { return HAS[c] ? '<a href="?w=' + encodeURIComponent(c) + '" lang="de">' + esc(c) + '</a>' : '<span lang="de">' + esc(c) + '</span>'; }).join('') + '</p></section>' : '') +
      ((e.fam || []).length || (e.opp || []).length ? '<section class="kd-sec" aria-label="Word family"><h3>Word family</h3>' +
        ((e.fam || []).length ? '<p class="kd-cp">' + e.fam.map(wlink).join('') + '</p>' : '') +
        ((e.opp || []).length ? '<p class="kd-opp"><b>Opposite</b> ' + e.opp.map(wlink).join('') + '</p>' : '') + '</section>' : '') +
      ((e.ch || []).length ? '<p class="kd-ch">Taught in ' + e.ch.map(chLink).join(', ') + '</p>' : '') +
      '<p class="kd-report"><button type="button" data-report>Found a mistake? Report it</button></p>' +
      (forms.length ? '<p class="kd-forms">Forms: ' + forms.slice(0, 24).map(function (f) { return '<span lang="de">' + esc(f) + '</span>'; }).join(', ') + '</p>' : '');
  }
  function run(q, keep) {
    var ids = search(q);
    list(ids);
    if (ids.length) show(ids[0], !keep);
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
  $('kd-list').addEventListener('click', function (ev) { var b = ev.target.closest('button[data-i]'); if (b) show(+b.dataset.i, true); });
  $('kd-try').innerHTML = 'Try: ' + ['Zug', 'stehen', 'ging', 'ghar', 'घर', 'book', 'Häuser'].map(function (w) { return '<button type="button">' + w + '</button>'; }).join('');
  $('kd-try').addEventListener('click', function (ev) { if (ev.target.tagName === 'BUTTON') { $('kd-q').value = ev.target.textContent; run(ev.target.textContent); } });

  fetch('index.json?v=10').then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (d) {
    d.forEach(function (r) { HAS[r.w] = 1; });
    D = d.map(function (r) { return { w: r.w, pos: r.p, g: r.g, lv: r.lv, forms: r.f, k: r.k, m: r.m, s: r.s, i: r.i }; }); build();
    var lv = D.filter(function (e) { return e.lv; }).length;
    $('kd-stats').textContent = D.length.toLocaleString('en-IN') + ' headwords · ' + lv.toLocaleString('en-IN') + ' with their Klarweg level (A1–C2)';
    var w = new URLSearchParams(location.search).get('w') || 'Haus';
    $('kd-q').value = w; run(w, true);
  }).catch(function () { $('kd-entry').innerHTML = '<p class="kd-empty">The dictionary could not load. Please refresh the page.</p>'; });
})();
