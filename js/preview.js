/*
 * preview.js : marque la page quand l'accueil l'affiche en apercu,
 * pour masquer la navigation deja montree par l'accueil lui-meme.
 */
(function () {
  const PARAMETRE = 'preview';
  const CLASSE = 'is-preview';

  const url = new URLSearchParams(window.location.search);
  if (!url.has(PARAMETRE)) {
    return;
  }
  document.documentElement.classList.add(CLASSE);
})();
