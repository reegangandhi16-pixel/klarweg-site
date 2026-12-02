(() => {
  const search = document.querySelector('[data-kw-search]');
  if (search) {
    const input = search.querySelector('input[type="search"]');
    const rows = [...search.querySelectorAll('tbody tr')];
    const status = search.querySelector('[data-kw-search-status]');
    const normalize = text => text.normalize('NFC').toLocaleLowerCase().trim();
    const filter = () => {
      const query = normalize(input.value);
      let count = 0;
      for (const row of rows) {
        row.hidden = !normalize(row.textContent).includes(query);
        if (!row.hidden) count++;
      }
      status.textContent = count ? `${count} of ${rows.length} entries` : 'No matching entries in this starter list.';
    };
    input.addEventListener('input', filter);
    search.querySelector('[data-kw-search-controls]').hidden = false;
    filter();
  }

  const flashcards = document.querySelector('[data-kw-flashcards]');
  if (flashcards) {
    const cards = [...flashcards.querySelectorAll('details')];
    const controls = flashcards.querySelector('[data-kw-card-controls]');
    const status = flashcards.querySelector('[data-kw-card-status]');
    const review = controls.querySelector('[data-kw-review]');
    const showAll = controls.querySelector('[data-kw-all-cards]');
    const countMarked = () => cards.filter(card => card.querySelector('input').checked).length;
    const apply = onlyMarked => {
      for (const card of cards) {
        card.hidden = onlyMarked && !card.querySelector('input').checked;
        card.open = false;
      }
      status.textContent = onlyMarked ? `${countMarked()} cards to review.` : `Showing all ${cards.length} cards.`;
    };
    for (const card of cards) {
      card.querySelector('label').hidden = false;
      card.querySelector('input').addEventListener('change', () => {
        review.disabled = !countMarked();
      });
    }
    controls.hidden = false;
    review.disabled = true;
    review.addEventListener('click', () => apply(true));
    showAll.addEventListener('click', () => apply(false));
  }

  const clips = [...document.querySelectorAll('[data-kw-speech]')];
  const speechStatus = document.querySelector('[data-kw-speech-status]');
  const speech = window.speechSynthesis;
  if (clips.length && speechStatus && speech && window.SpeechSynthesisUtterance) {
    let voice;
    const fallback = speechStatus.dataset.kwSpeechFallback === 'transcript'
      ? 'Open the transcript to continue.'
      : 'You can still read the examples.';
    const loadVoice = () => {
      voice = speech.getVoices().find(candidate => candidate.lang.toLowerCase().startsWith('de') && candidate.localService);
      for (const clip of clips) clip.hidden = !voice;
      speechStatus.textContent = voice ? '' : 'No on-device German voice was found. ' + fallback;
    };
    speech.addEventListener('voiceschanged', loadVoice);
    for (const clip of clips) {
      clip.addEventListener('click', () => {
        if (!voice) return;
        speech.cancel();
        const words = new SpeechSynthesisUtterance(clip.dataset.kwSpeech.replaceAll(' · ', '. '));
        words.voice = voice;
        words.lang = voice.lang;
        words.rate = 0.8;
        words.onerror = event => {
          if (!['canceled', 'interrupted'].includes(event.error)) {
            speechStatus.textContent = 'Playback was unavailable. ' + fallback;
          }
        };
        speech.speak(words);
      });
    }
    loadVoice();
  }
})();
