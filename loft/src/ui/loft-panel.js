const TEMPLATE_PANNEAU =
  '<button class="panel__close" type="button" aria-label="Fermer le panneau">&times;</button>' +
  '<p class="panel__kicker">Loft · Nicolas Fino</p>' +
  '<h2 class="panel__title" id="loft-panel-title" aria-live="polite"></h2>' +
  '<div class="panel__body"></div>' +
  '<div class="panel__nav" aria-label="Visiter les autres lieux du loft">' +
    '<button class="panel__nav-btn" type="button" data-panel-prev aria-label="Lieu précédent">' +
      '<span class="panel__nav-dir">← Précédent</span>' +
      '<strong class="panel__nav-place"></strong>' +
    '</button>' +
    '<button class="panel__nav-btn" type="button" data-panel-next aria-label="Lieu suivant">' +
      '<span class="panel__nav-dir">Suivant →</span>' +
      '<strong class="panel__nav-place"></strong>' +
    '</button>' +
  '</div>';

export function createPanel(app) {
  const panel = document.createElement('aside');
  panel.className = 'panel';
  panel.id = 'loft-panel';
  panel.setAttribute('aria-hidden', 'true');
  panel.innerHTML = TEMPLATE_PANNEAU;
  app.appendChild(panel);

  const title = panel.querySelector('.panel__title');
  const body = panel.querySelector('.panel__body');
  const closeButton = panel.querySelector('.panel__close');
  const prevButton = panel.querySelector('[data-panel-prev]');
  const nextButton = panel.querySelector('[data-panel-next]');
  const placePrev = prevButton.querySelector('.panel__nav-place');
  const placeNext = nextButton.querySelector('.panel__nav-place');

  function open(item) {
    title.textContent = item.title;
    body.innerHTML = item.html;
    panel.classList.add('is-open');
    panel.setAttribute('aria-hidden', 'false');
    body.scrollTop = 0;
  }

  function close() {
    panel.classList.remove('is-open');
    panel.setAttribute('aria-hidden', 'true');
  }

  function isOpen() {
    return panel.classList.contains('is-open');
  }

  function setNavigation(precedent, suivant, labels) {
    placePrev.textContent = precedent ? labels[precedent] : '';
    placeNext.textContent = suivant ? labels[suivant] : '';
    prevButton.disabled = !precedent;
    nextButton.disabled = !suivant;
  }

  function focusClose() {
    closeButton.focus({ preventScroll: true });
  }

  return {
    element: panel,
    closeButton,
    prevButton,
    nextButton,
    open,
    close,
    isOpen,
    setNavigation,
    focusClose
  };
}
