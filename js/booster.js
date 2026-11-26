/*
 * booster.js : responsabilite unique = tirer une carte projet au hasard
 * dans le panneau du bureau, sans tirer deux fois de suite la meme.
 */
const Booster = (function () {
  let precedente = -1;

  function tirerIndex() {
    const total = Profile.projects.length;
    let index = Math.floor(Math.random() * total);
    if (index === precedente && total > 1) {
      index = (index + 1) % total;
    }
    precedente = index;
    return index;
  }

  function carteHtml(projet) {
    return '<div class="carte-booster">' +
           '<span class="carte-booster__tag">' + projet.tag + '</span>' +
           '<h3>' + projet.titre + '</h3>' +
           '<p>' + projet.texte + '</p>' +
           '<a href="' + projet.lien + '" target="_blank" ' +
           'rel="noopener">Voir sur GitHub</a></div>';
  }

  function afficherCarte(conteneur, projet) {
    conteneur.innerHTML = carteHtml(projet);
    conteneur.classList.remove('is-visible');
    // Force le navigateur a rejouer la transition apres le changement.
    void conteneur.offsetWidth;
    conteneur.classList.add('is-visible');
  }

  function initialiser() {
    const bouton = document.getElementById('ouvrir-booster');
    const conteneur = document.getElementById('booster-resultat');
    if (!bouton) {
      return;
    }
    bouton.onclick = function () {
      afficherCarte(conteneur, Profile.projects[tirerIndex()]);
    };
  }

  return { initialiser: initialiser };
})();
