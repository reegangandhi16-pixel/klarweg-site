(() => {
  'use strict';
  const scope = document.querySelector('.study-lab');
  if (!scope) return;
  const $ = (s, root = scope) => root.querySelector(s);
  const all = (s, root = scope) => Array.from(root.querySelectorAll(s));
  const normalize = (text, strict) => {
    let result = text.normalize('NFC').trim().replace(/\s+/g, ' ');
    if (strict !== 'case') result = result.toLocaleLowerCase('de');
    if (strict !== 'comma') result = result.replace(/[.?!,]/g, '');
    return result;
  };
  function download(text, filename) {
    const url = URL.createObjectURL(new Blob([text], {type:'text/plain;charset=utf-8'}));
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  }
  for (const card of all('.lab-card')) {
    const form = $('.lab-form', card);
    if (form) {
      const rows = all('.lab-q', form);
      const status = $('.lab-status', form);
      const retry = $('.lab-retry', form);
      form.addEventListener('input', event => {
        const row = event.target.closest('.lab-q');
        if (row) $('.lab-feedback', row).textContent = '';
        status.textContent = '';
        retry.hidden = true;
      });
      form.addEventListener('submit', event => {
        event.preventDefault();
        let correct = 0;
        const active = rows.filter(row => !row.hidden);
        for (const row of active) {
          const input = $('input', row);
          const expected = row.dataset.answer;
          const ok = expected.split(' /OR/ ').some(key => normalize(key, scope.dataset.strict) === normalize(input.value, scope.dataset.strict));
          row.dataset.state = ok ? 'correct' : 'review';
          correct += Number(ok);
          $('.lab-feedback', row).textContent = (ok ? 'Correct. ' : 'Model answer: ' + expected.replaceAll(' /OR/ ', ' or ') + '. ') + row.dataset.reason;
        }
        status.textContent = correct + ' of ' + active.length + ' answers match the key.';
        retry.hidden = correct === active.length;
      });
      retry.addEventListener('click', () => {
        for (const row of rows) {
          row.hidden = row.dataset.state === 'correct';
          if (!row.hidden) $('input', row).value = '';
          $('.lab-feedback', row).textContent = '';
        }
        retry.hidden = true;
        status.textContent = 'Try the remaining items again.';
        $('.lab-q:not([hidden]) input', form)?.focus();
      });
      form.addEventListener('reset', () => {
        rows.forEach(row => { row.hidden = false; delete row.dataset.state; $('.lab-feedback',row).textContent = ''; });
        retry.hidden = true;
        status.textContent = '';
      });
    }
    const saveFields = $('.save-fields', card);
    if (saveFields) {
      saveFields.addEventListener('click', () => {
        const lines = ['Question', $('h2', card).textContent.trim()];
        for (const p of all('.lab-passage, legend', card)) lines.push(p.textContent.trim());
        const fields = all('.lab-q', card);
        for (const field of fields) lines.push(field.firstElementChild.textContent.trim());
        lines.push('', 'My answer');
        if (fields.length) {
          for (const field of fields) lines.push(field.firstElementChild.textContent.trim() + ': ' + $('input', field).value);
        } else {
          lines.push($('input:checked', card)?.value || '');
        }
        const savedAt = new Date().toISOString().replace(/[:.]/g, '-');
        download(lines.join('\n'), [scope.dataset.slug, card.id, 'question-and-answer', savedAt].join('-') + '.txt');
      });
    }
    const draft = $('textarea',card);
    if (draft) {
      const count = $('.lab-count',card);
      const update = () => { count.textContent = (draft.value.trim().match(/\S+/g) || []).length + ' words'; };
      draft.addEventListener('input',update);
      update();
      $('.lab-save', card).addEventListener('click', () => {
        const promptRange = document.createRange();
        promptRange.setStart(card, 0);
        promptRange.setEndBefore(draft.closest('label') || draft);
        const prompt = promptRange.cloneContents();
        const lines = all('h2, h3, p, li, img[alt]', prompt).map(element => {
          const text = (element.alt || element.textContent).trim();
          return element.matches('li') ? '• ' + text : text;
        }).filter(Boolean);
        const text = ['Question', ...lines, '', 'My answer', draft.value].join('\n');
        const task = card.id || 'task-' + (all('.lab-card').filter(c => $('textarea', c)).indexOf(card) + 1);
        const savedAt = new Date().toISOString().replace(/[:.]/g, '-');
        download(text, [scope.dataset.slug, task, 'question-and-answer', savedAt].join('-') + '.txt');
      });
    }
  }

  const small = 'null eins zwei drei vier fünf sechs sieben acht neun zehn elf zwölf dreizehn vierzehn fünfzehn sechzehn siebzehn achtzehn neunzehn'.split(' ');
  const tens = ['','','zwanzig','dreißig','vierzig','fünfzig','sechzig','siebzig','achtzig','neunzig'];
  function numberWord(n) {
    if (n < 20) return small[n];
    if (n < 100) return (n % 10 ? (n % 10 === 1 ? 'ein' : small[n % 10]) + 'und' : '') + tens[Math.floor(n/10)];
    const unit = n < 1000 ? 100 : 1000;
    const leading = Math.floor(n / unit);
    return (leading === 1 ? 'ein' : numberWord(leading).replace(/eins$/, 'ein')) + (unit === 100 ? 'hundert' : 'tausend') + (n % unit ? numberWord(n % unit) : '');
  }
  const months = 'Januar Februar März April Mai Juni Juli August September Oktober November Dezember'.split(' ');
  function dateWord(value) {
    const [year,month,day] = value.split('-').map(Number);
    const stem = ({1:'erst',3:'dritt',7:'siebt',8:'acht'})[day] || numberWord(day) + (day < 20 ? 't' : 'st');
    const rest = ' ' + months[month-1] + ' ' + year;
    return ['der ' + stem + 'e' + rest, 'am ' + stem + 'en' + rest];
  }
  const tool = $('.lab-tool');
  if (!tool) return;
  const select = name => $('[name="'+name+'"]',tool);
  const output = $('.lab-output',tool);
  const mode = tool.dataset.tool;
  if (mode === 'numbers' || mode === 'dates') {
    const value = select('value'), guess = select('guess'), cue = $('.lab-cue',tool), feedback = $('.lab-tool-feedback',tool);
    let answer = '';
    function convert() {
      if (!value.value || !value.validity.valid) {output.textContent='Enter a value in the supported range.';return;}
      output.textContent = mode === 'numbers' ? numberWord(Number(value.value)) : dateWord(value.value).join(' · ');
    }
    function challenge() {
      guess.value = ''; feedback.textContent = '';
      if (mode === 'numbers') {
        const n = Math.floor(Math.random()*999)+1;
        cue.textContent = 'Write ' + n + ' in German.';
        answer = numberWord(n);
      } else {
        const month = 1+Math.floor(Math.random()*12), day = 1+Math.floor(Math.random()*28);
        const iso = '2027-'+String(month).padStart(2,'0')+'-'+String(day).padStart(2,'0');
        cue.textContent = 'Write '+day+'.'+month+'.2027 using am.';
        answer = dateWord(iso)[1];
      }
    }
    value.addEventListener('input',convert);
    $('.lab-new',tool).addEventListener('click',challenge);
    $('.lab-verify',tool).addEventListener('click',() => {
      feedback.textContent = normalize(guess.value) === normalize(answer) ? 'Correct.' : 'Model answer: '+answer;
    });
    convert(); challenge();
  }
  if (mode === 'relative') {
    const forms = [
      ['der','die','das','die'], ['den','die','das','die'],
      ['dem','der','dem','denen'], ['dessen','deren','dessen','deren']
    ];
    const update = () => { output.textContent = 'Relative pronoun: ' + forms[select('case').selectedIndex][select('gender').selectedIndex]; };
    tool.addEventListener('change', update);
    update();
  }
  if (mode === 'clock') {
    const hour=select('hour'), minute=select('minute');
    function render() {
      const h=Number(hour.value), m=Number(minute.value);
      $('.lab-hour',tool).style.transform='rotate('+((h%12)*30+m/2)+'deg)';
      $('.lab-minute',tool).style.transform='rotate('+(m*6)+'deg)';
      const current=small[h%12||12], next=small[(h+1)%12||12];
      const after={0:(current==='eins'?'ein':current)+' Uhr',5:'fünf nach '+current,10:'zehn nach '+current,15:'Viertel nach '+current,20:'zwanzig nach '+current,25:'fünf vor halb '+next,30:'halb '+next,35:'fünf nach halb '+next,40:'zwanzig vor '+next,45:'Viertel vor '+next,50:'zehn vor '+next,55:'fünf vor '+next};
      output.textContent=String(h).padStart(2,'0')+':'+String(m).padStart(2,'0')+' · Timetable: '+(h===1?'ein':numberWord(h))+' Uhr'+(m?' '+numberWord(m):'')+' · Everyday: '+after[m];
    }
    tool.addEventListener('input',render);render();
  }
  if (mode === 'verbs' || mode === 'worksheet') {
    const verbs=[
      ['lernen','lerne lernst lernt lernen lernt lernen','lernte lerntest lernte lernten lerntet lernten'],
      ['fahren','fahre fährst fährt fahren fahrt fahren','fuhr fuhrst fuhr fuhren fuhrt fuhren'],
      ['nehmen','nehme nimmst nimmt nehmen nehmt nehmen','nahm nahmst nahm nahmen nahmt nahmen'],
      ['sein','bin bist ist sind seid sind','war warst war waren wart waren'],
      ['haben','habe hast hat haben habt haben','hatte hattest hatte hatten hattet hatten'],
      ['lesen','lese liest liest lesen lest lesen','las lasest las lasen last lasen'],
      ['kommen','komme kommst kommt kommen kommt kommen','kam kamst kam kamen kamt kamen'],
      ['machen','mache machst macht machen macht machen','machte machtest machte machten machtet machten']
    ];
    const persons=['ich','du','er','wir','ihr','sie (plural)'];
    const queueArea=$('.lab-items',tool);
    function generate() {
      const tense=Number(select('tense').value), person=select('person').value;
      queueArea.replaceChildren();
      const offset=Math.floor(Math.random()*persons.length);
      verbs.forEach(([inf,present,past],index)=>{
        const pos=person==='all'?(index+offset)%6:Number(person);
        const label=document.createElement('label'); label.className='lab-verb-row';
        const answer=(tense===1?present:past).split(' ')[pos];
        const input=document.createElement('input'); input.autocomplete='off'; input.lang='de'; input.dataset.key=answer;
        const feedback=document.createElement('span');feedback.className='lab-verb-feedback';
        label.append(persons[pos]+' · '+inf+' ',input,feedback);
        queueArea.append(label);
      });
      output.textContent='';
      $('.lab-retry-verbs',tool).hidden=true;
      $('.lab-print-key',tool).textContent=Array.from(queueArea.children,row=>row.firstChild.textContent.trim()+' → '+$('input',row).dataset.key).join('\n');
    }
    tool.addEventListener('change',e=>{if(e.target.tagName==='SELECT')generate();});
    $('.lab-check-verbs',tool).addEventListener('click',()=>{
      const visible=all('.lab-verb-row',tool).filter(row=>!row.hidden);
      let correct=0;
      for(const row of visible){const input=$('input',row);const ok=normalize(input.value)===normalize(input.dataset.key);row.dataset.ok=String(ok);correct+=Number(ok);$('.lab-verb-feedback',row).textContent=ok?'Correct':'Answer: '+input.dataset.key;}
      output.textContent=correct+' of '+visible.length+' correct.';$('.lab-retry-verbs',tool).hidden=correct===visible.length;
    });
    $('.lab-retry-verbs',tool).addEventListener('click',()=>{
      for(const row of queueArea.children){row.hidden=row.dataset.ok==='true';$('input',row).value='';$('.lab-verb-feedback',row).textContent='';}
      $('.lab-retry-verbs',tool).hidden=true;output.textContent='Retry the remaining forms.';
    });
    $('.lab-new',tool).addEventListener('click',generate);
    $('.lab-print',tool)?.addEventListener('click',()=>window.print());
    generate();
  }
})();
