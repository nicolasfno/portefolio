/*
 * classic.js : point d'entree de la version classique.
 * Les etapes suivent l'ordre de la page : rendu, fiches, carnet,
 * visionneuse, navigation, apparition.
 */
(function () {
  const ETAPES = {
    rendre: ClassicUI.rendre,
    fiches: ClassicCases.initialiser,
    carnet: ClassicCarnet.initialiser,
    galerie: ClassicGallery.initialiser,
    naviguer: ClassicNav.initialiser,
    reveler: ClassicReveal.initialiser
  };

  function preparerLeStyle() {
    // Sans cette classe, le CSS masquerait les blocs meme sans JavaScript.
    document.documentElement.classList.add('js');
  }

  function lancerLesEtapes() {
    Object.values(ETAPES).forEach(function (etape) {
      etape();
    });
  }

  function demarrer() {
    preparerLeStyle();
    lancerLesEtapes();
  }

  demarrer();
})();
