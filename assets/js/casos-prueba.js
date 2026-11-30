const caseList = document.getElementById('caseList');
const caseSearch = document.getElementById('caseSearch');
const caseCount = document.getElementById('caseCount');
const caseError = document.getElementById('caseError');

function renderCases(markdown) {
  const parsed = document.createElement('div');
  parsed.innerHTML = marked.parse(markdown, { gfm: true, breaks: false });

  let currentGroup;
  let currentCaseBody;
  let inSummary = false;

  for (const node of [...parsed.children]) {
    if (node.tagName === 'H1' || node.tagName === 'HR') continue;

    if (node.tagName === 'H2') {
      currentCaseBody = undefined;
      inSummary = node.textContent.toLocaleLowerCase('es').includes('resumen de casos');
      currentGroup = document.createElement('section');
      currentGroup.className = 'content-card bg-white p-3 p-lg-4 mb-4 case-group';
      currentGroup.append(node);
      caseList.append(currentGroup);
      continue;
    }

    if (node.tagName === 'H3' && !inSummary) {
      const title = node.textContent.trim();
      const caseId = title.match(/\bTC-[A-Z0-9]+\b/)?.[0];
      if (!currentGroup || !caseId) continue;

      const details = document.createElement('details');
      details.className = 'case-entry';
      details.id = `case-${caseId.toLocaleLowerCase('es')}`;
      details.dataset.caseSearch = '';

      const summary = document.createElement('summary');
      const badge = document.createElement('span');
      badge.className = 'badge text-bg-primary';
      badge.textContent = caseId;
      const label = document.createElement('span');
      label.textContent = title.replace(caseId, '').replace(/^[\s·—-]+/, '');
      summary.append(badge, label);

      currentCaseBody = document.createElement('div');
      currentCaseBody.className = 'case-body';
      details.append(summary, currentCaseBody);
      currentGroup.append(details);
      continue;
    }

    if (inSummary) {
      currentGroup.append(node);
    } else if (currentCaseBody) {
      currentCaseBody.append(node);
    } else if (currentGroup && node.tagName !== 'P') {
      currentGroup.append(node);
    }
  }
}

function updateCases() {
  const query = caseSearch.value.trim().toLocaleLowerCase('es');
  const entries = [...document.querySelectorAll('[data-case-search]')];
  let visible = 0;

  for (const entry of entries) {
    const matches = entry.textContent.toLocaleLowerCase('es').includes(query);
    entry.hidden = !matches;
    if (matches) visible += 1;
  }

  for (const section of document.querySelectorAll('.case-group')) {
    const entriesInSection = section.querySelectorAll('[data-case-search]');
    if (entriesInSection.length) {
      section.hidden = !section.querySelector('[data-case-search]:not([hidden])');
    }
  }

  caseCount.textContent = `${visible} de ${entries.length} casos`;
}

async function loadCases() {
  try {
    if (!window.marked?.parse) throw new Error('No está disponible el procesador Markdown.');
    const response = await fetch('../docs/casosDePrueba.md');
    if (!response.ok) throw new Error(`No se pudieron leer los casos: HTTP ${response.status}.`);
    renderCases(await response.text());
    caseSearch.addEventListener('input', updateCases);
    document.getElementById('expandCases').addEventListener('click', () => {
      for (const entry of document.querySelectorAll('[data-case-search]')) {
        if (!entry.hidden) entry.open = true;
      }
    });
    document.getElementById('collapseCases').addEventListener('click', () => {
      for (const entry of document.querySelectorAll('[data-case-search]')) entry.open = false;
    });
    updateCases();
  } catch (error) {
    caseList.replaceChildren();
    caseError.hidden = false;
    console.error(error);
  }
}

loadCases();
