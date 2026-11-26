/*
 * classic-reveal.js : fait apparaitre chaque bloc quand il entre a
 * l'ecran. Desactive si le visiteur prefere moins de mouvement.
 */
const ClassicReveal = (function () {
  const SEUIL = 0.12;

  function mouvementEstReduit() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function revelerBloc(entree, observateur) {
    if (!entree.isIntersecting) {
      return;
    }
    entree.target.classList.add('is-visible');
    observateur.unobserve(entree.target);
  }

  function creerObservateur() {
    return new IntersectionObserver(function (entrees, observateur) {
      entrees.forEach(function (entree) {
        revelerBloc(entree, observateur);
      });
    }, { threshold: SEUIL });
  }

  function preparerLesBlocs() {
    const observateur = creerObservateur();
    document.querySelectorAll('.hero, .section').forEach(function (bloc) {
      bloc.classList.add('reveal');
      observateur.observe(bloc);
    });
  }

  function initialiser() {
    if (mouvementEstReduit()) {
      return;
    }
    preparerLesBlocs();
  }

  return { initialiser: initialiser };
})();
