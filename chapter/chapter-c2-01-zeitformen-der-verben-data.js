/* KLARWEG CHAPTER DATA — C2 · Chapter 1
   "Zeitformen der Verben" (C2) — stylistic, native-level tense
   choice: narrative present, historical present, future-as-
   assumption, academic/scientific/journalistic register-based
   tense selection. NOT tense formation (already mastered) — focus
   is WHY native speakers choose one tense over another.
   Dialogue: Constanze and Timo ONLY. */
const CHAPTER = {
  id: 'c2-01-zeitformen-der-verben',
  phase: 'C2 · Das Verbalsystem auf C2-Niveau',
  number: 1,
  title: 'Zeitformen der Verben',
  titleEn: 'Verb tenses at native level',
  description: 'Imagine time as a camera. The event never changes — only the camera angle changes. Verb tenses are the camera angles of German. Native speakers choose the best angle, not simply the grammatical tense.',
  xp: 1200, time: 130, difficulty: 'Mastery',
  nextChapter: { number: 2, title: 'Verben mit Präfixen', titleEn: 'Prefix verbs at native level' , href: 'chapter-c2-02-verben-mit-praefixen.html' },
  prevChapter: { number: 43, title: 'Goethe-Zertifikat C1 Final', titleEn: 'Complete C1 mastery & certification readiness', href: 'chapter-c1-43-goethe-zertifikat-c1-final.html' },
  heroAnimationPath: null,
  story: {
    eyebrow: 'Story-based learning',
    headline: 'Verb tense is not only grammar — it is <em>perspective</em>.',
    intro: 'Editing the narration of a historical documentary set in 1989, Constanze reads Timo the opening in the historical present — discovering how a single tense choice changes atmosphere, objectivity, and literary style.',
    outcomes: ['Every word in every line is clickable', 'Native-speed audio with adjustable playback', 'See exactly how educated native speakers choose tense for stylistic and rhetorical effect, not just grammatical correctness'],
    scene: 'Schnitt der Erzählung einer Geschichtsdokumentation',
    femaleSpeakers: ['Constanze'],
    dialogue: [
      { speaker: 'Constanze', tokens: [
        { w: 'Hör', role: 'r-verb', en: 'listen', hi: 'सुनो', pron: 'hör', type: 'Verb · hören (Imperativ du)' },
        { w: 'mal', role: 'r-akkusativ', en: 'just', hi: 'ज़रा', pron: 'mahl', type: 'Particle' },
        { w: ',', plain: true },
        { w: 'ich', role: 'r-subject', en: 'I', hi: 'मैं', pron: 'ikh', type: 'Pronoun · subject' },
        { w: 'lese', role: 'r-verb', en: 'read', hi: 'पढ़ती हूँ', pron: 'LAY-zuh', type: 'Verb · lesen (ich)' },
        { w: 'dir', role: 'r-dativ', en: 'you', hi: 'तुम्हें', pron: 'deer', type: 'Pronoun · dative' },
        { w: 'den', role: 'r-akkusativ', en: 'the (masc.)', hi: 'यह', pron: 'dayn', type: 'Article · masc. acc.' },
        { w: 'Anfang', role: 'r-akkusativ', en: 'beginning', hi: 'शुरुआत', pron: 'AN-fank', type: 'Noun · masc.' },
        { w: 'vor', role: 'r-preposition', en: 'out', hi: 'से', pron: 'for', type: 'Preposition (part of vorlesen)' },
        { w: '.', plain: true }
      ], en: 'Listen, I will read you the beginning.', hi: 'Suno, main tumhe shuruaat padh kar sunaati hoon.' },
      { speaker: 'Timo', side: 'right', tokens: [
        { w: 'Gern', role: 'r-adverb', en: 'gladly', hi: 'ख़ुशी से', pron: 'GAIRN', type: 'Adverb' },
        { w: '.', plain: true }
      ], en: 'Gladly.', hi: 'Khushi se.' },
      { speaker: 'Constanze', tokens: [
        { w: 'Es', role: 'r-subject', en: 'it', hi: 'यह', pron: 'es', type: 'Pronoun · subject' },
        { w: 'ist', role: 'r-verb', en: 'is', hi: 'है', pron: 'ist', type: 'Verb · sein' },
        { w: 'Sommer', role: 'r-subject', en: 'summer', hi: 'गर्मी', pron: 'ZO-mer', type: 'Noun · masc.' },
        { w: '1989', plain: true },
        { w: '.', plain: true },
        { w: 'Die', role: 'r-subject', en: 'the (fem.)', hi: 'यह', pron: 'dee', type: 'Article · fem.' },
        { w: 'Stadt', role: 'r-subject', en: 'city', hi: 'शहर', pron: 'shtat', type: 'Noun · fem.' },
        { w: 'schweigt', role: 'r-verb', en: 'stays silent', hi: 'चुप रहता है', pron: 'SHVYKT', type: 'Verb · schweigen', why: 'Das historische Präsens = the historical present, used to make a past narrative feel vivid and immediate (this chapter).', ex: 'Die Stadt schweigt. Ein Mann geht durch die leere Straße.', exEn: 'The city stays silent. A man walks through the empty street.' },
        { w: '.', plain: true },
        { w: 'Ein', role: 'r-subject', en: 'a (masc.)', hi: 'एक', pron: 'ine', type: 'Article · masc.' },
        { w: 'Mann', role: 'r-subject', en: 'man', hi: 'आदमी', pron: 'man', type: 'Noun · masc.' },
        { w: 'geht', role: 'r-verb', en: 'walks', hi: 'चलता है', pron: 'GAYT', type: 'Verb · gehen' },
        { w: 'durch', role: 'r-preposition', en: 'through', hi: 'से होकर', pron: 'doorkh', type: 'Preposition + accusative' },
        { w: 'die', role: 'r-akkusativ', en: 'the (fem.)', hi: 'यह', pron: 'dee', type: 'Article · fem. acc.' },
        { w: 'leere', role: 'r-akkusativ', en: 'empty', hi: 'ख़ाली', pron: 'LAY-ruh', type: 'Adjective' },
        { w: 'Straße', role: 'r-akkusativ', en: 'street', hi: 'सड़क', pron: 'SHTRAH-suh', type: 'Noun · fem.' },
        { w: '.', plain: true }
      ], en: 'It is summer 1989. The city stays silent. A man walks through the empty street.', hi: 'Yeh 1989 ki garmi hai. Shahar chup rehta hai. Ek aadmi khaali sadak se hokar chalta hai.' },
      { speaker: 'Timo', side: 'right', tokens: [
        { w: 'Warum', role: 'r-question', en: 'why', hi: 'क्यों', pron: 'va-RUM', type: 'Question word' },
        { w: 'erzählst', role: 'r-verb', en: 'do you narrate', hi: 'सुनाती हो', pron: 'er-TSAILST', type: 'Verb · erzählen (du)' },
        { w: 'du', role: 'r-subject', en: 'you', hi: 'तुम', pron: 'doo', type: 'Pronoun · subject' },
        { w: 'das', role: 'r-akkusativ', en: 'that', hi: 'यह', pron: 'das', type: 'Pronoun · acc.' },
        { w: 'im', role: 'r-preposition', en: 'in the', hi: 'में', pron: 'im', type: 'Preposition + place' },
        { w: 'Präsens', role: 'r-dativ', en: 'present tense (dat.)', hi: 'वर्तमान काल में', pron: 'PRAY-zens', type: 'Noun · neut. dat.' },
        { w: '?', plain: true }
      ], en: 'Why do you narrate that in the present tense?', hi: 'Tum yeh vartamaan kaal mein kyun sunaati ho?' },
      { speaker: 'Constanze', tokens: [
        { w: 'Das', role: 'r-subject', en: 'the (neut.)', hi: 'यह', pron: 'das', type: 'Article · neut.' },
        { w: 'historische', role: 'r-subject', en: 'historical', hi: 'ऐतिहासिक', pron: 'his-TOH-ri-shuh', type: 'Adjective' },
        { w: 'Präsens', role: 'r-subject', en: 'present', hi: 'वर्तमान काल', pron: 'PRAY-zens', type: 'Noun · neut.' },
        { w: 'macht', role: 'r-verb', en: 'makes', hi: 'बनाता है', pron: 'MAKHT', type: 'Verb · machen' },
        { w: 'die', role: 'r-akkusativ', en: 'the (fem.)', hi: 'यह', pron: 'dee', type: 'Article · fem. acc.' },
        { w: 'Erzählung', role: 'r-akkusativ', en: 'narrative', hi: 'कथा', pron: 'er-TSAY-lung', type: 'Noun · fem.', why: 'die Erzählung (this chapter).', ex: 'die Erzählung lebendig machen' },
        { w: 'lebendig', role: 'r-akkusativ', en: 'vivid', hi: 'जीवंत', pron: 'lay-BEN-dikh', type: 'Adjective', why: 'lebendig = vivid/alive (this chapter).', ex: 'Das Präsens macht die Erzählung lebendig.', exEn: 'The present tense makes the narrative vivid.' },
        { w: '.', plain: true }
      ], en: 'The historical present makes the narrative vivid.', hi: 'Aitihaasik vartamaan kaal katha ko jeevant banaata hai.' },
      { speaker: 'Timo', side: 'right', tokens: [
        { w: 'Aus', role: 'r-preposition', en: 'from', hi: 'से', pron: 'ows', type: 'Preposition + dative' },
        { w: 'welcher', role: 'r-dativ', en: 'which (fem. dat.)', hi: 'किस', pron: 'VEL-kher', type: 'Question word · dative' },
        { w: 'Perspektive', role: 'r-dativ', en: 'perspective (dat.)', hi: 'दृष्टिकोण से', pron: 'pair-SPEK-tee-vuh', type: 'Noun · fem. dat.', why: 'die Perspektive (this chapter).', ex: 'aus welcher Perspektive erzählen' },
        { w: 'erzählst', role: 'r-verb', en: 'do you narrate', hi: 'सुनाती हो', pron: 'er-TSAILST', type: 'Verb · erzählen (du)' },
        { w: 'du', role: 'r-subject', en: 'you', hi: 'तुम', pron: 'doo', type: 'Pronoun · subject' },
        { w: '?', plain: true }
      ], en: 'From which perspective do you narrate?', hi: 'Tum kis drishtikon se sunaati ho?' },
      { speaker: 'Constanze', tokens: [
        { w: 'Aus', role: 'r-preposition', en: 'from', hi: 'से', pron: 'ows', type: 'Preposition + dative' },
        { w: 'der', role: 'r-dativ', en: 'the (fem. dat.)', hi: '', pron: 'dair', type: 'Article · dative' },
        { w: 'Perspektive', role: 'r-dativ', en: 'perspective (dat.)', hi: 'दृष्टिकोण से', pron: 'pair-SPEK-tee-vuh', type: 'Noun · fem. dat.' },
        { w: 'des', role: 'r-dativ', en: 'the (masc. gen.)', hi: '', pron: 'des', type: 'Article · genitive' },
        { w: 'Mannes', role: 'r-dativ', en: 'man (gen.)', hi: 'आदमी के', pron: 'MA-nes', type: 'Noun · masc. genitive' },
        { w: '.', plain: true },
        { w: 'Nur', role: 'r-akkusativ', en: 'only', hi: 'केवल', pron: 'noor', type: 'Adverb' },
        { w: 'so', role: 'r-akkusativ', en: 'this way', hi: 'इस तरह', pron: 'zo', type: 'Adverb' },
        { w: 'bleibt', role: 'r-verb', en: 'stays', hi: 'रहती है', pron: 'BLYPT', type: 'Verb · bleiben' },
        { w: 'die', role: 'r-subject', en: 'the (fem.)', hi: 'यह', pron: 'dee', type: 'Article · fem.' },
        { w: 'Vermutung', role: 'r-subject', en: 'suspense', hi: 'अनुमान', pron: 'fer-MOO-tung', type: 'Noun · fem.', why: 'die Vermutung (recycled B2/C1).', ex: 'die Vermutung bleiben lassen' },
        { w: 'bestehen', role: 'r-verb', en: 'intact', hi: 'बना रहना', pron: 'be-SHTAY-en', type: 'Verb · infinitive (Satzende)' },
        { w: '.', plain: true }
      ], en: 'From the perspective of the man. Only this way the suspense stays intact.', hi: 'Aadmi ke drishtikon se. Kewal isi tarah anumaan bana rehta hai.' },
      { speaker: 'Timo', side: 'right', tokens: [
        { w: 'Das', role: 'r-subject', en: 'that', hi: 'यह', pron: 'das', type: 'Pronoun · subject' },
        { w: 'klingt', role: 'r-verb', en: 'sounds', hi: 'लगता है', pron: 'klinkt', type: 'Verb · klingen' },
        { w: 'wirklich', role: 'r-akkusativ', en: 'really', hi: 'सच में', pron: 'VIRK-likh', type: 'Adverb' },
        { w: 'lebendig', role: 'r-akkusativ', en: 'vivid', hi: 'जीवंत', pron: 'lay-BEN-dikh', type: 'Adjective' },
        { w: '.', plain: true }
      ], en: 'That really sounds vivid.', hi: 'Yeh sach mein jeevant lagta hai.' }
    ]
  },
  overviewIntro: { eyebrow: 'The one idea', html: 'Imagine time as a <span class="de r-perspektive">camera</span>. The event never changes — only the camera angle changes.' },
  writingTutorPrompt: 'You are a warm, encouraging German (C2) tutor for a Hindi/English-speaking learner. The lesson is ZEITFORMEN DER VERBEN at C2 level — stylistic and native-level tense CHOICE for narrative perspective, historical narration, and academic/journalistic register, NOT basic tense formation (Präsens, Perfekt, Präteritum, Plusquamperfekt, Futur I/II conjugation — already fully mastered). Covered: the Historical Present (using Präsens for completed historical events, e.g. "1939 beginnt der Zweite Weltkrieg", for narrative immediacy); the Narrative Present in literature (Präsens instead of Präteritum for dramatic effect); using Präsens for future meaning without Futur (Morgen fliege ich nach Berlin); Futur I/II as epistemic assumption rather than literal future (Er wird schon angekommen sein = he must have already arrived, not "he will arrive"; Sie dürfte inzwischen schlafen); academic tense consistency (Die Studie zeigt..., Frühere Untersuchungen ergaben...); journalistic tense progression (Breaking News → Historical Background → Commentary → Forecast); and literary tense-shift analysis (identifying narrator perspective and stylistic intention behind tense changes). Do NOT expect or require correction of basic tense formation/conjugation errors as a primary focus — assume those are mastered; focus feedback on STYLISTIC and PERSPECTIVAL tense choices instead. The most important things to catch: overusing Futur I where Präsens or an epistemic modal would be more natural/native; incorrect sequence of tenses across a narrative; inconsistent, unintentional narration (switching tenses without stylistic purpose); translating English tense usage directly into German (English and German tense conventions diverge, especially around Präsens-for-future and reported speech); ignoring the stylistic/rhetorical effect a tense choice should achieve for its register (literary vs. academic vs. journalistic). The learner wrote the text below.\n\nTEXT:\n"""{{TEXT}}"""\n\nACCURACY RULES: Flag tense choices that are grammatically correct but stylistically unnatural or inconsistent with the register/genre; flag unintentional tense-switching within one narrative; flag overuse of Futur I where native speakers would prefer Präsens or a modal-based epistemic expression. Do NOT flag basic conjugation errors as the primary issue unless clearly present. If unsure, do not flag. Give concise feedback as compact HTML (no markdown, no <html>/<body>, no code fences): 1) <p><b>Overall:</b> one short encouraging sentence.</p> 2) <p><b>Corrections:</b></p> then a <ul> with one <li> per genuine issue, wrong in <span class="strike de">, fix in <span class="de">, brief why (framed around stylistic/perspectival effect). If none: <li>No errors — well done.</li> 3) <p><b>Native-level tense check:</b> one sentence on whether the tense choices reflect deliberate, native-like stylistic control rather than default/mechanical usage.</p> Keep under 130 words.',
  quizRecommendation: { high: 'Outstanding — your tense choices show genuine native-level stylistic control, not just grammatical correctness. Ready for the next chapter.', mid: 'Good. Re-read the Master Table and Perspective Model once, then continue.', low: 'Worth another pass through the Grammar section — remember: verb tense is not only grammar, it is perspective.' },
  parserSentence: [ { w: '1939', role: 'r-historisches-praesens' }, { w: 'beginnt', role: 'r-historisches-praesens' }, { w: 'der', role: 'plain' }, { w: 'Krieg', role: 'plain' } ],
  sections: [
    { id: 'overview', label: 'Overview', tag: 'core', auto: true, objective: 'See the one idea: verb tense is perspective, not just grammar — the event never changes, only the camera angle.' },
    { id: 'story', label: 'Story', tag: 'core', auto: true, objective: 'Constanze and Timo edit a documentary narration, discovering how tense choice shapes atmosphere and credibility.' },
    { id: 'vocabulary', label: 'Vocabulary', tag: 'core', objective: 'Learn the chapter\'s key stylistic-tense expressions — full popups with two examples, register, synonyms/antonyms, and Hindi.' },
    { id: 'grammar', label: 'Grammar', tag: 'core', objective: 'Master Historical Present, Future-as-assumption, and register-based tense selection across literature, academia, and journalism.' },
    { id: 'reading', label: 'Reading', tag: 'core', objective: 'Analyze a historical essay, a literary excerpt, and a scientific article for tense selection and stylistic effect.' },
    { id: 'listening', label: 'Listening', tag: 'practice', objective: 'Identify tense shifts and perspective in a historical documentary, university lecture, and literary audiobook excerpt.' },
    { id: 'speaking', label: 'Speaking', tag: 'practice', objective: 'Practice storytelling, historical narration, scientific presentation, and discussing tense choices at C2 level.' },
    { id: 'writing', label: 'Writing', tag: 'practice', objective: 'Rewrite texts across tense perspectives, transform a news report into literary narrative, and write a 500-word C2 essay.' },
    { id: 'exercises', label: 'Exercises', tag: 'practice', objective: 'Drill timeline reconstruction, narrative perspective, Historical Present, and stylistic transformation.' },
    { id: 'quiz', label: 'Quiz', tag: 'assess', objective: 'Five questions. Pass to bank the full 1200 XP.' },
    { id: 'summary', label: 'Summary', tag: 'assess', auto: true, objective: 'Review what you completed and what comes next.' },
    { id: 'resources', label: 'Study Resources', tag: 'assess', auto: true, objective: 'Download chapter resources for revision and offline study.' }
  ],
  resources: [
    { icon: '📚', title: 'Vocabulary PDF', desc: 'All chapter words with translations, synonyms, antonyms, and examples.', pdfUrl: '/pdfs/vocabulary.pdf', size: '10 pages', kind: 'Vocabulary' },
    { icon: '📝', title: 'Homework PDF', desc: 'Timeline reconstruction, narrative perspective, and stylistic transformation drills, plus a full 500-word essay task.', pdfUrl: '/pdfs/homework.pdf', size: '16 pages', kind: 'Practice' },
    { icon: '📖', title: 'Grammar Rules PDF', desc: 'The full Master Table, Perspective Model, Time Flow Model, and Decision Flowchart.', pdfUrl: '/pdfs/grammar.pdf', size: '14 pages', kind: 'Grammar' }
  ],
  outcomes: [
    { de: '1939 beginnt der Zweite Weltkrieg.', text: 'Use the Historical Present for narrative immediacy in historical writing' },
    { de: 'Morgen fliege ich nach Berlin.', text: 'Use Präsens for future meaning instead of Futur I' },
    { de: 'Er wird schon angekommen sein.', text: 'Use Futur II as an epistemic assumption, not a literal future' },
    { de: 'Die Studie zeigt, dass frühere Untersuchungen andere Ergebnisse ergaben.', text: 'Maintain consistent academic tense sequencing when reporting research' },
    { de: 'Die Zeit ändert sich nicht, nur die Perspektive.', text: 'Understand the chapter\'s core "camera angle" metaphor for tense choice' }
  ],
  vocab: [
    { de: 'die Vermutung', art: 'die', gender: 'f', plural: 'Vermutungen', pos: 'noun', level: 'C2', register: 'both', en: 'assumption, supposition', hi: 'अनुमान', synonyms: 'Annahme, Mutmaßung', antonyms: 'Gewissheit, Tatsache', ex: 'Er wird schon angekommen sein — das ist eine Vermutung, keine Tatsache.', exEn: 'He must have already arrived — that is an assumption, not a fact.', exHi: 'Woh pahunch chuka hoga — yeh andaaza hai, tathya nahi.', ex2: 'Diese Vermutung lässt sich mit Futur II ausdrücken.', ex2En: 'This assumption can be expressed with Futur II.', ex2Hi: 'Yeh anumaan Futur II se express kiya jaa sakta hai.', img: { src: '../public/vocab-img/0eca1180b39c45fe23bf', formats: ['avif', 'webp'], widths: [400, 800], w: 4, h: 3, alt: 'person looking at footprints on a path, thoughtfully guessing where they lead' } },
    { de: 'die Perspektive', art: 'die', gender: 'f', plural: 'Perspektiven', pos: 'noun', level: 'C2', register: 'both', en: 'perspective', hi: 'दृष्टिकोण', synonyms: 'Sichtweise, Blickwinkel', antonyms: null, ex: 'Die Zeit ändert sich nicht, nur die Perspektive.', exEn: 'Time itself doesn\'t change, only the perspective.', exHi: 'Samay nahi badalta, sirf nazariya badalta hai.', ex2: 'Der Erzähler wechselt die Perspektive im dritten Kapitel.', ex2En: 'The narrator changes perspective in the third chapter.', ex2Hi: 'Katha-vaachak teesre adhyaay mein nazariya badalta hai.', img: { src: '../public/vocab-img/10586e185eebe620eeb9', formats: ['avif', 'webp'], widths: [400, 800], w: 4, h: 3, alt: 'Two people viewing a cylinder from different angles showing different shapes.' } },
    { de: 'die Erzählung', art: 'die', gender: 'f', plural: 'Erzählungen', pos: 'noun', level: 'C2', register: 'both', en: 'narration, narrative', hi: 'कथा वर्णन', synonyms: 'Narration, Geschichte', antonyms: null, ex: 'Die Erzählung wechselt zwischen Präsens und Präteritum.', exEn: 'The narration alternates between present and past tense.', exHi: 'Kahaani present aur past tense ke beech badalti rehti hai.', ex2: 'Eine gute Erzählung nutzt die Zeitform bewusst.', ex2En: 'A good narration uses tense deliberately.', ex2Hi: 'Ek achhi katha jaan-boojh kar tense istemaal karti hai.', img: { src: '../public/vocab-img/c50fbc0fb97c80d7ea64', formats: ['avif', 'webp'], widths: [400, 800], w: 4, h: 3, alt: 'storyteller in an armchair telling a story to a few attentive listeners' } },
    { de: 'lebendig', pos: 'adjective', level: 'C2', register: 'both', en: 'lively, vivid', hi: 'जीवंत', synonyms: 'anschaulich, dynamisch', antonyms: 'leblos, statisch', ex: 'Das Präsens macht die historische Erzählung lebendiger.', exEn: 'The present tense makes the historical narration more vivid.', exHi: 'Present tense itihaas ki kahaani ko zyaada jeevant bana deta hai.', ex2: 'Eine lebendige Beschreibung zieht den Leser in die Handlung.', ex2En: 'A vivid description draws the reader into the action.', ex2Hi: 'Ek jeevant vivaran padhne waale ko katha mein kheenchta hai.', img: { src: '../public/vocab-img/d8cabfe8f7c39d7b4e9e', formats: ['avif', 'webp'], widths: [400, 800], w: 4, h: 3, alt: 'lively town square with people chatting, a fountain and market stalls' } }
  ],
  grammar: [
    { title: 'Zeit vs. Perspektive (Time vs. Perspective)', body: [ 'Real Time → Narrative Time → Speaker Perspective → Chosen Tense. The same event can be described using different tenses depending on perspective — this is the foundational insight of C2 tense mastery.' ], hinglish: 'C2 par tense ka sawaal badal jaata hai. Ab yeh nahi poochha jaata ki ghatna kab hui, balki yeh ki tum use <b>kis nazariye</b> se dikha rahe ho. Ek hi ghatna kai tenses mein aa sakti hai, aur har tense se doori aur asar badal jaata hai.' },
    { title: 'Erzählendes Präsens (Narrative Present)', body: [ 'Novels frequently use Präsens instead of Präteritum for dramatic effect, pulling the reader into the immediate action rather than distant past narration.' ], hinglish: 'Novels mein aksar Pr\u00e4teritum ki jagah Pr\u00e4sens aata hai, taaki ghatna abhi hoti hui lage aur reader usme khinch jaaye. Par ek baat zaroori hai \u2014 ek baar yeh perspective chun liya to poore hisse mein use nibhaana padta hai; beech mein Pr\u00e4teritum aa jaaye to effect toot jaata hai.' },
    { title: 'Historisches Präsens (Historical Present)', body: [ '1815 endet der Wiener Kongress. 1939 beginnt der Zweite Weltkrieg. Historians intentionally use Präsens for completed historical events to create narrative immediacy — not because the events are ongoing.' ], hinglish: 'History likhne mein bhi Pr\u00e4sens aata hai \u2014 <span class="de">1939 beginnt der Zweite Weltkrieg</span> \u2014 aur iska matlab yeh nahi ki baat aaj ki hai. Yeh jaan-boojhkar kiya jaata hai taaki ghatna saamne hoti hui lage. Isliye ise <b>historisches Pr\u00e4sens</b> kehte hain, aur ise poore paragraph mein ek jaisa rakhna padta hai.' },
    { title: 'Futur ohne Bedeutung von Zukunft (Future Meaning Without Futur)', body: [ 'Morgen fliege ich nach Berlin. Nächste Woche beginnt das Semester. Präsens is preferred over Futur I for planned future events when a time expression already makes the future clear.' ], hinglish: 'Agar sentence mein pehle se koi future ka time word hai (<i>morgen</i>, <i>n\u00e4chste Woche</i>), to German seedha Pr\u00e4sens use karta hai \u2014 <b>werden</b> lagane ki zaroorat nahi. Learners aksar har future ke liye Futur I laga dete hain, aur wahi ise non-native bana deta hai.' },
    { title: 'Futur als Vermutung (Future as Assumption)', body: [ 'Er wird schon angekommen sein. Sie dürfte inzwischen schlafen. Das wird wohl stimmen. These express epistemic probability/assumption, not literal future time — a defining C2 nuance.' ], hinglish: 'Yahan is chapter ka sabse important nuance hai — <b>werden</b> aur <b>dürfte</b> aksar future ki baat hi nahi karte, balki <b>andaaza</b> batate hain. <span class="de">Er wird schon angekommen sein</span> matlab <i>shaayad woh pahunch chuka hoga</i>, aur <span class="de">Das wird wohl stimmen</span> matlab <i>yeh theek hi hoga</i>. Pehchaan ka tareeka: agar saath mein <i>schon</i>, <i>wohl</i> ya <i>inzwischen</i> hai, to baat andaaze ki hai, future ki nahi.' },
    { title: 'Register-spezifische Zeitwahl (Register-Based Tense Selection)', body: [ 'Academic: Die Studie zeigt..., Frühere Untersuchungen ergaben..., Es konnte festgestellt werden... Journalism: Breaking News → Historical Background → Commentary → Forecast, each with its own tense. Literature: tense shifts signal narrator perspective and stylistic intention.' ], hinglish: 'Register ke hisaab se tense badalta hai. Academic writing mein apni study Pr\u00e4sens mein aati hai (<span class="de">Die Studie zeigt</span>) par purani research Pr\u00e4teritum mein (<span class="de">Fr\u00fchere Untersuchungen ergaben</span>) \u2014 yeh farak dhyaan dene layak hai. Journalism mein ek hi article ke andar tense badalta rehta hai: taazi khabar, phir background, phir commentary, phir aage ka andaaza. Aur literature mein tense badalna narrator ka nazariya batata hai.' },
    {
      title: 'Futur II und die Form der Vermutung',
      body: [
        'The chapter\u2019s key nuance \u2014 <i>Er wird schon angekommen sein</i> \u2014 needs a form the earlier levels did not require, so here it is explicitly.',
        'Futur II is <b>werden</b> (position 2) + <b>Partizip II</b> + <b>haben</b> or <b>sein</b> at the very end. The auxiliary is the same one the Perfekt would take.'
      ],
      table: {
        head: ['Perfekt', 'Futur II', 'Reading'],
        rows: [
          ['er ist angekommen', 'er <b>wird</b> angekommen <b>sein</b>', 'he will probably have arrived'],
          ['sie hat es gelesen', 'sie <b>wird</b> es gelesen <b>haben</b>', 'she will probably have read it'],
          ['es hat gestimmt', 'es <b>wird</b> gestimmt <b>haben</b>', 'that was probably right'],
          ['\u2014 (present assumption)', 'sie <b>d\u00fcrfte</b> inzwischen schlafen', 'she is probably asleep by now'],
          ['\u2014 (present assumption)', 'das <b>wird</b> wohl stimmen', 'that is probably right']
        ]
      },
      note: 'Two readings, decided by context: with a future time marker it means <i>completed by then</i>; with <i>schon</i>, <i>wohl</i> or <i>sicher</i> it is an assumption about the past. And the modal stays in the present — <i>er wurde angekommen sein</i> is not German.',
      hinglish: 'Is chapter ki sabse khaas cheez — <span class="de">Er wird schon angekommen sein</span> — ke liye ek form chahiye jo pehle ke levels mein zaroori nahi thi, isliye woh yahan saaf-saaf de rahe hain. Futur II banta hai <b>werden</b> (position 2) + <b>Partizip II</b> + <b>haben</b> ya <b>sein</b> se, aur aakhri do sabse end mein aate hain. Auxiliary wahi rehta hai jo Perfekt mein hota — <i>ankommen</i> <b>sein</b> leta hai, isliye <b>angekommen sein</b>. Aur iske do matlab hote hain, jo context se tay hote hain: agar future ka time word hai to <i>tab tak ho chuka hoga</i>, aur agar <i>schon</i>, <i>wohl</i> ya <i>sicher</i> hai to yeh past ke baare mein andaaza hai. Ek baat pakki — <b>werden</b> khud present mein rehta hai; <i>er wurde angekommen sein</i> German nahi hai.'
    },
    { title: 'Meister-Tabelle', body: [ 'Tense mapped to its native function.' ], table: { head: ['Tense', 'Native Function'], rows: [ ['Präsens', 'Narrative / Future / Historical'], ['Präteritum', 'Narrative'], ['Perfekt', 'Conversation'], ['Plusquamperfekt', 'Background'], ['Futur I', 'Assumption / Formal Future'], ['Futur II', 'Completed Assumption'] ] }, hinglish: 'Har tense ka apna asli kaam \u2014 dhyaan do ki <b>Pr\u00e4sens</b> teen kaam karta hai (narration, future, history), aur <b>Futur I</b> ka asli kaam aksar andaaza hai, future nahi.' },
    { title: 'Typische Fehler (common learner mistakes)', body: [ 'Two of these are formal errors \u2014 a doubled <b>werden</b> and the wrong Futur II auxiliary. The other three are the C2 issue proper: a timeline or a chosen perspective that is not sustained.' ], mistakes: [
      { wrong: 'Morgen werde ich nach Berlin fliegen werden.', right: 'Morgen fliege ich nach Berlin.', why: 'Two errors: <b>werden</b> cannot be doubled, and with <i>morgen</i> already marking the future the Pr\u00e4sens is the natural choice.' },
      { wrong: 'Als er ankam, verlie\u00df der Zug bereits den Bahnhof.', right: 'Als er ankam, hatte der Zug den Bahnhof bereits verlassen.', why: 'The earlier event needs the Plusquamperfekt. With both verbs in the Pr\u00e4teritum the sequence collapses \u2014 the reader cannot tell which came first.' },
      { wrong: 'Er betrat den Raum. Alle schauen ihn an. Dann setzte er sich.', right: 'Er betrat den Raum. Alle schauten ihn an. Dann setzte er sich.', why: 'Within one narrative level the tense stays constant. A single Pr\u00e4sens sentence signals a change of perspective that is not intended here.' },
      { wrong: 'Er wird schon angekommen haben.', right: 'Er wird schon angekommen sein.', why: 'Futur II keeps the auxiliary of the Perfekt \u2014 <i>ankommen</i> takes <b>sein</b>, so it is <b>angekommen sein</b>.' },
      { wrong: 'Im Jahr 1939 beginnt der Krieg, der 1945 endete.', right: 'Im Jahr 1939 beginnt der Krieg, der 1945 endet. / \u2026 begann der Krieg, der 1945 endete.', why: 'The historical present has to be sustained. Mixing it with the Pr\u00e4teritum in the same sentence breaks the chosen perspective.' }
    ], hinglish: 'Do galtiyan form ki hain \u2014 <b>werden</b> do baar lagana, aur Futur II mein galat auxiliary. Baaki teen asli C2 ki baat hain: timeline ya chuna hua nazariya beech mein toot jaana.' },
    { title: 'Goethe-Prüfungstipps & Entscheidungshilfe', body: [ 'What is the communicative purpose? Narration? Academic reporting? Historical explanation? Prediction? Literary effect? Choose the most natural tense for that purpose.' ], note: 'Memory trick: imagine time as a camera. The event never changes. Only the camera angle changes. Verb tenses are the camera angles of German.', hinglish: 'Pehle yeh tay karo ki tum kya kar rahe ho \u2014 kahani sunana, research batana, history likhna, andaaza lagana, ya koi literary asar paida karna. Uske hisaab se tense chuno, aur phir use poore hisse mein nibhaao. Aur likhne ke baad do cheezein check karo: <b>werden</b> ek hi baar laga hai, aur Futur II mein auxiliary wahi hai jo Perfekt mein hota.' }
  ],
  reading: {
    title: 'Essay: Die Nacht, in der die Mauer fiel',
    titleEn: 'Reading A — Essay: the night the Wall fell',
    tokens: [
      { w: 'Es', role: 'plain', en: 'it', hi: 'यह', type: 'Pronomen · Nom.' },
      { w: 'ist', role: 'plain', en: 'is', hi: 'है', type: 'Verb · sein' },
      { w: 'kurz', role: 'plain', en: 'shortly', hi: 'थोड़ी देर', type: 'Adverb' },
      { w: 'nach', role: 'plain', en: 'after', hi: 'बाद', type: 'Preposition · Dat.' },
      { w: 'neunzehn', role: 'plain', en: 'nineteen', hi: 'उन्नीस', type: 'Number' },
      { w: 'Uhr', role: 'plain', en: 'o\'clock (Satzende)', hi: 'बजे (Satzende)', type: 'Noun · fem.' },
      { w: ',', plain: true },
      { w: 'als', role: 'plain', en: 'when', hi: 'जब', type: 'Konjunktion' },
      { w: 'ein', role: 'plain', en: 'a (masc.)', hi: 'एक', type: 'Article' },
      { w: 'Politbüromitglied', role: 'plain', en: 'Politburo member (Satzende)', hi: 'पोलितब्यूरो सदस्य (Satzende)', type: 'Noun · neut.' },
      { w: 'sich', role: 'plain', en: 'itself', hi: 'ख़ुद', type: 'Reflexivpronomen' },
      { w: 'verspricht', role: 'plain', en: 'misspeaks (Satzende)', hi: 'ग़लत बोल जाता है (Satzende)', type: 'Verb · sich versprechen (Nebensatz, Satzende)' },
      { w: '.', plain: true },
      { w: 'Von', role: 'r-historisches-praesens', en: 'from this moment on (introduces the historical present)', hi: 'इस पल से', type: 'Präposition · Dat.' },
      { w: 'diesem', role: 'r-historisches-praesens', en: 'this (neut. dat.)', hi: '', type: 'Determiner · Dat.' },
      { w: 'Moment', role: 'r-historisches-praesens', en: 'moment (Satzende)', hi: 'क्षण (Satzende)', type: 'Noun · masc.' },
      { w: 'an', role: 'r-historisches-praesens', en: '(Satzende, part of <i>von...an</i>)', hi: '', type: 'Preposition · Dat.' },
      { w: 'erzählt', role: 'plain', en: 'tells', hi: 'बताता है', type: 'Verb · erzählen' },
      { w: 'dieser', role: 'plain', en: 'this (masc.)', hi: 'यह', type: 'Determiner' },
      { w: 'Essay', role: 'plain', en: 'essay (Satzende)', hi: 'निबंध (Satzende)', type: 'Noun · masc.' },
      { w: 'die', role: 'plain', en: 'the (fem.)', hi: 'यह', type: 'Article' },
      { w: 'Ereignisse', role: 'plain', en: 'events (Satzende)', hi: 'घटनाएँ (Satzende)', type: 'Noun · plural (Satzende)' },
      { w: 'im', role: 'plain', en: 'in the', hi: 'में', type: 'Contraction · in dem' },
      { w: 'Präsens', role: 'plain', en: 'present tense (Satzende)', hi: 'वर्तमान काल (Satzende)', type: 'Noun · neut.' },
      { w: '.', plain: true },
      { w: 'Tausende', role: 'r-historisches-praesens', en: 'thousands (historical present, Satzende)', hi: 'हज़ारों (historical present, Satzende)', type: 'Noun · plural' },
      { w: 'strömen', role: 'r-historisches-praesens', en: 'stream (historical present — narrating a past event as if unfolding now)', hi: 'उमड़ पड़ते हैं (historical present)', type: 'Verb (Präsens, Historisches Präsens)', why: 'The historical present (<i>strömen</i> instead of <i>strömten</i>) pulls the reader directly into the unfolding night — a deliberate stylistic choice, not automatic grammar (this chapter).' },
      { w: 'noch', role: 'plain', en: 'still', hi: 'अभी भी', type: 'Adverb' },
      { w: 'in', role: 'plain', en: 'in', hi: 'में', type: 'Preposition · Dat.' },
      { w: 'derselben', role: 'plain', en: 'the same (fem. dat.)', hi: 'उसी', type: 'Determiner · Dat.' },
      { w: 'Nacht', role: 'plain', en: 'night (Satzende)', hi: 'रात (Satzende)', type: 'Noun · fem.' },
      { w: 'zu', role: 'plain', en: 'to', hi: 'की ओर', type: 'Preposition · Dat.' },
      { w: 'den', role: 'plain', en: 'the (plural dat.)', hi: 'इन', type: 'Article · Dat.' },
      { w: 'Grenzübergängen', role: 'plain', en: 'border crossings (Satzende)', hi: 'सीमा चौकियों (Satzende)', type: 'Noun · plural (Satzende)' },
      { w: '.', plain: true },
      { w: 'Was', role: 'plain', en: 'what', hi: 'जो', type: 'Relativpronomen' },
      { w: 'damals', role: 'r-praeteritum', en: 'back then (signals a shift back into the narrated past, Präteritum)', hi: 'उस समय', type: 'Adverb' },
      { w: 'wie', role: 'plain', en: 'like', hi: 'जैसा', type: 'Konjunktion' },
      { w: 'ein', role: 'plain', en: 'a (masc.)', hi: 'एक', type: 'Article' },
      { w: 'Missverständnis', role: 'plain', en: 'misunderstanding (Satzende)', hi: 'ग़लतफ़हमी (Satzende)', type: 'Noun · neut.' },
      { w: 'wirkte', role: 'r-praeteritum', en: 'seemed (Satzende, Präteritum — the historian\'s reflective distance)', hi: 'लग रहा था (Satzende, Präteritum)', type: 'Verb · wirken (Präteritum, Satzende)', why: 'The Präteritum here marks the historian\'s reflective, retrospective voice — contrasting with the immediacy of the historical present above (this chapter).' },
      { w: ',', plain: true },
      { w: 'gilt', role: 'plain', en: 'is considered', hi: 'माना जाता है', type: 'Verb · gelten als' },
      { w: 'heute', role: 'plain', en: 'today (Satzende)', hi: 'आज (Satzende)', type: 'Adverb' },
      { w: 'als', role: 'plain', en: 'as', hi: 'के रूप में', type: 'Preposition' },
      { w: 'einer', role: 'plain', en: 'one (fem. dat.)', hi: 'एक', type: 'Article · Dat.' },
      { w: 'der', role: 'plain', en: 'of the', hi: 'की', type: 'Article · Genitiv' },
      { w: 'folgenreichsten', role: 'plain', en: 'most consequential (Satzende)', hi: 'सबसे दूरगामी (Satzende)', type: 'Adjective · Superlativ' },
      { w: 'Versprecher', role: 'plain', en: 'slips of the tongue (Satzende)', hi: 'ज़बान की फिसलन (Satzende)', type: 'Noun · plural' },
      { w: 'der', role: 'plain', en: 'of the', hi: 'के', type: 'Article · Genitiv' },
      { w: 'Geschichte', role: 'plain', en: 'history (Satzende)', hi: 'इतिहास (Satzende)', type: 'Noun · fem.' },
      { w: '.', plain: true }
    ],
    translation: 'It is shortly after seven in the evening when a Politburo member misspeaks. From this moment on, this essay tells the events in the present tense. Thousands stream, that same night, towards the border crossings. What seemed like a misunderstanding back then is today considered one of history\'s most consequential slips of the tongue.',
    comprehension: [
      { q: 'Warum wechselt der Essay ins Präsens (<i>strömen</i>)?', options: ['Für narrative Unmittelbarkeit (Historisches Präsens)', 'Weil das Präteritum grammatisch falsch wäre', 'Aus Versehen'], answer: 0 },
      { q: 'Welche Funktion hat <i>wirkte</i> im Kontrast zu <i>strömen</i>?', options: ['Es markiert die reflektierende, distanzierte Erzählstimme', 'Es zeigt eine Vermutung', 'Es ist ein Fehler'], answer: 0 },
      { q: 'Ist die Wahl der Zeitform hier automatisch oder bewusst?', options: ['Eine bewusste stilistische Entscheidung', 'Rein automatisch', 'Zufällig'], answer: 0 }
    ]
  },

  readingBArchive: {
    title: 'Literarischer Romanausschnitt', titleEn: 'Reading B — Literary novel excerpt',
    tokens: [
      { w: 'Sie', role: 'plain', en: 'she', hi: 'voh', type: 'Pronomen · Nom.' },
      { w: 'öffnet', role: 'r-erzaehlendes-praesens', en: 'opens (Narrative Present, used in the novel for dramatic immediacy)', hi: 'kholti hai (Narrative Present, dramatic immediacy)', type: 'Verb (Präsens, Satzende)' },
      { w: 'die', role: 'plain', en: 'the (fem. akk.)', hi: 'darwaaza', type: 'Article' },
      { w: 'Tür', role: 'plain', en: 'door (Satzende)', hi: '(Satzende)', type: 'Noun · fem. (Satzende)' },
      { w: 'langsam', role: 'plain', en: 'slowly', hi: 'dheere se', type: 'Adverb' },
      { w: '.', plain: true }
    ],
    translation: 'She slowly opens the door.'
  },
  listening: {
    // Speakers reuse the chapter's Story Dialogue pair. New, related situation, natural spoken register.
    dialogue: [
      { id: 'C2_001_L001', speaker: 'Timo', gender: 'male', voice: 'de-DE-Neural2-D', de: 'Constanze, im Kommentar zum Wendejahr springst du ständig zwischen Präteritum und Präsens.', en: 'Constanze, in the commentary on the year of the Wende you keep jumping between preterite and present.' },
      { id: 'C2_001_L002', speaker: 'Constanze', gender: 'female', voice: 'de-DE-Neural2-F', de: 'Bewusst — sobald die Zeitzeugin spricht, wechsle ich ins Präsens, damit ihre Erinnerung lebendig wirkt.', en: 'Deliberately — as soon as the witness speaks, I switch to present tense so her memory feels alive.' },
      { id: 'C2_001_L003', speaker: 'Timo', gender: 'male', voice: 'de-DE-Neural2-D', de: 'Und danach fällst du wieder zurück ins Präteritum für die reine Chronologie?', en: 'And afterward you fall back into preterite for the plain chronology?' },
      { id: 'C2_001_L004', speaker: 'Constanze', gender: 'female', voice: 'de-DE-Neural2-F', de: 'Genau, so bleibt klar, was Erinnerung ist und was gesicherte Abfolge.', en: 'Exactly, that way it stays clear what is memory and what is established sequence.' }
    ],
    transcript: 'Constanze, im Kommentar zum Wendejahr springst du ständig zwischen Präteritum und Präsens. Bewusst — sobald die Zeitzeugin spricht, wechsle ich ins Präsens, damit ihre Erinnerung lebendig wirkt. Und danach fällst du wieder zurück ins Präteritum für die reine Chronologie? Genau, so bleibt klar, was Erinnerung ist und was gesicherte Abfolge.',
    translation: 'Constanze, in the commentary on the year of the Wende you keep jumping between preterite and present. Deliberately — as soon as the witness speaks, I switch to present tense so her memory feels alive. And afterward you fall back into preterite for the plain chronology? Exactly, that way it stays clear what is memory and what is established sequence.',
    tokens: [
      { w: 'Constanze' },
      { w: ',', plain: true },
      { w: 'im' },
      { w: 'Kommentar' },
      { w: 'zum' },
      { w: 'Wendejahr' },
      { w: 'springst' },
      { w: 'du' },
      { w: 'ständig' },
      { w: 'zwischen' },
      { w: 'Präteritum' },
      { w: 'und' },
      { w: 'Präsens' },
      { w: '.', plain: true },
      { w: 'Bewusst' },
      { w: '—', plain: true },
      { w: 'sobald' },
      { w: 'die' },
      { w: 'Zeitzeugin' },
      { w: 'spricht' },
      { w: ',', plain: true },
      { w: 'wechsle' },
      { w: 'ich' },
      { w: 'ins' },
      { w: 'Präsens' },
      { w: ',', plain: true },
      { w: 'damit' },
      { w: 'ihre' },
      { w: 'Erinnerung' },
      { w: 'lebendig' },
      { w: 'wirkt' },
      { w: '.', plain: true },
      { w: 'Und' },
      { w: 'danach' },
      { w: 'fällst' },
      { w: 'du' },
      { w: 'wieder' },
      { w: 'zurück' },
      { w: 'ins' },
      { w: 'Präteritum' },
      { w: 'für' },
      { w: 'die' },
      { w: 'reine' },
      { w: 'Chronologie' },
      { w: '?', plain: true },
      { w: 'Genau' },
      { w: ',', plain: true },
      { w: 'so' },
      { w: 'bleibt' },
      { w: 'klar' },
      { w: ',', plain: true },
      { w: 'was' },
      { w: 'Erinnerung' },
      { w: 'ist' },
      { w: 'und' },
      { w: 'was' },
      { w: 'gesicherte' },
      { w: 'Abfolge' },
      { w: '.', plain: true }
    ],
    questions: [
      { q: 'Wann wechselt Constanze ins Präsens?', qEn: 'When does Constanze switch to present tense?', options: ['für die ganze Dokumentation', 'sobald die Zeitzeugin spricht', 'nur am Anfang', 'nie'], optionsEn: ['for the whole documentation', 'as soon as the eyewitness speaks', 'only at the beginning', 'never'], answer: 1,
        explain: '"Sobald die Zeitzeugin spricht, wechsle ich ins Präsens."' },
      { q: 'Warum kehrt sie danach zum Präteritum zurück?', qEn: 'Why does she return to preterite afterward?', options: ['aus Versehen', 'für die reine Chronologie', 'weil das Präsens verboten ist', 'um Zeit zu sparen'], optionsEn: ['by accident', 'for pure chronology', 'because the present tense is forbidden', 'to save time'], answer: 1,
        explain: '"… fällst du wieder zurück ins Präteritum für die reine Chronologie."' }
    ]
  },
  speaking: [
    { task: "Constanze fragt, warum du im Kommentar zwischen Präteritum und Präsens springst.", taskEn: "Constanze asks why you jump between past and present in the commentary.", de: "Sobald die Zeitzeugin spricht, wechsle ich ins Präsens — das wirkt lebendiger.", en: "As soon as the witness speaks I switch to the present — that feels more vivid." },
    { task: "Erzähl der Redaktion das Wendejahr so, dass es unmittelbar wirkt.", taskEn: "Tell the editorial team about 1989 so it feels immediate.", de: "November 1989: die Menschen strömen zur Grenze, und die Wachen zögern.", en: "November 1989: people stream to the border, and the guards hesitate." },
    { task: "Ein Kollege ist seit Tagen nicht erreichbar. Formuliere eine Vermutung.", taskEn: "A colleague has been unreachable for days. Formulate an assumption.", de: "Er wird die Konferenz abgesagt und längst abgereist sein.", en: "He'll have cancelled the conference and left long ago." },
    { task: "Die Lektorin fragt, welche Perspektive das Präsens erzeugt.", taskEn: "The editor asks what perspective the present tense creates.", de: "Das Historische Präsens holt die Szene nah und nimmt der Erzählung die Distanz.", en: "The historical present brings the scene close and removes the narrative's distance." },
    { task: "Rollenspiel: Ihr redigiert einen Dokumentarfilm-Kommentar.", taskEn: "Role-play: you edit a documentary voice-over.", de: "Hier bleibt das Präsens, weil die Bilder laufen; im Rückblick nehmen wir das Plusquamperfekt.", en: "Here the present stays because the footage runs; in the flashback we take the past perfect." }
  ],
  writing: {
    tasks: [
      {
        id: 'w1',
        kind: 'rewrite',
        title: 'Change the tense perspective',
        mode: 'practice',
        prompt: 'Rewrite the Präteritum narrative below in the historic present to make it more immediate. Keep Perfekt or Plusquamperfekt only where the time logic requires it. Then note your three most important decisions in one short sentence each.',
        situation: {
          en: 'A short narrative about autumn 1989 is told in the Präteritum. Bring the scene closer to the reader by switching to the historic present.',
          hi: 'Autumn 1989 ki ek chhoti kahaani Präteritum mein hai. Historic present mein badal kar scene ko reader ke paas laao.'
        },
        promptHi: 'Neeche diye Präteritum varnan ko historic present mein dobara likho taaki woh zyada jeevant lage. Perfekt ya Plusquamperfekt sirf wahan rakho jahan samay ka tark iski maang kare. Phir apne teen sabse zaroori faisle ek-ek chhote sentence mein likho.',
        minWords: 70,
        maxWords: 150,
        source: {
          title: 'Präteritum narrative',
          de: 'Im Herbst 1989 stand sie zum ersten Mal an der Grenze. Monatelang hatte sie auf diesen Moment gewartet. Die Menschen drängten sich vor dem Schlagbaum, niemand wusste, was geschehen würde. Dann öffnete ein Soldat das Tor. Sie zögerte einen Augenblick, bevor sie den ersten Schritt machte.'
        },
        points: [
          { en: 'Präteritum → Präsens', hi: 'Präteritum → Präsens' },
          {
            en: 'Plusquamperfekt → Perfekt (anteriority to the new present)',
            hi: 'Plusquamperfekt → Perfekt (naye present se pehle)'
          },
          {
            en: 'würde-future in the past → Futur I / Präsens',
            hi: 'Bhoot mein bhavishya „würde“ → Futur I / Präsens'
          },
          { en: 'Three decisions noted', hi: 'Teen faisle likhe' }
        ],
        starters: ['Im Herbst 1989 steht sie zum ersten Mal …'],
        redemittel: [
          {
            label: 'Zeitverschiebung',
            items: [
              { de: 'stand → steht', en: 'stood → stands', hi: 'khadi thi → khadi hai' },
              {
                de: 'hatte gewartet → hat gewartet',
                en: 'had waited → has waited',
                hi: 'intezaar kiya tha → intezaar kiya hai'
              },
              {
                de: 'was geschehen würde → was geschehen wird',
                en: 'what would happen → what will happen',
                hi: 'kya hoga (bhoot se) → kya hoga'
              },
              {
                de: 'bevor sie … machte → bevor sie … macht',
                en: 'before she took → before she takes',
                hi: 'usse pehle ki woh … uthaaye'
              }
            ]
          }
        ],
        hints: [
          {
            point: 1,
            steps: [
              {
                en: 'The waiting happened before the (now present) moment → Perfekt.',
                hi: 'Intezaar (ab present) pal se pehle hua → Perfekt.'
              },
              'Monatelang hat sie …',
              'Monatelang hat sie auf diesen Moment gewartet.'
            ]
          },
          {
            point: 2,
            steps: [
              { en: 'Future seen from the present → wird.', hi: 'Present se dekha bhavishya → wird.' },
              'niemand weiß, was …',
              'Niemand weiß, was geschehen wird.'
            ]
          }
        ],
        checklist: [
          { en: 'All Präteritum forms shifted.', hi: 'Saare Präteritum roop badle.' },
          { en: 'Time logic consistent (Perfekt, Futur).', hi: 'Samay ka tark ek-sa (Perfekt, Futur).' },
          { en: 'Three decisions noted.', hi: 'Teen faisle likhe.' }
        ],
        models: [
          {
            label: 'Model',
            lines: [
              {
                de: 'Im Herbst 1989 steht sie zum ersten Mal an der Grenze. Monatelang hat sie auf diesen Moment gewartet. Die Menschen drängen sich vor dem Schlagbaum, niemand weiß, was geschehen wird. Dann öffnet ein Soldat das Tor. Sie zögert einen Augenblick, bevor sie den ersten Schritt macht.',
                en: 'In autumn 1989 she stands at the border for the first time. For months she has waited for this moment. People crowd in front of the barrier; nobody knows what will happen. Then a soldier opens the gate. She hesitates for a moment before she takes the first step.',
                hi: 'Autumn 1989 mein woh pehli baar border par khadi hai. Mahinon se usne is pal ka intezaar kiya hai. Log barrier ke saamne bheed lagaate hain, koi nahi jaanta ki kya hoga. Phir ek sainik gate kholta hai. Pehla kadam uthaane se pehle woh ek pal hichkichaati hai.'
              },
              {
                de: 'Meine wichtigsten Entscheidungen: 1. Alle Präteritumformen stehen im historischen Präsens, damit der Leser die Szene unmittelbar miterlebt. 2. „hatte gewartet“ wird zu „hat gewartet“, weil die Vorzeitigkeit nun relativ zur Gegenwart der Erzählung gilt. 3. Das „würde“ der Zukunft in der Vergangenheit wird zu „wird“, denn aus der neuen Perspektive liegt das Geschehen in der Zukunft.',
                en: 'My most important decisions: 1. All Präteritum forms are in the historic present so that the reader experiences the scene directly. 2. “hatte gewartet” becomes “hat gewartet”, because anteriority now refers to the narrative present. 3. The “würde” of the future-in-the-past becomes “wird”, because from the new perspective the event lies in the future.',
                hi: 'Mere sabse zaroori faisle: 1. Saare Präteritum roop historic present mein hain, taaki reader scene ko seedha jeeye. 2. „hatte gewartet“ bana „hat gewartet“, kyunki pehle hone ka rishta ab kahaani ke present se hai. 3. Bhoot mein bhavishya wala „würde“ bana „wird“, kyunki naye nazariye se ghatna bhavishya mein hai.'
              }
            ],
            notes: [
              {
                en: 'The whole tense system shifts one step: Präteritum → Präsens, Plusquamperfekt → Perfekt, würde + Inf. → Futur I.',
                hi: 'Poora tense system ek kadam khisakta hai: Präteritum → Präsens, Plusquamperfekt → Perfekt, würde + Inf. → Futur I.'
              },
              {
                en: '„Im Herbst 1989“ stays: the time adverb keeps the reader oriented while the present creates closeness.',
                hi: '„Im Herbst 1989“ rehta hai: samay ka adverb reader ko disha deta hai jabki present nazdeeki laata hai.'
              },
              {
                en: '„niemand weiß, was geschehen wird“ could also be „was geschieht“ — Präsens with future meaning is common; Futur I stresses uncertainty.',
                hi: '„niemand weiß, was geschehen wird“ „was geschieht“ bhi ho sakta hai — bhavishya arth wala Präsens aam hai; Futur I anishchitata par zor deta hai.'
              }
            ],
            why: {
              en: 'The rewrite shows that changing the narrative tense is not a word-by-word substitution but a shift of the whole time system: each form moves relative to the new reference point. Getting the Plusquamperfekt and the future-in-the-past right is what separates a mechanical change from a native-level one.',
              hi: 'Rewrite dikhaata hai ki kahaani ka tense badalna shabd-dar-shabd badlaav nahi, balki poore samay system ka khisakna hai: har roop naye sandarbh bindu ke hisaab se chalta hai. Plusquamperfekt aur bhoot mein bhavishya ko sahi karna hi mechanical badlaav ko native-star ke badlaav se alag karta hai.'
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
        kind: 'rewrite',
        title: 'Newspaper report → literary narrative',
        mode: 'practice',
        prompt: 'Rewrite the factual newspaper report below as the opening of a literary narrative. Change register and tense choice accordingly (e.g. Präteritum, inner perspective, Plusquamperfekt for what happened before). Then note your three most important decisions in one short sentence each.',
        situation: {
          en: 'A short news report about a rescued sailor becomes the opening of a story told from his perspective.',
          hi: 'Bachaaye gaye naavik ki chhoti news report uske nazariye se kahi gayi kahaani ki shuruaat banti hai.'
        },
        promptHi: 'Neeche diye tathyaatmak akhbaar report ko ek saahityik kahaani ki shuruaat ke roop mein dobara likho. Register aur tense chunaav usi hisaab se badlo (jaise Präteritum, andar ka nazariya, pehle hui baaton ke liye Plusquamperfekt). Phir apne teen sabse zaroori faisle ek-ek chhote sentence mein likho.',
        minWords: 70,
        maxWords: 150,
        source: {
          title: 'Newspaper report',
          de: 'Hamburg. Am Montagabend ist ein 72-jähriger Segler nach drei Tagen auf See sicher in den Hafen zurückgekehrt. Er war wegen eines Motorschadens in Seenot geraten. Die Küstenwache hatte die Suche am Sonntag aufgenommen. Der Mann ist leicht unterkühlt, aber unverletzt.'
        },
        points: [
          { en: 'Narrative Präteritum', hi: 'Kahaani ka Präteritum' },
          { en: 'Plusquamperfekt for the backstory', hi: 'Pichhli kahaani ke liye Plusquamperfekt' },
          { en: 'Inner perspective, literary register', hi: 'Andar ka nazariya, saahityik register' },
          { en: 'Keep all facts; three decisions', hi: 'Saare facts rakho; teen faisle' }
        ],
        starters: ['Drei Tage lang hatte er nur das Meer gesehen.'],
        redemittel: [
          {
            label: 'Erzählstil',
            items: [
              { de: 'Drei Tage lang hatte er …', en: 'For three days he had …', hi: 'Teen din tak usne …' },
              {
                de: 'Als …, hatte er noch geglaubt, …',
                en: 'When …, he had still believed …',
                hi: 'Jab …, tab bhi usne socha tha …'
              },
              {
                de: 'Jetzt schoben sich … aus dem Dunst.',
                en: 'Now … emerged from the haze.',
                hi: 'Ab … dhundh se ubhre.'
              },
              { de: 'Was er nicht wusste: …', en: 'What he did not know: …', hi: 'Jo woh nahi jaanta tha: …' }
            ]
          }
        ],
        hints: [
          {
            point: 1,
            steps: [
              {
                en: 'Everything before the arrival → Plusquamperfekt.',
                hi: 'Pahunchne se pehle ka sab → Plusquamperfekt.'
              },
              'Drei Tage lang hatte er …',
              'Drei Tage lang hatte er nur das Meer gesehen.'
            ]
          },
          {
            point: 2,
            steps: [
              {
                en: 'The arrival itself → Präteritum, seen through his eyes.',
                hi: 'Pahunchna khud → Präteritum, uski aankhon se.'
              },
              'Jetzt, am Montagabend, …',
              'Jetzt, am Montagabend, schoben sich die Lichter des Hafens aus dem Dunst.'
            ]
          }
        ],
        checklist: [
          {
            en: 'All facts kept (age, engine, coastguard, Sunday, Monday, condition).',
            hi: 'Saare facts rakhe (umar, engine, coast guard, Sunday, Monday, halat).'
          },
          { en: 'Tenses: Präteritum + Plusquamperfekt.', hi: 'Tenses: Präteritum + Plusquamperfekt.' },
          { en: 'Three decisions noted.', hi: 'Teen faisle likhe.' }
        ],
        models: [
          {
            label: 'Model',
            lines: [
              {
                de: 'Drei Tage lang hatte er nur das Meer gesehen. Als der Motor verstummt war, hatte er noch geglaubt, er werde ihn selbst wieder in Gang bringen. Dass die Küstenwache am Sonntag mit der Suche begonnen hatte, wusste er nicht. Jetzt, am Montagabend, schoben sich die Lichter des Hamburger Hafens aus dem Dunst. Er fror bis in die Knochen, aber er war unverletzt. Zweiundsiebzig, dachte er, und noch einmal davongekommen.',
                en: 'For three days he had seen nothing but the sea. When the engine had fallen silent, he had still believed he would get it going again himself. He did not know that the coastguard had begun the search on Sunday. Now, on Monday evening, the lights of Hamburg harbour emerged from the haze. He was frozen to the bone, but he was unhurt. Seventy-two, he thought, and escaped once again.',
                hi: 'Teen din tak usne sirf samundar dekha tha. Jab engine chup ho gaya tha, tab bhi use laga tha ki woh khud use phir chala lega. Use nahi pata tha ki coast guard ne Sunday ko talaash shuru kar di thi. Ab, Monday ki shaam, Hamburg port ki roshniyaan dhundh se ubhar rahi thi. Woh haddiyon tak thithur raha tha, lekin use chot nahi lagi thi. Bahattar saal, usne socha, aur phir se bach nikla.'
              },
              {
                de: 'Meine wichtigsten Entscheidungen: 1. Die Rückkehr erzähle ich im Präteritum, alles Vorherige im Plusquamperfekt, damit die Zeitebenen klar getrennt sind. 2. Statt der Außensicht des Berichts wähle ich die Innensicht des Seglers. 3. Sachliche Begriffe wie „leicht unterkühlt“ werden zu sinnlichen Bildern.',
                en: 'My most important decisions: 1. I narrate the return in the Präteritum and everything before it in the Plusquamperfekt, so that the time levels are clearly separated. 2. Instead of the report’s external view, I choose the sailor’s inner perspective. 3. Factual terms such as “leicht unterkühlt” become sensory images.',
                hi: 'Mere sabse zaroori faisle: 1. Vaapsi ko main Präteritum mein aur usse pehle ka sab Plusquamperfekt mein kehta hoon, taaki samay ke star saaf alag rahein. 2. Report ke baahar ke nazariye ki jagah main naavik ka andar ka nazariya chunta hoon. 3. „leicht unterkühlt“ jaise tathyaatmak shabd indriya-bimb ban jaate hain.'
              }
            ],
            notes: [
              {
                en: 'All report facts are kept: three days at sea, engine failure, coastguard search from Sunday, return on Monday evening, Hamburg, age 72, cold but unhurt.',
                hi: 'Report ke saare facts bache hain: samundar mein teen din, engine kharaab, Sunday se coast guard ki talaash, Monday shaam vaapsi, Hamburg, umar 72, thanda lekin bina chot.'
              },
              {
                en: '„er werde … in Gang bringen“: Konjunktiv I in reported thought keeps the distance of the past belief.',
                hi: '„er werde … in Gang bringen“: vichaar mein Konjunktiv I purane vishwaas ki doori banaaye rakhta hai.'
              },
              {
                en: '„Er fror bis in die Knochen“ intensifies „leicht unterkühlt“ — a literary liberty, see the flag.',
                hi: '„Er fror bis in die Knochen“ „leicht unterkühlt“ ko tez karta hai — saahityik chhoot, flag dekho.'
              }
            ],
            why: {
              en: 'The model turns a report into narrative by reorganising time rather than adding events: the present of the story is the arrival (Präteritum), and the backstory is folded in through the Plusquamperfekt. The inner perspective („wusste er nicht“, „dachte er“) and the final elliptical sentence create a literary voice while the facts stay intact.',
              hi: 'Model ghatnaayein jodne ki jagah samay ko dobara vyavasthit karke report ko kahaani banata hai: kahaani ka present pahunchna hai (Präteritum), aur pichhli kahaani Plusquamperfekt se andar laayi jaati hai. Andar ka nazariya („wusste er nicht“, „dachte er“) aur aakhri adhoora sentence saahityik awaaz banaate hain jabki facts bane rehte hain.'
            }
          }
        ],
        review: {
          status: 'human-reviewed',
          note: 'Drafted by Claude, then checked and approved by a fluent human German reviewer on 2026-12-04.',
          flags: [
            'Literary liberties: his belief that he could repair the engine, „fror bis in die Knochen“ (source: „leicht unterkühlt“) and the closing thought are invented inner perspective, as the task requires; no new events are added.'
          ]
        }
      },
      {
        id: 'w3',
        kind: 'essay',
        title: 'Essay',
        mode: 'practice',
        prompt: 'Write a C2 essay demonstrating sophisticated tense control across multiple registers (academic, journalistic, literary).',
        topic: {
          de: 'Wie verändert die ständige Verfügbarkeit von Nachrichten unser Verhältnis zur Vergangenheit und zur Zukunft?',
          en: 'How does the constant availability of news change our relationship to the past and the future?'
        },
        situation: {
          en: 'Topic: “Wie verändert die ständige Verfügbarkeit von Nachrichten unser Verhältnis zur Vergangenheit und zur Zukunft?” Essay for a cultural magazine.',
          hi: 'Topic: “Wie verändert die ständige Verfügbarkeit von Nachrichten unser Verhältnis zur Vergangenheit und zur Zukunft?” Ek saanskritik magazine ke liye essay.'
        },
        promptHi: 'Ek C2 essay likho jo kai registers (academic, journalistic, saahityik) mein tenses par sookshm niyantran dikhaaye.',
        minWords: 300,
        maxWords: 400,
        points: [
          { en: 'Then and now (Präteritum vs. Präsens)', hi: 'Tab aur ab (Präteritum vs. Präsens)' },
          { en: 'Relationship to the past', hi: 'Ateet se rishta' },
          { en: 'Relationship to the future (Futur, Konjunktiv)', hi: 'Bhavishya se rishta (Futur, Konjunktiv)' },
          { en: 'Weighed conclusion', hi: 'Tola hua nishkarsh' }
        ],
        starters: ['Noch vor wenigen Jahrzehnten erfuhr man …', 'Heute …'],
        redemittel: [
          {
            label: 'Tempus als Stilmittel',
            items: [
              {
                de: 'Noch vor wenigen Jahrzehnten erfuhr man …',
                en: 'Only a few decades ago, people learned …',
                hi: 'Kuch dashak pehle tak log … jaante the'
              },
              { de: 'Wer … verpasst hatte, …', en: 'Anyone who had missed …', hi: 'Jo … chook gaya tha …' },
              {
                de: 'Man denke an …: Eine Eilmeldung leuchtet auf …',
                en: 'Think of …: a news alert lights up …',
                hi: '… ke baare mein socho: ek breaking news chamakti hai …'
              },
              {
                de: '… wird man sich künftig erkämpfen müssen.',
                en: '… will have to be fought for in future.',
                hi: '… ke liye aage ladna padega'
              }
            ]
          }
        ],
        hints: [
          {
            point: 0,
            steps: [
              {
                en: 'Contrast a past routine (Präteritum) with today (Präsens).',
                hi: 'Purani aadat (Präteritum) ki aaj (Präsens) se tulna.'
              },
              'Noch vor wenigen Jahrzehnten …, heute …',
              'Noch vor wenigen Jahrzehnten erfuhr man einmal am Tag, was in der Welt geschehen war; heute erreichen uns Nachrichten in Echtzeit.'
            ]
          },
          {
            point: 1,
            steps: [
              {
                en: 'Use a short scene in the historic present for immediacy.',
                hi: 'Jeevantta ke liye historic present mein chhota scene.'
              },
              'Am Morgen meldet …',
              'Am Morgen meldet eine Nachrichtenseite ein Erdbeben; am Abend ist das Thema verschwunden.'
            ]
          },
          {
            point: 2,
            steps: [
              {
                en: 'Future speculation: Futur I, Konjunktiv II.',
                hi: 'Bhavishya ka anumaan: Futur I, Konjunktiv II.'
              },
              'Wird …? Würde …?',
              'Wird die Wahl gewonnen werden? Die ständige Spekulation lässt die Gegenwart kaum zur Ruhe kommen.'
            ]
          }
        ],
        checklist: [
          { en: 'At least five tenses used purposefully.', hi: 'Kam se kam paanch tenses soch-samajh kar.' },
          {
            en: 'Register shifts visible (academic, journalistic, literary).',
            hi: 'Register badlaav dikhte hain (academic, journalistic, saahityik).'
          },
          { en: '300–400 words.', hi: '300–400 words.' }
        ],
        models: [
          {
            label: 'Standard',
            lines: [
              {
                de: 'Noch vor wenigen Jahrzehnten erfuhr man von den Ereignissen der Welt einmal am Tag: morgens aus der Zeitung, abends aus der Tagesschau. Wer etwas verpasst hatte, musste bis zur nächsten Ausgabe warten. Heute dagegen erreichen uns Nachrichten in Echtzeit, rund um die Uhr und auf jedem Gerät. Diese Entwicklung verändert nicht nur, wie viel wir wissen, sondern auch, wie wir Zeit wahrnehmen.',
                en: 'Only a few decades ago, people learned about world events once a day: in the morning from the newspaper, in the evening from the television news. Anyone who had missed something had to wait for the next edition. Today, by contrast, news reaches us in real time, around the clock and on every device. This development changes not only how much we know, but also how we perceive time.',
                hi: 'Kuch dashak pehle tak log duniya ki ghatnaaon ke baare mein din mein ek baar jaante the: subah akhbaar se, shaam ko TV news se. Jo kuch chook gaya tha, use agle ank ka intezaar karna padta tha. Aaj iske ulat khabrein real time mein, chaubees ghante aur har device par pahunchti hain. Yeh badlaav sirf yeh nahi badalta ki hum kitna jaante hain, balki yeh bhi ki hum samay ko kaise mehsoos karte hain.'
              },
              {
                de: 'Am deutlichsten zeigt sich das im Umgang mit der Vergangenheit. Früher wurde ein Ereignis berichtet, kommentiert und schließlich eingeordnet; zwischen dem Geschehen und seiner Deutung lagen Tage oder Wochen. Heute ist eine Meldung oft schon veraltet, bevor sie überhaupt verstanden worden ist. Was gestern geschehen ist, wirkt wie ferne Geschichte, weil inzwischen hundert neue Schlagzeilen erschienen sind.',
                en: 'This is most evident in how we deal with the past. In the past, an event was reported, commented on and finally put into context; days or weeks lay between the event and its interpretation. Today a report is often already outdated before it has even been understood. What happened yesterday seems like distant history, because a hundred new headlines have appeared in the meantime.',
                hi: 'Yeh sabse saaf ateet se nipatne mein dikhta hai. Pehle kisi ghatna ki report hoti thi, us par tippani hoti thi aur aakhir mein use sandarbh mein rakha jaata tha; ghatna aur uski vyakhya ke beech din ya hafte hote the. Aaj ek khabar aksar samjhi jaane se pehle hi puraani ho jaati hai. Jo kal hua, woh door ka itihaas lagta hai, kyunki is beech sau nayi headlines aa chuki hain.'
              },
              {
                de: 'Ein Beispiel macht das anschaulich. Am Morgen meldet eine Nachrichtenseite ein Erdbeben; bis zum Mittag sind die ersten Opferzahlen veröffentlicht, am Abend ist das Thema von der Startseite verschwunden. Wer am nächsten Tag nach den Folgen fragt, findet kaum noch Informationen. Die Vergangenheit schrumpft so auf wenige Stunden zusammen.',
                en: 'An example makes this clear. In the morning a news site reports an earthquake; by midday the first casualty figures have been published, and by the evening the topic has disappeared from the homepage. Anyone who asks about the consequences the next day finds hardly any information. The past thus shrinks to a few hours.',
                hi: 'Ek udaaharan ise saaf karta hai. Subah ek news site bhookamp ki khabar deti hai; dopahar tak pehle mritakon ke aankde chhap jaate hain, shaam tak vishay homepage se gaayab ho jaata hai. Jo agle din parinaamon ke baare mein poochhta hai, use mushkil se jaankari milti hai. Is tarah ateet kuch ghanton mein simat jaata hai.'
              },
              {
                de: 'Auch unser Verhältnis zur Zukunft hat sich verändert. Prognosen, Umfragen und Liveticker erzeugen den Eindruck, man könne Entwicklungen fast in Echtzeit vorhersehen. Wird die Wahl gewonnen werden? Wird der Kurs morgen fallen? Die ständige Spekulation über das, was kommen wird, lässt die Gegenwart kaum noch zur Ruhe kommen.',
                en: 'Our relationship to the future has also changed. Forecasts, polls and live tickers create the impression that developments can be foreseen almost in real time. Will the election be won? Will the share price fall tomorrow? Constant speculation about what is to come hardly lets the present settle any more.',
                hi: 'Bhavishya se hamara rishta bhi badla hai. Anumaan, surveys aur live tickers yeh ehsaas dete hain ki badlaav lagbhag real time mein pehle se dekhe ja sakte hain. Kya chunaav jeeta jaayega? Kya kal share ka daam girega? Aane waale par lagaataar anumaan vartamaan ko mushkil se shaant hone deta hai.'
              },
              {
                de: 'Gleichzeitig wäre es zu einfach, nur die Nachteile zu sehen. Nie zuvor konnten so viele Menschen so schnell auf Informationen zugreifen. Wer heute etwas über ein historisches Ereignis erfahren möchte, findet Archive, Dokumentationen und Zeitzeugenberichte, die früher nur Fachleuten zugänglich waren.',
                en: 'At the same time, it would be too simple to see only the disadvantages. Never before have so many people been able to access information so quickly. Anyone who wants to learn about a historical event today finds archives, documentaries and eyewitness accounts that used to be accessible only to experts.',
                hi: 'Saath hi sirf nuksaan dekhna bahut aasaan hoga. Pehle kabhi itne log itni jaldi jaankari tak nahi pahunch sakte the. Jo aaj kisi aitihaasik ghatna ke baare mein jaanna chahta hai, use archives, documentaries aur pratyakshdarshiyon ke bayaan milte hain jo pehle sirf visheshagyon ke liye uplabdh the.'
              },
              {
                de: 'Entscheidend ist daher, wie wir mit dieser Fülle umgehen. Wer bewusst auswählt, längere Hintergrundberichte liest und sich Zeit nimmt, um Ereignisse einzuordnen, kann die Vergangenheit sogar besser verstehen als frühere Generationen. Wer dagegen nur Schlagzeilen konsumiert, wird die Welt als endlose Gegenwart erleben.',
                en: 'What matters, therefore, is how we deal with this abundance. Anyone who chooses consciously, reads longer background reports and takes time to put events into context can even understand the past better than earlier generations. Anyone who only consumes headlines, on the other hand, will experience the world as an endless present.',
                hi: 'Isliye nirnaayak yeh hai ki hum is bharmaar se kaise nipatte hain. Jo soch-samajh kar chunta hai, lambi background reports padhta hai aur ghatnaaon ko sandarbh mein rakhne ke liye samay leta hai, woh ateet ko pichhli peedhiyon se bhi behtar samajh sakta hai. Iske ulat jo sirf headlines padhta hai, woh duniya ko ek ant-heen vartamaan ki tarah jeeyega.'
              },
              {
                de: 'Die ständige Verfügbarkeit von Nachrichten hat unser Zeitgefühl also tiefgreifend verändert. Ob wir dadurch geschichtsvergessener oder aufgeklärter werden, hängt letztlich nicht von der Technik ab, sondern von unserer Bereitschaft, innezuhalten.',
                en: 'The constant availability of news has therefore profoundly changed our sense of time. Whether this makes us more forgetful of history or more enlightened ultimately depends not on technology, but on our willingness to pause.',
                hi: 'Khabron ki lagaataar uplabdhta ne isliye hamaare samay ke ehsaas ko gehraai se badla hai. Isse hum itihaas bhoolne wale banenge ya zyada jaagruk, yeh aakhir mein technology par nahi, balki ruk kar sochne ki hamaari taiyaari par nirbhar hai.'
              }
            ],
            notes: [
              {
                en: 'Tense map: Präteritum for the past routine (erfuhr, wurde berichtet), Plusquamperfekt for anteriority (verpasst hatte), Perfekt for recent events (ist geschehen, sind erschienen), Präsens for general truths, Futur I for speculation and prediction (wird … erleben).',
                hi: 'Tense naksha: purani aadat ke liye Präteritum (erfuhr, wurde berichtet), pehle hone ke liye Plusquamperfekt (verpasst hatte), haal ki ghatnaaon ke liye Perfekt (ist geschehen, sind erschienen), saamaanya satya ke liye Präsens, anumaan aur bhavishyavaani ke liye Futur I (wird … erleben).'
              },
              {
                en: 'The earthquake paragraph uses the scenic present typical of journalism: it makes one day feel like a sequence of live updates.',
                hi: 'Bhookamp wala paragraph journalism ka scenic present use karta hai: ek din ko live updates ki kadi jaisa banata hai.'
              },
              {
                en: '„bevor sie überhaupt verstanden worden ist“ — Perfekt Passiv: the understanding (which never happens) is placed before the moment of being outdated.',
                hi: '„bevor sie überhaupt verstanden worden ist“ — Perfekt Passiv: samajhna (jo kabhi hota hi nahi) puraane hone ke pal se pehle rakha gaya hai.'
              }
            ]
          },
          {
            label: 'Advanced',
            lines: [
              {
                de: 'Es gehört zu den Paradoxien der Gegenwart, dass wir über das Geschehen der Welt noch nie so umfassend informiert waren – und es zugleich noch nie so rasch vergessen haben. Wer vor vierzig Jahren die Abendnachrichten verpasst hatte, erfuhr am nächsten Morgen aus der Zeitung, was sich ereignet hatte. Heute wird jede Meldung im Minutentakt aktualisiert, ergänzt, korrigiert und schließlich von der nächsten verdrängt.',
                en: 'It is one of the paradoxes of the present that we have never been so comprehensively informed about world events — and at the same time have never forgotten them so quickly. Anyone who had missed the evening news forty years ago learned from the newspaper the next morning what had happened. Today every report is updated, supplemented, corrected and finally displaced by the next one minute by minute.',
                hi: 'Vartamaan ka ek virodhaabhaas hai ki hum duniya ki ghatnaaon ke baare mein kabhi itne poore taur par soochit nahi the — aur saath hi unhe kabhi itni jaldi nahi bhoole. Chaalees saal pehle jo shaam ki khabrein chook gaya tha, use agli subah akhbaar se pata chalta tha ki kya hua tha. Aaj har khabar minute-dar-minute update, poori, sudhaari aur aakhir mein agli se hata di jaati hai.'
              },
              {
                de: 'Diese Beschleunigung wirkt zunächst auf unser Verhältnis zur Vergangenheit. Historisches Bewusstsein setzt Distanz voraus: Ein Ereignis muss abgeschlossen sein, ehe es gedeutet werden kann. Im Strom der Liveticker aber ist nichts je abgeschlossen. Was gestern noch als Zäsur galt, wird morgen als Randnotiz erscheinen – sofern es überhaupt erinnert wird. Die Vergangenheit verliert damit ihre Tiefe; sie wird zum Archiv, das zwar jederzeit abrufbar ist, aber kaum noch befragt wird.',
                en: 'This acceleration first affects our relationship to the past. Historical awareness presupposes distance: an event must be concluded before it can be interpreted. In the stream of live tickers, however, nothing is ever concluded. What was still considered a turning point yesterday will appear tomorrow as a footnote — if it is remembered at all. The past thus loses its depth; it becomes an archive that can be accessed at any time but is hardly ever questioned.',
                hi: 'Yeh tezi pehle ateet se hamaare rishte par asar karti hai. Aitihaasik chetna doori maangti hai: kisi ghatna ka poora hona zaroori hai, usse pehle ki uski vyakhya ho sake. Lekin live tickers ki dhaara mein kuch bhi kabhi poora nahi hota. Jo kal tak mod maana gaya, woh kal ek chhoti tippani lagega — agar use yaad bhi kiya gaya. Isse ateet apni gehraai kho deta hai; woh ek archive ban jaata hai jo kabhi bhi khula hai, lekin jisse mushkil se sawaal poochhe jaate hain.'
              },
              {
                de: 'Man denke an einen beliebigen Sommerabend: Eine Eilmeldung leuchtet auf, ein Minister ist zurückgetreten. Binnen Minuten kursieren Kommentare, Mutmaßungen, erste Bilanzen seiner Amtszeit. Noch bevor er seine Erklärung beendet hat, steht das Urteil der Öffentlichkeit fest. Am nächsten Morgen wird kaum jemand mehr darüber sprechen.',
                en: 'Think of any summer evening: a news alert lights up — a minister has resigned. Within minutes, comments, speculation and first assessments of his term of office are circulating. Even before he has finished his statement, the public’s verdict is settled. The next morning hardly anyone will still be talking about it.',
                hi: 'Kisi bhi garmi ki shaam ke baare mein socho: ek breaking news chamakti hai, ek mantri ne istifa de diya hai. Kuch minuton mein tippaniyaan, anumaan, unke kaarya-kaal ka pehla hisaab ghoomne lagta hai. Unka bayaan khatam hone se pehle hi janta ka faisla tay ho jaata hai. Agli subah shaayad hi koi iske baare mein baat karega.'
              },
              {
                de: 'Nicht minder tiefgreifend ist der Wandel im Verhältnis zur Zukunft. Die permanente Berichterstattung über Prognosen, Hochrechnungen und Szenarien erzeugt die Illusion, das Kommende sei bereits in der Gegenwart enthalten. Zukunft erscheint nicht mehr als offener Möglichkeitsraum, sondern als Abfolge von Risiken, die es rechtzeitig zu erkennen gilt. Wer ständig liest, was geschehen könnte, verlernt womöglich, sich vorzustellen, was geschehen sollte.',
                en: 'No less profound is the change in our relationship to the future. Permanent reporting on forecasts, projections and scenarios creates the illusion that what is to come is already contained in the present. The future no longer appears as an open space of possibilities, but as a sequence of risks that must be recognised in time. Anyone who constantly reads what could happen may forget how to imagine what should happen.',
                hi: 'Bhavishya se rishte mein badlaav bhi utna hi gehra hai. Anumaanon, projections aur scenarios par lagaataar reporting yeh bhram paida karti hai ki aane wala pehle se vartamaan mein maujood hai. Bhavishya ab sambhaavnaaon ki khuli jagah nahi, balki khatron ki kadi lagta hai jinhe samay par pehchaanna hai. Jo lagaataar padhta hai ki kya ho sakta hai, woh shaayad yeh kalpana karna bhool jaata hai ki kya hona chahiye.'
              },
              {
                de: 'Gleichwohl wäre es verfehlt, in diesem Befund nur einen Verlust zu sehen. Digitale Archive haben historisches Wissen in einem Maße demokratisiert, das frühere Generationen sich kaum hätten vorstellen können. Zeitzeugnisse, die jahrzehntelang in Bibliotheken verborgen gelegen hatten, sind heute mit wenigen Klicks zugänglich.',
                en: 'Nevertheless, it would be wrong to see only a loss in this finding. Digital archives have democratised historical knowledge to an extent that earlier generations could hardly have imagined. Historical documents that had lain hidden in libraries for decades are now accessible with a few clicks.',
                hi: 'Phir bhi is nishkarsh mein sirf nuksaan dekhna galat hoga. Digital archives ne aitihaasik gyaan ko us had tak loktantrik banaaya hai jiski pichhli peedhiyaan mushkil se kalpana kar paati. Jo aitihaasik dastaavez dashakon tak libraries mein chhipe pade the, woh aaj kuch clicks mein uplabdh hain.'
              },
              {
                de: 'Ob die ständige Verfügbarkeit von Nachrichten uns zu Gefangenen einer endlosen Gegenwart macht oder zu besser informierten Zeitgenossen, ist daher keine Frage der Technik, sondern eine der Haltung. Erinnern und Vorausdenken erfordern Muße – und gerade sie wird man sich künftig bewusst erkämpfen müssen.',
                en: 'Whether the constant availability of news makes us prisoners of an endless present or better-informed contemporaries is therefore not a question of technology but one of attitude. Remembering and thinking ahead require leisure — and it is precisely this that we will have to fight for consciously in future.',
                hi: 'Khabron ki lagaataar uplabdhta hamein ant-heen vartamaan ke qaidi banaati hai ya behtar soochit samkaaleen, yeh isliye technology ka nahi balki nazariye ka sawaal hai. Yaad rakhna aur aage sochna fursat maangte hain — aur theek isi ke liye hamein aage jaan-boojh kar ladna padega.'
              }
            ],
            notes: [],
            why: {
              en: 'The essay uses tense as a stylistic and argumentative tool across registers: an academic present for theses (setzt voraus, erzeugt), a Präteritum–Plusquamperfekt contrast for the past (verpasst hatte, erfuhr, sich ereignet hatte), a journalistic scenic present with Perfekt and Futur I in the vignette, Konjunktiv II past for the counterfactual (hätten vorstellen können) and a modal Futur at the end (wird … erkämpfen müssen). The tense system mirrors the thesis itself — the collapse of past and future into an endless present.',
              hi: 'Essay registers ke paar tense ko style aur tark ke aujaar ki tarah use karta hai: thesis ke liye academic present (setzt voraus, erzeugt), ateet ke liye Präteritum–Plusquamperfekt tulna (verpasst hatte, erfuhr, sich ereignet hatte), chhote scene mein Perfekt aur Futur I ke saath journalistic scenic present, kaalpanik ke liye Konjunktiv II past (hätten vorstellen können) aur ant mein modal Futur (wird … erkämpfen müssen). Tense system khud thesis ko dikhaata hai — ateet aur bhavishya ka ant-heen vartamaan mein simat jaana.'
            }
          }
        ],
        review: {
          status: 'human-reviewed',
          note: 'Drafted by Claude, then checked and approved by a fluent human German reviewer on 2026-12-04.'
        }
      }
    ]
  },
  exercises: {
    mcq: { q: 'Why do historians write <i>1815 endet der Wiener Kongress</i> instead of <i>endete</i>?', options: ['To create narrative immediacy (Historical Present)', 'Because Präteritum is grammatically incorrect here', 'Because the Congress is still ongoing'], answer: 0, explain: 'The Historical Present is a deliberate stylistic choice for narrative vividness, not a grammatical requirement.' },
    gap: { sentence: ['Er ', ' schon angekommen sein.'], gaps: [ { answer: 'wird', accepts: ['wird'] } ], explain: '<i>Er wird schon angekommen sein</i> uses Futur II to express a confident assumption, not a literal future event.' },
    match: { q: 'Match each tense to its native function.', pairs: [ { noun: 'Präsens', art: 'Narrative / Future / Historical' }, { noun: 'Futur II', art: 'Completed Assumption' }, { noun: 'Perfekt', art: 'Conversation' }, { noun: 'Plusquamperfekt', art: 'Background' } ] },
    builder: { target: 'Build: <i>1939 begins the Second World War.</i> (Historical Present)', bank: ['1939', 'beginnt', 'der', 'Zweite', 'Weltkrieg', '.'], answer: ['1939', 'beginnt', 'der', 'Zweite', 'Weltkrieg', '.'], roles: { '1939': 'r-historisches-praesens', 'beginnt': 'r-historisches-praesens' } },
    errorCorrection: { title: 'Error correction', wrong: 'Ich werde morgen nach Berlin fliegen werden.', right: 'Morgen fliege ich nach Berlin.', explain: 'With a clear time expression like <i>morgen</i>, native speakers strongly prefer Präsens over the more formal, less natural Futur I.' }
  },
  quiz: [
    { q: 'What is the C2 memory trick for tense choice?', options: ['Imagine time as a camera — the event never changes, only the camera angle', 'Always use the grammatically simplest tense available', 'Futur I should be used as often as possible for clarity'], answer: 0, explain: 'Native speakers choose the tense that best serves their stylistic purpose, not simply <i>the correct</i> tense.' },
    { q: 'Why do historians use the Historical Present for completed events?', options: ['To create narrative immediacy and vividness', 'Because Präteritum would be grammatically wrong', 'Because the events are still happening'], answer: 0, explain: 'The Historical Present is a deliberate stylistic device, not a grammatical necessity.' },
    { q: 'What does <i>er wird schon angekommen sein</i> express?', options: ['A confident assumption about a completed action', 'A literal prediction about the future', 'A polite request'], answer: 0, explain: 'Futur II here functions epistemically, not as a literal future tense.' },
    { q: 'Why is <i>morgen fliege ich nach Berlin</i> preferred over <i>morgen werde ich nach Berlin fliegen</i>?', options: ['A clear time expression makes Präsens more natural than Futur I', 'Futur I is grammatically incorrect here', 'Präsens cannot refer to the future in German'], answer: 0, explain: 'German frequently uses Präsens with a time expression for planned future events.' },
    { q: 'What is a common C2 learner mistake regarding tense?', options: ['Overusing Futur I', 'Never using Präteritum', 'Avoiding Perfekt entirely'], answer: 0, explain: 'Learners often overuse Futur I where native speakers would prefer Präsens or an epistemic modal expression.' }
  ],
  takeaways: [
    { c: 'r-historisches-praesens', html: 'The Historical Present (1939 beginnt der Krieg) creates narrative immediacy for completed historical events — a deliberate stylistic choice, not a grammatical requirement.' },
    { c: 'r-vermutung', html: 'Futur I/II frequently expresses epistemic assumption (er wird schon angekommen sein), not literal future time — a defining C2 nuance.' },
    { c: 'r-perspektive', html: 'Tense choice is fundamentally about perspective and stylistic effect — the event never changes, only the <i>camera angle</i> used to narrate it.' }
  ],
  revisionTips: [
    'Take one Präteritum-narrated paragraph and rewrite it in the Historical Present, noting how the atmosphere changes.',
    'Practise distinguishing literal future statements from Futur-as-assumption by writing three of each and comparing them side by side.',
    'Read one German historical text and one German novel excerpt, and identify every deliberate tense shift you can find.'
  ]
};
window.CHAPTER = CHAPTER;
