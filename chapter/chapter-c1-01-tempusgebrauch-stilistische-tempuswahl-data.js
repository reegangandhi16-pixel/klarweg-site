/* ============================================================
   KLARWEG CHAPTER DATA — C1 · Chapter 1
   "Tempusgebrauch & Stilistische Tempuswahl" — advanced,
   stylistic tense choice (Präsens/Historic Present, Präteritum
   vs Perfekt, Plusquamperfekt, Futur I/II) across journalism,
   academic writing and literature. NOT basic tense formation.
   Dialogue: Meret and Timo ONLY.
============================================================ */
const CHAPTER = {
  id: 'c1-01-tempusgebrauch-stilistische-tempuswahl',
  phase: 'C1 · Präzise Satzarchitektur',
  number: 1,
  title: 'Tempusgebrauch & Stilistische Tempuswahl',
  titleEn: 'Advanced tense usage & stylistic choice',
  description: 'B2 asks: which tense is correct? C1 asks: which tense sounds best. Master why native writers deliberately switch tenses for effect.',
  xp: 250,
  time: 95,
  difficulty: 'Advanced',
  nextChapter: { number: 2, title: 'Raum & Zeit präzise ausdrücken', titleEn: 'Expressing space & time precisely' , href: 'chapter-c1-02-raum-und-zeit-praezise-ausdruecken.html' },

  prevChapter: { number: 69, title: 'Goethe-Zertifikat B2 Final', titleEn: 'Goethe-Zertifikat B2 — Final Examination', href: 'chapter-b2-69-goethe-zertifikat-b2-final.html' },
  heroAnimationPath: null,

  story: {
    eyebrow: 'Story-based learning',
    headline: 'Correct German. <em>Natural</em> German. <em>Elegant</em> German.',
    intro: 'Preparing a university research presentation, Meret uses the historical present for her opening scene to create tension, and Timo wonders if the tense-shifting mid-article will confuse readers — discovering why native writers deliberately switch tenses for effect.',
    outcomes: [
      'Every word in every line is clickable',
      'Native-speed audio with adjustable playback',
      'See Präsens, Präteritum, Perfekt, Plusquamperfekt, Futur I and Futur II chosen for effect, not just correctness'
    ],
    scene: 'Vorbereitung einer Forschungspräsentation',
    femaleSpeakers: ['Meret'],
    dialogue: [
      { speaker: 'Meret', tokens: [
        { w: 'Ich', role: 'r-subject', en: 'I', hi: 'मैं', pron: 'ikh', type: 'Pronoun · subject' },
        { w: 'habe', role: 'r-verb', en: 'have', hi: 'इस्तेमाल किया है', pron: 'HAH-buh', type: 'Verb · haben' },
        { w: 'das', role: 'r-akkusativ', en: 'the (neut.)', hi: 'यह', pron: 'das', type: 'Article · neut. acc.' },
        { w: 'historische', role: 'r-akkusativ', en: 'historical', hi: 'ऐतिहासिक', pron: 'his-TO-ri-shuh', type: 'Adjective' },
        { w: 'Präsens', role: 'r-akkusativ', en: 'present tense', hi: 'वर्तमान काल', pron: 'PRAY-zens', type: 'Noun · neut.', why: 'das historische Präsens = using present tense for past events, for dramatic effect (this chapter).', ex: 'Das historische Präsens macht die Szene lebendig.', exEn: 'The historical present makes the scene vivid.' },
        { w: 'für', role: 'r-preposition', en: 'for', hi: 'के लिए', pron: 'für', type: 'Preposition' },
        { w: 'die', role: 'r-akkusativ', en: 'the (fem.)', hi: 'यह', pron: 'dee', type: 'Article · fem. acc.' },
        { w: 'Eröffnungsszene', role: 'r-akkusativ', en: 'opening scene', hi: 'शुरुआती दृश्य', pron: 'er-ÖF-nungs-tsay-nuh', type: 'Noun · fem.', why: 'die Eröffnungsszene (this chapter).', ex: 'die Eröffnungsszene' },
        { w: 'genutzt', role: 'r-verb', en: 'used', hi: 'इस्तेमाल किया', pron: 'ge-NUTST', type: 'Partizip II · Satzende' },
        { w: '.', plain: true }
      ], en: 'I have used the historical present for the opening scene.', hi: 'Maine shuruaati drishya ke liye aitihasik vartamaan kaal ka istemaal kiya hai.' },
      { speaker: 'Timo', side: 'right', tokens: [
        { w: 'Das', role: 'r-subject', en: 'that', hi: 'यह', pron: 'das', type: 'Pronoun · subject' },
        { w: 'ist', role: 'r-verb', en: 'is', hi: 'है', pron: 'ist', type: 'Verb · sein' },
        { w: 'eine', role: 'r-akkusativ', en: 'a (fem.)', hi: 'एक', pron: 'EYE-nuh', type: 'Article · fem. acc.' },
        { w: 'kluge', role: 'r-akkusativ', en: 'clever', hi: 'समझदार', pron: 'KLOO-guh', type: 'Adjective' },
        { w: 'Tempuswahl', role: 'r-akkusativ', en: 'tense choice', hi: 'काल चयन', pron: 'TEM-pus-vahl', type: 'Noun · fem.', why: 'die Tempuswahl (this chapter).', ex: 'eine kluge Tempuswahl' },
        { w: ',', plain: true },
        { w: 'da', role: 'r-conjunction', en: 'since', hi: 'चूंकि', pron: 'dah', type: 'Conjunction · da' },
        { w: 'es', role: 'r-subject', en: 'it', hi: 'यह', pron: 'es', type: 'Pronoun · subject' },
        { w: 'Spannung', role: 'r-akkusativ', en: 'tension', hi: 'तनाव', pron: 'SHPA-nung', type: 'Noun · fem.' },
        { w: 'erzeugt', role: 'r-verb', en: 'creates', hi: 'पैदा करता है', pron: 'er-TSOYKT', type: 'Verb · erzeugen (Satzende)' },
        { w: '.', plain: true }
      ], en: 'That is a clever tense choice, since it creates tension.', hi: 'Yeh ek samajhdaar kaal chayan hai, kyunki yeh tanaav paida karta hai.' },
      { speaker: 'Meret', tokens: [
        { w: 'Danach', role: 'r-adverb', en: 'after that', hi: 'उसके बाद', pron: 'da-NAHKH', type: 'Adverb' },
        { w: 'wechsle', role: 'r-verb', en: 'I switch', hi: 'बदलती हूँ', pron: 'VEK-sluh', type: 'Verb · wechseln (ich)' },
        { w: 'ich', role: 'r-subject', en: 'I', hi: 'मैं', pron: 'ikh', type: 'Pronoun · subject' },
        { w: 'zur', role: 'r-preposition', en: 'to the', hi: 'की ओर', pron: 'tsoor', type: 'Preposition + place' },
        { w: 'Zeitschichtung', role: 'r-dativ', en: 'layering of time (dat.)', hi: 'समय की परत', pron: 'TSYTE-shikh-tung', type: 'Noun · fem. dat.', why: 'die Zeitschichtung = the layering of tenses in narration, contrasting past and present layers (this chapter).', ex: 'die Zeitschichtung im Text' },
        { w: 'im', role: 'r-preposition', en: 'in the', hi: 'में', pron: 'im', type: 'Preposition + place' },
        { w: 'mittleren', role: 'r-dativ', en: 'middle', hi: 'बीच के', pron: 'MIT-le-ren', type: 'Adjective · dative' },
        { w: 'Absatz', role: 'r-dativ', en: 'paragraph (dat.)', hi: 'अनुच्छेद में', pron: 'AP-zats', type: 'Noun · masc. dat.' },
        { w: '.', plain: true }
      ], en: 'After that I switch to the layering of time in the middle paragraph.', hi: 'Uske baad main beech ke anuchhed mein samay ki parat ki or badalti hoon.' },
      { speaker: 'Timo', side: 'right', tokens: [
        { w: 'Ist', role: 'r-verb', en: 'is', hi: 'है', pron: 'ist', type: 'Verb · sein' },
        { w: 'das', role: 'r-subject', en: 'that', hi: 'यह', pron: 'das', type: 'Pronoun · subject' },
        { w: 'nicht', role: 'r-negation', en: 'not', hi: 'नहीं', pron: 'nikht', type: 'Negation' },
        { w: 'verwirrend', role: 'r-akkusativ', en: 'confusing', hi: 'उलझन भरा', pron: 'fer-VIR-rent', type: 'Adjective', why: 'verwirrend = confusing (this chapter).', ex: 'Das ist verwirrend.', exEn: 'That is confusing.' },
        { w: 'für', role: 'r-preposition', en: 'for', hi: 'के लिए', pron: 'für', type: 'Preposition' },
        { w: 'die', role: 'r-akkusativ', en: 'the (pl.)', hi: 'ये', pron: 'dee', type: 'Article · plural acc.' },
        { w: 'Leser', role: 'r-akkusativ', en: 'readers', hi: 'पाठक', pron: 'LAY-zer', type: 'Noun · plural' },
        { w: '?', plain: true }
      ], en: 'Is that not confusing for the readers?', hi: 'Kya yeh paathakon ke liye ulajhan bhara nahi hai?' },
      { speaker: 'Meret', tokens: [
        { w: 'Meine', role: 'r-subject', en: 'my (fem.)', hi: 'मेरी', pron: 'MY-nuh', type: 'Possessive' },
        { w: 'Vermutung', role: 'r-subject', en: 'assumption', hi: 'अनुमान', pron: 'fer-MOO-tung', type: 'Noun · fem.', why: 'die Vermutung (this chapter).', ex: 'meine Vermutung' },
        { w: 'ist', role: 'r-verb', en: 'is', hi: 'है', pron: 'ist', type: 'Verb · sein' },
        { w: ',', plain: true },
        { w: 'dass', role: 'r-conjunction', en: 'that', hi: 'कि', pron: 'das', type: 'Conjunction · dass' },
        { w: 'die', role: 'r-subject', en: 'the (pl.)', hi: 'ये', pron: 'dee', type: 'Article · plural' },
        { w: 'Leser', role: 'r-subject', en: 'readers', hi: 'पाठक', pron: 'LAY-zer', type: 'Noun · plural' },
        { w: 'den', role: 'r-akkusativ', en: 'the (masc.)', hi: 'यह', pron: 'dayn', type: 'Article · masc. acc.' },
        { w: 'Wechsel', role: 'r-akkusativ', en: 'change', hi: 'बदलाव', pron: 'VEK-sel', type: 'Noun · masc.' },
        { w: 'klar', role: 'r-akkusativ', en: 'clearly', hi: 'साफ़', pron: 'klahr', type: 'Adjective' },
        { w: 'erkennen', role: 'r-verb', en: 'recognize', hi: 'पहचान लेंगे', pron: 'er-KE-nen', type: 'Verb · infinitive (Satzende)' },
        { w: '.', plain: true }
      ], en: 'My assumption is that the readers will clearly recognize the change.', hi: 'Mera anumaan hai ki paathak badlaav ko saaf pehchaan lenge.' },
      { speaker: 'Timo', side: 'right', tokens: [
        { w: 'Meine', role: 'r-subject', en: 'my (fem.)', hi: 'मेरी', pron: 'MY-nuh', type: 'Possessive' },
        { w: 'Schlussfolgerung', role: 'r-subject', en: 'conclusion', hi: 'निष्कर्ष', pron: 'SHLUS-fol-ge-rung', type: 'Noun · fem.', why: 'die Schlussfolgerung (this chapter).', ex: 'meine Schlussfolgerung' },
        { w: 'ist', role: 'r-verb', en: 'is', hi: 'है', pron: 'ist', type: 'Verb · sein' },
        { w: ',', plain: true },
        { w: 'dass', role: 'r-conjunction', en: 'that', hi: 'कि', pron: 'das', type: 'Conjunction · dass' },
        { w: 'der', role: 'r-subject', en: 'the (masc.)', hi: 'यह', pron: 'dair', type: 'Article · masc.' },
        { w: 'Artikel', role: 'r-subject', en: 'article', hi: 'लेख', pron: 'ar-TI-kel', type: 'Noun · masc.' },
        { w: 'insgesamt', role: 'r-adverb', en: 'overall', hi: 'कुल मिलाकर', pron: 'ins-guh-ZAMT', type: 'Adverb' },
        { w: 'gelungen', role: 'r-akkusativ', en: 'successful', hi: 'सफल', pron: 'ge-LUN-gen', type: 'Adjective', why: 'gelungen = successful (this chapter).', ex: 'Der Artikel ist gelungen.', exEn: 'The article is successful.' },
        { w: 'ist', role: 'r-verb', en: 'is', hi: 'है', pron: 'ist', type: 'Verb · sein (Satzende)' },
        { w: '.', plain: true }
      ], en: 'My conclusion is that the article is overall successful.', hi: 'Mera nishkarsh hai ki lekh kul milakar safal hai.' },
      { speaker: 'Meret', tokens: [
        { w: 'Danke', role: 'r-subject', en: 'thanks', hi: 'धन्यवाद', pron: 'DAN-kuh', type: 'Interjection' },
        { w: '!', plain: true },
        { w: 'Deine', role: 'r-subject', en: 'your (fem.)', hi: 'तुम्हारी', pron: 'DY-nuh', type: 'Possessive' },
        { w: 'Rückmeldung', role: 'r-subject', en: 'feedback', hi: 'प्रतिक्रिया', pron: 'RÜK-mel-dung', type: 'Noun · fem.', why: 'die Rückmeldung (this chapter).', ex: 'deine Rückmeldung' },
        { w: 'hilft', role: 'r-verb', en: 'helps', hi: 'मदद करती है', pron: 'hilft', type: 'Verb · helfen' },
        { w: 'mir', role: 'r-dativ', en: 'me', hi: 'मुझे', pron: 'meer', type: 'Pronoun · dative' },
        { w: 'sehr', role: 'r-adverb', en: 'very', hi: 'बहुत', pron: 'zair', type: 'Adverb' },
        { w: '.', plain: true }
      ], en: 'Thanks! Your feedback helps me very much.', hi: 'Dhanyavaad! Tumhaari pratikriya mujhe bahut madad karti hai.' }
    ]
  },

  overviewIntro: {
    eyebrow: 'The one idea',
    html: 'B2 asks: <b>"Which tense is correct?"</b> C1 asks: <b>"Which tense sounds best?"</b> Native-like writing depends on <span class="de r-praesens">stilistische Tempuswahl</span> — deliberate, purposeful tense choice.'
  },

  writingTutorPrompt:
    'You are a warm, encouraging German (C1) tutor for a Hindi/English-speaking learner. ' +
    'The lesson is TEMPUSGEBRAUCH & STILISTISCHE TEMPUSWAHL at C1 level — advanced, STYLISTIC tense choice, not basic tense formation. Students already master all forms from B2; this chapter is about WHY native writers deliberately pick one tense over another correct alternative. Covered: Präsens beyond the present (historic present, scientific writing, instructions, universal truths, newspaper headlines); Präteritum vs Perfekt (literary/written narration vs spoken/conversational narration); Plusquamperfekt (background information, earlier events, narrative layering); Futur I (assumptions, predictions, academic forecasts, formal announcements — not just literal future); Futur II (completed future events, assumptions about the past, academic interpretation, journalistic speculation, e.g. "werden...ausgewertet haben"); narrative tense switching (present → past → background → commentary → return to narrative); tense choice in academic writing, journalism, and literature. ' +
    'Do NOT expect or require basic tense formation, conjugation tables, or elementary grammar explanations — this chapter assumes those are mastered; do not flag their absence. The most important things to catch: using Perfekt throughout an academic paper (should be Präsens/Präteritum), switching tenses randomly without narrative purpose, using Historic Present in inappropriate contexts, mixing narration levels confusingly, incorrect timeline/background management. The learner wrote the text below.\n\n' +
    'TEXT:\n"""{{TEXT}}"""\n\n' +
    'ACCURACY RULES — follow these exactly; never contradict them:\n' +
    '- Flag tense choices that are grammatically correct but stylistically inappropriate for the register (e.g. Perfekt throughout a formal academic report where Präsens/Präteritum is expected).\n' +
    '- Flag random or unmotivated tense switching that confuses the narrative timeline.\n' +
    '- Check Futur II formation (werden + Partizip II + haben/sein) when used for past speculation.\n' +
    '- If unsure whether something is an error, do not flag it. Never invent a correction.\n\n' +
    'Give concise feedback as compact HTML (no markdown, no <html>/<body>, no code fences). Use exactly these parts:\n' +
    '1) <p><b>Overall:</b> one short encouraging sentence.</p>\n' +
    '2) <p><b>Corrections:</b></p> then a <ul> with one <li> per genuine issue. For each: show the wrong fragment in <span class="strike de"> … </span>, then "→", then the fix in <span class="de"> … </span>, then a short plain-English why. If there are no errors, write a single <li>No errors — well done.</li>\n' +
    '3) <p><b>Stylistic tense check:</b> one sentence on whether the learner\'s tense choices matched the register (academic, literary, journalistic, or conversational) they intended.</p>\n' +
    'Keep it under 130 words. Be specific, kind, and precise. Do not invent text the learner did not write.',

  quizRecommendation: {
    high: 'Excellent — you choose tenses for effect, not just correctness. Ready for space & time expressions next.',
    mid: 'Good. Re-read the Register Comparison table once, then continue.',
    low: 'Worth another pass through the Grammar section — remember: B2 asks what\'s correct, C1 asks what sounds best.'
  },

  parserSentence: [
    { w: 'Das', role: 'r-plusquam' }, { w: 'Ereignis', role: 'plain' }, { w: 'war', role: 'r-plusquam' }, { w: 'bereits', role: 'plain' }, { w: 'geschehen', role: 'r-plusquam' }
  ],

  sections: [
    { id: 'overview',   label: 'Overview',   tag: 'core',     auto: true,
      objective: 'See the one idea: C1 tense mastery is about stylistic choice, not just correctness.' },
    { id: 'story',      label: 'Story',      tag: 'core',     auto: true,
      objective: 'Meret and Timo move between newspaper, novel and academic tense conventions while preparing a presentation.' },
    { id: 'vocabulary', label: 'Vocabulary', tag: 'core',
      objective: 'Learn the chapter\'s key words — full popups with two examples, register, and Hindi.' },
    { id: 'grammar',    label: 'Grammar',    tag: 'core',
      objective: 'Master stylistic tense selection across Präsens, Präteritum, Perfekt, Plusquamperfekt, Futur I and Futur II.' },
    { id: 'reading',    label: 'Reading',    tag: 'core',
      objective: 'Read a newspaper feature article and a literary excerpt, identifying tense shifts and their narrative effect.' },
    { id: 'listening',  label: 'Listening',  tag: 'practice',
      objective: 'Identify tense usage and stylistic purpose in a university lecture and a radio documentary.' },
    { id: 'speaking',   label: 'Speaking',   tag: 'practice',
      objective: 'Retell events, give academic presentations, and interpret deliberate tense choices.' },
    { id: 'writing',    label: 'Writing',    tag: 'practice',
      objective: 'Rewrite a B2-level text with C1 stylistic tense variation, and write an analytical article.' },
    { id: 'exercises',  label: 'Exercises',  tag: 'practice',
      objective: 'Drill stylistic tense selection, timeline reconstruction, and narrative rewriting.' },
    { id: 'quiz',       label: 'Quiz',       tag: 'assess',
      objective: 'Five questions. Pass to bank the full 250 XP.' },
    { id: 'summary',    label: 'Summary',    tag: 'assess',   auto: true,
      objective: 'Review what you completed and what comes next.' },
    { id: 'resources',  label: 'Study Resources', tag: 'assess', auto: true,
      objective: 'Download chapter resources for revision and offline study.' }
  ],

  resources: [
    { icon: '📚', title: 'Vocabulary PDF',
      desc: 'All 15 chapter words with translations and examples.',
      pdfUrl: '/pdfs/vocabulary.pdf', size: '8 pages', kind: 'Vocabulary' },
    { icon: '📝', title: 'Homework PDF',
      desc: 'Stylistic tense-selection drills, timeline reconstruction, and a full analytical article writing task.',
      pdfUrl: '/pdfs/homework.pdf', size: '12 pages', kind: 'Practice' },
    { icon: '📖', title: 'Grammar Rules PDF',
      desc: 'The full Master Tense Table, Register Comparison, and Narrative Timeline diagrams.',
      pdfUrl: '/pdfs/grammar.pdf', size: '11 pages', kind: 'Grammar' }
  ],

  outcomes: [
    { de: 'Das Interview beginnt im Präsens, obwohl es gestern stattfand.', text: 'Recognize and use historic present for vivid narration' },
    { de: 'Der Roman wird konsequent im Präteritum erzählt.', text: 'Choose Präteritum for literary narration, Perfekt for spoken narration' },
    { de: 'Das Ereignis war bereits vor der Studie geschehen.', text: 'Use Plusquamperfekt to layer background information' },
    { de: 'Die Forscher werden die Daten schon ausgewertet haben.', text: 'Use Futur II to speculate about a completed past action' },
    { de: 'Wir sollten Vermutungen im Futur I formulieren.', text: 'Choose Futur I for academic forecasts and predictions' }
  ],

  vocab: [
    { de: 'das historische Präsens', ipa: '[hɪsˈtoːʁɪʃə ˈpʁɛːzɛns]', en: 'historic present', hi: 'aitihaasik vartamaan kaal', pos: 'Noun · neut.', register: 'C1 · literary/journalistic',
      note: 'Using present tense to narrate a past event for vividness and immediacy.',
      ex: 'Der Roman beginnt im historischen Präsens, um Spannung zu erzeugen.', exEn: 'The novel begins in the historic present to create suspense.', exHi: 'Romaanch paida karne ke liye novel historic present mein shuru hota hai.',
      ex2: 'Journalisten nutzen oft das historische Präsens in Schlagzeilen.', ex2En: 'Journalists often use the historic present in headlines.', ex2Hi: 'Patrakaar aksar sheershakon (headlines) mein aitihaasik vartamaan ka istemaal karte hain.',
      collocations: ['im historischen Präsens erzählen', 'das historische Präsens nutzen'],
      vis: { kind: 'grammar', de: 'Im Jahr 1789 beginnt in Paris die Revolution.', hl: 'beginnt', role: 'verb', cap: 'Using present tense to narrate past historical events vividly' }
    },
    { de: 'die Tempuswahl', ipa: '[ˈtɛmpuːsˌvaːl]', en: 'tense choice', hi: 'kaal chunaav', pos: 'Noun · fem.', register: 'C1 · academic',
      note: 'The deliberate selection of a tense for stylistic or rhetorical effect.',
      ex: 'Die Tempuswahl beeinflusst den Ton des gesamten Textes.', exEn: 'The tense choice influences the tone of the entire text.', exHi: 'Tense ka chunaav poore text ka lehja tay karta hai.',
      ex2: 'Eine bewusste Tempuswahl macht den Stil eleganter.', ex2En: 'A deliberate tense choice makes the style more elegant.', ex2Hi: 'Soch-samajhkar kiya gaya kaal ka chunaav style ko zyaada elegant banaata hai.',
      collocations: ['bewusste Tempuswahl', 'stilistische Tempuswahl'],
      vis: { kind: 'grammar', de: 'Die richtige Tempuswahl sorgt für Klarheit in der Erzählung.', hl: 'Tempuswahl', role: 'subject', cap: 'Grammar term: choosing the appropriate grammatical tense' }
    },
    { de: 'die Zeitschichtung', ipa: '[ˈtsaɪtˌʃɪçtʊŋ]', en: 'temporal layering', hi: 'samay parat', pos: 'Noun · fem.', register: 'C1 · literary/academic',
      note: 'The narrative technique of layering multiple time levels (background, main narrative, commentary).',
      ex: 'Die Zeitschichtung im Roman verwirrt manche Leser zunächst.', exEn: 'The temporal layering in the novel confuses some readers at first.', exHi: 'Novel mein alag-alag samay ki parten shuru mein kuch paathakon ko uljha deti hain.',
      ex2: 'Das Plusquamperfekt ermöglicht eine klare Zeitschichtung.', ex2En: 'The Plusquamperfekt enables clear temporal layering.', ex2Hi: 'Plusquamperfekt se samay ki parten saaf-saaf dikhaayi jaa sakti hain.',
      collocations: ['narrative Zeitschichtung', 'Zeitschichtung ermöglichen'],
      img: { src: '../public/vocab-img/833cb5ba0786dc863a7e', formats: ['avif', 'webp'], widths: [400, 800], w: 4, h: 3, alt: 'A cutaway of earth revealing historical objects in three distinct layers.' }
    },
    { de: 'die Vermutung', ipa: '[fɛɐ̯ˈmuːtʊŋ]', en: 'assumption / conjecture', hi: 'anumaan', pos: 'Noun · fem.', register: 'C1 · academic/journalistic',
      note: 'Often expressed via Futur I (present assumption) or Futur II (assumption about the past).',
      ex: 'Die Vermutung wird im Futur II ausgedrückt.', exEn: 'The assumption is expressed in the Futur II.', exHi: 'Anumaan Futur II mein vyakt kiya jaata hai.',
      ex2: 'Journalisten äußern ihre Vermutungen oft vorsichtig.', ex2En: 'Journalists often express their assumptions cautiously.', ex2Hi: 'Patrakaar aksar apne anumaan saavdhaani se vyakt karte hain.',
      collocations: ['eine Vermutung äußern', 'im Futur II ausdrücken'],
      img: { src: '../public/vocab-img/0eca1180b39c45fe23bf', formats: ['avif', 'webp'], widths: [400, 800], w: 4, h: 3, alt: 'person looking at footprints on a path, thoughtfully guessing where they lead' }
    },
    { de: 'die Schlussfolgerung', ipa: '[ˈʃlʊsˌfɔlɡəʁʊŋ]', en: 'conclusion', hi: 'nishkarsh', pos: 'Noun · fem.', register: 'C1 · academic',
      note: 'The concluding section of an academic text, often using Futur I for predictions.',
      ex: 'In der Schlussfolgerung formulieren die Autoren Vermutungen im Futur I.', exEn: 'In the conclusion, the authors formulate assumptions in the Futur I.', exHi: 'Nishkarsh mein lekhak apne anumaan Futur I mein likhte hain.',
      ex2: 'Eine überzeugende Schlussfolgerung fasst die Ergebnisse präzise zusammen.', ex2En: 'A convincing conclusion summarizes the results precisely.', ex2Hi: 'Ek prabhaavshaali nishkarsh parinaamon ka sateek saaraansh deta hai.',
      collocations: ['eine Schlussfolgerung ziehen', 'in der Schlussfolgerung'],
      img: { src: '../public/vocab-img/5679165f5c1d1d79fc5e', formats: ['avif', 'webp'], widths: [400, 800], w: 4, h: 3, alt: 'person at a cork board connecting photos with strings, reaching a conclusion' }
    }
  ],

  // ---------- Grammar (rule cards → accordion) ----------
  grammar: [
    {
      title: 'Warum die Tempuswahl zählt',
      body: [ 'Correct German → Natural German → Elegant German → Professional German. Several tenses may be grammatically correct, but only one may sound stylistically appropriate.' ],
      hinglish: 'C1 par sawaal badal jaata hai. B2 tak tum poochhte the <i>kaunsa tense sahi hai?</i>, aur ab poochhna hai <i>kaunsa tense yahan sabse achha lagta hai?</i> Kai tenses grammar ke hisaab se sahi ho sakte hain, par har context mein ek hi natural lagta hai.'
    },
    {
      title: 'Präsens jenseits der Gegenwart',
      body: [ 'Präsens is used for present facts, historic present (vivid past narration), scientific writing, instructions, universal truths, and newspaper headlines — not only literal present time.' ],
      hinglish: 'Präsens sirf <i>abhi</i> ke liye nahi hota. Yeh scientific writing mein aata hai, instructions mein, universal sach batane mein, newspaper headlines mein, aur historic present mein — jahan purani ghatna ko jaan-boojhkar present mein sunaya jaata hai taaki woh jeevit lage.'
    },
    {
      title: 'Präteritum vs Perfekt (stilistisch)',
      body: [ 'Präteritum dominates novels, journalism and academic texts; Perfekt dominates spoken German, interviews and conversational storytelling.' ],
      table: {
        head: ['Context', 'Preferred Tense'],
        rows: [
          ['Novel', 'Präteritum'],
          ['Conversation', 'Perfekt'],
          ['Scientific article', 'Präsens'],
          ['Newspaper', 'Mixed'],
          ['Literary commentary', 'Präsens']
        ]
      },
      hinglish: 'Yeh farak style ka hai, time ka nahi. <b>Pr\u00e4teritum</b> likhi hui German mein chalta hai \u2014 novels, news aur academic texts. Aur <b>Perfekt</b> bolne mein \u2014 baatcheet, interviews aur kahaani sunaate waqt. Dono ka matlab past hi hai.'
    },
    {
      title: 'Plusquamperfekt: narrative Schichtung',
      body: [ 'Plusquamperfekt marks background information and earlier events, allowing authors to move backward in time naturally within a narrative.' ],
      hinglish: 'Plusquamperfekt ek layer peeche jaane ke liye hota hai. Jab kahani Pr\u00e4teritum mein chal rahi ho aur tumhe batana ho ki usse <b>pehle</b> kya hua tha, tab yeh lagta hai. Isliye ise background wala tense samjho.'
    },
    {
      title: 'Futur I: stilistischer Gebrauch',
      body: [ 'Futur I is not merely <i>future</i> — it expresses assumptions, predictions, academic forecasts, planning, and formal announcements.' ],
      hinglish: 'Futur I sirf future ke liye nahi hai. Yeh andaaza lagane, prediction karne, planning batane aur formal announcements mein bhi aata hai \u2014 aur B2 se yaad hoga ki <i>jetzt</i> ke saath iska matlab present ka andaaza ho jaata hai.'
    },
    {
      title: 'Futur II: Vermutung über Vergangenes',
      body: [ 'Futur II expresses completed future events, assumptions about the past, academic interpretation, and journalistic speculation — e.g. <i>Die Forscher werden die Daten schon ausgewertet haben.</i>' ],
      hinglish: 'Futur II do kaam karta hai. Ek, woh kaam batata hai jo kisi future point tak poora ho chuka hoga. Aur do, past ke baare mein andaaza — <span class="de">Die Forscher werden die Daten schon ausgewertet haben</span> matlab <i>shaayad unhone data analyse kar hi liya hoga</i>. Academic aur journalistic writing mein yeh doosra use zyada aata hai.'
    },
    {
      title: 'Futur II: die Form',
      body: [
        'Futur II is the only tense here you have not built before, so here is the shape: <b>werden</b> (conjugated, position 2) + <b>Partizip II</b> + <b>haben</b> or <b>sein</b>, both at the very end.',
        'Which auxiliary you use is the same decision as in the Perfekt \u2014 movement and change-of-state verbs take <i>sein</i>, everything else <i>haben</i>.'
      ],
      table: {
        head: ['Perfekt', 'Futur II', 'Reading'],
        rows: [
          ['er hat ausgewertet', 'er <b>wird</b> ausgewertet <b>haben</b>', 'he will probably have evaluated'],
          ['sie ist angekommen', 'sie <b>wird</b> angekommen <b>sein</b>', 'she will probably have arrived'],
          ['wir haben besprochen', 'wir <b>werden</b> besprochen <b>haben</b>', 'we will have discussed (by then)']
        ]
      },
      note: 'Two readings, decided by context: with a future time marker it means <i>completed by then</i>; with <i>wohl</i>, <i>schon</i> or <i>sicher</i> it means <i>probably has already happened</i> — an assumption about the past.',
      hinglish: 'Futur II hi ek aisa tense hai jo tumne pehle nahi banaya, isliye iski shape dekh lo: <b>werden</b> (conjugated, position 2) + <b>Partizip II</b> + <b>haben</b> ya <b>sein</b>, dono sabse end mein. Auxiliary ka faisla wahi hai jo Perfekt mein hota hai — movement aur state change wale verbs <b>sein</b> lete hain, baaki <b>haben</b>. Aur iske do matlab hote hain, jo context se tay hote hain: agar future ka time word ho to matlab hai <i>tab tak ho chuka hoga</i>, aur agar <i>wohl</i>, <i>schon</i> ya <i>sicher</i> ho to matlab hai <i>shaayad ho hi chuka hai</i> — yani past ke baare mein andaaza.'
    },
    {
      title: 'Narrative Tempuswechsel',
      body: [ 'Professional writers switch tenses intentionally: Present → Past → Background → Commentary → Return to narrative.' ],
      hinglish: 'Achhe writers tense jaan-boojhkar badalte hain, bina wajah nahi. Pattern aksar yeh hota hai \u2014 kahani Pr\u00e4teritum mein, background Plusquamperfekt mein, aur beech mein koi tippani Pr\u00e4sens mein, phir wapas kahani par. Reader ko har badlav se pata chalna chahiye ki ab kaunsi layer chal rahi hai.'
    },
    {
      title: 'Meister-Tempustabelle',
      body: [ 'Every C1 tense has both a primary function and a stylistic function.' ],
      table: {
        head: ['Tense', 'Primary Function', 'Stylistic Function'],
        rows: [
          ['Präsens', 'Present', 'Historic present, scientific writing'],
          ['Perfekt', 'Spoken past', 'Conversational narration'],
          ['Präteritum', 'Written past', 'Literary narration'],
          ['Plusquamperfekt', 'Earlier past', 'Background information'],
          ['Futur I', 'Future', 'Prediction, assumption'],
          ['Futur II', 'Completed future', 'Speculation, deduction']
        ]
      },
      hinglish: 'Har tense ke do kaam hote hain \u2014 ek uska basic matlab, aur ek uska style wala use. C1 par asli farak doosre column se padta hai, isliye is table ko usi nazar se dekho.'
    },
    {
      title: 'Typische Fehler (common learner mistakes)',
      body: [ 'Each of these is grammatically possible but stylistically wrong for its context \u2014 exactly the kind of error that separates B2 from C1.' ],
      mistakes: [
        { wrong: 'Die Studie hat gezeigt, dass der Effekt stark gewesen ist.', right: 'Die Studie zeigt, dass der Effekt stark ist.', why: 'Academic German reports findings in the Pr\u00e4sens \u2014 the results are treated as currently valid, not as a past event.' },
        { wrong: 'Er betrat den Raum. Alle schauen ihn an. Dann setzte er sich.', right: 'Er betrat den Raum. Alle schauten ihn an. Dann setzte er sich.', why: 'Within one narrative level the tense stays constant. Switching to Pr\u00e4sens for a single sentence signals a change of level that is not intended here.' },
        { wrong: 'Im Jahr 2019 gründet das Unternehmen eine Tochtergesellschaft in Polen.', right: 'Im Jahr 2019 gründete das Unternehmen eine Tochtergesellschaft in Polen.', why: 'The historic present belongs to vivid storytelling. A neutral company report keeps the Pr\u00e4teritum.' },
        { wrong: 'Als er ankam, verließ der Zug bereits den Bahnhof.', right: 'Als er ankam, hatte der Zug den Bahnhof bereits verlassen.', why: 'The earlier event needs the Plusquamperfekt. With both verbs in the Pr\u00e4teritum the reader cannot tell which happened first.' },
        { wrong: 'Die Forscher werden die Daten morgen schon ausgewertet haben, bevor sie beginnen.', right: 'Die Forscher werden die Daten ausgewertet haben, bevor sie mit der Analyse beginnen.', why: 'Futur II marks an action completed BEFORE a later point. Adding <i>morgen schon</i> next to <i>bevor sie beginnen</i> puts two conflicting reference points in one sentence.' }
      ],
      hinglish: 'In paanchon mein grammar galat nahi hai \u2014 style galat hai. Yahi woh farak hai jo B2 aur C1 ke beech hota hai, aur exam mein yahi dekha jaata hai.'
    },
    {
      title: 'Goethe-Prüfungstipps & Entscheidungshilfe',
      body: [ 'Need to describe an event? Conversation → Perfekt. Literature → Präteritum. Research → Präsens. Prediction → Futur I. Deduction → Futur II.' ],
      note: 'Memory trick: B2 asks <i>Which tense is correct?</i> C1 asks <i>Which tense sounds best?</i> Mastering stylistic tense choice is the first major step from B2 to C1.',
      hinglish: 'Koi ghatna batani hai? Baatcheet mein <b>Perfekt</b>, novel ya kahani mein <b>Pr\u00e4teritum</b>, research aur academic writing mein <b>Pr\u00e4sens</b>, prediction ke liye <b>Futur I</b>, aur past ke andaaze ke liye <b>Futur II</b>. Pehle context dekho, phir tense chuno.'
    }
  ],

  // ---------- Reading: TWO passages ----------
  reading: {
    title: 'Wissenschaftsnachricht: Neuer Energiespeicher aus Dresden',
    titleEn: 'Reading A — Science news report',
    tokens: [
      { w: 'Ein', role: 'plain', en: 'a', hi: 'एक', type: 'Article' },
      { w: 'Team', role: 'plain', en: 'team', hi: 'टीम', type: 'Noun · neut.' },
      { w: 'der', role: 'plain', en: 'of the', hi: 'की', type: 'Article · Genitiv' },
      { w: 'Technischen', role: 'plain', en: 'technical', hi: 'तकनीकी', type: 'Adjective · Genitiv' },
      { w: 'Universität', role: 'plain', en: 'university', hi: 'विश्वविद्यालय', type: 'Noun · fem.' },
      { w: 'Dresden', role: 'plain', en: 'Dresden', hi: 'ड्रेसडेन', type: 'Name' },
      { w: 'präsentiert', role: 'r-praesens', en: 'presents (Präsens, journalistic immediacy)', hi: 'प्रस्तुत करती है', type: 'Verb (Präsens)', why: 'Präsens in a news lead creates immediacy even though the underlying research took years (this chapter).' },
      { w: 'heute', role: 'plain', en: 'today', hi: 'आज', type: 'Adverb' },
      { w: 'die', role: 'plain', en: 'the', hi: 'यह', type: 'Article' },
      { w: 'Ergebnisse', role: 'plain', en: 'results (Satzende)', hi: 'नतीजे (Satzende)', type: 'Noun · plural' },
      { w: 'einer', role: 'plain', en: 'of a', hi: 'एक', type: 'Article · Genitiv' },
      { w: 'außergewöhnlichen', role: 'plain', en: 'extraordinary', hi: 'असाधारण', type: 'Adjective' },
      { w: 'Studie', role: 'plain', en: 'study', hi: 'अध्ययन', type: 'Noun · fem.' },
      { w: 'zur', role: 'plain', en: 'on', hi: 'पर', type: 'Contraction · zu der' },
      { w: 'Energiespeicherung', role: 'plain', en: 'energy storage (Satzende)', hi: 'ऊर्जा भंडारण (Satzende)', type: 'Noun · fem.' },
      { w: '.', plain: true },
      { w: 'Bereits', role: 'r-plusquam', en: 'already (signals Plusquamperfekt background)', hi: 'पहले से', type: 'Adverb' },
      { w: 'seit', role: 'plain', en: 'for', hi: 'से', type: 'Preposition · Dat.' },
      { w: 'fünf', role: 'plain', en: 'five', hi: 'पाँच', type: 'Number' },
      { w: 'Jahren', role: 'plain', en: 'years (Satzende)', hi: 'सालों (Satzende)', type: 'Noun · plural' },
      { w: 'hatten', role: 'r-plusquam', en: 'had (Plusquamperfekt)', hi: 'थे', type: 'Verb · haben (Plusquamperfekt)', why: 'Plusquamperfekt steps back before the news-lead\'s <i>today</i> to give background (this chapter).' },
      { w: 'die', role: 'plain', en: 'the', hi: 'ये', type: 'Article' },
      { w: 'Forscher', role: 'plain', en: 'researchers', hi: 'शोधकर्ता', type: 'Noun · plural' },
      { w: 'an', role: 'plain', en: 'on', hi: 'पर', type: 'Preposition · Dat.' },
      { w: 'dem', role: 'plain', en: 'the', hi: 'इस', type: 'Article · Dat.' },
      { w: 'neuen', role: 'plain', en: 'new', hi: 'नए', type: 'Adjective · Dat.' },
      { w: 'Material', role: 'plain', en: 'material (Satzende)', hi: 'पदार्थ (Satzende)', type: 'Noun · neut.' },
      { w: 'gearbeitet', role: 'r-plusquam', en: 'worked (Satzende, Plusquamperfekt)', hi: 'काम किया था (Satzende)', type: 'Partizip II (Plusquamperfekt, Satzende)' },
      { w: ',', plain: true },
      { w: 'bevor', role: 'plain', en: 'before', hi: 'से पहले', type: 'Konjunktion' },
      { w: 'der', role: 'plain', en: 'the', hi: 'यह', type: 'Article' },
      { w: 'Durchbruch', role: 'plain', en: 'breakthrough', hi: 'सफलता', type: 'Noun · masc.' },
      { w: 'gelang', role: 'plain', en: 'succeeded (Satzende)', hi: 'मिली (Satzende)', type: 'Verb · gelingen (Präteritum, Nebensatz, Satzende)' },
      { w: '.', plain: true },
      { w: 'Laut', role: 'plain', en: 'according to', hi: 'के अनुसार', type: 'Preposition · Dat.' },
      { w: 'der', role: 'plain', en: 'the', hi: 'यह', type: 'Article · Dat.' },
      { w: 'Studienleiterin', role: 'plain', en: 'study leader (f., Satzende)', hi: 'अध्ययन प्रमुख (Satzende)', type: 'Noun · fem.' },
      { w: 'habe', role: 'r-konji', en: 'had (Konjunktiv I, reported speech)', hi: '(Konjunktiv I)', type: 'Verb · haben (Konjunktiv I)', why: 'Konjunktiv I reports her exact claim without the writer endorsing it — standard in German news style (this chapter).' },
      { w: 'man', role: 'plain', en: 'one', hi: 'लोगों ने', type: 'Pronoun · impersonal' },
      { w: 'zunächst', role: 'plain', en: 'at first', hi: 'पहले', type: 'Adverb' },
      { w: 'mit', role: 'plain', en: 'with', hi: 'साथ', type: 'Preposition · Dat.' },
      { w: 'deutlich', role: 'plain', en: 'noticeably', hi: 'काफ़ी', type: 'Adverb' },
      { w: 'geringeren', role: 'plain', en: 'lower', hi: 'कम', type: 'Adjective · Komparativ, Dat.' },
      { w: 'Wirkungsgraden', role: 'plain', en: 'efficiency rates (Satzende)', hi: 'दक्षता दर (Satzende)', type: 'Noun · plural' },
      { w: 'gerechnet', role: 'r-konji', en: 'reckoned (Satzende, Konjunktiv I Perfekt)', hi: 'अनुमान लगाया था (Satzende)', type: 'Verb · Partizip II (Konjunktiv I Perfekt, Satzende)' },
      { w: '.', plain: true },
      { w: 'Die', role: 'plain', en: 'the', hi: 'यह', type: 'Article' },
      { w: 'Fachwelt', role: 'plain', en: 'expert community', hi: 'विशेषज्ञ समुदाय', type: 'Noun · fem.' },
      { w: 'reagiert', role: 'r-praesens', en: 'reacts (Präsens, reporting current state)', hi: 'प्रतिक्रिया देती है (Satzende)', type: 'Verb (Präsens, Satzende)' },
      { w: 'überrascht', role: 'plain', en: 'surprised (Satzende)', hi: 'चौंकी हुई (Satzende)', type: 'Adjective' },
      { w: ':', plain: true },
      { w: 'Mehrere', role: 'plain', en: 'several', hi: 'कई', type: 'Determiner' },
      { w: 'Institute', role: 'plain', en: 'institutes', hi: 'संस्थान', type: 'Noun · plural' },
      { w: 'wollen', role: 'plain', en: 'want to', hi: 'चाहते हैं', type: 'Verb · Modalverb' },
      { w: 'die', role: 'plain', en: 'the', hi: 'यह', type: 'Article' },
      { w: 'Ergebnisse', role: 'plain', en: 'results', hi: 'नतीजे', type: 'Noun · plural' },
      { w: 'in', role: 'plain', en: 'in', hi: 'में', type: 'Preposition · Dat.' },
      { w: 'den', role: 'plain', en: 'the', hi: 'आने वाले', type: 'Article · Dat.' },
      { w: 'kommenden', role: 'plain', en: 'coming', hi: 'महीनों', type: 'Adjective · Dat.' },
      { w: 'Monaten', role: 'plain', en: 'months (Satzende)', hi: '(Satzende)', type: 'Noun · plural' },
      { w: 'unabhängig', role: 'plain', en: 'independently', hi: 'स्वतंत्र रूप से', type: 'Adverb' },
      { w: 'überprüfen', role: 'plain', en: 'verify (Satzende)', hi: 'जाँचना चाहते हैं (Satzende)', type: 'Verb · Infinitiv' },
      { w: '.', plain: true },
      { w: 'Bis', role: 'plain', en: 'until', hi: 'तक', type: 'Preposition · Akk.' },
      { w: 'dahin', role: 'plain', en: 'then', hi: 'तब', type: 'Adverb' },
      { w: ',', plain: true },
      { w: 'so', role: 'plain', en: 'so, as', hi: 'ऐसा', type: 'Adverb' },
      { w: 'vermuten', role: 'plain', en: 'assume (Satzende)', hi: 'मानते हैं (Satzende)', type: 'Verb · vermuten' },
      { w: 'Branchenkenner', role: 'plain', en: 'industry insiders (Satzende)', hi: 'उद्योग जानकार (Satzende)', type: 'Noun · plural' },
      { w: ',', plain: true },
      { w: 'werden', role: 'r-futur2', en: 'will (Futur II auxiliary)', hi: 'होगी', type: 'Verb · werden (Futur II)' },
      { w: 'die', role: 'plain', en: 'the', hi: 'ये', type: 'Article' },
      { w: 'Wissenschaftler', role: 'plain', en: 'scientists', hi: 'वैज्ञानिक', type: 'Noun · plural' },
      { w: 'ihre', role: 'plain', en: 'their', hi: 'अपनी', type: 'Possessivartikel' },
      { w: 'Methode', role: 'plain', en: 'method (Satzende)', hi: 'पद्धति (Satzende)', type: 'Noun · fem.' },
      { w: 'bereits', role: 'plain', en: 'already', hi: 'पहले से', type: 'Adverb' },
      { w: 'weiterentwickelt', role: 'r-futur2', en: 'further developed (Satzende, Futur II)', hi: 'विकसित कर ली होगी (Satzende)', type: 'Partizip II (Futur II, Satzende)', why: 'Futur II (werden + Partizip II + haben) here expresses a confident speculation about a completed future action (this chapter).' },
      { w: 'haben', role: 'r-futur2', en: 'have (Satzende, Futur II)', hi: '(Satzende)', type: 'Verb · haben (Futur II, Satzende)' },
      { w: '.', plain: true }
    ],
    translation: 'A team from the Technical University of Dresden presents today the results of an extraordinary study on energy storage. The researchers had already been working on the new material for five years before the breakthrough succeeded. According to the study leader, they had at first reckoned with noticeably lower efficiency rates. The expert community reacts with surprise: several institutes want to independently verify the results in the coming months. By then, industry insiders assume, the scientists will already have further developed their method.',
    comprehension: [
      { q: 'Warum steht <i>präsentiert</i> im Präsens, obwohl die Forschung Jahre dauerte?', options: ['Journalistischer Stil für Unmittelbarkeit', 'Weil es die einzig mögliche Form ist', 'Weil es sich um die Zukunft handelt'], answer: 0 },
      { q: 'Welche Funktion hat <i>hatten...gearbeitet</i>?', options: ['Hintergrundinformation vor dem Durchbruch (Plusquamperfekt)', 'Eine Vermutung', 'Eine wörtliche Rede'], answer: 0 },
      { q: 'Was drückt <i>werden...weiterentwickelt haben</i> aus?', options: ['Eine Vermutung über eine künftig abgeschlossene Handlung (Futur II)', 'Eine einfache Zukunft', 'Einen Befehl'], answer: 0 }
    ]
  },
readingBArchive: {
    title: 'Literarischer Auszug',
    titleEn: 'Reading B — Literary excerpt',
    tokens: [
      { w: 'Sie', role: 'plain', en: 'she', hi: 'woh', type: 'Pronomen · Nom.' },
      { w: 'ging', role: 'r-praeteritum', en: 'walked (Präteritum, literary narration)', hi: 'chal padi (Präteritum, literary narration)', type: 'Verb (Präteritum)' },
      { w: 'langsam', role: 'plain', en: 'slowly', hi: 'dheere dheere', type: 'Adverb' },
      { w: 'durch', role: 'plain', en: 'through', hi: 'se hokar', type: 'Präposition · Akk.' },
      { w: 'die', role: 'plain', en: 'the (fem. akk.)', hi: 'us', type: 'Article' },
      { w: 'leere', role: 'plain', en: 'empty', hi: 'khaali', type: 'Adjective · Akk.' },
      { w: 'Straße', role: 'plain', en: 'street (Satzende)', hi: 'sadak (Satzende)', type: 'Noun · fem. (Satzende)' },
      { w: '.', plain: true },
      { w: 'Plötzlich', role: 'r-praesens', en: 'suddenly (historic present shift)', hi: 'achaanak (historic present shift)', type: 'Adverb', why: 'A shift to historic present creates a sudden burst of narrative immediacy.' },
      { w: 'hört', role: 'r-praesens', en: 'hears (historic present)', hi: 'sunti hai (historic present)', type: 'Verb (Präsens)' },
      { w: 'sie', role: 'plain', en: 'she', hi: 'woh', type: 'Pronomen · Nom.' },
      { w: 'Schritte', role: 'plain', en: 'footsteps (Satzende)', hi: 'kadmon ki aawaaz (Satzende)', type: 'Noun · plural (Satzende)' },
      { w: '.', plain: true }
    ],
    translation: 'She walked slowly through the empty street. Suddenly she hears footsteps.'
  },

  // ---------- Listening ----------
  listening: {
    // Speakers reuse the chapter's Story Dialogue pair. New, related situation, natural spoken register.
    dialogue: [
      { id: 'C1_001_L001', speaker: 'Timo', gender: 'male', voice: 'de-DE-Neural2-D', de: 'Meret, in deinem Entwurf wechselst du mitten im Absatz vom Präteritum ins Präsens. War das Absicht?', en: 'Meret, in your draft you switch from Präteritum to Präsens in the middle of a paragraph. Was that intentional?' },
      { id: 'C1_001_L002', speaker: 'Meret', gender: 'female', voice: 'de-DE-Neural2-F', de: 'Ja, genau da will ich die Spannung erhöhen — das historische Präsens zieht den Leser direkt ins Geschehen.', en: 'Yes, exactly there I want to raise the tension — the historical present pulls the reader straight into the action.' },
      { id: 'C1_001_L003', speaker: 'Timo', gender: 'male', voice: 'de-DE-Neural2-D', de: 'Interessant, aber wirkt das nicht sprunghaft, wenn man es nicht kennt?', en: 'Interesting, but doesn\'t that seem jarring if you\'re not familiar with it?' },
      { id: 'C1_001_L004', speaker: 'Meret', gender: 'female', voice: 'de-DE-Neural2-F', de: 'Vielleicht, deshalb setze ich den Wechsel bewusst nur an einer einzigen Stelle ein.', en: 'Maybe, that\'s why I deliberately use the shift in only a single spot.' }
    ],
    transcript: 'Meret, in deinem Entwurf wechselst du mitten im Absatz vom Präteritum ins Präsens. War das Absicht? Ja, genau da will ich die Spannung erhöhen — das historische Präsens zieht den Leser direkt ins Geschehen. Interessant, aber wirkt das nicht sprunghaft, wenn man es nicht kennt? Vielleicht, deshalb setze ich den Wechsel bewusst nur an einer einzigen Stelle ein.',
    translation: 'Meret, in your draft you switch from Präteritum to Präsens in the middle of a paragraph. Was that intentional? Yes, exactly there I want to raise the tension — the historical present pulls the reader straight into the action. Interesting, but doesn\'t that seem jarring if you\'re not familiar with it? Maybe, that\'s why I deliberately use the shift in only a single spot.',
    tokens: [
      { w: 'Meret' },
      { w: ',', plain: true },
      { w: 'in' },
      { w: 'deinem' },
      { w: 'Entwurf' },
      { w: 'wechselst' },
      { w: 'du' },
      { w: 'mitten' },
      { w: 'im' },
      { w: 'Absatz' },
      { w: 'vom' },
      { w: 'Präteritum' },
      { w: 'ins' },
      { w: 'Präsens' },
      { w: '.', plain: true },
      { w: 'War' },
      { w: 'das' },
      { w: 'Absicht' },
      { w: '?', plain: true },
      { w: 'Ja' },
      { w: ',', plain: true },
      { w: 'genau' },
      { w: 'da' },
      { w: 'will' },
      { w: 'ich' },
      { w: 'die' },
      { w: 'Spannung' },
      { w: 'erhöhen' },
      { w: '—', plain: true },
      { w: 'das' },
      { w: 'historische' },
      { w: 'Präsens' },
      { w: 'zieht' },
      { w: 'den' },
      { w: 'Leser' },
      { w: 'direkt' },
      { w: 'ins' },
      { w: 'Geschehen' },
      { w: '.', plain: true },
      { w: 'Interessant' },
      { w: ',', plain: true },
      { w: 'aber' },
      { w: 'wirkt' },
      { w: 'das' },
      { w: 'nicht' },
      { w: 'sprunghaft' },
      { w: ',', plain: true },
      { w: 'wenn' },
      { w: 'man' },
      { w: 'es' },
      { w: 'nicht' },
      { w: 'kennt' },
      { w: '?', plain: true },
      { w: 'Vielleicht' },
      { w: ',', plain: true },
      { w: 'deshalb' },
      { w: 'setze' },
      { w: 'ich' },
      { w: 'den' },
      { w: 'Wechsel' },
      { w: 'bewusst' },
      { w: 'nur' },
      { w: 'an' },
      { w: 'einer' },
      { w: 'einzigen' },
      { w: 'Stelle' },
      { w: 'ein' },
      { w: '.', plain: true }
    ],
    questions: [
      { q: 'Warum wechselt Meret ins historische Präsens?', qEn: 'Why does Meret switch to the historical present?', options: ['aus Versehen', 'um Spannung zu erhöhen', 'weil sie das Präteritum vergessen hat', 'um den Text zu kürzen'], optionsEn: ['by accident', 'to build tension', 'because she has forgotten the past tense', 'to shorten the text'], answer: 1,
        explain: '"… das historische Präsens zieht den Leser direkt ins Geschehen."' },
      { q: 'Wo setzt Meret den Tempuswechsel ein?', qEn: 'Where does Meret use the tense shift?', options: ['im ganzen Text', 'nur an einer einzigen Stelle', 'am Anfang und Ende', 'in jedem Absatz'], optionsEn: ['throughout the text', 'in one single place only', 'at the beginning and the end', 'in every paragraph'], answer: 1,
        explain: '"… setze ich den Wechsel bewusst nur an einer einzigen Stelle ein."' }
    ]
  },

  // ---------- Speaking prompts (Anna/Rohan style only) ----------
  speaking: [
    { task: "Timo fragt: Warum wechselst du mitten im Absatz vom Präteritum ins Präsens?", taskEn: "Timo asks: why do you switch from past to present mid-paragraph?", de: "Genau dort will ich die Spannung erhöhen; das historische Präsens holt die Szene näher.", en: "That's exactly where I want to heighten the tension; the historical present brings the scene closer." },
    { task: "Erzähl der Lerngruppe ein historisches Ereignis so, dass es unmittelbar wirkt.", taskEn: "Tell your study group a historical event so it feels immediate.", de: "1989 fällt die Mauer: die Menschen strömen zur Grenze, und die Wachen zögern.", en: "In 1989 the Wall falls: people stream to the border, and the guards hesitate." },
    { task: "Deine Betreuerin fragt, welche Zeitschichtung dein Kapitel hat.", taskEn: "Your supervisor asks about the tense layering in your chapter.", de: "Der Hintergrund steht im Präteritum, die Zitate im Perfekt, die Deutung im Präsens.", en: "The background is in the past simple, the quotes in the perfect, the interpretation in the present." },
    { task: "Der Kollege ist seit Tagen nicht erreichbar. Formuliere eine Vermutung.", taskEn: "Your colleague has been unreachable for days. Formulate an assumption.", de: "Er wird die Konferenz abgesagt haben.", en: "He'll have cancelled the conference." },
    { task: "Meret fragt, ob die Tempuswahl im Vortrag Absicht war. Begründe sie.", taskEn: "Meret asks whether the tense choice in your talk was deliberate. Justify it.", de: "Ja, die Tempuswahl war Absicht: im Präsens klingt die Schlussfolgerung verbindlicher.", en: "Yes, the tense choice was deliberate: in the present the conclusion sounds more binding." }
  ],

  // ---------- Writing prompt ----------
  writing: {
    tasks: [
      {
        id: 'w1',
        kind: 'rewrite',
        title: 'Stylistic tense variation',
        mode: 'practice',
        prompt: 'Rewrite the text below, which is written entirely in Perfekt. Use tenses deliberately: historic present for the dramatic moment, Präteritum for the narration, Plusquamperfekt for background, and Futur II for a speculation at the end. Afterwards, note your three most important changes in one short sentence each.',
        situation: {
          en: 'A short personal account of a journalism internship reads flat because every sentence is in the Perfekt. Give it narrative depth.',
          hi: 'Journalism internship ka ek chhota personal anubhav sapaat lagta hai kyunki har sentence Perfekt mein hai. Ise kahani ki gehraai do.'
        },
        promptHi: 'Neeche diya text poori tarah Perfekt mein hai. Ise dobara likho aur tenses soch-samajh kar use karo: dramatic pal ke liye historic present, kahani ke liye Präteritum, background ke liye Plusquamperfekt, aur end mein anumaan ke liye Futur II. Phir apne teen sabse zaroori badlaav ek-ek chhote sentence mein likho.',
        minWords: 100,
        maxWords: 170,
        source: {
          title: 'Text in one tense',
          de: 'Ich habe im März ein Praktikum in Hamburg begonnen. Ich habe vorher noch nie in einer großen Redaktion gearbeitet. Am ersten Tag hat plötzlich der Chefredakteur angerufen. Er hat gesagt, dass ein wichtiger Kollege krank geworden ist. Ich habe sofort einen Artikel über eine Demonstration geschrieben. Der Artikel ist am nächsten Morgen auf der Titelseite erschienen. Meine Familie hat ihn wahrscheinlich gelesen.'
        },
        points: [
          { en: 'Präteritum as the narrative tense', hi: 'Kahani ka tense: Präteritum' },
          {
            en: 'Plusquamperfekt for the background (noch nie …)',
            hi: 'Background ke liye Plusquamperfekt (noch nie …)'
          },
          { en: 'Historic present for the dramatic moment', hi: 'Dramatic pal ke liye historic present' },
          {
            en: 'Futur II for the speculation; then three changes',
            hi: 'Anumaan ke liye Futur II; phir teen badlaav'
          }
        ],
        starters: ['Im März begann ich …', 'Noch nie hatte ich …', 'Da klingelt plötzlich das Telefon.'],
        redemittel: [
          {
            label: 'Tempus als Stilmittel',
            items: [
              { de: 'Noch nie hatte ich …', en: 'Never before had I …', hi: 'Pehle kabhi maine … nahi kiya tha' },
              {
                de: 'Da klingelt plötzlich das Telefon.',
                en: 'Suddenly the phone rings.',
                hi: 'Tabhi achaanak phone bajta hai.'
              },
              {
                de: 'Sie wird ihn wohl gelesen haben.',
                en: 'She will probably have read it.',
                hi: 'Usne shaayad ise padh liya hoga.'
              }
            ]
          }
        ],
        hints: [
          {
            point: 1,
            steps: [
              {
                en: 'Background before the main story = Plusquamperfekt.',
                hi: 'Mukhya kahani se pehle ka background = Plusquamperfekt.'
              },
              'Noch nie zuvor hatte ich …',
              'Noch nie zuvor hatte ich in einer so großen Redaktion gearbeitet.'
            ]
          },
          {
            point: 2,
            steps: [
              {
                en: 'Switch to the present exactly at the turning point, and back to Präteritum afterwards.',
                hi: 'Theek mod par present mein jao, aur baad mein wapas Präteritum mein.'
              },
              'Schon am ersten Tag … plötzlich …',
              'Schon am ersten Tag klingelt plötzlich das Telefon.'
            ]
          },
          {
            point: 3,
            steps: [
              {
                en: 'wahrscheinlich + Perfekt → wohl + Futur II.',
                hi: 'wahrscheinlich + Perfekt → wohl + Futur II.'
              },
              'Meine Familie wird …',
              'Meine Familie wird ihn wohl gelesen haben.'
            ]
          }
        ],
        checklist: [
          { en: 'Four tenses used for a reason.', hi: 'Chaar tenses, har ek kisi wajah se.' },
          { en: 'All facts of the original kept.', hi: 'Original ke saare facts rakhe.' },
          { en: 'Three changes noted.', hi: 'Teen badlaav likhe.' }
        ],
        models: [
          {
            label: 'Model',
            lines: [
              {
                de: 'Im März begann ich ein Praktikum in einer Hamburger Redaktion. Noch nie zuvor hatte ich in einer so großen Redaktion gearbeitet.',
                en: 'In March I began an internship at a Hamburg newsroom. Never before had I worked in such a large newsroom.',
                hi: 'March mein maine Hamburg ke ek newsroom mein internship shuru ki. Isse pehle maine kabhi itne bade newsroom mein kaam nahi kiya tha.'
              },
              {
                de: 'Doch schon am ersten Tag klingelt plötzlich das Telefon: Der Chefredakteur ist am Apparat. Ein wichtiger Kollege sei krank geworden, sagt er knapp. Ohne zu zögern, setze ich mich an einen Artikel über eine Demonstration.',
                en: 'But on the very first day the phone suddenly rings: it is the editor-in-chief. An important colleague has fallen ill, he says briefly. Without hesitating, I sit down to write an article about a demonstration.',
                hi: 'Lekin pehle hi din achaanak phone bajta hai: chief editor line par hain. Ek zaroori colleague beemar ho gaya hai, woh chhota sa kehte hain. Bina jhijhak main ek demonstration par article likhne baith jaata hoon.'
              },
              {
                de: 'Am nächsten Morgen erschien der Text auf der Titelseite. Meine Familie wird ihn wohl gelesen haben.',
                en: 'The next morning the text appeared on the front page. My family will probably have read it.',
                hi: 'Agli subah text front page par chhapa. Mere parivaar ne ise shaayad padh liya hoga.'
              },
              {
                de: 'Meine wichtigsten Änderungen: 1. Die Erzählung steht im Präteritum, die Vorgeschichte im Plusquamperfekt. 2. Den Anruf und meine Reaktion habe ich ins historische Präsens gesetzt, damit der Höhepunkt unmittelbar wirkt. 3. Die unsichere Annahme am Ende steht im Futur II.',
                en: 'My most important changes: 1. The narrative is in the Präteritum, the background in the Plusquamperfekt. 2. I put the call and my reaction into the historic present so that the climax feels immediate. 3. The uncertain assumption at the end is in the Futur II.',
                hi: 'Mere sabse zaroori badlaav: 1. Kahani Präteritum mein hai, pehle ki baat Plusquamperfekt mein. 2. Call aur meri pratikriya ko maine historic present mein rakha taaki climax seedha mehsoos ho. 3. End ka anishchit anumaan Futur II mein hai.'
              }
            ],
            notes: [
              {
                en: 'Plusquamperfekt (hatte … gearbeitet) places the inexperience before the story begins and explains why the call is dramatic.',
                hi: 'Plusquamperfekt (hatte … gearbeitet) anubhavheenta ko kahani shuru hone se pehle rakhta hai aur samjhaata hai ki call dramatic kyon hai.'
              },
              {
                en: 'The switch into the present (klingelt, ist, sagt, setze) is framed by Präteritum on both sides — that contrast is what makes the historic present work.',
                hi: 'Present mein badlaav (klingelt, ist, sagt, setze) dono taraf Präteritum se ghira hai — yahi contrast historic present ko asardaar banata hai.'
              },
              {
                en: 'The editor’s words become reported speech in Konjunktiv I (sei krank geworden), which is more elegant than a dass-clause in the Perfekt.',
                hi: 'Editor ke shabd Konjunktiv I mein reported speech bante hain (sei krank geworden), jo Perfekt wale dass-clause se zyada sundar hai.'
              },
              {
                en: 'wahrscheinlich gelesen → wird wohl gelesen haben: Futur II expresses an assumption about a completed past event; wohl replaces wahrscheinlich.',
                hi: 'wahrscheinlich gelesen → wird wohl gelesen haben: Futur II poori ho chuki beeti ghatna ke baare mein anumaan batata hai; wohl, wahrscheinlich ki jagah leta hai.'
              }
            ],
            why: {
              en: 'Every fact of the original is still there, but the tenses now do narrative work: background, story, climax and speculation each have their own time layer. The text becomes shorter and more vivid at the same time, which is exactly what C1 stylistic tense choice is for.',
              hi: 'Original ka har fact maujood hai, lekin ab tenses kahani ka kaam karte hain: background, kahani, climax aur anumaan, har ek ki apni samay-parat hai. Text ek saath chhota aur zyada jeevant ho jaata hai — C1 ki stylistic tense choice isi ke liye hai.'
            }
          }
        ],
        review: {
          status: 'human-reviewed',
          note: 'Drafted by Claude, then checked and approved by a fluent human German reviewer on 2026-12-04.'
        }
      },
      {
        id: 'w2',
        kind: 'text',
        title: 'Analytical article',
        mode: 'practice',
        prompt: 'Write an analytical article demonstrating deliberate stylistic tense variation across at least four different tenses.',
        topic: {
          de: 'Wie hat sich das Reisen in den letzten hundert Jahren verändert – und wohin wird es sich entwickeln?',
          en: 'How has travel changed over the last hundred years — and where is it heading?'
        },
        situation: {
          en: 'Topic: “Wie hat sich das Reisen in den letzten hundert Jahren verändert – und wohin wird es sich entwickeln?” A travel magazine’s anniversary issue asks for a reflective article.',
          hi: 'Topic: “Wie hat sich das Reisen in den letzten hundert Jahren verändert – und wohin wird es sich entwickeln?” Ek travel magazine ka anniversary issue ek chintanshil article maangta hai.'
        },
        promptHi: 'Ek analytical article likho jisme kam se kam chaar alag tenses soch-samajh kar, stylistic tareeke se use hon.',
        minWords: 200,
        maxWords: 260,
        points: [
          { en: 'The past: Präteritum and Plusquamperfekt', hi: 'Ateet: Präteritum aur Plusquamperfekt' },
          { en: 'Developments up to today: Perfekt and Präsens', hi: 'Aaj tak ke badlaav: Perfekt aur Präsens' },
          {
            en: 'The future: Futur I for predictions, Futur II for completed future',
            hi: 'Bhavishya: anumaan ke liye Futur I, poore ho chuke bhavishya ke liye Futur II'
          },
          { en: 'A clear line of argument, not a list of tenses', hi: 'Saaf tark ki rekha, tenses ki list nahi' }
        ],
        starters: ['Vor hundert Jahren reiste man …', 'Heute …', 'In zwanzig Jahren wird man …'],
        redemittel: [
          {
            label: 'Zeitschichten',
            items: [
              {
                de: 'Vor hundert Jahren reiste man …',
                en: 'A hundred years ago people travelled …',
                hi: 'Sau saal pehle log … safar karte the'
              },
              {
                de: 'Seitdem hat sich … grundlegend verändert.',
                en: 'Since then … has changed fundamentally.',
                hi: 'Tab se … poori tarah badal gaya hai.'
              },
              { de: 'In zwanzig Jahren wird man …', en: 'In twenty years people will …', hi: 'Bees saal mein log …' },
              {
                de: 'Bis dahin wird … geworden sein.',
                en: 'By then … will have become …',
                hi: 'Tab tak … ho chuka hoga.'
              }
            ]
          }
        ],
        hints: [
          {
            point: 0,
            steps: [
              { en: 'Open with a concrete scene from the past.', hi: 'Ateet ke ek thos drishya se shuru karo.' },
              'Wer vor hundert Jahren …',
              'Wer vor hundert Jahren eine Reise unternahm, brauchte vor allem Zeit und Geld.'
            ]
          },
          {
            point: 1,
            steps: [
              {
                en: 'Perfekt for change that still matters today.',
                hi: 'Aise badlaav ke liye Perfekt jo aaj bhi maayne rakhta hai.'
              },
              'Seitdem hat …',
              'Seitdem hat sich das Reisen grundlegend verändert.'
            ]
          },
          {
            point: 2,
            steps: [
              {
                en: 'Futur II for something that will be complete by a future point.',
                hi: 'Aisi baat ke liye Futur II jo kisi bhavishya ke samay tak poori ho chuki hogi.'
              },
              'Bis 2045 wird …',
              'Ob elektrische Flugzeuge bis 2045 Alltag geworden sein werden, bleibt offen.'
            ]
          }
        ],
        checklist: [
          { en: 'At least four tenses, each with a function.', hi: 'Kam se kam chaar tenses, har ek ka kaam.' },
          { en: 'Past, present and future of travel.', hi: 'Safar ka ateet, vartmaan aur bhavishya.' },
          { en: '200–260 words.', hi: '200–260 words.' }
        ],
        models: [
          {
            label: 'Standard',
            lines: [
              {
                de: 'Wer vor hundert Jahren eine Reise unternahm, brauchte vor allem Zeit und Geld. Eine Fahrt von Hamburg nach New York dauerte mit dem Dampfer mehr als eine Woche, und nur wenige Menschen konnten sich eine solche Reise leisten. Die meisten waren nie weiter als bis in die nächste größere Stadt gekommen.',
                en: 'Anyone who went on a journey a hundred years ago needed time and money above all. A trip from Hamburg to New York by steamer took more than a week, and only a few people could afford such a journey. Most had never got further than the nearest larger town.',
                hi: 'Sau saal pehle jo safar karta tha, use sabse zyada samay aur paisa chahiye tha. Hamburg se New York steamer se ek hafte se zyada lagta tha, aur bahut kam log aisa safar afford kar sakte the. Zyada tar log kabhi paas ke bade shehar se aage nahi gaye the.'
              },
              {
                de: 'Seitdem hat sich das Reisen grundlegend verändert. Nach dem Zweiten Weltkrieg haben Auto und Flugzeug den Tourismus für breite Schichten geöffnet. Heute fliegt man für ein Wochenende nach Barcelona, bucht Hotels mit wenigen Klicks und teilt die Fotos noch am selben Abend.',
                en: 'Since then, travel has changed fundamentally. After the Second World War, cars and planes opened tourism to broad sections of society. Today people fly to Barcelona for a weekend, book hotels with a few clicks and share the photos the same evening.',
                hi: 'Tab se safar poori tarah badal gaya hai. Doosre vishwa yuddh ke baad car aur hawai jahaaz ne tourism ko aam logon ke liye khol diya. Aaj log weekend ke liye Barcelona udte hain, kuch clicks mein hotel book karte hain aur usi shaam photos share karte hain.'
              },
              {
                de: 'Doch dieser Komfort hat einen Preis. Der Flugverkehr verursacht einen erheblichen Teil der klimaschädlichen Emissionen, und beliebte Orte leiden unter dem Massentourismus. Venedig etwa verlangt inzwischen an bestimmten Tagen eine Eintrittsgebühr.',
                en: 'But this comfort comes at a price. Air travel causes a considerable share of climate-damaging emissions, and popular places suffer from mass tourism. Venice, for example, now charges an entry fee on certain days.',
                hi: 'Lekin is aaram ki keemat hai. Hawai safar climate ko nuksaan pahunchane wale emissions ka bada hissa paida karta hai, aur lokpriya jagah mass tourism se pareshaan hain. Jaise Venice ab kuch dinon par entry fee leta hai.'
              },
              {
                de: 'Gleichzeitig hat sich verändert, warum wir reisen. Früher war man vor allem unterwegs, um Verwandte zu besuchen oder Arbeit zu finden. Heute suchen viele Menschen Erholung, Abenteuer oder einfach schöne Bilder für soziale Medien. Das Reisen ist vom seltenen Ereignis zu einem gewöhnlichen Konsumgut geworden.',
                en: 'At the same time, why we travel has changed. In the past, people travelled mainly to visit relatives or find work. Today many people seek relaxation, adventure or simply beautiful pictures for social media. Travel has gone from a rare event to an ordinary consumer good.',
                hi: 'Saath hi yeh bhi badla hai ki hum safar kyon karte hain. Pehle log zyada tar rishtedaaron se milne ya kaam dhoondhne ke liye nikalte the. Aaj bahut log aaraam, adventure ya bas social media ke liye sundar tasveerein dhoondhte hain. Safar ek durlabh ghatna se aam upbhog ki cheez ban gaya hai.'
              },
              {
                de: 'Wohin wird sich das Reisen entwickeln? Vermutlich werden Menschen in zwanzig Jahren bewusster reisen: seltener, dafür länger und häufiger mit dem Zug. Bis dahin wird sich auch die Technik weiterentwickelt haben. Ob elektrische Flugzeuge bis 2045 Alltag geworden sein werden, bleibt allerdings offen.',
                en: 'Where will travel go from here? People will probably travel more consciously in twenty years: less often, but for longer and more often by train. By then, technology will also have developed further. Whether electric planes will have become everyday by 2045, however, remains open.',
                hi: 'Safar kis disha mein jaayega? Shaayad bees saal mein log zyada soch-samajh kar safar karenge: kam baar, lekin lambe samay ke liye aur zyada train se. Tab tak technology bhi aage badh chuki hogi. Kya 2045 tak electric hawai jahaaz aam ho chuke honge, yeh abhi khula hai.'
              }
            ],
            notes: [
              {
                en: 'Präteritum (unternahm, dauerte) narrates the past; Plusquamperfekt (waren … gekommen) goes one layer further back.',
                hi: 'Präteritum (unternahm, dauerte) ateet sunata hai; Plusquamperfekt (waren … gekommen) ek parat aur peeche jaata hai.'
              },
              {
                en: 'Perfekt (hat sich verändert, haben geöffnet) links the past to the present; Präsens describes today.',
                hi: 'Perfekt (hat sich verändert, haben geöffnet) ateet ko vartmaan se jodta hai; Präsens aaj ka varnan karta hai.'
              },
              {
                en: 'Futur I (werden reisen) predicts; Futur II (wird sich weiterentwickelt haben, geworden sein werden) looks back from a future point.',
                hi: 'Futur I (werden reisen) bhavishyavaani karta hai; Futur II (wird sich weiterentwickelt haben, geworden sein werden) bhavishya ke ek samay se peeche dekhta hai.'
              }
            ]
          },
          {
            label: 'Advanced',
            lines: [
              {
                de: 'Sommer 1925, Hafen von Bremerhaven: Ein junger Lehrer geht an Bord eines Ozeandampfers. Neun Tage wird die Überfahrt nach New York dauern. Monatelang hatte er für dieses Ticket gespart, und niemand in seinem Dorf war je so weit gereist.',
                en: 'Summer 1925, the port of Bremerhaven: a young teacher boards an ocean liner. The crossing to New York will take nine days. He had saved for months for this ticket, and no one in his village had ever travelled so far.',
                hi: 'Garmi 1925, Bremerhaven ka bandargaah: ek yuva teacher ek samudri jahaaz par chadhta hai. New York tak ka safar nau din chalega. Usne is ticket ke liye mahino bachat ki thi, aur uske gaanv mein koi kabhi itni door nahi gaya tha.'
              },
              {
                de: 'Was damals ein einmaliges Abenteuer war, ist heute Routine. Spätestens seit den Siebzigerjahren haben Pauschalreisen, Charterflüge und schließlich Billigairlines das Reisen demokratisiert. Wer heute von Frankfurt nach Delhi fliegt, ist nach rund acht Stunden am Ziel und plant den nächsten Urlaub oft schon auf dem Rückflug.',
                en: 'What was then a once-in-a-lifetime adventure is routine today. Since the seventies at the latest, package holidays, charter flights and finally low-cost airlines have democratised travel. Anyone flying from Frankfurt to Delhi today arrives after about eight hours and often plans the next holiday on the return flight.',
                hi: 'Jo tab zindagi mein ek baar ka adventure tha, woh aaj routine hai. Kam se kam sattar ke dashak se package tours, charter flights aur aakhir mein low-cost airlines ne safar ko sabke liye khol diya. Aaj jo Frankfurt se Delhi udta hai, woh lagbhag aath ghante mein pahunch jaata hai aur aksar wapasi ki flight mein hi agli chhutti plan karta hai.'
              },
              {
                de: 'Mit der Geschwindigkeit hat sich auch der Charakter des Reisens gewandelt. Während der Lehrer von 1925 Wochen damit verbracht hatte, sich auf die fremde Welt vorzubereiten, landen wir heute oft, ohne mehr als den Wetterbericht gelesen zu haben. Das Ziel ist näher gerückt, die Fremde dagegen ist uns ferner geworden.',
                en: 'With speed, the character of travel has changed too. While the teacher of 1925 had spent weeks preparing for the foreign world, today we often land without having read more than the weather forecast. The destination has moved closer, while the foreign has moved further away from us.',
                hi: 'Raftaar ke saath safar ka swabhaav bhi badla hai. Jahan 1925 ke teacher ne anjaani duniya ki taiyaari mein hafte bitaaye the, wahan aaj hum aksar sirf weather report padhkar utar jaate hain. Manzil paas aa gayi hai, lekin anjaanapan humse aur door ho gaya hai.'
              },
              {
                de: 'Diese Entwicklung hat allerdings ihre Schattenseiten. Der Luftverkehr zählt zu den am schnellsten wachsenden Emissionsquellen, und Städte wie Venedig oder Amsterdam ringen darum, den Ansturm der Besucher zu begrenzen.',
                en: 'This development has its downsides, however. Air traffic is one of the fastest-growing sources of emissions, and cities such as Venice or Amsterdam are struggling to limit the rush of visitors.',
                hi: 'Lekin is vikaas ke andhere pehlu bhi hain. Hawai yaatayaat sabse tezi se badhte emission sources mein se hai, aur Venice ya Amsterdam jaise shehar visitors ki bheed seemit karne ke liye jojh rahe hain.'
              },
              {
                de: 'Wie werden wir in zwanzig Jahren reisen? Vieles spricht dafür, dass sich ein bewussteres Reisen durchsetzen wird: weniger Kurztrips, längere Aufenthalte, mehr Nachtzüge. Ob die Luftfahrt bis dahin klimaneutral geworden sein wird, ist ungewiss. Sicher ist nur: Künftige Generationen werden auf unsere Wochenendflüge ähnlich staunend zurückblicken wie wir auf die neuntägige Überfahrt von 1925.',
                en: 'How will we travel in twenty years? There is much to suggest that more conscious travel will prevail: fewer short trips, longer stays, more night trains. Whether aviation will have become climate-neutral by then is uncertain. Only one thing is sure: future generations will look back on our weekend flights with the same astonishment as we look back on the nine-day crossing of 1925.',
                hi: 'Bees saal mein hum kaise safar karenge? Bahut kuch is baat ki taraf ishaara karta hai ki zyada soch-samajh wala safar haavi hoga: kam chhoti trips, lambe pravaas, zyada night trains. Kya tab tak aviation climate-neutral ho chuka hoga, yeh anishchit hai. Bas ek baat pakki hai: aane wali peedhiyaan hamari weekend flights ko usi hairaani se dekhengi jaise hum 1925 ke nau din ke safar ko dekhte hain.'
              }
            ],
            notes: [],
            why: {
              en: 'The article uses six tenses, and each has a narrative job: the historic present (geht an Bord) pulls the reader into 1925, Futur I inside that scene (wird dauern) creates suspense, the Plusquamperfekt (hatte gespart) supplies the backstory, Perfekt and Präsens trace the change to today, and Futur II (geworden sein wird) speculates about a completed future. The closing sentence returns to the 1925 crossing, so the tenses also build the frame of the text.',
              hi: 'Article chhe tenses use karta hai, aur har ek ka kahani mein kaam hai: historic present (geht an Bord) reader ko 1925 mein le jaata hai, us drishya ke andar Futur I (wird dauern) utsukta banata hai, Plusquamperfekt (hatte gespart) pichhli kahani deta hai, Perfekt aur Präsens aaj tak ka badlaav dikhaate hain, aur Futur II (geworden sein wird) poore ho chuke bhavishya par anumaan lagaata hai. Aakhri sentence 1925 ke safar par lautta hai, isliye tenses text ka frame bhi banaate hain.'
            }
          }
        ],
        review: {
          status: 'human-reviewed',
          note: 'Drafted by Claude, then checked and approved by a fluent human German reviewer on 2026-12-04.',
          flags: [
            'Historical details (steamer crossing ~9 days, Hamburg–New York >1 week in the 1920s; Venice entry fee on certain days since 2024; Frankfurt–Delhi ~8 h) are general knowledge, not sourced — reviewer to confirm.'
          ]
        }
      }
    ]
  },

  // ---------- Exercises ----------
  exercises: {
    mcq: {
      q: 'Which tense is stylistically preferred for narrating in novels?',
      options: ['Präteritum', 'Perfekt', 'Präsens'],
      answer: 0,
      explain: 'Präteritum dominates written literary narration, while Perfekt dominates spoken conversational narration.'
    },
    gap: {
      sentence: ['Die Forscher ', ' die Daten schon ausgewertet haben.'],
      gaps: [ { answer: 'werden', accepts: ['werden'] } ],
      explain: '<i>werden...ausgewertet haben</i> forms the Futur II, expressing a speculative assumption about a completed past action.'
    },
    match: {
      q: 'Match each context to its preferred tense.',
      pairs: [
        { noun: 'Novel', art: 'Präteritum' },
        { noun: 'Conversation', art: 'Perfekt' },
        { noun: 'Scientific article', art: 'Präsens' },
        { noun: 'Academic prediction', art: 'Futur I' }
      ]
    },
    builder: {
      target: 'Build: <i>The event had already happened.</i> (Plusquamperfekt)',
      bank: ['Das', 'Ereignis', 'war', 'bereits', 'geschehen', '.'],
      answer: ['Das', 'Ereignis', 'war', 'bereits', 'geschehen', '.'],
      roles: { 'Das': 'r-plusquam', 'war': 'r-plusquam', 'geschehen': 'r-plusquam' }
    },
    errorCorrection: {
      title: 'Error correction',
      wrong: 'Der ganze wissenschaftliche Bericht ist im Perfekt geschrieben: "Wir haben die Daten gesammelt, wir haben sie analysiert, wir haben die Ergebnisse präsentiert."',
      right: 'Der ganze wissenschaftliche Bericht ist im Präsens/Präteritum geschrieben: "Wir sammeln die Daten, analysieren sie und präsentieren die Ergebnisse."',
      explain: 'Perfekt is conversational; academic reports expect Präsens or Präteritum for objective, formal narration.'
    }
  },

  // ---------- Quiz (5 questions) ----------
  quiz: [
    { q: 'What is historic present used for?', options: ['Narrating a past event vividly, as if happening now', 'Only literal present-time statements', 'Forming the passive voice'], answer: 0,
      explain: 'Historic present borrows present tense forms to make past events feel immediate.' },
    { q: 'Which tense dominates literary/written narration?', options: ['Präteritum', 'Perfekt', 'Futur II'], answer: 0,
      explain: 'Novels and formal narration consistently use Präteritum.' },
    { q: 'What does Plusquamperfekt typically express?', options: ['Background information / earlier events', 'The immediate present', 'A polite request'], answer: 0,
      explain: 'Plusquamperfekt lets writers step further back in time to give background before the main narrative.' },
    { q: 'What can Futur II express besides a completed future event?', options: ['An assumption about the past', 'A simple present fact', 'A command'], answer: 0,
      explain: 'Futur II (werden + Partizip II + haben/sein) is used for speculation about something that already happened.' },
    { q: 'B2 asks <i>which tense is correct?</i> What does C1 ask?', options: ['<i>Which tense sounds best?</i>', '<i>Which tense is easiest?</i>', '<i>Which tense is shortest?</i>'], answer: 0,
      explain: 'Mastering stylistic tense choice is the defining step from B2 to C1 writing.' }
  ],

  // ---------- Summary takeaways ----------
  takeaways: [
    { c: 'r-praesens', html: 'Präsens goes beyond the present: historic present, scientific writing, instructions, universal truths, and newspaper headlines all use it deliberately.' },
    { c: 'r-plusquam', html: 'Präteritum vs Perfekt is a stylistic choice, not just a grammatical one: Präteritum for literature/writing, Perfekt for spoken narration; Plusquamperfekt layers background information.' },
    { c: 'r-futur2', html: 'Futur I expresses predictions and forecasts; Futur II expresses speculation about a completed past event (<i>werden...ausgewertet haben</i>).' }
  ],
  revisionTips: [
    'Read one page of a German novel and one German newspaper article, and note every tense shift and its purpose.',
    'Rewrite a short personal story three times: once in Perfekt (spoken style), once in Präteritum (literary style), once mixing in Plusquamperfekt for background.',
    'Practise forming Futur II sentences (<i>werden...Partizip II...haben/sein</i>) to speculate about completed past events.'
  ]
};

window.CHAPTER = CHAPTER;
