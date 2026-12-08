const formatters = {
  time: value => `${String(Math.floor(value / 60)).padStart(2, '0')}:${String(value % 60).padStart(2, '0')}`,
  euro: value => new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(value),
  minutes: value => `${value} Min.`,
};
const comparisons = {
  equal: (actual, wanted) => actual === wanted,
  min: (actual, wanted) => actual >= wanted,
  max: (actual, wanted) => actual <= wanted,
  minIfPresent: (actual, wanted) => actual === null || actual >= wanted,
};

export function evaluateBoard(tool, scenarioIndex, preferences) {
  const changes = tool.scenarios[scenarioIndex].changes;
  return tool.rows.map(original => {
    const row = { ...original, ...changes[original.id] };
    for (const fact of tool.facts) {
      if (fact.sum) row[fact.key] = fact.sum.reduce((total, key) => total + row[key], 0);
    }
    const failures = tool.criteria.filter(criterion => {
      const wanted = criterion.required ? true : preferences[criterion.key];
      return wanted !== 'any' && !comparisons[criterion.operator](row[criterion.key], wanted);
    });
    return { row, failures };
  });
}

export function formatFact(fact, value) {
  if (value === null) return '–';
  return fact.labels?.[value] ?? formatters[fact.format]?.(value) ?? String(value);
}

function element(tag, content, className) {
  const node = document.createElement(tag);
  if (content !== undefined) node.textContent = content;
  if (className) node.className = className;
  return node;
}

function mount(root, tool) {
  const form = root.querySelector('form');
  const board = root.querySelector('[data-board]');
  const status = root.querySelector('[data-status]');
  const reply = root.querySelector('[data-reply]');
  const replyText = reply.querySelector('blockquote');
  const replyHeading = reply.querySelector('h3');
  const copyButton = reply.querySelector('[data-copy]');
  const copyStatus = reply.querySelector('[data-copy-status]');

  function showReply(row, preferences) {
    replyHeading.textContent = `German wording for ${row.name}`;
    replyText.textContent = row.reply.replaceAll('{seats}', String(preferences.seats ?? ''));
    copyStatus.textContent = '';
    reply.hidden = false;
    replyHeading.focus();
  }

  function reason(row, criterion, preferences) {
    if (criterion.required) return criterion.label;
    const choice = criterion.choices.find(([value]) => value === preferences[criterion.key]);
    const fact = tool.facts.find(item => item.key === criterion.key);
    return fact
      ? `${criterion.label}: ${choice[1]}. Option: ${formatFact(fact, row[criterion.key])}.`
      : `${criterion.label}: ${choice[1]}.`;
  }

  function renderCard({ row, failures }, preferences) {
    const card = element('article', undefined, 'decision-option');
    card.append(element('h3', row.name));
    card.firstChild.lang = 'de';
    card.append(element('p', failures.length ? 'Does not fit' : 'Fits your choices', failures.length ? 'decision-unmatched' : 'decision-matched'));

    const details = element('dl');
    details.lang = 'de';
    for (const fact of tool.facts) details.append(element('dt', fact.label), element('dd', formatFact(fact, row[fact.key])));
    card.append(details);

    if (failures.length) {
      const list = element('ul', undefined, 'decision-reasons');
      for (const criterion of failures) list.append(element('li', reason(row, criterion, preferences)));
      card.append(list);
    } else {
      const choose = element('button', 'Use this option', 'decision-button');
      choose.type = 'button';
      choose.setAttribute('aria-label', `Use this option: ${row.name}`);
      choose.addEventListener('click', () => showReply(row, preferences));
      card.append(choose);
    }
    return card;
  }

  function render() {
    const inputs = new FormData(form);
    const preferences = Object.fromEntries(
      tool.criteria.filter(criterion => !criterion.required).map(criterion => [criterion.key, JSON.parse(inputs.get(criterion.key))])
    );
    const rows = evaluateBoard(tool, Number(inputs.get('scenario')), preferences);
    const matches = rows.filter(item => item.failures.length === 0);
    status.textContent = matches.length
      ? `${matches.length} of ${rows.length} options fit your choices.`
      : 'No options fit these choices. Check the reasons below or change a limit.';
    reply.hidden = true;
    replyText.textContent = '';
    copyStatus.textContent = '';
    board.replaceChildren(...rows.map(item => renderCard(item, preferences)));
  }

  form.addEventListener('change', render);
  form.addEventListener('submit', event => event.preventDefault());
  form.addEventListener('reset', event => {
    event.preventDefault();
    for (const select of form.querySelectorAll('select')) {
      select.selectedIndex = Array.from(select.options).findIndex(option => option.defaultSelected);
    }
    render();
  });
  copyButton.hidden = !navigator.clipboard;
  copyButton.addEventListener('click', async () => {
    const text = replyText.textContent;
    try {
      await navigator.clipboard.writeText(text);
      if (replyText.textContent === text) copyStatus.textContent = 'Copied.';
    } catch {
      if (replyText.textContent === text) copyStatus.textContent = 'Select the German text to copy it.';
    }
  });
  render();
  root.hidden = false;
}

const root = typeof document === 'undefined' ? null : document.querySelector('[data-decision-tool]');
if (root) mount(root, JSON.parse(document.getElementById('decision-data').textContent));
