/*
 * classic-cases.js : fiches projets en panneau lateral.
 * Ouvre une etude de cas au clic, sans quitter la page, avec un hash
 * partageable (#projet-tanasync).
 */
const ClassicCases = (function () {
  let boite = null;
  let zone = null;
  let contenu = null;
  let titre = null;
  let pitch = null;
  let numero = null;
  let type = null;
  let github = null;
  let suivantTitre = null;
  let boutonSuivant = null;
  let projetCourant = null;
  let declencheur = null;
  let hashFond = '';

  function numeroter(index) {
    return String(index + 1).padStart(2, '0');
  }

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

  function trouverProjet(slug) {
    return Profile.projects.find(function (projet) {
      return projet.slug === slug;
    });
  }

  function projetSuivant(projets, slug) {
    if (!projets.length) {
      return null;
    }
    const index = projets.findIndex(function (projet) {
      return projet.slug === slug;
    });
    return projets[(index + 1) % projets.length];
  }

  function estHashProjet(hash) {
    return /^#projet-[a-z0-9-]+$/.test(hash || '');
  }

  function hashSansProjet() {
    if (estHashProjet(window.location.hash)) {
      return '';
    }
    return window.location.hash;
  }

  function adresseAvecHash(hash) {
    return window.location.pathname + window.location.search + hash;
  }

  function ecrireHashProjet(slug) {
    window.history.replaceState(null, '', adresseAvecHash('#projet-' + slug));
  }

  function retirerHashProjet() {
    if (!estHashProjet(window.location.hash)) {
      return;
    }
    window.history.replaceState(null, '', adresseAvecHash(hashFond));
  }

  function creerSchema(schema) {
    const bloc = creerElement('section', 'case__flow');
    bloc.append(creerElement(
      'p',
      'case__label',
      'En un coup d\'œil — ' + schema.legende
    ));
    const liste = creerElement('ol', 'case__steps');
    schema.etapes.forEach(function (etape, index) {
      const item = creerElement('li', 'case__step');
      item.append(creerElement('span', 'case__step-num', numeroter(index)));
      item.append(document.createTextNode(etape));
      liste.append(item);
    });
    bloc.append(liste);
    return bloc;
  }

  function creerBlocTexte(titreBloc, texte) {
    const bloc = creerElement('section', 'case__block');
    bloc.append(creerElement('h3', 'case__block-title', titreBloc));
    bloc.append(creerElement('p', 'case__text', texte));
    return bloc;
  }

  function creerPoint(point, index) {
    const item = creerElement('li', 'case__point');
    item.append(creerElement('span', 'case__point-num', numeroter(index)));
    const corps = creerElement('div', 'case__point-body');
    corps.append(creerElement('h4', 'case__point-title', point.titre));
    corps.append(creerElement('p', 'case__text', point.texte));
    item.append(corps);
    return item;
  }

  function creerPoints(points) {
    const bloc = creerElement('section', 'case__block');
    bloc.append(creerElement('h3', 'case__block-title', 'Ce qui a été construit'));
    const liste = creerElement('ol', 'case__points');
    points.forEach(function (point, index) {
      liste.append(creerPoint(point, index));
    });
    bloc.append(liste);
    return bloc;
  }

  function creerStack(stack) {
    const bloc = creerElement('section', 'case__block');
    bloc.append(creerElement('h3', 'case__block-title', 'Outils & technologies'));
    const liste = creerElement('ul', 'case__stack');
    stack.forEach(function (outil) {
      liste.append(creerElement('li', 'case__tool', outil));
    });
    bloc.append(liste);
    return bloc;
  }

  function remplir(projet) {
    const etude = projet.etude;
    const index = Profile.projects.indexOf(projet);
    numero.textContent = 'Étude de cas ' + numeroter(index) +
      ' / ' + numeroter(Profile.projects.length - 1);
    type.textContent = etude.type + ' · ' + etude.annee;
    titre.textContent = projet.titre;
    pitch.textContent = etude.accroche;
    github.href = projet.lien || Profile.github;
    contenu.replaceChildren(
      creerSchema(etude.schema),
      creerBlocTexte('Contexte', etude.contexte),
      creerBlocTexte('Mon rôle', etude.role),
      creerPoints(etude.points),
      creerStack(etude.stack)
    );
    const suivant = projetSuivant(Profile.projects, projet.slug);
    suivantTitre.textContent = suivant.titre;
    boutonSuivant.dataset.next = suivant.slug;
  }

  function ouvrir(slug, bouton) {
    const projet = trouverProjet(slug);
    if (!projet || !boite) {
      return;
    }
    if (!boite.open) {
      hashFond = hashSansProjet();
      declencheur = bouton || document.activeElement;
    }
    projetCourant = projet;
    remplir(projet);
    ecrireHashProjet(projet.slug);
    if (!boite.open) {
      document.documentElement.classList.add('has-case');
      boite.showModal();
    }
    if (zone) {
      zone.scrollTop = 0;
    }
  }

  function fermer() {
    if (!boite || !boite.open) {
      return;
    }
    boite.close();
    surFermeture();
  }

  function surFermeture() {
    document.documentElement.classList.remove('has-case');
    retirerHashProjet();
    if (declencheur && document.contains(declencheur)) {
      declencheur.focus({ preventScroll: true });
    }
    declencheur = null;
    projetCourant = null;
  }

  function surClicDocument(evenement) {
    const cible = evenement.target.closest('[data-case]');
    if (!cible) {
      return;
    }
    if (cible.tagName === 'A') {
      evenement.preventDefault();
    }
    ouvrir(cible.dataset.case, cible);
  }

  function surClicFond(evenement) {
    if (evenement.target === boite) {
      fermer();
    }
  }

  function surSuivant() {
    if (!projetCourant) {
      return;
    }
    const suivant = projetSuivant(Profile.projects, projetCourant.slug);
    if (suivant) {
      ouvrir(suivant.slug);
    }
  }

  function ouvrirDepuisHash() {
    if (!estHashProjet(window.location.hash)) {
      return;
    }
    const slug = window.location.hash.slice('#projet-'.length);
    if (trouverProjet(slug)) {
      ouvrir(slug);
    }
  }

  function surChangementHash() {
    const hash = window.location.hash;
    if (estHashProjet(hash)) {
      const slug = hash.slice('#projet-'.length);
      if (!boite.open && trouverProjet(slug)) {
        ouvrir(slug);
      }
      return;
    }
    if (boite.open) {
      boite.close();
      surFermeture();
    }
  }

  function brancherEvenements() {
    document.addEventListener('click', surClicDocument);
    window.addEventListener('hashchange', surChangementHash);
    boite.addEventListener('click', surClicFond);
    boite.addEventListener('cancel', function (evenement) {
      evenement.preventDefault();
      fermer();
    });
    boite.querySelector('[data-case-close]').addEventListener('click', fermer);
    boutonSuivant.addEventListener('click', surSuivant);
  }

  function initialiser() {
    boite = document.getElementById('case-study');
    if (!boite || typeof boite.showModal !== 'function') {
      return;
    }
    zone = boite.querySelector('.case__scroll');
    contenu = document.getElementById('case-contenu');
    titre = document.getElementById('case-titre');
    pitch = document.getElementById('case-pitch');
    numero = document.getElementById('case-num');
    type = document.getElementById('case-type');
    github = document.getElementById('case-github');
    suivantTitre = document.getElementById('case-next-title');
    boutonSuivant = boite.querySelector('[data-case-next]');
    brancherEvenements();
    ouvrirDepuisHash();
  }

  return {
    initialiser: initialiser,
    ouvrir: ouvrir,
    fermer: fermer,
    projetSuivant: projetSuivant
  };
})();
