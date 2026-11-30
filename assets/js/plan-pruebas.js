const planContent = document.getElementById('planContent');
const planToc = document.getElementById('planToc');
const planError = document.getElementById('planError');

function createHeadingId(text, usedIds) {
  const base = text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('es')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'seccion';
  const count = (usedIds.get(base) || 0) + 1;
  usedIds.set(base, count);
  return count === 1 ? base : `${base}-${count}`;
}

function makeTableOfContents() {
  const headings = [...planContent.querySelectorAll('h2, h3')];
  const usedIds = new Map();
  planToc.replaceChildren();

  for (const heading of headings) {
    heading.id = createHeadingId(heading.textContent, usedIds);
    const item = document.createElement('li');
    if (heading.tagName === 'H3') item.classList.add('ms-2');
    const link = document.createElement('a');
    link.href = `#${heading.id}`;
    link.textContent = heading.textContent;
    item.append(link);
    planToc.append(item);
  }
}

function keepAvailableLocalLinks() {
  for (const link of planContent.querySelectorAll('a[href]')) {
    const url = new URL(link.href, window.location.href);
    if (url.origin !== window.location.origin) continue;
    if (url.pathname === '/README.md') continue;
    link.replaceWith(document.createTextNode(link.textContent));
  }
}

async function loadPlan() {
  try {
    if (!window.marked?.parse) throw new Error('No está disponible el procesador Markdown.');
    const response = await fetch('../docs/planDePruebas.md');
    if (!response.ok) throw new Error(`No se pudo leer el plan: HTTP ${response.status}.`);
    const markdown = await response.text();
    planContent.innerHTML = marked.parse(markdown, { gfm: true, breaks: false });
    makeTableOfContents();
    keepAvailableLocalLinks();
  } catch (error) {
    planContent.replaceChildren();
    planToc.replaceChildren();
    planError.hidden = false;
    console.error(error);
  }
}

loadPlan();
