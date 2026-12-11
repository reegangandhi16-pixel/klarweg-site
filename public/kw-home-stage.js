/* ============================================================
   KLARWEG · HOMEPAGE STORY STAGE  (public/kw-home-stage.js)
   ------------------------------------------------------------
   Puts the chapter story engine (chapter/story-stage.js: same
   characters, café, lip sync and calm gestures as every chapter)
   beside the homepage conversation, in place of the older
   homepage-only drawing.

   The engine follows a chapter Story player (.story-card.is-active,
   .story-line .rw.speaking, .story-controls.is-playing). The homepage
   has its own player (KW_Audio: .dialog-bubble.listening,
   .de.speaking, #story-play-btn[data-state]). This file keeps a small
   hidden copy of the conversation in the chapter's shape, mirrors
   those classes onto it, lets the engine mount on the copy, then
   moves only the picture into #story-stage. Audio is never touched;
   lip sync reads KW_currentAudio() exactly as on chapter pages.

   Scene: chapter/stage/home-cafe.json (cast, cups, cues, lip tracks).
   ============================================================ */
(function () {
  'use strict';
  var doc = document;
  var slot = doc.getElementById('story-stage');
  var scene = doc.getElementById('story-scene');
  var playBtn = doc.getElementById('story-play-btn');
  if (!slot || !scene) return;
  var SELF = (doc.currentScript && doc.currentScript.src) || location.href;

  function bubbles() { return Array.prototype.slice.call(scene.querySelectorAll('.dialog-bubble[data-playable]')); }

  function buildProxy(list) {
    var split = doc.createElement('div');
    split.className = 'story-split kw-home-proxy';
    split.hidden = true;
    // [hidden] alone loses to .story-split { display } rules: keep it out of sight and out of layout.
    split.style.cssText = 'position:absolute!important;left:-9999px!important;top:0!important;width:1px!important;height:1px!important;overflow:hidden!important;clip-path:inset(50%)!important;pointer-events:none!important';
    split.setAttribute('aria-hidden', 'true');
    split.innerHTML = '<div class="story-left"></div><div class="story-right"><div class="story-thread"></div><div class="story-controls"></div></div>';
    var thread = split.querySelector('.story-thread');
    var dialogue = [], female = [];
    var pairs = list.map(function (b) {
      var who = (b.querySelector('.dialog-speaker') || {}).textContent || '';
      who = who.trim();
      dialogue.push({ speaker: who, de: b.getAttribute('data-sentence') || '' });
      if (b.getAttribute('data-voice') === 'female' && female.indexOf(who) < 0) female.push(who);
      var card = doc.createElement('div');
      card.className = 'story-card';
      var line = doc.createElement('div');
      line.className = 'story-line';
      var words = Array.prototype.slice.call(b.querySelectorAll('.de'));
      var copies = words.map(function (w) {
        var c = doc.createElement('span');
        c.className = w.className.replace(/\bspeaking\b/g, '') + ' rw';
        c.textContent = w.textContent;
        line.appendChild(c);
        line.appendChild(doc.createTextNode(' '));
        return c;
      });
      card.appendChild(line);
      thread.appendChild(card);
      return { bubble: b, card: card, words: words, copies: copies };
    });
    // proxy words must compute the same colours (labels use the spoken word's colour)
    scene.appendChild(split);
    return { split: split, pairs: pairs, controls: split.querySelector('.story-controls'), story: { dialogue: dialogue, femaleSpeakers: female } };
  }

  function mirror(px) {
    function sync() {
      px.pairs.forEach(function (p) {
        var on = p.bubble.classList.contains('listening') || p.bubble.classList.contains('speaking') || !!p.bubble.querySelector('.de.speaking');
        if (p.card.classList.contains('is-active') !== on) p.card.classList.toggle('is-active', on);
        if (p.bubble.classList.contains('is-talking') !== on) p.bubble.classList.toggle('is-talking', on);
        if (p.words.some(function (w) { return w.classList.contains('speaking'); })) {
          p.words.forEach(function (w, i) {
            var s = w.classList.contains('speaking');
            if (p.copies[i].classList.contains('speaking') !== s) p.copies[i].classList.toggle('speaking', s);
          });
        }
      });
      var st = playBtn && playBtn.getAttribute('data-state');
      var playing = st === 'playing' || st === 'loading';
      if (px.controls.classList.contains('is-playing') !== playing) px.controls.classList.toggle('is-playing', playing);
      schedule();
    }
    /* Word timing for the engine. The homepage Play conversation lights whole
       lines; the engine also wants the spoken word (gestures, nods, cues such
       as "pick up the small cup on Klein"). Read it from the playing clip and
       the same speech marks the homepage uses (KW_wordMarks), frame by frame. */
    var wraf = 0;
    function wordTick() {
      wraf = 0;
      var a = window.KW_currentAudio && window.KW_currentAudio();
      var active = null;
      px.pairs.forEach(function (p) { if (p.card.classList.contains('is-active')) active = p; });
      px.pairs.forEach(function (p) {
        if (p === active) return;
        p.copies.forEach(function (c) { if (c.classList.contains('speaking')) c.classList.remove('speaking'); });
      });
      if (!active) { px.pairs.forEach(function (p) { p.copies.forEach(function (c) { c.classList.remove('speaking'); }); }); return; }
      if (!a || a.paused || a.ended) { schedule(); return; }
      if (active.words.some(function (w) { return w.classList.contains('speaking'); })) { schedule(); return; } // page lights words itself
      var marks = window.KW_wordMarks && window.KW_wordMarks(active.bubble.getAttribute('data-sentence') || '');
      var idx = -1;
      if (marks && marks.length) {
        var t = a.currentTime;
        for (var k = 0; k < marks.length; k++) if (marks[k].t <= t + 0.02) idx = marks[k].i;
      }
      active.copies.forEach(function (c, i) {
        var on = i === idx;
        if (c.classList.contains('speaking') !== on) c.classList.toggle('speaking', on);
      });
      schedule();
    }
    function schedule() {
      var st = playBtn && playBtn.getAttribute('data-state');
      if (!wraf && (st === 'playing' || st === 'loading')) wraf = requestAnimationFrame(wordTick);
    }

    var queued = false;
    var mo = new MutationObserver(function () { if (!queued) { queued = true; requestAnimationFrame(function () { queued = false; sync(); }); } });
    px.pairs.forEach(function (p) { mo.observe(p.bubble, { subtree: true, attributes: true, attributeFilter: ['class'] }); });
    if (playBtn) mo.observe(playBtn, { attributes: true, attributeFilter: ['data-state'] });
    sync();
  }

  function loadEngine() {
    if (window.KW_StoryStage && window.KW_StoryStage.css) return Promise.resolve(window.KW_StoryStage);
    return new Promise(function (res, rej) {
      var s = doc.createElement('script');
      s.src = new URL('../chapter/story-stage.js?v=3', SELF).toString();
      s.onload = function () { window.KW_StoryStage ? res(window.KW_StoryStage) : rej(new Error('no engine')); };
      s.onerror = rej;
      doc.head.appendChild(s);
    });
  }
  function loadScene() {
    return fetch(new URL('../chapter/stage/home-cafe.json?v=1', SELF).toString(), { credentials: 'same-origin' })
      .then(function (r) { if (!r.ok) throw new Error('scene ' + r.status); return r.json(); });
  }

  function start() {
    Promise.all([loadEngine(), loadScene()]).then(function (r) {
      var engine = r[0], data = r[1];
      var list = bubbles();
      if (!list.length) return;
      var px = buildProxy(list);
      mirror(px);
      if (engine.css) engine.css();
      var host = engine.mount(px.split, data, px.story);
      if (!host) { px.split.remove(); return; }
      slot.textContent = '';
      slot.appendChild(host);
      slot.classList.add('ready', 'kw-home-staged');
      window.dispatchEvent(new Event('resize'));   // engine re-fits to its new box
    }).catch(function (e) { if (window.console) console.warn('[home-stage]', e); });
  }

  // Only when the section comes near the screen: the homepage stays light.
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); start(); }
    }, { rootMargin: '600px 0px' });
    io.observe(scene);
  } else start();
})();
