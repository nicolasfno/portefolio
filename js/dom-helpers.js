/*
 * dom-helpers.js : petits utilitaires DOM partagés par les scripts classiques.
 */
const DomHelpers = (function () {
  function creerElement(balise, classe, texte) {
    const element = document.createElement(balise);
    if (classe) {
      element.className = classe;
    }
    if (texte !== undefined) {
      element.textContent = texte;
    }
    return element;
  }

  function numeroter(index) {
    return String(index + 1).padStart(2, '0');
  }

  function creerImage(source, alt, differee) {
    const image = creerElement('img');
    image.src = source;
    image.alt = alt;
    image.decoding = 'async';
    image.draggable = false;
    if (differee) {
      image.loading = 'lazy';
    }
    return image;
  }

  return { creerElement, numeroter, creerImage };
})();
