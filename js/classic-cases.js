/*
 * classic-cases.js : fiches projets en panneau lateral.
 * Ouvre une etude de cas au clic, sans quitter la page, avec un hash
 * partageable (#projet-tanasync) et des onglets Apercu / code en fondu.
 */
const ClassicCases = (function () {
  const REGLES_CODE = {
    html: [
      ['comment', /<!--[\s\S]*?-->/y],
      ['template', /\{%[\s\S]*?%\}|\{\{[\s\S]*?\}\}/y],
      ['tag', /<\/?[a-zA-Z][\w-]*/y],
      ['string', /"[^"\n]*"|'[^'\n]*'/y],
      ['attr', /[a-zA-Z_:][\w:.-]*(?==)/y]
    ],
    css: [
      ['comment', /\/\*[\s\S]*?\*\//y],
      ['string', /"[^"\n]*"|'[^'\n]*'/y],
      ['at', /@[a-z-]+/y],
      ['variable', /--[a-zA-Z0-9-]+/y],
      ['color', /#[0-9a-fA-F]{3,8}\b/y],
      ['property', /[a-z-]+(?=\s*:)/y],
      ['number', /\b\d+(?:\.\d+)?(?:px|rem|em|s|ms|%|vh|dvh|vw|fr)?\b/y]
    ],
    python: [
      ['comment', /#[^\n]*/y],
      ['string', /"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/y],
      ['decorator', /@[A-Za-z_][\w.]*/y],
      ['keyword', /\b(?:def|class|return|if|elif|else|for|while|in|not|and|or|import|from|as|None|True|False|raise|try|except|with|lambda|is|pass|break|continue|self)\b/y],
      ['number', /\b\d+(?:\.\d+)?\b/y]
    ],
    js: [
      ['comment', /\/\/[^\n]*|\/\*[\s\S]*?\*\//y],
      ['string', /"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`/y],
      ['keyword', /\b(?:const|let|var|function|return|if|else|for|while|document|window|true|false|null|undefined|new|of|in)\b/y],
      ['number', /\b\d+(?:\.\d+)?\b/y]
    ]
  };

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

  /* Code : nettoyage et decoupage en tokens colores */
  function nettoyerCode(code) {
    const lignes = String(code).replace(/\r\n/g, '\n').split('\n');
    while (lignes.length && !lignes[0].trim()) {
      lignes.shift();
    }
    while (lignes.length && !lignes[lignes.length - 1].trim()) {
      lignes.pop();
    }
    const retraits = lignes.filter(function (ligne) {
      return ligne.trim();
    }).map(function (ligne) {
      return ligne.match(/^ */)[0].length;
    });
    const minimum = retraits.length ? Math.min.apply(null, retraits) : 0;
    return lignes.map(function (ligne) {
      return ligne.slice(minimum);
    }).join('\n');
  }

  function ajouterToken(liste, type, texte) {
    if (type === 'plain' && liste.length && liste[liste.length - 1].type === 'plain') {
      liste[liste.length - 1].texte += texte;
      return;
    }
    liste.push({ type: type, texte: texte });
  }

  function decouperCode(code, langage) {
    const texte = String(code);
    const regles = REGLES_CODE[langage] || [];
    const tokens = [];
    let position = 0;
    while (position < texte.length) {
      let trouve = null;
      for (let index = 0; index < regles.length; index += 1) {
        const regle = regles[index];
        regle[1].lastIndex = position;
        const resultat = regle[1].exec(texte);
        if (resultat && resultat.index === position && resultat[0].length) {
          trouve = { type: regle[0], texte: resultat[0] };
          break;
        }
      }
      if (trouve) {
        ajouterToken(tokens, trouve.type, trouve.texte);
        position += trouve.texte.length;
        continue;
      }
      ajouterToken(tokens, 'plain', texte[position]);
      position += 1;
    }
    return tokens;
  }

  function numerosLignes(code) {
    const total = code.split('\n').length;
    const lignes = [];
    for (let index = 1; index <= total; index += 1) {
      lignes.push(String(index));
    }
    return lignes.join('\n');
  }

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

  /* Apercu : la fiche projet */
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

  function creerBlocsFiche(projet) {
    const etude = projet.etude;
    return [
      creerSchema(etude.schema),
      creerBlocTexte('Contexte', etude.contexte),
      creerBlocTexte('Mon rôle', etude.role),
      creerPoints(etude.points),
      creerStack(etude.stack)
    ];
  }

  /* Onglet Apercu : visuel du projet */
  function creerVueApercu(projet) {
    const apercu = projet.etude.apercu;
    const figure = creerElement('figure', 'case__preview');
    const lien = creerElement('a', 'case__preview-open');
    lien.href = apercu.src;
    lien.target = '_blank';
    lien.rel = 'noopener';
    lien.setAttribute('aria-label', 'Ouvrir l\'aperçu en grand : ' + projet.titre);
    const image = creerElement('img', 'case__preview-image');
    image.src = apercu.src;
    image.alt = apercu.alt;
    image.width = 1200;
    image.height = 750;
    image.decoding = 'async';
    lien.append(image);
    const loupe = creerElement('span', 'case__preview-zoom', 'Agrandir ↗');
    loupe.setAttribute('aria-hidden', 'true');
    lien.append(loupe);
    const legende = creerElement('figcaption', 'case__preview-caption');
    const texte = creerElement('span', 'case__preview-text');
    texte.append(creerElement('strong', 'case__preview-title', apercu.legende));
    texte.append(creerElement('span', 'case__preview-source', apercu.source));
    legende.append(texte);
    figure.append(lien, legende);
    return figure;
  }

  /* Onglet code */
  function creerVueCode(onglet) {
    const code = nettoyerCode(onglet.code);
    const bloc = creerElement('div', 'case__code');
    const entete = creerElement('div', 'case__code-head');
    const infos = creerElement('div', 'case__code-infos');
    const badge = creerElement('span', 'case__code-lang', onglet.label);
    badge.dataset.langage = onglet.langage || '';
    const fichier = creerElement('span', 'case__code-file', onglet.fichier);
    infos.append(badge, fichier);
    const bouton = creerElement('button', 'case__copy', 'Copier');
    bouton.type = 'button';
    bouton.setAttribute('aria-label', 'Copier le code de ' + onglet.fichier);
    bouton.addEventListener('click', function () {
      copierTexte(code, bouton);
    });
    entete.append(infos, bouton);
    bloc.append(entete);
    if (onglet.legende) {
      bloc.append(creerElement('p', 'case__code-note', onglet.legende));
    }
    const pre = creerElement('pre', 'case__pre');
    pre.tabIndex = 0;
    pre.setAttribute('aria-label', 'Code ' + onglet.label + ' — ' + onglet.fichier);
    const numeros = creerElement('span', 'case__line-numbers', numerosLignes(code));
    numeros.setAttribute('aria-hidden', 'true');
    const zoneCode = creerElement('code', 'case__code-text');
    decouperCode(code, onglet.langage).forEach(function (token) {
      if (token.type === 'plain') {
        zoneCode.append(document.createTextNode(token.texte));
        return;
      }
      zoneCode.append(creerElement('span', 'tok tok--' + token.type, token.texte));
    });
    pre.append(numeros, zoneCode);
    bloc.append(pre);
    return bloc;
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
      contenu.replaceChildren(creerVueApercu(projetAffiche));
      return;
    }
    if (onglet.genre === 'fiche') {
      contenu.replaceChildren.apply(contenu, creerBlocsFiche(projetAffiche));
      return;
    }
    contenu.replaceChildren(creerVueCode(onglet));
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
      // Force le navigateur a peindre l'etat efface avant de reveler le nouveau contenu.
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
    onglets = [{ id: 'apercu', label: 'Aperçu', genre: 'apercu' }]
      .concat(ongletsCode, [{ id: 'fiche', label: 'Fiche', genre: 'fiche' }]);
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
    nettoyerCode: nettoyerCode,
    decouperCode: decouperCode
  };
})();
