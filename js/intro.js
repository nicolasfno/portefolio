/*
 * intro.js : responsabilite unique = au clic sur une moitie, la faire
 * absorber l'ecran puis ouvrir la page choisie.
 * Le message et les apparitions sont geres en CSS (intro.css).
 */
(function () {
  const ABSORB_MS = 700;
  const split = document.getElementById('split');
  const halves = document.querySelectorAll('.half');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  halves.forEach(function (half) {
    half.addEventListener('click', function (event) {
      if (half.hasAttribute('data-door-preview')) return; // la porte gere son propre clic
      if (reduceMotion) return; // pas d'animation : le lien suit normalement

      event.preventDefault();
      const url = half.getAttribute('href');

      split.classList.add('is-absorbing');
      half.classList.add('is-absorbed');

      setTimeout(function () {
        window.location.href = url;
      }, ABSORB_MS);
    });
  });
})();
