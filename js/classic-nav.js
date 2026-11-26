/*
 * classic-nav.js : surligne le lien du menu correspondant a la section
 * visible, pour que le visiteur sache toujours ou il se trouve.
 */
const ClassicNav = (function () {
  const MARGES = '-40% 0px -55% 0px';

  function estLienActif(lien, identifiant) {
    if (lien.getAttribute('href') !== '#' + identifiant) {
      return false;
    }
    return true;
  }

  function marquerLiens(liens, identifiant) {
    liens.forEach(function (lien) {
      lien.classList.toggle('is-active', estLienActif(lien, identifiant));
    });
  }

  function creerObservateur(liens) {
    return new IntersectionObserver(function (entrees) {
      entrees.forEach(function (entree) {
        if (!entree.isIntersecting) {
          return;
        }
        marquerLiens(liens, entree.target.id);
      });
    }, { rootMargin: MARGES });
  }

  function observerLesSections(liens) {
    const observateur = creerObservateur(liens);
    liens.forEach(function (lien) {
      const section = document.querySelector(lien.getAttribute('href'));
      if (!section) {
        return;
      }
      observateur.observe(section);
    });
  }

  function initialiser() {
    const liens = document.querySelectorAll('.top__nav a');
    observerLesSections(liens);
  }

  return { initialiser: initialiser };
})();
