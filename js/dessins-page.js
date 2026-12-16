/*
 * dessins-page.js : construit le mur complet du portfolio dessins
 * a partir de Profile.drawings, puis branche la visionneuse partagee.
 */
const DessinsPage = (function () {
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

  function creerBouton(dessin, index) {
    const bouton = creerElement('button', 'oeuvre__open');
    bouton.type = 'button';
    bouton.dataset.drawing = dessin.id;
    bouton.setAttribute('aria-label', 'Agrandir le dessin : ' + dessin.titre);
    bouton.append(creerImage(dessin.src, dessin.alt, index > 1));
    const zoom = creerElement('span', 'oeuvre__zoom', 'Agrandir');
    zoom.setAttribute('aria-hidden', 'true');
    bouton.append(zoom);
    return bouton;
  }

  function creerLegende(dessin, index) {
    const legende = creerElement('figcaption', 'oeuvre__caption');
    legende.append(creerElement('span', 'oeuvre__index', numeroter(index)));
    const texte = creerElement('span', 'oeuvre__text');
    texte.append(creerElement('strong', 'oeuvre__title', dessin.titre));
    texte.append(creerElement('span', 'oeuvre__legend', dessin.legende));
    legende.append(texte);
    return legende;
  }

  function creerOeuvre(dessin, index) {
    const figure = creerElement('figure', 'oeuvre oeuvre--' + dessin.id);
    figure.dataset.dessin = dessin.id;
    const feuille = creerElement('div', 'oeuvre__sheet');
    feuille.append(creerBouton(dessin, index));
    figure.append(feuille, creerLegende(dessin, index));
    return figure;
  }

  function initialiser() {
    const conteneur = document.getElementById('dessins-mur');
    if (!conteneur) {
      return;
    }
    Profile.drawings.forEach(function (dessin, index) {
      conteneur.append(creerOeuvre(dessin, index));
    });
    const compteur = document.getElementById('dessins-count');
    if (compteur) {
      compteur.textContent = Profile.drawings.length + ' dessins épinglés';
    }
    if (typeof ClassicGallery !== 'undefined') {
      ClassicGallery.initialiser();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialiser);
  } else {
    initialiser();
  }

  return { initialiser: initialiser };
})();
