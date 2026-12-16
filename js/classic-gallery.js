/*
 * classic-gallery.js : ouvre les dessins du mur dans une visionneuse
 * accessible (souris, clavier, fleches, Echap).
 */
const ClassicGallery = (function () {
  let boite = null;
  let image = null;
  let titre = null;
  let legende = null;
  let compteur = null;
  let indexCourant = 0;
  let declencheur = null;

  function dessinCourant() {
    return Profile.drawings[indexCourant];
  }

  function normaliser(index) {
    const total = Profile.drawings.length;
    return ((index % total) + total) % total;
  }

  function mettreAJourLegende() {
    compteur.textContent = String(indexCourant + 1).padStart(2, '0') +
      ' / ' + String(Profile.drawings.length).padStart(2, '0');
    titre.textContent = dessinCourant().titre;
    legende.textContent = dessinCourant().legende;
  }

  function afficher(index) {
    const dessin = Profile.drawings[normaliser(index)];
    indexCourant = Profile.drawings.indexOf(dessin);
    image.src = dessin.src;
    image.alt = dessin.alt;
    mettreAJourLegende();
  }

  function ouvrir(id, bouton) {
    const index = Profile.drawings.findIndex(function (dessin) {
      return dessin.id === id;
    });
    if (index < 0) {
      return;
    }
    declencheur = bouton || document.activeElement;
    afficher(index);
    if (!boite.open) {
      boite.showModal();
    }
  }

  function fermer() {
    if (boite.open) {
      boite.close();
    }
  }

  function changer(pas) {
    afficher(indexCourant + pas);
  }

  function gererClavier(evenement) {
    if (evenement.key === 'ArrowLeft') {
      changer(-1);
      return;
    }
    if (evenement.key === 'ArrowRight') {
      changer(1);
    }
  }

  function gererFond(evenement) {
    if (evenement.target === boite) {
      fermer();
    }
  }

  function restaurerFocus() {
    if (declencheur && typeof declencheur.focus === 'function') {
      declencheur.focus();
    }
  }

  function brancherDeclencheurs() {
    document.querySelectorAll('[data-drawing]').forEach(function (bouton) {
      bouton.addEventListener('click', function () {
        ouvrir(bouton.dataset.drawing, bouton);
      });
    });
  }

  function brancherControles() {
    boite.querySelector('[data-lightbox-close]').addEventListener('click', fermer);
    boite.querySelector('[data-lightbox-prev]').addEventListener('click', function () {
      changer(-1);
    });
    boite.querySelector('[data-lightbox-next]').addEventListener('click', function () {
      changer(1);
    });
    boite.addEventListener('keydown', gererClavier);
    boite.addEventListener('click', gererFond);
    boite.addEventListener('cancel', function (evenement) {
      evenement.preventDefault();
      fermer();
    });
    boite.addEventListener('close', restaurerFocus);
  }

  function initialiser() {
    boite = document.getElementById('drawing-lightbox');
    if (!boite || typeof boite.showModal !== 'function') {
      return;
    }
    image = document.getElementById('lightbox-image');
    titre = document.getElementById('lightbox-titre');
    legende = document.getElementById('lightbox-legende');
    compteur = document.getElementById('lightbox-count');
    brancherDeclencheurs();
    brancherControles();
  }

  return { initialiser: initialiser };
})();
