/*
 * classic-cases.js : fiches projets en panneau latéral.
 * Gère la modale, les onglets, le hash partageable et le presse-papiers.
 * Le rendu des vues est délégué à CaseRendu et la coloration à CodeHighlight.
 */
const ClassicCases = (function () {
  const { creerElement, numeroter } = DomHelpers;

  let boite = null;
  let zone = null;
  let contenu = null;
  let filtres = null;
  let vue = null;
  let titre = null;
  let pitch = null;
  let numero = null;
  let type = null;
  let github = null;
  let suivantTitre = null;
  let boutonSuivant = null;
  let projetCourant = null;
  let projetAffiche = null;
  let declencheur = null;
  let hashFond = '';
  let onglets = [];
  let boutonsOnglets = [];
  let ongletActif = 0;
  let minuterie = null;

  function mouvementReduit() {
    return window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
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

  /* Presse-papiers */
  function copierSecours(texte) {
    const zoneCopie = creerElement('textarea');
    zoneCopie.value = texte;
    zoneCopie.setAttribute('readonly', '');
    zoneCopie.style.position = 'fixed';
    zoneCopie.style.top = '0';
    zoneCopie.style.left = '-9999px';
    (boite || document.body).append(zoneCopie);
    zoneCopie.select();
    let reussi = false;
    try {
      reussi = document.execCommand('copy');
    } catch (erreur) {
      reussi = false;
    }
    zoneCopie.remove();
    return reussi;
  }

  function signalerCopie(bouton, reussi) {
    if (!bouton.isConnected) {
      return;
    }
    bouton.textContent = reussi ? 'Copié' : 'Copie impossible';
    bouton.classList.toggle('is-copied', Boolean(reussi));
    window.setTimeout(function () {
      if (!bouton.isConnected) {
        return;
      }
      bouton.textContent = 'Copier';
      bouton.classList.remove('is-copied');
    }, 1700);
  }

  function copierTexte(texte, bouton) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(texte).then(function () {
        signalerCopie(bouton, true);
      }).catch(function () {
        signalerCopie(bouton, copierSecours(texte));
      });
      return;
    }
    signalerCopie(bouton, copierSecours(texte));
  }

  /* Hash partageable */
  function ecrireHashProjet(slug) {
    const adresse = CaseRoute.adresseAvecHash(
      window.location.pathname, window.location.search, '#projet-' + slug
    );
    window.history.replaceState(null, '', adresse);
  }

  function retirerHashProjet() {
    if (!CaseRoute.estHashProjet(window.location.hash)) {
      return;
    }
    const adresse = CaseRoute.adresseAvecHash(
      window.location.pathname, window.location.search, hashFond
    );
    window.history.replaceState(null, '', adresse);
  }

  /* Onglets et transition en fondu */
  function annulerTransition() {
    if (minuterie) {
      window.clearTimeout(minuterie);
      minuterie = null;
    }
    if (vue) {
      vue.classList.remove('is-fading-out');
    }
  }

  function majOnglets() {
    boutonsOnglets.forEach(function (bouton, index) {
      const actif = index === ongletActif;
      bouton.classList.toggle('is-active', actif);
      bouton.setAttribute('aria-selected', actif ? 'true' : 'false');
      bouton.tabIndex = actif ? 0 : -1;
    });
    if (vue && boutonsOnglets[ongletActif]) {
      vue.setAttribute('aria-labelledby', boutonsOnglets[ongletActif].id);
    }
  }

  function rendreVue() {
    if (!contenu || !projetAffiche) {
      return;
    }
    const onglet = onglets[ongletActif];
    if (!onglet) {
      return;
    }
    if (onglet.genre === 'apercu') {
      contenu.replaceChildren(CaseRendu.creerVueApercu(projetAffiche));
      return;
    }
    if (onglet.genre === 'fiche') {
      contenu.replaceChildren.apply(contenu, CaseRendu.creerBlocsFiche(projetAffiche));
      return;
    }
    contenu.replaceChildren(CaseRendu.creerVueCode(onglet, copierTexte));
  }

  function selectionnerOnglet(index, donnerFocus) {
    if (index < 0 || index >= onglets.length) {
      return;
    }
    if (donnerFocus && boutonsOnglets[index]) {
      boutonsOnglets[index].focus();
    }
    if (index === ongletActif) {
      return;
    }
    ongletActif = index;
    majOnglets();
    if (mouvementReduit()) {
      annulerTransition();
      rendreVue();
      return;
    }
    if (minuterie) {
      window.clearTimeout(minuterie);
      minuterie = null;
    }
    if (vue) {
      vue.classList.add('is-fading-out');
    }
    minuterie = window.setTimeout(function () {
      minuterie = null;
      rendreVue();
      if (!vue) {
        return;
      }
      // Force le navigateur à peindre l'état effacé avant de révéler le nouveau contenu.
      void vue.offsetWidth;
      vue.classList.remove('is-fading-out');
    }, 150);
  }

  function surToucheOnglet(evenement, index) {
    let cible = null;
    if (evenement.key === 'ArrowRight') {
      cible = (index + 1) % onglets.length;
    }
    if (evenement.key === 'ArrowLeft') {
      cible = (index - 1 + onglets.length) % onglets.length;
    }
    if (evenement.key === 'Home') {
      cible = 0;
    }
    if (evenement.key === 'End') {
      cible = onglets.length - 1;
    }
    if (cible === null) {
      return;
    }
    evenement.preventDefault();
    selectionnerOnglet(cible, true);
  }

  function construireFiltres() {
    filtres.replaceChildren();
    boutonsOnglets = [];
    onglets.forEach(function (onglet, index) {
      const bouton = creerElement('button', 'case__filter', onglet.label);
      bouton.type = 'button';
      bouton.id = 'case-onglet-' + onglet.id;
      bouton.dataset.caseTab = onglet.id;
      bouton.setAttribute('role', 'tab');
      bouton.setAttribute('aria-controls', 'case-view');
      bouton.setAttribute('aria-selected', index === 0 ? 'true' : 'false');
      bouton.tabIndex = index === 0 ? 0 : -1;
      if (index === 0) {
        bouton.classList.add('is-active');
      }
      bouton.addEventListener('click', function () {
        selectionnerOnglet(index);
      });
      bouton.addEventListener('keydown', function (evenement) {
        surToucheOnglet(evenement, index);
      });
      boutonsOnglets.push(bouton);
      filtres.append(bouton);
    });
  }

  function construireOnglets(etude) {
    const ongletsCode = (etude.onglets || []).map(function (onglet) {
      return {
        id: onglet.id,
        label: onglet.label,
        langage: onglet.langage,
        fichier: onglet.fichier,
        legende: onglet.legende,
        code: onglet.code,
        genre: 'code'
      };
    });
    return [{ id: 'apercu', label: 'Aperçu', genre: 'apercu' }]
      .concat(ongletsCode, [{ id: 'fiche', label: 'Fiche', genre: 'fiche' }]);
  }

  function remplir(projet) {
    const etude = projet.etude;
    const index = Profile.projects.indexOf(projet);
    projetAffiche = projet;
    numero.textContent = 'Étude de cas ' + numeroter(index) +
      ' / ' + numeroter(Profile.projects.length - 1);
    type.textContent = etude.type + ' · ' + etude.annee;
    titre.textContent = projet.titre;
    pitch.textContent = etude.accroche;
    github.href = projet.lien || Profile.github;
    onglets = construireOnglets(etude);
    ongletActif = 0;
    annulerTransition();
    construireFiltres();
    majOnglets();
    rendreVue();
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
      hashFond = CaseRoute.hashSansProjet(window.location.hash);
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
    annulerTransition();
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
    const slug = CaseRoute.slugDepuisHash(window.location.hash);
    if (slug && trouverProjet(slug)) {
      ouvrir(slug);
    }
  }

  function surChangementHash() {
    const hash = window.location.hash;
    const slug = CaseRoute.slugDepuisHash(hash);
    if (slug) {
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
    filtres = document.getElementById('case-filters');
    vue = document.getElementById('case-view');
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
    projetSuivant: projetSuivant,
    nettoyerCode: CodeHighlight.nettoyerCode,
    decouperCode: CodeHighlight.decouperCode
  };
})();
