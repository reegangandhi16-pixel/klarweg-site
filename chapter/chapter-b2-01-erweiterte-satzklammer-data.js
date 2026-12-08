/* ============================================================
   KLARWEG CHAPTER DATA — B2 · Phase 1 · Chapter 1
   "Erweiterte Satzklammer" — the extended sentence bracket:
   finite verb in the left bracket (position 2), everything else
   (infinitive, Partizip II, separable prefix, verb complement)
   in the right bracket at clause-end, with the Mittelfeld
   (time-cause-manner-place-object) between them.
   IMPORTANT: dialogue uses ONLY Franzi and Timo (two-voice audio
   system) — no other characters.
   Vocabulary source: uploaded chapter-1 list (35 items) — a
   migration/career theme (Migrationshintergrund, Chancengleichheit,
   Arbeitserlaubnis, Diskriminierung, Betriebswirtschaft…) — a
   natural fit for long B2 sentences about careers and moving
   abroad.
============================================================ */
const CHAPTER = {
  id: 'b2-01-erweiterte-satzklammer',
  phase: 'B2 · Phase 1',
  number: 1,
  title: 'Erweiterte Satzklammer',
  titleEn: 'The extended sentence bracket',
  description: 'Hold a long sentence together: the conjugated verb opens it (left bracket), everything else — infinitive, Partizip II, prefix, verb complement — closes it (right bracket), with the Mittelfeld in between.',
  xp: 320,
  time: 55,
  difficulty: 'Advanced',
  nextChapter: { number: 2, title: 'Mehrteilige Verben (Verbalkomplex)', titleEn: 'Multi-part verb clusters (Verbalkomplex)' , href: 'chapter-b2-02-verbalkomplex.html' },

  prevChapter: { number: 35, title: 'Goethe-Zertifikat B1 Final', titleEn: 'Goethe-Zertifikat B1 — Final exam & graduation', href: 'chapter-b1-35-goethe-zertifikat-b1-final.html' },
  heroAnimationPath: null,

  story: {
    eyebrow: 'Story-based learning',
    headline: 'The verb <em>opens and closes</em> the sentence.',
    intro: 'Franzi tells Timo her company has worked out a clear equal-opportunity policy, hiring criteria designed to be neutral — every long sentence held together by the verb bracket: it opens with the conjugated verb and closes with everything else at the end.',
    outcomes: [
      'Every word in every line is clickable',
      'Native-speed audio with adjustable playback',
      'Hear the left bracket (finite verb) and right bracket (infinitive/participle/prefix) work together in long B2 sentences'
    ],
    scene: 'Ein Gespräch über Migration und Karriere',
    femaleSpeakers: ['Franzi'],
    dialogue: [
      { speaker: 'Franzi', tokens: [
        { w: 'Unser', role: 'r-subject', en: 'our', hi: 'हमारी', pron: 'UN-zer', type: 'Possessive' },
        { w: 'Unternehmen', role: 'r-subject', en: 'company', hi: 'कंपनी', pron: 'un-ter-NAY-men', type: 'Noun · neut.' },
        { w: 'hat', role: 'r-verb', en: 'has', hi: 'रखी है', pron: 'hat', type: 'Verb · haben' },
        { w: 'sich', role: 'r-akkusativ', en: 'itself', hi: 'ख़ुद', pron: 'zikh', type: 'Reflexive pronoun' },
        { w: 'mittlerweile', role: 'r-adverb', en: 'meanwhile', hi: 'इस बीच', pron: 'MIT-ler-vy-luh', type: 'Adverb', why: 'mittlerweile = meanwhile (this chapter).', ex: 'Mittlerweile hat sich viel verändert.', exEn: 'Meanwhile a lot has changed.' },
        { w: 'eine', role: 'r-akkusativ', en: 'a (fem.)', hi: 'एक', pron: 'EYE-nuh', type: 'Article · fem. acc.' },
        { w: 'klare', role: 'r-akkusativ', en: 'clear', hi: 'स्पष्ट', pron: 'KLAH-ruh', type: 'Adjective' },
        { w: 'Position', role: 'r-akkusativ', en: 'position', hi: 'रुख़', pron: 'po-zi-TSYON', type: 'Noun · fem.' },
        { w: 'zur', role: 'r-preposition', en: 'on', hi: 'के प्रति', pron: 'tsoor', type: 'Preposition + place' },
        { w: 'Chancengleichheit', role: 'r-dativ', en: 'equal opportunity (dat.)', hi: 'अवसर समानता के', pron: 'SHAN-sen-glykh-hite', type: 'Noun · fem. dat.', why: 'die Chancengleichheit (this chapter).', ex: 'Chancengleichheit ist wichtig.', exEn: 'Equal opportunity is important.' },
        { w: 'erarbeitet', role: 'r-verb', en: 'worked out', hi: 'तैयार की', pron: 'er-AR-by-tet', type: 'Partizip II · Satzende', why: 'erweiterte Satzklammer: material between the finite verb and the Partizip II at Satzende (this chapter).', ex: 'Sie hat sich eine Position erarbeitet.', exEn: 'She has worked out a position.' },
        { w: '.', plain: true }
      ], en: 'Our company has meanwhile worked out a clear position on equal opportunity.', hi: 'Hamaari company ne is beech avsar samaanta par ek spasht rukh taiyaar kiya hai.' },
      { speaker: 'Timo', side: 'right', tokens: [
        { w: 'Das', role: 'r-subject', en: 'that', hi: 'यह', pron: 'das', type: 'Pronoun · subject' },
        { w: 'freut', role: 'r-verb', en: 'pleases', hi: 'ख़ुशी देता है', pron: 'FROYT', type: 'Verb · freuen' },
        { w: 'mich', role: 'r-akkusativ', en: 'me', hi: 'मुझे', pron: 'mikh', type: 'Pronoun · acc.' },
        { w: 'sehr', role: 'r-adverb', en: 'very', hi: 'बहुत', pron: 'zair', type: 'Adverb' },
        { w: '.', plain: true },
        { w: 'Wird', role: 'r-verb', en: 'is', hi: 'किया जाता है', pron: 'virt', type: 'Verb · werden (Passiv Präsens)' },
        { w: 'bei', role: 'r-preposition', en: 'with', hi: 'में', pron: 'by', type: 'Preposition + dative' },
        { w: 'der', role: 'r-dativ', en: 'the (fem. dat.)', hi: '', pron: 'dair', type: 'Article · dative' },
        { w: 'Einstellung', role: 'r-dativ', en: 'hiring (dat.)', hi: 'नियुक्ति में', pron: 'INE-shte-lung', type: 'Noun · fem. dat.', why: 'die Einstellung (recycled B1).', ex: 'bei der Einstellung' },
        { w: 'jedoch', role: 'r-adverb', en: 'however', hi: 'हालांकि', pron: 'yay-DOKH', type: 'Adverb', why: 'jedoch = however (this chapter).', ex: 'Es ist gut, jedoch schwierig.', exEn: 'It is good, however difficult.' },
        { w: 'auch', role: 'r-adverb', en: 'also', hi: 'भी', pron: 'owkh', type: 'Adverb' },
        { w: 'der', role: 'r-subject', en: 'the (masc.)', hi: 'यह', pron: 'dair', type: 'Article · masc.' },
        { w: 'Migrationshintergrund', role: 'r-subject', en: 'migration background', hi: 'प्रवासी पृष्ठभूमि', pron: 'mi-gra-TSYONS-hin-ter-grunt', type: 'Noun · masc.', why: 'der Migrationshintergrund (this chapter).', ex: 'Der Migrationshintergrund spielt keine Rolle.', exEn: 'The migration background plays no role.' },
        { w: 'berücksichtigt', role: 'r-verb', en: 'considered', hi: 'ध्यान में रखी जाती है', pron: 'be-RÜK-zikh-tikt', type: 'Partizip II · Satzende' },
        { w: '?', plain: true }
      ], en: 'That pleases me very much. However, in hiring, is the migration background also considered?', hi: 'Mujhe iski bahut khushi hai. Halaanki, niyukti mein, kya pravaasi prishthbhoomi bhi dhyaan mein rakhi jaati hai?' },
      { speaker: 'Franzi', tokens: [
        { w: 'Nein', role: 'r-negation', en: 'no', hi: 'नहीं', pron: 'nine', type: 'Answer particle' },
        { w: ',', plain: true },
        { w: 'wir', role: 'r-subject', en: 'we', hi: 'हम', pron: 'veer', type: 'Pronoun · subject' },
        { w: 'haben', role: 'r-verb', en: 'have', hi: 'है', pron: 'HAH-ben', type: 'Verb · haben' },
        { w: 'sämtliche', role: 'r-akkusativ', en: 'all', hi: 'सभी', pron: 'ZEMT-li-khuh', type: 'Determiner', why: 'sämtlich = all, entire (this chapter).', ex: 'sämtliche Bewerber', exEn: 'all applicants' },
        { w: 'Kriterien', role: 'r-akkusativ', en: 'criteria', hi: 'मानदंड', pron: 'kri-TAY-ryen', type: 'Noun · plural' },
        { w: 'bewusst', role: 'r-adverb', en: 'deliberately', hi: 'सोच-समझ कर', pron: 'be-VUST', type: 'Adverb' },
        { w: 'neutral', role: 'r-adverb', en: 'neutral', hi: 'तटस्थ', pron: 'noy-TRAHL', type: 'Adjective' },
        { w: 'gestaltet', role: 'r-verb', en: 'designed', hi: 'डिज़ाइन', pron: 'ge-SHTAL-tet', type: 'Partizip II · Satzende' },
        { w: '.', plain: true }
      ], en: 'No, we have deliberately designed all criteria neutrally.', hi: 'Nahi, humne sabhi maapdand jaan boojh kar tatasth banaaye hain.' },
      { speaker: 'Timo', side: 'right', tokens: [
        { w: 'Das', role: 'r-subject', en: 'that', hi: 'यह', pron: 'das', type: 'Pronoun · subject' },
        { w: 'setzt', role: 'r-verb', en: 'requires', hi: 'आवश्यक बनाता है', pron: 'zetst', type: 'Verb · voraussetzen', lexicalUnit: 'voraussetzen', why: 'voraussetzen = to presuppose/require (this chapter).', ex: 'Das setzt viel Arbeit voraus.', exEn: 'That requires a lot of work.' },
        { w: 'aber', role: 'r-conjunction', en: 'but', hi: 'लेकिन', pron: 'AH-ber', type: 'Conjunction' },
        { w: 'viel', role: 'r-akkusativ', en: 'a lot', hi: 'बहुत', pron: 'feel', type: 'Adverb' },
        { w: 'Arbeit', role: 'r-akkusativ', en: 'work', hi: 'काम', pron: 'AR-byte', type: 'Noun · fem.' },
        { w: 'voraus', role: 'r-verb', en: '(prefix of voraussetzen)', hi: '', pron: 'fo-ROWS', type: 'Separable prefix · Satzende', lexicalUnit: 'voraussetzen' },
        { w: '.', plain: true }
      ], en: 'That does however require a lot of work.', hi: 'Iske liye lekin bahut kaam ki zaroorat hoti hai.' },
      { speaker: 'Franzi', tokens: [
        { w: 'Ja', role: 'r-subject', en: 'yes', hi: 'हाँ', pron: 'yah', type: 'Answer particle' },
        { w: ',', plain: true },
        { w: 'aber', role: 'r-conjunction', en: 'but', hi: 'लेकिन', pron: 'AH-ber', type: 'Conjunction' },
        { w: 'es', role: 'r-subject', en: 'it', hi: 'यह', pron: 'es', type: 'Pronoun · subject' },
        { w: 'lohnt', role: 'r-verb', en: 'is worth', hi: 'लायक है', pron: 'LOHNT', type: 'Verb · sich lohnen', why: 'sich lohnen = to be worth it (recycled B1).', ex: 'sich lohnen' },
        { w: 'sich', role: 'r-akkusativ', en: 'itself', hi: 'ख़ुद', pron: 'zikh', type: 'Reflexive pronoun' },
        { w: 'für', role: 'r-preposition', en: 'for', hi: 'के लिए', pron: 'für', type: 'Preposition' },
        { w: 'die', role: 'r-akkusativ', en: 'the (fem.)', hi: 'यह', pron: 'dee', type: 'Article · fem. acc.' },
        { w: 'Chancengleichheit', role: 'r-akkusativ', en: 'equal opportunity', hi: 'अवसर समानता', pron: 'SHAN-sen-glykh-hite', type: 'Noun · fem.' },
        { w: 'wirklich', role: 'r-adverb', en: 'really', hi: 'सच में', pron: 'VIRK-likh', type: 'Adverb' },
        { w: '.', plain: true }
      ], en: 'Yes, but it is really worth it for equal opportunity.', hi: 'Haan, lekin avsar samaanta ke liye yeh sach mein layak hai.' }
    ]
  },

  overviewIntro: {
    eyebrow: 'The one idea',
    html: 'German holds a sentence together with two hooks: the <span class="de r-verb">finite verb</span> opens it in position 2 (the <b>left bracket</b>), and everything else — infinitive, Partizip II, separable prefix, or verb complement — closes it at the very end (the <b>right bracket</b>). Everything in between is the <b>Mittelfeld</b>.'
  },

  writingTutorPrompt:
    'You are a warm, encouraging German (B2) tutor for a Hindi/English-speaking learner. ' +
    'The lesson is ERWEITERTE SATZKLAMMER (B2 level): the finite verb sits in the left bracket (position 2 in main clauses, clause-final in Nebensätze); the right bracket holds the infinitive, Partizip II, separable prefix, or verb complement at the very end of the clause. The Mittelfeld (time-cause-manner-place-object order) sits between the two brackets. ' +
    'Do NOT expect Konjunktiv I, Nominalstil, or literary word order — those are out of scope; do not flag their absence. The learner wrote the text below.\n\n' +
    'TEXT:\n"""{{TEXT}}"""\n\n' +
    'ACCURACY RULES — follow these exactly; never contradict them:\n' +
    '- The finite verb must be in position 2 in a main clause (or clause-final in a subordinate clause), and the rest of the verb complex (infinitive/participle/prefix) must be at the very end.\n' +
    '- Never split a verb complex incorrectly, and never leave an infinitive/participle stranded mid-sentence.\n' +
    '- If unsure whether something is an error, do not flag it. Never invent a correction.\n\n' +
    'Give concise feedback as compact HTML (no markdown, no <html>/<body>, no code fences). Use exactly these parts:\n' +
    '1) <p><b>Overall:</b> one short encouraging sentence.</p>\n' +
    '2) <p><b>Corrections:</b></p> then a <ul> with one <li> per genuine issue. For each: show the wrong fragment in <span class="strike de"> … </span>, then "→", then the fix in <span class="de"> … </span>, then a short plain-English why. If there are no errors, write a single <li>No errors — well done.</li>\n' +
    '3) <p><b>Bracket check:</b> one sentence on whether the left and right brackets are correctly placed in each sentence.</p>\n' +
    'Keep it under 130 words. Be specific, kind, and precise. Do not invent text the learner did not write.',

  quizRecommendation: {
    high: 'Excellent — you correctly build the left and right brackets even in long, complex sentences. Move on to the next B2 chapter.',
    mid: 'Good. Re-read the Mittelfeld word-order guide once, then continue.',
    low: 'Worth another pass through the Grammar section — practise identifying the left and right brackets in short sentences before building longer ones.'
  },

  parserSentence: [
    { w: 'Anna', role: 'r-subject' }, { w: 'hat', role: 'r-verb' },
    { w: 'gestern', role: 'plain' }, { w: 'lange', role: 'plain' },
    { w: 'Deutsch', role: 'plain' }, { w: 'gelernt', role: 'r-verb' }
  ],

  sections: [
    { id: 'overview',   label: 'Overview',   tag: 'core',     auto: true,
      objective: 'See the one idea: the finite verb opens, everything else closes, at clause-end.' },
    { id: 'story',      label: 'Story',      tag: 'core',     auto: true,
      objective: 'Franzi and Timo build longer and longer sentences about migration and career.' },
    { id: 'vocabulary', label: 'Vocabulary', tag: 'core',
      objective: 'Learn the chapter\'s 35 words — full popups with an example, Hindi, and more.' },
    { id: 'grammar',    label: 'Grammar',    tag: 'core',
      objective: 'Master the left bracket, right bracket, and Mittelfeld across every tense and construction.' },
    { id: 'reading',    label: 'Reading',    tag: 'core',
      objective: 'Read a Goethe-style B2 passage full of long, correctly bracketed sentences.' },
    { id: 'listening',  label: 'Listening',  tag: 'practice',
      objective: 'Catch the left and right brackets in natural spoken German.' },
    { id: 'speaking',   label: 'Speaking',   tag: 'practice',
      objective: 'Build long, natural sentences describing work and study experiences.' },
    { id: 'writing',    label: 'Writing',    tag: 'practice',
      objective: 'Write a report or opinion text using correct sentence brackets consistently.' },
    { id: 'exercises',  label: 'Exercises',  tag: 'practice',
      objective: 'Drill identifying and building the left and right brackets.' },
    { id: 'quiz',       label: 'Quiz',       tag: 'assess',
      objective: 'Five questions. Pass to bank the full 320 XP.' },
    { id: 'summary',    label: 'Summary',    tag: 'assess',   auto: true,
      objective: 'Review what you completed and what comes next.' },
    { id: 'resources',  label: 'Study Resources', tag: 'assess', auto: true,
      objective: 'Download chapter resources for revision and offline study.' }
  ],

  resources: [
    { icon: '📚', title: 'Vocabulary PDF',
      desc: 'All 35 chapter words — migration and career vocabulary — with translations and examples.',
      pdfUrl: '/pdfs/vocabulary.pdf', size: '7 pages', kind: 'Vocabulary' },
    { icon: '📝', title: 'Homework PDF',
      desc: 'Bracket-identification drills, Mittelfeld ordering, error correction, and a long-sentence writing task.',
      pdfUrl: '/pdfs/homework.pdf', size: '9 pages', kind: 'Practice' },
    { icon: '📖', title: 'Grammar Rules PDF',
      desc: 'The complete sentence-bracket reference — left/right bracket, Mittelfeld order, common mistakes.',
      pdfUrl: '/pdfs/grammar.pdf', size: '8 pages', kind: 'Grammar' }
  ],

  outcomes: [
    { de: 'linke Klammer', text: 'Place the finite verb correctly in position 2' },
    { de: 'rechte Klammer', text: 'Close the sentence with infinitive/Partizip II/prefix/complement' },
    { de: 'Mittelfeld', text: 'Order time-cause-manner-place-object correctly' },
    { de: 'Hauptsatz vs Nebensatz', text: 'Move only the finite verb in subordinate clauses' },
    { de: 'lange Sätze', text: 'Build long, natural B2 sentences with confidence' }
  ],

  // ---------- Vocabulary (35 items — full chapter-1 upload list) ----------
  vocab: [
    { de: 'Chancengleichheit', art: 'die', gender: 'f', plural: '— (Sg.)', pos: 'noun', level: 'B2', en: 'equal opportunity', hi: 'समान अवसर', ex: 'Chancengleichheit ist wichtig für die Gesellschaft.', exEn: 'Equal opportunity is important for society.', exHi: 'Samaaj ke liye sabko barabar mauke milna zaroori hai.', img: { src: '../public/vocab-img/c157ef7253b6d7bed432', formats: ['avif', 'webp'], widths: [400, 800], w: 4, h: 3, alt: 'different people standing side by side at the same starting line of a running track, equal footing' } },
    { de: 'führen', pos: 'verb', level: 'B2', en: 'to lead, guide', hi: 'ले जाना', ex: 'Führt das nicht manchmal zu einer atypischen Karriere?', exEn: 'Doesn\'t that sometimes lead to an atypical career?', exHi: 'Kya isse kabhi-kabhi ek alag tarah ka career nahi ban jaata?', conj: { praesens: 'führt', praeteritum: 'führte', perfekt: 'hat geführt' }, img: { src: '../public/vocab-img/6e62de2ca4152f16bd7a', formats: ['avif', 'webp'], widths: [400, 800], w: 4, h: 3, alt: 'tour guide leading a small group along a path, pointing the way' } },
    { de: 'jedoch', pos: 'adverb', level: 'B2', en: 'however, though', hi: 'हालांकि', ex: 'Jedoch musste er zunächst eine Arbeitserlaubnis beantragen.', exEn: 'However, he initially had to apply for a work permit.', exHi: 'Lekin pehle use work permit ke liye apply karna pada.', vis: { kind: 'grammar', de: 'Jedoch musste er zunächst eine Arbeitserlaubnis beantragen.', hl: 'Jedoch', role: 'focus', cap: 'jedoch = however, though' } },
    { de: 'machen', pos: 'verb', level: 'B2', en: 'to make, do', hi: 'बनाना', ex: 'Das macht die Sache einfacher.', exEn: 'That makes the matter easier.', exHi: 'Isse baat aasaan ho jaati hai.', conj: { praesens: 'macht', praeteritum: 'machte', perfekt: 'hat gemacht' }, vis: { kind: 'grammar', de: 'Das macht die Sache einfacher.', hl: 'macht die Sache einfacher', role: 'focus', cap: 'machen = to make (here: to make easier)' } },
    { de: 'Migrationsdrama', art: 'das', gender: 'n', plural: 'Migrationsdramen', pos: 'noun', level: 'B2', en: 'migration drama', hi: 'प्रवासी नाटक', ex: 'Das Migrationsdrama wird in den Medien oft ausgenutzt.', exEn: 'The migration drama is often exploited in the media.', exHi: 'Media aksar migration ke dukh-dard ko sansani ke liye istemaal karti hai.', vis: { kind: 'grammar', de: 'Das Migrationsdrama wird in den Medien oft ausgenutzt.', hl: 'Migrationsdrama', role: 'focus', cap: 'A dramatic story about migration' } },
    { de: 'Migrationshintergrund', art: 'der', gender: 'm', plural: 'Migrationshintergründe', pos: 'noun', level: 'B2', en: 'migration background', hi: 'प्रवासी पृष्ठभूमि', ex: 'Er musste wegen seines Migrationshintergrunds eine Arbeitserlaubnis beantragen.', exEn: 'He had to apply for a work permit because of his migration background.', exHi: 'Videshi mool ka hone ki wajah se use work permit ke liye apply karna pada.', vis: { kind: 'grammar', de: 'Er musste wegen seines Migrationshintergrunds eine Arbeitserlaubnis beantragen.', hl: 'Migrationshintergrunds', role: 'focus', cap: 'Someone whose family came from another country' } },
    { de: 'mittlerweile', pos: 'adverb', level: 'B2', en: 'meanwhile, by now', hi: 'इस बीच', ex: 'Ist die Diskriminierung mittlerweile zurückgegangen?', exEn: 'Has discrimination declined by now?', exHi: 'Kya ab tak bhedbhaav kam hua hai?', vis: { kind: 'grammar', de: 'Ist die Diskriminierung mittlerweile zurückgegangen?', hl: 'mittlerweile', role: 'focus', cap: 'mittlerweile = meanwhile, by now' } },
    { de: 'sämtlich', pos: 'adjective', level: 'B2', en: 'all, entire', hi: 'सभी', ex: 'Sämtliche Studien sollen eine positive Entwicklung zeigen.', exEn: 'All studies are supposed to show a positive development.', exHi: 'Kehte hain ki saari studies ek positive badlaav dikhaati hain.', vis: { kind: 'grammar', de: 'Sämtliche Studien sollen eine positive Entwicklung zeigen.', hl: 'Sämtliche', role: 'focus', cap: 'sämtlich = all, entire' } },
    { de: 'Seite', art: 'die', gender: 'f', plural: 'Seiten', pos: 'noun', level: 'B2', en: 'page, side', hi: 'पेज, पक्ष', ex: 'Wir sollten das auf unserer Seite einfügen.', exEn: 'We should insert that on our page.', exHi: 'Humein yeh apne page par jodna chahiye.', img: { src: '../public/vocab-img/b810075520826fa40ef6', formats: ['avif', 'webp'], widths: [400, 800], w: 4, h: 3, alt: 'An open book showing a single page turning' } },
    { de: 'stellen', pos: 'verb', level: 'B2', en: 'to put, place, pose, set', hi: 'रखना, पूछना', ex: 'Er stellte eine wichtige Frage.', exEn: 'He posed an important question.', exHi: 'Usne ek zaroori sawaal poochha.', conj: { praesens: 'stellt', praeteritum: 'stellte', perfekt: 'hat gestellt' }, img: { src: '../public/vocab-img/73857278c4facd65a794', formats: ['avif', 'webp'], widths: [400, 800], w: 4, h: 3, alt: 'A person in an audience raising a hand to ask a question.' } },
    { de: 'voraussetzen', pos: 'verb', level: 'B2', en: 'to presuppose, require', hi: 'मान लेना, आवश्यकता होना', ex: 'Die Stelle setzt Auslandserfahrung voraus.', exEn: 'The position requires experience abroad.', exHi: 'Is naukri ke liye videsh ka anubhav zaroori hai.', conj: { praesens: 'setzt voraus', praeteritum: 'setzte voraus', perfekt: 'hat vorausgesetzt' }, vis: { kind: 'grammar', de: 'Die Stelle setzt Auslandserfahrung voraus.', hl: 'setzt Auslandserfahrung voraus', role: 'focus', cap: 'voraussetzen = to require, presuppose' } },
    { de: 'Abstammung', art: 'die', gender: 'f', plural: 'Abstammungen', pos: 'noun', level: 'B2', en: 'descent, origin', hi: 'वंश', ex: 'Seine Abstammung spielt keine Rolle.', exEn: 'His descent doesn\'t matter.', exHi: 'Woh kis khaandaan ya desh se hai, isse koi fark nahi padta.', img: { src: '../public/vocab-img/68f22ec80275a326d212', formats: ['avif', 'webp'], widths: [400, 800], w: 4, h: 3, alt: 'A clay family tree showing several generations of connected frames.' } },
    { de: 'anfügen', pos: 'verb', level: 'B2', en: 'to append, add', hi: 'जोड़ना', ex: 'Wir sollten dem Bericht eine Bekanntmachung anfügen.', exEn: 'We should append an announcement to the report.', exHi: 'Humein report ke saath ek soochna jodni chahiye.', conj: { praesens: 'fügt an', praeteritum: 'fügte an', perfekt: 'hat angefügt' }, img: { src: '../public/vocab-img/5e3e7fe4447bf0496a14', formats: ['avif', 'webp'], widths: [400, 800], w: 4, h: 3, alt: 'hand pinning one more blank note at the end of a row of notes on a cork board' } },
    { de: 'anhören', pos: 'verb', level: 'B2', en: 'to listen to', hi: 'सुनना', ex: 'Ich habe mir seine Geschichte angehört.', exEn: 'I listened to his story.', exHi: 'Maine uski kahaani suni.', conj: { praesens: 'hört an', praeteritum: 'hörte an', perfekt: 'hat angehört' }, img: { src: '../public/vocab-img/6ab38299e43ac23fbdc8', formats: ['avif', 'webp'], widths: [400, 800], w: 4, h: 3, alt: 'person listening attentively to a friend who is telling a story' } },
    { de: 'annehmen', pos: 'verb', level: 'B2', en: 'to assume, suppose; to accept, adopt', hi: 'मान लेना, स्वीकार करना', ex: 'Man kann annehmen, dass es besser wird.', exEn: 'One can assume that it will get better.', exHi: 'Maana ja sakta hai ki haalaat behtar honge.', conj: { praesens: 'nimmt an', praeteritum: 'nahm an', perfekt: 'hat angenommen' }, vis: { kind: 'grammar', de: 'Man kann annehmen, dass es besser wird.', hl: 'annehmen', role: 'focus', cap: 'annehmen = to assume, suppose' } },
    { de: 'Arbeitserlaubnis', art: 'die', gender: 'f', plural: 'Arbeitserlaubnisse', pos: 'noun', level: 'B2', en: 'work permit', hi: 'कार्य अनुमति', ex: 'Er musste eine Arbeitserlaubnis beantragen.', exEn: 'He had to apply for a work permit.', exHi: 'Use work permit ke liye apply karna pada.', img: { src: '../public/vocab-img/cbcb768143546ee1b90d', formats: ['avif', 'webp'], widths: [400, 800], w: 4, h: 3, alt: 'An official permit booklet with a seal beside a miniature briefcase.' } },
    { de: 'atypisch', pos: 'adjective', level: 'B2', en: 'atypical', hi: 'असामान्य', ex: 'Das führt zu einer atypischen Karriere.', exEn: 'That leads to an atypical career.', exHi: 'Isse ek alag tarah ka career banta hai.', img: { src: '../public/vocab-img/683a3860b8395e12776f', formats: ['avif', 'webp'], widths: [400, 800], w: 4, h: 3, alt: 'One atypical colorful stone straying from a straight line' } },
    { de: 'Auffassung', art: 'die', gender: 'f', plural: 'Auffassungen', pos: 'noun', level: 'B2', en: 'view, opinion', hi: 'राय', ex: 'Welche Auffassung vertrittst du dazu?', exEn: 'What view do you hold about that?', exHi: 'Is par tumhaari kya raay hai?', img: { src: '../public/vocab-img/5d52b03c6a1c6e3e0bc0', formats: ['avif', 'webp'], widths: [400, 800], w: 4, h: 3, alt: 'person at a meeting table explaining her opinion with an open-hand gesture while two colleagues listen' } },
    { de: 'auflösen', pos: 'verb', level: 'B2', en: 'to dissolve, resolve', hi: 'भंग करना, सुलझाना', ex: 'Das Missverständnis wurde schnell aufgelöst.', exEn: 'The misunderstanding was quickly resolved.', exHi: 'Galatfehmi jaldi door ho gayi.', conj: { praesens: 'löst auf', praeteritum: 'löste auf', perfekt: 'hat aufgelöst' }, img: { src: '../public/vocab-img/975773f1a86ed11a78f7', formats: ['avif', 'webp'], widths: [400, 800], w: 4, h: 3, alt: 'Two colleagues smiling and shaking hands warmly in relief.' } },
    { de: 'Auslandserfahrung', art: 'die', gender: 'f', plural: 'Auslandserfahrungen', pos: 'noun', level: 'B2', en: 'experience abroad', hi: 'विदेश अनुभव', ex: 'Auslandserfahrung ist heutzutage sehr begehrt.', exEn: 'Experience abroad is very sought-after nowadays.', exHi: 'Aajkal videsh ka anubhav bahut maanga jaata hai.', img: { src: '../public/vocab-img/b251d1f2d610264593d5', formats: ['avif', 'webp'], widths: [400, 800], w: 4, h: 3, alt: 'A young person working at an outdoor desk with travel gear.' } },
    { de: 'ausnutzen', pos: 'verb', level: 'B2', en: 'to exploit, take advantage', hi: 'शोषण करना', ex: 'Das Migrationsdrama wird in den Medien oft ausgenutzt.', exEn: 'The migration drama is often exploited in the media.', exHi: 'Media aksar migration ke dukh-dard ko sansani ke liye istemaal karti hai.', conj: { praesens: 'nutzt aus', praeteritum: 'nutzte aus', perfekt: 'hat ausgenutzt' }, vis: { kind: 'grammar', de: 'Das Thema wird in den Medien oft ausgenutzt.', hl: 'ausgenutzt', role: 'focus', cap: 'ausnutzen = to exploit, take advantage of' } },
    { de: 'auswandern', pos: 'verb', level: 'B2', en: 'to emigrate', hi: 'प्रवास करना', ex: 'Mein Freund ist letztes Jahr ausgewandert.', exEn: 'My friend emigrated last year.', exHi: 'Mera dost pichhle saal videsh mein jaakar bas gaya.', conj: { praesens: 'wandert aus', praeteritum: 'wanderte aus', perfekt: 'ist ausgewandert' }, img: { src: '../public/vocab-img/745ee24383fca6d29250', formats: ['avif', 'webp'], widths: [400, 800], w: 4, h: 3, alt: 'A person carrying suitcases and boarding a ship to emigrate.' } },
    { de: 'bedenken', pos: 'verb', level: 'B2', en: 'to consider, bear in mind', hi: 'ध्यान रखना', ex: 'Man muss bedenken, dass Auslandserfahrung begehrt ist.', exEn: 'One must bear in mind that experience abroad is sought-after.', exHi: 'Dhyaan rakhna chahiye ki videsh ka anubhav bahut maanga jaata hai.', conj: { praesens: 'bedenkt', praeteritum: 'bedachte', perfekt: 'hat bedacht' }, img: { src: '../public/vocab-img/ab491ed75ce011cf68f7', formats: ['avif', 'webp'], widths: [400, 800], w: 4, h: 3, alt: 'A person tapping their temple thoughtfully while considering important factors.' } },
    { de: 'begehrt', pos: 'adjective', level: 'B2', en: 'sought-after, coveted', hi: 'वांछित', ex: 'Auslandserfahrung ist heutzutage sehr begehrt.', exEn: 'Experience abroad is very sought-after nowadays.', exHi: 'Aajkal videsh ka anubhav bahut maanga jaata hai.', img: { src: '../public/vocab-img/c1ec4a4a4d603be42f6f', formats: ['avif', 'webp'], widths: [400, 800], w: 4, h: 3, alt: 'Multiple hands reaching eagerly toward a single prized golden trophy.' } },
    { de: 'Bekanntmachung', art: 'die', gender: 'f', plural: 'Bekanntmachungen', pos: 'noun', level: 'B2', en: 'announcement, notice', hi: 'घोषणा', ex: 'Wir sollten Bekanntmachungen über seinen Erfolg anfügen.', exEn: 'We should append announcements about his success.', exHi: 'Humein uski safalta ke baare mein soochnaayein jodni chahiye.', img: { src: '../public/vocab-img/08359061d63f6ca77f8c', formats: ['avif', 'webp'], widths: [400, 800], w: 4, h: 3, alt: 'public notice board with several blank pinned notices, no writing' } },
    { de: 'bereisen', pos: 'verb', level: 'B2', en: 'to travel through', hi: 'यात्रा करना', ex: 'Er hat schon viele Länder bereist.', exEn: 'He has already traveled through many countries.', exHi: 'Woh pehle hi bahut se deshon ka safar kar chuka hai.', conj: { praesens: 'bereist', praeteritum: 'bereiste', perfekt: 'hat bereist' }, img: { src: '../public/vocab-img/2724fa7ae52d250f24ca', formats: ['avif', 'webp'], widths: [400, 800], w: 4, h: 3, alt: 'traveller with a backpack on a winding road passing several small towns' } },
    { de: 'bereuen', pos: 'verb', level: 'B2', en: 'to regret', hi: 'पछताना', ex: 'Hat er das jemals bereut?', exEn: 'Has he ever regretted that?', exHi: 'Kya use kabhi iska pachhtaava hua?', conj: { praesens: 'bereut', praeteritum: 'bereute', perfekt: 'hat bereut' }, img: { src: '../public/vocab-img/cfbdfa329a8bd87ba321', formats: ['avif', 'webp'], widths: [400, 800], w: 4, h: 3, alt: 'person sitting on a bench with head in hands, full of regret' } },
    { de: 'betreffen', pos: 'verb', level: 'B2', en: 'to concern, affect', hi: 'प्रभावित करना', ex: 'Das betrifft uns alle.', exEn: 'That concerns all of us.', exHi: 'Iska asar hum sab par padta hai.', conj: { praesens: 'betrifft', praeteritum: 'betraf', perfekt: 'hat betroffen' }, vis: { kind: 'grammar', de: 'Das betrifft uns alle.', hl: 'betrifft', role: 'focus', cap: 'betreffen = to concern, affect' } },
    { de: 'Betriebswirtschaft', art: 'die', gender: 'f', plural: '— (Sg.)', pos: 'noun', level: 'B2', en: 'business administration', hi: 'व्यापार प्रबंधन', ex: 'Er wird ein Studium der Betriebswirtschaft abschließen.', exEn: 'He will complete a degree in business administration.', exHi: 'Woh business administration ki padhaai poori karega.', img: { src: '../public/vocab-img/be7a2e9ccdc8aef0b836', formats: ['avif', 'webp'], widths: [400, 800], w: 4, h: 3, alt: 'desk with a laptop showing simple bar charts, a calculator and a folder, no numbers' } },
    { de: 'Diskriminierung', art: 'die', gender: 'f', plural: 'Diskriminierungen', pos: 'noun', level: 'B2', en: 'discrimination', hi: 'भेदभाव', ex: 'Ist die Diskriminierung am Arbeitsmarkt zurückgegangen?', exEn: 'Has discrimination in the labour market declined?', exHi: 'Kya job market mein bhedbhaav kam hua hai?', vis: { kind: 'grammar', de: 'Ist die Diskriminierung am Arbeitsmarkt zurückgegangen?', hl: 'Diskriminierung', role: 'focus', cap: 'die Diskriminierung = discrimination' } },
    { de: 'eingehen', pos: 'verb', level: 'B2', en: 'to enter into, agree to; to respond to, engage with', hi: 'मान लेना, प्रतिक्रिया देना', ex: 'Er ging auf ihre Argumente ein.', exEn: 'He engaged with her arguments.', exHi: 'Usne uske tarkon par dhyaan diya aur jawaab diya.', conj: { praesens: 'geht ein', praeteritum: 'ging ein', perfekt: 'ist eingegangen' }, vis: { kind: 'grammar', de: 'Er ging auf ihre Argumente ein.', hl: 'ging auf ihre Argumente ein', role: 'focus', cap: 'auf etwas eingehen = to respond to, engage with' } },
    { de: 'einig', pos: 'adjective', level: 'B2', en: 'in agreement, united', hi: 'सहमत', ex: 'Ich bin mit ihm einig, dass sich jeder einleben kann.', exEn: 'I agree with him that everyone can settle in.', exHi: 'Main usse sahmat hoon ki har koi naye maahaul mein ghul-mil sakta hai.', img: { src: '../public/vocab-img/878fc329844f37d80a59', formats: ['avif', 'webp'], widths: [400, 800], w: 4, h: 3, alt: 'Show three people with hands stacked together in agreement' } },
    { de: 'einleben', pos: 'verb', level: 'B2', en: 'to settle in', hi: 'बसना', ex: 'Jeder kann sich schnell einleben, wenn er offen bleibt.', exEn: 'Everyone can settle in quickly if they stay open.', exHi: 'Agar insaan khule mann se rahe to woh jaldi naye maahaul mein ghul-mil jaata hai.', conj: { praesens: 'lebt sich ein', praeteritum: 'lebte sich ein', perfekt: 'hat sich eingelebt' }, img: { src: '../public/vocab-img/2c090b5eba7b84bfe7c4', formats: ['avif', 'webp'], widths: [400, 800], w: 4, h: 3, alt: 'person happily unpacking boxes in a new flat, putting a plant on the windowsill' } },
    { de: 'Einrichtung', art: 'die', gender: 'f', plural: 'Einrichtungen', pos: 'noun', level: 'B2', en: 'facility, furnishing, institution', hi: 'सुविधा, संस्थान', ex: 'Die Einrichtung hilft bei der Integration.', exEn: 'The institution helps with integration.', exHi: 'Yeh sanstha integration mein madad karti hai.', vis: { kind: 'grammar', de: 'Die Einrichtung hilft bei der Integration.', hl: 'Einrichtung', role: 'focus', cap: 'die Einrichtung = institution, facility' } }
  ],

  // ---------- Grammar (rule cards → accordion) ----------
  grammar: [
    {
      title: 'Was ist die Satzklammer?',
      body: [ 'German sentences have two verb positions: the LEFT BRACKET (finite verb) and the RIGHT BRACKET (infinitive, Partizip II, prefix, or verb complement). Everything else stays in the middle (Mittelfeld).' ],
      table: {
        head: ['Position', 'Example'],
        rows: [
          ['Linke Klammer (finites Verb)', '<span class="de">Anna hat …</span>'],
          ['Mittelfeld', '<span class="de">… gestern lange Deutsch …</span>'],
          ['Rechte Klammer', '<span class="de">… gelernt.</span>']
        ]
      },
      hinglish: 'German sentences mein do verb positions hoti hain: LEFT BRACKET (finite verb) aur RIGHT BRACKET (infinitive, Partizip II, prefix, ya verb complement).'
    },
    {
      title: 'Das Mittelfeld',
      body: [ 'Everything between the two brackets follows a typical order: time → cause → manner → place → object.' ],
      table: {
        head: ['Order', 'Example'],
        rows: [
          ['Zeit → Kausal → Modal → Lokal → Objekt', '<span class="de">Anna hat gestern wegen der Prüfung mit großer Motivation zu Hause Deutsch gelernt.</span>']
        ]
      },
      hinglish: 'Do brackets ke beech ka sab kuchh ek typical order follow karta hai: time → cause → manner → place → object.'
    },
    {
      title: 'Perfekt',
      body: [ 'Finite verb (haben/sein) = left bracket. Partizip II = right bracket.' ],
      table: {
        head: ['Structure', 'Example'],
        rows: [
          ['haben/sein … Partizip II', '<span class="de">Ich habe den Brief heute geschrieben.</span>']
        ]
      },
      hinglish: 'Finite verb (haben/sein) = left bracket. Partizip II = right bracket.'
    },
    {
      title: 'Modalverben',
      body: [ 'Finite modal verb = left bracket. Infinitive = right bracket.' ],
      table: {
        head: ['Structure', 'Example'],
        rows: [
          ['Modalverb … Infinitiv', '<span class="de">Anna muss morgen lange arbeiten.</span>']
        ]
      },
      hinglish: 'Finite modal verb = left bracket. Infinitive = right bracket.'
    },
    {
      title: 'Trennbare Verben',
      body: [ 'The separable prefix forms the right bracket.' ],
      table: {
        head: ['Structure', 'Example'],
        rows: [
          ['Verb … Präfix', '<span class="de">Anna steht jeden Morgen früh auf.</span>']
        ]
      },
      hinglish: 'Separable prefix right bracket banata hai.'
    },
    {
      title: 'Infinitiv mit zu',
      body: [ 'The zu + Infinitiv group closes the sentence.' ],
      table: {
        head: ['Structure', 'Example'],
        rows: [
          ['… zu + Infinitiv', '<span class="de">Anna versucht jeden Tag Deutsch zu lernen.</span>']
        ]
      },
      hinglish: 'zu + Infinitiv group sentence ko close karta hai.'
    },
    {
      title: 'Passiv',
      body: [ 'werden (or sein for Perfekt) = left bracket. Partizip II (+ worden for Perfekt) = right bracket.' ],
      table: {
        head: ['Structure', 'Example'],
        rows: [
          ['werden … Partizip II', '<span class="de">Das Auto wird morgen repariert.</span>'],
          ['ist … Partizip II worden', '<span class="de">Der Brief ist bereits geschrieben worden.</span>']
        ]
      },
      hinglish: 'werden (ya sein) = left bracket. Partizip II (+ worden) = right bracket.'
    },
    {
      title: 'Mehrere Verbformen',
      body: [ 'B2 sentences often stack multiple verb forms at the very end, in a fixed order.' ],
      table: {
        head: ['Structure', 'Example'],
        rows: [
          ['… Infinitiv + Modalverb', '<span class="de">Anna hat heute lange lernen müssen.</span>'],
          ['… Partizip II + werden', '<span class="de">Der Bericht wird morgen fertiggestellt werden.</span>']
        ]
      },
      hinglish: 'B2 sentences mein aksar multiple verb forms aakhir mein fixed order mein aati hain.'
    },
    {
      title: 'Hauptsatz vs Nebensatz',
      body: [ 'In a main clause, the finite verb is in position 2. In a subordinate clause, ONLY the finite verb moves to the very end — the rest of the bracket stays in place before it.' ],
      table: {
        head: ['Type', 'Example'],
        rows: [
          ['Hauptsatz', '<span class="de">Anna hat heute viel gelernt.</span>'],
          ['Nebensatz', '<span class="de">…, weil Anna heute viel gelernt hat.</span>']
        ]
      },
      hinglish: 'Main clause mein finite verb position 2 mein. Nebensatz mein SIRF finite verb aakhir mein jaata hai.'
    },
    {
      title: 'Typische Fehler (common learner mistakes)',
      body: [ 'These mistakes come from breaking the bracket — leaving the right-bracket element mid-sentence, or moving the wrong verb in a Nebensatz.' ],
      mistakes: [
        { wrong: 'Ich habe gelernt heute.', right: 'Ich habe heute gelernt.', why: 'The Partizip II (gelernt) must stay at the very end — nothing follows it.' },
        { wrong: 'Anna muss arbeitet.', right: 'Anna muss arbeiten.', why: 'A modal verb needs the infinitive (arbeiten), not a conjugated form.' },
        { wrong: 'Wir haben können kommen.', right: 'Wir haben kommen können.', why: 'When two verbs stack at the end, the modal infinitive comes last, after the other infinitive.' },
        { wrong: 'Das Auto wird reparieren.', right: 'Das Auto wird repariert.', why: 'Passive needs Partizip II (repariert), not the infinitive.' },
        { wrong: '..., weil ich habe gearbeitet.', right: '..., weil ich gearbeitet habe.', why: 'In a Nebensatz, only the finite verb (habe) moves to the very end.' }
      ],
      hinglish: 'Yeh galtiyaan bracket todne se hoti hain — right-bracket element ko beech mein chhod dena, ya Nebensatz mein galat verb move karna.'
    },
    {
      title: 'Goethe-Prüfungstipps & Entscheidungshilfe',
      body: [ 'Correctly bracketed long sentences are the hallmark of B2 writing and speaking — examiners notice this immediately.' ],
      note: 'Quick check: what\'s the finite verb? Put it in position 2 (or clause-final in a Nebensatz). What\'s the rest of the verb complex? Put it all at the very end, in the fixed order.',
      hinglish: 'Sahi tarah bracket kiye lambe vaakya B2 writing aur speaking ki pehchaan hain — examiners isse turant notice karte hain.'
    }
  ],

  // ---------- Reading passage (clickable words) ----------
  reading: {
    title: 'Migration und Karriere in Deutschland',
    titleEn: 'Migration and career in Germany',
    tokens: [
      { w: 'Viele', role: 'plain', en: 'many', hi: 'कई', type: 'Adjective · Nom. Pl.' },
      { w: 'Menschen', role: 'plain', en: 'people', hi: 'लोग', type: 'Noun · plural' },
      { w: 'sind', role: 'r-verb', en: 'have (linke Klammer)', hi: 'हैं (बायाँ कोष्ठक)', type: 'Verb · sein (Linke Klammer)' },
      { w: 'wegen', role: 'plain', en: 'because of', hi: 'की वजह से', type: 'Preposition · Genitiv' },
      { w: 'besserer', role: 'plain', en: 'better', hi: 'बेहतर', type: 'Adjective · Genitiv' },
      { w: 'Chancengleichheit', role: 'plain', en: 'equal opportunity', hi: 'समान अवसर', type: 'Noun · fem.', why: 'die Chancengleichheit (this chapter).' },
      { w: 'nach', role: 'plain', en: 'to', hi: 'की तरफ़', type: 'Preposition · Dat.' },
      { w: 'Deutschland', role: 'plain', en: 'Germany (Satzende)', hi: 'जर्मनी (Satzende)', type: 'Name' },
      { w: 'ausgewandert', role: 'r-verb', en: 'emigrated (rechte Klammer)', hi: 'प्रवास किया (दायाँ कोष्ठक)', type: 'Verb · auswandern (Partizip II, Rechte Klammer)' },
      { w: '.', plain: true },
      { w: 'Wegen', role: 'plain', en: 'because of', hi: 'की वजह से', type: 'Preposition · Genitiv' },
      { w: 'ihres', role: 'plain', en: 'their (masc. gen.)', hi: 'अपने', type: 'Possessivartikel · Genitiv' },
      { w: 'Migrationshintergrunds', role: 'plain', en: 'migration background (gen.)', hi: 'प्रवासी पृष्ठभूमि का', type: 'Noun · masc.', why: 'der Migrationshintergrund (this chapter).' },
      { w: 'mussten', role: 'r-verb', en: 'had to (linke Klammer)', hi: 'चाहिए (बायाँ कोष्ठक)', type: 'Verb · Modalverb (Linke Klammer)' },
      { w: 'viele', role: 'plain', en: 'many', hi: 'कई', type: 'Adjective · Nom. Pl.' },
      { w: 'zunächst', role: 'plain', en: 'initially', hi: 'शुरुआत में', type: 'Adverb' },
      { w: 'eine', role: 'plain', en: 'a (fem. acc.)', hi: 'एक', type: 'Article · Akk.' },
      { w: 'Arbeitserlaubnis', role: 'plain', en: 'work permit', hi: 'कार्य अनुमति', type: 'Noun · fem.', why: 'die Arbeitserlaubnis (this chapter).' },
      { w: 'beantragen', role: 'r-verb', en: 'to apply for (rechte Klammer)', hi: 'आवेदन करना (दायाँ कोष्ठक)', type: 'Verb · Infinitiv (Rechte Klammer)' },
      { w: ',', plain: true },
      { w: 'bevor', role: 'r-connector', en: 'before', hi: 'से पहले', type: 'Konjunktion · bevor' },
      { w: 'sie', role: 'plain', en: 'they', hi: 'वे', type: 'Pronoun' },
      { w: 'eine', role: 'plain', en: 'a', hi: 'एक', type: 'Article · Akk.' },
      { w: 'passende', role: 'plain', en: 'suitable', hi: 'उपयुक्त', type: 'Adjective' },
      { w: 'Stelle', role: 'plain', en: 'position', hi: 'पद', type: 'Noun · fem.' },
      { w: 'finden', role: 'r-verb', en: 'find (rechte Klammer)', hi: 'ढूँढना (दायाँ कोष्ठक)', type: 'Verb · Infinitiv (Rechte Klammer)' },
      { w: 'konnten', role: 'r-verb', en: 'could (Satzende)', hi: 'सकते थे (Satzende)', type: 'Verb · Modalverb (Nebensatz, Satzende)', why: 'In a Nebensatz, the finite verb (konnten) moves to the very end.' },
      { w: '.', plain: true },
      { w: 'Sämtliche', role: 'plain', en: 'all, entire', hi: 'सभी', type: 'Adjective · Nom. Pl.', why: 'sämtlich (this chapter).' },
      { w: 'Studien', role: 'plain', en: 'studies', hi: 'अध्ययन', type: 'Noun · plural' },
      { w: 'zeigen', role: 'r-verb', en: 'show (linke Klammer)', hi: 'दिखाते हैं (बायाँ कोष्ठक)', type: 'Verb · zeigen (Linke Klammer)' },
      { w: 'inzwischen', role: 'plain', en: 'by now', hi: 'अब तक', type: 'Adverb' },
      { w: ',', plain: true },
      { w: 'dass', role: 'r-connector', en: 'that', hi: 'कि', type: 'Konjunktion · dass' },
      { w: 'die', role: 'plain', en: 'the (fem.)', hi: 'यह', type: 'Article' },
      { w: 'Diskriminierung', role: 'plain', en: 'discrimination', hi: 'भेदभाव', type: 'Noun · fem.', why: 'die Diskriminierung (this chapter).' },
      { w: 'am', role: 'plain', en: 'in the', hi: 'में', type: 'Contraction · an dem' },
      { w: 'Arbeitsmarkt', role: 'plain', en: 'labour market', hi: 'श्रम बाज़ार', type: 'Noun · masc.' },
      { w: 'spürbar', role: 'plain', en: 'noticeably', hi: 'ध्यान देने योग्य रूप से', type: 'Adverb' },
      { w: 'zurückgegangen', role: 'plain', en: 'declined', hi: 'कम हुआ', type: 'Verb · zurückgehen (Partizip II)' },
      { w: 'ist', role: 'r-verb', en: 'has (Satzende)', hi: 'है (Satzende)', type: 'Verb · sein (Nebensatz, Satzende)', why: 'The finite verb (ist) moves to the very end in the dass-Satz.' },
      { w: '.', plain: true },
      { w: 'Man', role: 'r-subject', en: 'one', hi: 'कोई', type: 'Pronoun · impersonal' },
      { w: 'muss', role: 'r-verb', en: 'must (linke Klammer)', hi: 'चाहिए (बायाँ कोष्ठक)', type: 'Verb · Modalverb (Linke Klammer)' },
      { w: 'jedoch', role: 'r-connector', en: 'however', hi: 'हालांकि', type: 'Adverb', why: 'jedoch (this chapter).' },
      { w: 'bedenken', role: 'r-verb', en: 'bear in mind (rechte Klammer)', hi: 'ध्यान रखना (दायाँ कोष्ठक)', type: 'Verb · Infinitiv (Rechte Klammer)', why: 'bedenken (this chapter).' },
      { w: ',', plain: true },
      { w: 'dass', role: 'r-connector', en: 'that', hi: 'कि', type: 'Konjunktion · dass' },
      { w: 'Auslandserfahrung', role: 'plain', en: 'experience abroad', hi: 'विदेश अनुभव', type: 'Noun · fem.', why: 'die Auslandserfahrung (this chapter).' },
      { w: 'heutzutage', role: 'plain', en: 'nowadays', hi: 'आजकल', type: 'Adverb' },
      { w: 'besonders', role: 'plain', en: 'especially', hi: 'ख़ास तौर पर', type: 'Adverb' },
      { w: 'begehrt', role: 'plain', en: 'sought-after', hi: 'वांछित', type: 'Adjective', why: 'begehrt (this chapter).' },
      { w: 'ist', role: 'plain', en: 'is', hi: 'है', type: 'Verb · sein' },
      { w: 'und', role: 'plain', en: 'and', hi: 'और', type: 'Conjunction' },
      { w: 'viele', role: 'plain', en: 'many', hi: 'कई', type: 'Adjective · Nom. Pl.' },
      { w: 'Unternehmen', role: 'plain', en: 'companies', hi: 'कंपनियाँ', type: 'Noun · plural' },
      { w: 'sie', role: 'plain', en: 'it', hi: 'इसे', type: 'Pronoun · Akk.' },
      { w: 'ausdrücklich', role: 'plain', en: 'explicitly', hi: 'स्पष्ट रूप से', type: 'Adverb' },
      { w: 'voraussetzen', role: 'r-verb', en: 'require (Satzende)', hi: 'आवश्यक मानते हैं (Satzende)', type: 'Verb · voraussetzen (Nebensatz, Satzende)', why: 'voraussetzen = to presuppose/require (this chapter); untrennbar, so it stays whole at Satzende.' },
      { w: '.', plain: true },
      { w: 'Ein', role: 'plain', en: 'an', hi: 'एक', type: 'Article' },
      { w: 'Beispiel', role: 'plain', en: 'example', hi: 'उदाहरण', type: 'Noun · neut.' },
      { w: 'dafür', role: 'plain', en: 'for this', hi: 'इसके लिए', type: 'Pronominaladverb' },
      { w: 'ist', role: 'r-verb', en: 'is (linke Klammer)', hi: 'है (बायाँ कोष्ठक)', type: 'Verb · sein (Linke Klammer)' },
      { w: 'die', role: 'plain', en: 'the (fem.)', hi: 'यह', type: 'Article' },
      { w: 'Softwarefirma', role: 'plain', en: 'software company', hi: 'सॉफ़्टवेयर कंपनी', type: 'Noun · fem.' },
      { w: 'Delta', role: 'plain', en: 'Delta', hi: 'डेल्टा', type: 'Name' },
      { w: 'GmbH', role: 'plain', en: 'GmbH (Ltd.)', hi: 'जीएमबीएच', type: 'Noun' },
      { w: ',', plain: true },
      { w: 'die', role: 'r-connector', en: 'which', hi: 'जो', type: 'Relativpronomen · Nom.' },
      { w: 'sich', role: 'plain', en: 'itself', hi: 'ख़ुद', type: 'Reflexivpronomen' },
      { w: 'mittlerweile', role: 'plain', en: 'meanwhile', hi: 'इस बीच', type: 'Adverb', why: 'mittlerweile (this chapter).' },
      { w: 'eine', role: 'plain', en: 'a', hi: 'एक', type: 'Article · Akk.' },
      { w: 'klare', role: 'plain', en: 'clear', hi: 'स्पष्ट', type: 'Adjective' },
      { w: 'Position', role: 'plain', en: 'position', hi: 'रुख़', type: 'Noun · fem.' },
      { w: 'zur', role: 'plain', en: 'on', hi: 'के प्रति', type: 'Contraction · zu der' },
      { w: 'Chancengleichheit', role: 'plain', en: 'equal opportunity', hi: 'समान अवसर', type: 'Noun · fem.' },
      { w: 'erarbeitet', role: 'r-verb', en: 'worked out (rechte Klammer, Satzende)', hi: 'तैयार की (दायाँ कोष्ठक)', type: 'Verb · Partizip II (Nebensatz, Satzende)' },
      { w: 'hat', role: 'r-verb', en: 'has (Satzende)', hi: 'है (Satzende)', type: 'Verb · haben (Nebensatz, Satzende)', why: 'Relative clause: finite verb (hat) and Partizip II (erarbeitet) both end up at Satzende, in fixed order.' },
      { w: ':', plain: true },
      { w: 'Bei', role: 'plain', en: 'in', hi: 'में', type: 'Preposition · Dat.' },
      { w: 'der', role: 'plain', en: 'the (fem. dat.)', hi: 'यह', type: 'Article · Dat.' },
      { w: 'Einstellung', role: 'plain', en: 'hiring', hi: 'नियुक्ति', type: 'Noun · fem.' },
      { w: 'wird', role: 'r-verb', en: 'is (linke Klammer)', hi: 'किया जाता है (बायाँ कोष्ठक)', type: 'Verb · werden (Passiv, Linke Klammer)' },
      { w: 'der', role: 'plain', en: 'the (masc.)', hi: 'यह', type: 'Article' },
      { w: 'Migrationshintergrund', role: 'plain', en: 'migration background', hi: 'प्रवासी पृष्ठभूमि', type: 'Noun · masc.' },
      { w: 'nicht', role: 'plain', en: 'not', hi: 'नहीं', type: 'Negation' },
      { w: 'mehr', role: 'plain', en: 'anymore', hi: 'अब', type: 'Adverb' },
      { w: 'berücksichtigt', role: 'r-verb', en: 'considered (rechte Klammer)', hi: 'ध्यान में रखा जाता है (दायाँ कोष्ठक)', type: 'Verb · Partizip II (Rechte Klammer)' },
      { w: ',', plain: true },
      { w: 'sondern', role: 'r-connector', en: 'but rather', hi: 'बल्कि', type: 'Konjunktion' },
      { w: 'ausschließlich', role: 'plain', en: 'exclusively', hi: 'विशेष रूप से', type: 'Adverb' },
      { w: 'die', role: 'plain', en: 'the (fem.)', hi: 'यह', type: 'Article' },
      { w: 'fachliche', role: 'plain', en: 'professional', hi: 'व्यावसायिक', type: 'Adjective' },
      { w: 'Qualifikation', role: 'plain', en: 'qualification', hi: 'योग्यता', type: 'Noun · fem.' },
      { w: '.', plain: true },
      { w: 'Diese', role: 'plain', en: 'this', hi: 'यह', type: 'Determiner' },
      { w: 'Entwicklung', role: 'plain', en: 'development', hi: 'विकास', type: 'Noun · fem.' },
      { w: 'betrifft', role: 'r-verb', en: 'affects (linke Klammer)', hi: 'प्रभावित करता है (बायाँ कोष्ठक)', type: 'Verb · betreffen (Linke Klammer)', why: 'betreffen = to concern, affect (this chapter).' },
      { w: 'längst', role: 'plain', en: 'by far', hi: 'बहुत पहले से', type: 'Adverb' },
      { w: 'nicht', role: 'plain', en: 'not', hi: 'नहीं', type: 'Negation' },
      { w: 'nur', role: 'plain', en: 'only', hi: 'केवल', type: 'Adverb' },
      { w: 'große', role: 'plain', en: 'large', hi: 'बड़े', type: 'Adjective' },
      { w: 'Konzerne', role: 'plain', en: 'corporations', hi: 'निगम', type: 'Noun · plural' },
      { w: ',', plain: true },
      { w: 'sondern', role: 'r-connector', en: 'but also', hi: 'बल्कि', type: 'Konjunktion' },
      { w: 'zunehmend', role: 'plain', en: 'increasingly', hi: 'तेज़ी से बढ़ते हुए', type: 'Adverb' },
      { w: 'auch', role: 'plain', en: 'also', hi: 'भी', type: 'Adverb' },
      { w: 'kleinere', role: 'plain', en: 'smaller', hi: 'छोटे', type: 'Adjective' },
      { w: 'Betriebe', role: 'plain', en: 'businesses', hi: 'व्यवसाय', type: 'Noun · plural' },
      { w: ',', plain: true },
      { w: 'die', role: 'r-connector', en: 'that', hi: 'जो', type: 'Relativpronomen · Nom.' },
      { w: 'ihre', role: 'plain', en: 'their', hi: 'अपने', type: 'Possessivartikel' },
      { w: 'Auswahlkriterien', role: 'plain', en: 'selection criteria', hi: 'चयन मानदंड', type: 'Noun · plural' },
      { w: 'bewusst', role: 'plain', en: 'deliberately', hi: 'सोच-समझ कर', type: 'Adverb' },
      { w: 'neutral', role: 'plain', en: 'neutrally', hi: 'तटस्थ रूप से', type: 'Adjective' },
      { w: 'gestalten', role: 'r-verb', en: 'to design (rechte Klammer)', hi: 'डिज़ाइन करना (दायाँ कोष्ठक)', type: 'Verb · Infinitiv (Rechte Klammer)' },
      { w: 'wollen', role: 'r-verb', en: 'want to (Satzende)', hi: 'चाहते हैं (Satzende)', type: 'Verb · Modalverb (Nebensatz, Satzende)', why: 'Relative clause: modal (wollen) closes after the infinitive (gestalten).' },
      { w: '.', plain: true }
    ],
    translation: 'Many people have emigrated to Germany because of better equal opportunity. Because of their migration background, many initially had to apply for a work permit before they could find a suitable position. All studies now show that discrimination in the labour market has noticeably declined. One must however bear in mind that experience abroad is especially sought-after nowadays, and many companies explicitly require it. One example is the software company Delta GmbH, which has meanwhile worked out a clear position on equal opportunity: in hiring, the migration background is no longer considered — only professional qualification is. This development affects by far not only large corporations, but increasingly smaller businesses too, who want to deliberately design their selection criteria to be neutral.'
  },

  // ---------- Listening ----------
  listening: {
    // Speakers reuse the chapter's Story Dialogue pair. New, related situation, natural spoken register.
    dialogue: [
      { id: 'B2_001_L001', speaker: 'Timo', gender: 'male', voice: 'de-DE-Neural2-D', de: 'Franzi, ich hab gehört, dass ihr die neue Richtlinie letzte Woche endlich verabschiedet habt.', en: 'Franzi, I heard you finally passed the new policy last week.' },
      { id: 'B2_001_L002', speaker: 'Franzi', gender: 'female', voice: 'de-DE-Neural2-F', de: 'Ja, nach drei Monaten Diskussion haben wir uns wirklich auf klare Kriterien einigen können.', en: 'Yes, after three months of discussion we really managed to agree on clear criteria.' },
      { id: 'B2_001_L003', speaker: 'Timo', gender: 'male', voice: 'de-DE-Neural2-D', de: 'Und wird sie ab sofort auch bei allen neuen Stellen angewendet?', en: 'And will it be applied to all new positions starting now?' },
      { id: 'B2_001_L004', speaker: 'Franzi', gender: 'female', voice: 'de-DE-Neural2-F', de: 'Genau, jede Ausschreibung muss ab jetzt diese Kriterien enthalten.', en: 'Exactly, every job posting has to include these criteria from now on.' }
    ],
    transcript: 'Franzi, ich hab gehört, dass ihr die neue Richtlinie letzte Woche endlich verabschiedet habt. Ja, nach drei Monaten Diskussion haben wir uns wirklich auf klare Kriterien einigen können. Und wird sie ab sofort auch bei allen neuen Stellen angewendet? Genau, jede Ausschreibung muss ab jetzt diese Kriterien enthalten.',
    translation: 'Franzi, I heard you finally passed the new policy last week. Yes, after three months of discussion we really managed to agree on clear criteria. And will it be applied to all new positions starting now? Exactly, every job posting has to include these criteria from now on.',
    tokens: [
      { w: 'Franzi' },
      { w: ',', plain: true },
      { w: 'ich' },
      { w: 'hab' },
      { w: 'gehört' },
      { w: ',', plain: true },
      { w: 'dass' },
      { w: 'ihr' },
      { w: 'die' },
      { w: 'neue' },
      { w: 'Richtlinie' },
      { w: 'letzte' },
      { w: 'Woche' },
      { w: 'endlich' },
      { w: 'verabschiedet' },
      { w: 'habt' },
      { w: '.', plain: true },
      { w: 'Ja' },
      { w: ',', plain: true },
      { w: 'nach' },
      { w: 'drei' },
      { w: 'Monaten' },
      { w: 'Diskussion' },
      { w: 'haben' },
      { w: 'wir' },
      { w: 'uns' },
      { w: 'wirklich' },
      { w: 'auf' },
      { w: 'klare' },
      { w: 'Kriterien' },
      { w: 'einigen' },
      { w: 'können' },
      { w: '.', plain: true },
      { w: 'Und' },
      { w: 'wird' },
      { w: 'sie' },
      { w: 'ab' },
      { w: 'sofort' },
      { w: 'auch' },
      { w: 'bei' },
      { w: 'allen' },
      { w: 'neuen' },
      { w: 'Stellen' },
      { w: 'angewendet' },
      { w: '?', plain: true },
      { w: 'Genau' },
      { w: ',', plain: true },
      { w: 'jede' },
      { w: 'Ausschreibung' },
      { w: 'muss' },
      { w: 'ab' },
      { w: 'jetzt' },
      { w: 'diese' },
      { w: 'Kriterien' },
      { w: 'enthalten' },
      { w: '.', plain: true }
    ],
    questions: [
      { q: 'Wofür brauchte die Regelung drei Monate?', qEn: 'What did the policy take three months to do?', options: ['scheitern', 'sich auf klare Kriterien einigen', 'verschwinden', 'abgesagt werden'], optionsEn: ['fail', 'agree on clear criteria', 'disappear', 'be cancelled'], answer: 1,
        explain: '"… haben wir uns wirklich auf klare Kriterien einigen können."' },
      { q: 'Was muss von jetzt an jede Stellenanzeige enthalten?', qEn: 'From now on, what must every job posting contain?', options: ['ein Foto', 'diese Kriterien', 'eine Gehaltsangabe', 'nichts Neues'], optionsEn: ['a photo', 'these criteria', 'a salary figure', 'nothing new'], answer: 1,
        explain: '"Jede Ausschreibung muss ab jetzt diese Kriterien enthalten."' }
    ]
  },

  

  // ---------- Speaking prompts (Anna/Rohan role-play only) ----------
  speaking: [
    { task: "Eine Kollegin fragt, wie die neue Richtlinie zustande kam.", taskEn: "A colleague asks how the new guideline came about.", de: "Wir haben uns nach drei Monaten Diskussion auf klare Regeln geeinigt.", en: "After three months of discussion we agreed on clear rules." },
    { task: "Man fragt dich im Gespräch nach deiner Auslandserfahrung.", taskEn: "In the interview you're asked about your experience abroad.", de: "Ich habe während meines Studiums zwei Jahre im Ausland gearbeitet.", en: "During my studies I worked abroad for two years." },
    { task: "Ein Kollege fragt, was Chancengleichheit im Betrieb heißt.", taskEn: "A colleague asks what equal opportunity means in the company.", de: "Wir setzen voraus, dass Bewerber ohne Rücksicht auf ihre Abstammung beurteilt werden.", en: "We take it as given that applicants are judged regardless of their background." },
    { task: "Eine Praktikantin fragt, was sie bei der Arbeitserlaubnis beachten muss.", taskEn: "An intern asks what she must watch out for with the work permit.", de: "Du musst die Arbeitserlaubnis mittlerweile schon vor dem ersten Tag beantragt haben.", en: "You now have to have applied for the work permit before day one." },
    { task: "Deine Chefin fragt, wie du das Projekt weiterführen willst.", taskEn: "Your boss asks how you want to continue the project.", de: "Ich möchte die Aufgabe nach der Auswertung mit dem ganzen Team zu Ende bringen.", en: "After the analysis I'd like to finish the task with the whole team." },
    { task: "Rollenspiel: Ihr berichtet der Leitung über die Diskussion.", taskEn: "Role-play: you report the discussion to management.", de: "Wir haben die Auffassung, dass sämtliche Beteiligten mittlerweile angehört worden sind.", en: "We take the view that all those involved have by now been consulted." }
  ],

  // ---------- Writing prompt ----------
  writing: {
    tasks: [
      {
        id: 'w1',
        kind: 'opinion',
        mode: 'practice',
        prompt: 'Write a short report or opinion text (six to eight sentences) about migration, career, or study abroad — using correct left/right sentence brackets throughout, including at least one Perfekt sentence, one modal verb sentence, one Passiv sentence, and one Nebensatz.',
        situation: {
          en: 'A German university blog asks international students: “Was hat sich für Sie durch das Studium im Ausland verändert?”',
          hi: 'Ek German university blog international students se poochhta hai: “Was hat sich für Sie durch das Studium im Ausland verändert?”'
        },
        promptHi: 'Migration, career ya study abroad par chhoti report ya opinion text (6–8 sentences) — poore text mein sahi left/right sentence bracket, kam se kam ek Perfekt sentence, ek modal verb sentence, ek Passiv sentence aur ek Nebensatz.',
        minWords: 50,
        points: [
          { en: 'A Perfekt sentence (hat … verändert)', hi: 'Ek Perfekt sentence (hat … verändert)' },
          { en: 'A modal sentence (musste … lernen)', hi: 'Ek modal sentence (musste … lernen)' },
          { en: 'A passive sentence (wird … anerkannt)', hi: 'Ek passive sentence (wird … anerkannt)' },
          { en: 'A subordinate clause (…, weil … hat)', hi: 'Ek subordinate clause (…, weil … hat)' },
          { en: 'A clear personal conclusion', hi: 'Saaf personal nateeja' }
        ],
        starters: ['… hat …', '… muss …', '… wird … werden.', '…, weil … hat.'],
        redemittel: [
          {
            label: 'Satzklammer',
            items: [
              {
                de: 'Das Studium hat mein Leben verändert.',
                en: 'Studying has changed my life.',
                hi: 'Padhai ne meri zindagi badal di.'
              },
              {
                de: 'Ich musste schnell selbstständig werden.',
                en: 'I had to become independent quickly.',
                hi: 'Mujhe jaldi apne pairon par khada hona pada.'
              },
              {
                de: 'Mein Abschluss wird in Indien anerkannt.',
                en: 'My degree is recognised in India.',
                hi: 'Meri degree India mein maanya hai.'
              }
            ]
          },
          {
            label: 'Mittelfeld füllen',
            items: [
              {
                de: '… hat mir in den ersten Monaten sehr …',
                en: '… helped me a lot in the first months …',
                hi: '… ne pehle mahinon mein bahut …'
              },
              {
                de: '…, weil ich vorher nie allein gewohnt hatte.',
                en: '…, because I had never lived alone before.',
                hi: '…, kyunki main pehle kabhi akela/akeli nahi raha/rahi tha/thi.'
              }
            ]
          }
        ],
        hints: [
          {
            point: 0,
            steps: [
              {
                en: 'Finite verb in position 2, the rest of the verb at the very end — everything else goes in between.',
                hi: 'Finite verb position 2 par, baaki verb bilkul end mein — beech mein sab kuch.'
              },
              'Das Jahr in … hat mich …',
              'Das Jahr in Aachen hat mich stärker verändert als jede Reise davor.'
            ]
          },
          {
            point: 2,
            steps: [
              {
                en: 'Passive: werden in position 2, Partizip II at the end.',
                hi: 'Passive: werden position 2 par, Partizip II end mein.'
              },
              'Mein Abschluss wird …',
              'Mein Masterabschluss wird zum Glück auch in Indien voll anerkannt.'
            ]
          },
          {
            point: 3,
            steps: [
              {
                en: 'In a weil-clause the whole verb cluster goes to the end: … gewohnt hatte.',
                hi: 'weil-clause mein poora verb cluster end mein: … gewohnt hatte.'
              },
              '…, weil ich vorher …',
              'Am Anfang war das schwer, weil ich vorher nie allein gewohnt hatte.'
            ]
          }
        ],
        checklist: [
          {
            en: 'Every main clause: finite verb second, other verb parts last.',
            hi: 'Har main clause: finite verb doosra, baaki verb parts aakhri.'
          },
          {
            en: 'Perfekt, modal, passive and a subordinate clause all appear.',
            hi: 'Perfekt, modal, passive aur subordinate clause sab hain.'
          },
          {
            en: 'Long middle fields still read clearly.',
            hi: 'Lambe middle field bhi saaf padhne mein aate hain.'
          }
        ],
        models: [
          {
            label: 'Standard',
            lines: [
              {
                de: 'Das Jahr in Aachen hat mich stärker verändert als jede Reise davor.',
                en: 'The year in Aachen changed me more than any trip before.',
                hi: 'Aachen ke saal ne mujhe pehle ki kisi bhi trip se zyada badla.'
              },
              {
                de: 'Am Anfang war es schwer, weil ich vorher nie allein gewohnt hatte.',
                en: 'At the beginning it was hard, because I had never lived alone before.',
                hi: 'Shuru mein mushkil tha, kyunki main pehle kabhi akela nahi raha tha.'
              },
              {
                de: 'Ich musste kochen, Formulare ausfüllen und Termine selbst organisieren.',
                en: 'I had to cook, fill in forms and organise appointments myself.',
                hi: 'Mujhe khud khaana banana, forms bharna aur appointments organise karne pade.'
              },
              {
                de: 'Mit der Zeit bin ich viel selbstständiger geworden.',
                en: 'Over time I became much more independent.',
                hi: 'Waqt ke saath main bahut zyada aatmanirbhar ho gaya.'
              },
              {
                de: 'Auch fachlich habe ich viel gelernt, denn an der Uni wird sehr praxisnah gearbeitet.',
                en: 'I also learned a lot professionally, because work at the university is very practical.',
                hi: 'Professionally bhi bahut seekha, kyunki university mein kaam bahut practical tareeke se hota hai.'
              },
              {
                de: 'Mein Masterabschluss wird zum Glück auch in Indien anerkannt.',
                en: 'Luckily my master’s degree is also recognised in India.',
                hi: 'Shukr hai meri master’s degree India mein bhi maanya hai.'
              },
              {
                de: 'Ich kann jedem empfehlen, wenigstens ein Semester im Ausland zu verbringen.',
                en: 'I can recommend everyone to spend at least one semester abroad.',
                hi: 'Main sabko kam se kam ek semester videsh mein bitaane ki salah deta hoon.'
              }
            ],
            notes: [
              {
                en: 'Every main clause keeps the bracket: finite verb in position 2, the rest at the end — Perfekt (hat … verändert), modal (musste … organisieren), passive (wird … gearbeitet, wird … anerkannt).',
                hi: 'Har main clause bracket rakhta hai: finite verb position 2 par, baaki aakhir mein — Perfekt (hat … verändert), modal (musste … organisieren), passive (wird … gearbeitet, wird … anerkannt).'
              },
              {
                en: 'The weil-clause sends the whole verb group to the end (gewohnt hatte); the final zu-infinitive (zu verbringen) closes the text with a clear recommendation.',
                hi: 'weil-clause poora verb group aakhir mein bhejta hai (gewohnt hatte); aakhri zu-infinitive (zu verbringen) text ko saaf salaah ke saath band karta hai.'
              }
            ]
          },
          {
            label: 'Advanced',
            lines: [
              {
                de: 'Was mich das Jahr in Aachen gelehrt hat, hätte mir kein Lehrbuch beibringen können.',
                en: 'What the year in Aachen taught me, no textbook could have taught me.',
                hi: 'Aachen ke saal ne mujhe jo sikhaaya, woh koi textbook nahi sikha sakti thi.'
              },
              {
                de: 'Da ich vorher nie allein gewohnt hatte, musste ich in den ersten Wochen alles – vom Kochen bis zur Anmeldung beim Bürgeramt – selbst herausfinden.',
                en: 'As I had never lived alone before, in the first weeks I had to figure out everything myself — from cooking to registering at the citizens’ office.',
                hi: 'Kyunki main pehle kabhi akela nahi raha tha, pehle hafton mein mujhe sab kuch — khaana banane se lekar Bürgeramt mein registration tak — khud samajhna pada.'
              },
              {
                de: 'Gerade diese kleinen Hürden haben mich aber selbstständiger gemacht.',
                en: 'But it was precisely these small hurdles that made me more independent.',
                hi: 'Lekin inhi chhoti rukaawaton ne mujhe zyada aatmanirbhar banaaya.'
              },
              {
                de: 'An der Uni wird zudem sehr praxisnah gearbeitet, sodass ich schon im zweiten Semester an einem echten Industrieprojekt mitarbeiten durfte.',
                en: 'At the university, work is also very practical, so that in my second semester I was already allowed to work on a real industry project.',
                hi: 'University mein kaam bahut practical hota hai, isliye doosre semester mein hi mujhe ek asli industry project par kaam karne ka mauka mila.'
              },
              {
                de: 'Dass mein Abschluss inzwischen auch in Indien anerkannt wird, erleichtert mir die Rückkehr.',
                en: 'That my degree is now also recognised in India makes my return easier.',
                hi: 'Ki meri degree ab India mein bhi maanya hai, isse wapas lautna aasaan hota hai.'
              },
              {
                de: 'Ein Auslandssemester sollte deshalb nicht als Luxus, sondern als Teil der Ausbildung gesehen werden.',
                en: 'A semester abroad should therefore be seen not as a luxury but as part of one’s education.',
                hi: 'Isliye videsh mein semester ko luxury nahi, balki padhai ka hissa maana jaana chahiye.'
              }
            ],
            notes: [],
            why: {
              en: 'It packs the same story into tighter brackets. Line 1 puts a whole clause in position 1 (Was …, hätte …) and closes with a three-part cluster (hätte … beibringen können). The dash inserts detail into the middle field without breaking the bracket, sodass links cause and result, and the final line combines a modal with a passive (sollte … gesehen werden) plus nicht … sondern. Same content, more control.',
              hi: 'Yeh wahi kahani kase hue brackets mein kehta hai. Line 1 position 1 mein poora clause rakhti hai (Was …, hätte …) aur teen hisson wale cluster se band hoti hai (hätte … beibringen können). Dash middle field mein detail daalta hai bina bracket tode, sodass kaaran aur nateeja jodta hai, aur aakhri line modal + passive (sollte … gesehen werden) aur nicht … sondern milaati hai. Wahi content, zyada control.'
            }
          }
        ],
        placeholder: 'Mein Freund hat letztes Jahr wegen der Chancengleichheit ausgewandert …',
        review: {
          status: 'human-reviewed',
          note: 'Drafted by Claude, then checked and approved by a fluent human German reviewer on 2026-12-04.'
        }
      }
    ]
  },

  // ---------- Exercises (4 types + transformations, per spec) ----------
  exercises: {
    mcq: {
      q: 'Complete: <i>Anna ___ gestern lange Deutsch gelernt.</i> (identify the left bracket)',
      options: ['hat', 'gelernt', 'lange'],
      answer: 0,
      explain: 'The finite verb <i>hat</i> forms the left bracket, in position 2.'
    },
    gap: {
      sentence: ['Anna muss morgen lange ', '.'],
      gaps: [ { answer: 'arbeiten', accepts: ['arbeiten'] } ],
      explain: 'With a modal verb, the infinitive closes the sentence (right bracket).'
    },
    match: {
      q: 'Match each sentence type to its right-bracket element.',
      pairs: [
        { noun: 'Perfekt', art: 'Partizip II' },
        { noun: 'Modalverb', art: 'Infinitiv' },
        { noun: 'Trennbares Verb', art: 'Präfix' },
        { noun: 'Passiv', art: 'Partizip II (+ werden)' }
      ]
    },
    builder: {
      target: 'Build: <i>Anna stands up early every morning.</i>',
      bank: ['Anna', 'steht', 'jeden', 'Morgen', 'früh', 'auf', '.'],
      answer: ['Anna', 'steht', 'jeden', 'Morgen', 'früh', 'auf', '.'],
      roles: { 'steht': 'r-verb', 'auf': 'r-verb' }
    },
    errorCorrection: {
      title: 'Error correction',
      wrong: 'Ich habe gelernt heute.',
      right: 'Ich habe heute gelernt.',
      explain: 'The Partizip II (gelernt) must stay at the very end — nothing follows it.'
    }
  },

  // ---------- Quiz (5 questions) ----------
  quiz: [
    { q: 'Complete: <i>Das Auto wird morgen ___.</i>', options: ['reparieren', 'repariert', 'reparierte'], answer: 1,
      explain: 'Passiv needs Partizip II (repariert) as the right bracket.' },
    { q: 'Complete: <i>Wir haben das Problem nicht lösen ___.</i>', options: ['können', 'gekonnt', 'kann'], answer: 0,
      explain: 'When two verbs stack, the modal infinitive (können) comes last.' },
    { q: 'Which sentence has correct word order?', options: ['..., weil ich gearbeitet habe.', '..., weil ich habe gearbeitet.', '..., weil habe ich gearbeitet.'], answer: 0,
      explain: 'In a Nebensatz, only the finite verb (habe) moves to the very end.' },
    { q: 'Complete: <i>Anna versucht jeden Tag Deutsch ___.</i>', options: ['lernen', 'zu lernen', 'gelernt'], answer: 1,
      explain: 'Infinitiv mit zu closes the sentence as the right bracket.' },
    { q: 'Which sentence contains an error?', options: ['Anna muss morgen arbeiten.', 'Anna muss arbeitet.', 'Der Zug kommt pünktlich an.'], answer: 1,
      explain: 'A modal verb needs the infinitive (arbeiten), not a conjugated form (arbeitet).' }
  ],

  // ---------- Summary takeaways ----------
  takeaways: [
    { c: 'r-verb', html: 'The finite verb opens the sentence (left bracket, position 2 in main clauses); everything else — infinitive, Partizip II, prefix, or verb complement — closes it (right bracket, at the very end).' },
    { c: 'r-verb', html: 'The Mittelfeld between the two brackets follows a typical order: time → cause → manner → place → object.' },
    { c: 'r-verb', html: 'In a Nebensatz, only the finite verb moves — it joins the rest of the bracket at the very end, in a fixed sequence.' }
  ],
  revisionTips: [
    'Before writing any sentence, identify the finite verb first — it always goes in the left bracket.',
    'Then identify everything that belongs in the right bracket — infinitive, participle, prefix, or complement — and place it at the very end.',
    'Practise building longer and longer sentences one piece at a time, checking the bracket stays intact at each step.'
  ]
};

window.CHAPTER = CHAPTER;
