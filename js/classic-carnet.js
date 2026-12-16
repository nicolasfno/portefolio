/*
 * classic-carnet.js : section Carnet avec une vue graphique facon Obsidian.
 * Les notes viennent de Profile.carnet ; le graphe est dessine en SVG,
 * les noeuds se deplacent et un clic ouvre la note correspondante.
 */
const ClassicCarnet = (function () {
  const NS = 'http://www.w3.org/2000/svg';
  const DISTANCE_REPOS = 0.22;
  const REPULSION = 6200;
  const RESSORT = 0.012;
  const GRAVITE = 0.0017;
  const AMORTI = 0.86;
  const PAS_DEPLACEMENT = 12;

  let svg = null;
  let scene = null;
  let panneau = null;
  let zoneIndex = null;
  let boutonReset = null;
  let carnet = null;
  let familles = {};
  let notes = [];
  let notesParId = new Map();
  let noeuds = [];
  let aretes = [];
  let boutonsIndex = new Map();
  let largeur = 0;
  let hauteur = 0;
  let selection = null;
  let survolId = null;
  let glisse = null;
  let bouge = false;
  let dernierGlisse = 0;
  let depart = null;
  let animation = null;
  let enMouvement = false;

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

  function creerSvg(balise, classe) {
    const element = document.createElementNS(NS, balise);
    if (classe) {
      element.setAttribute('class', classe);
    }
    return element;
  }

  function construireAretes(listeNotes) {
    const ids = new Set(listeNotes.map(function (note) {
      return note.id;
    }));
    const vues = new Set();
    const paires = [];
    listeNotes.forEach(function (note) {
      (note.connexions || []).forEach(function (voisin) {
        if (voisin === note.id || !ids.has(voisin)) {
          return;
        }
        const cle = [note.id, voisin].sort().join('|');
        if (vues.has(cle)) {
          return;
        }
        vues.add(cle);
        paires.push([note.id, voisin]);
      });
    });
    return paires;
  }

  function mouvementReduit() {
    return window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function borner(valeur, minimum, maximum) {
    return Math.min(maximum, Math.max(minimum, valeur));
  }

  function noeudParId(id) {
    return noeuds.find(function (noeud) {
      return noeud.id === id;
    });
  }

  function voisinsDe(id) {
    const note = notesParId.get(id);
    return new Set([id].concat(note ? note.connexions : []));
  }

  /* Construction du graphe */
  function creerLegende() {
    const legende = document.getElementById('graph-legend');
    if (!legende) {
      return;
    }
    Object.keys(familles).forEach(function (id) {
      const item = creerElement('span', 'graph-legend__item');
      item.append(creerElement('i', 'famille-dot famille-dot--' + id));
      item.append(document.createTextNode(familles[id]));
      legende.append(item);
    });
  }

  function creerBoutonIndex(note) {
    const bouton = creerElement('button', 'graph-index__item');
    bouton.type = 'button';
    bouton.dataset.note = note.id;
    bouton.append(creerElement('i', 'famille-dot famille-dot--' + note.famille));
    bouton.append(document.createTextNode(note.label));
    bouton.addEventListener('click', function () {
      selectionner(note.id);
    });
    bouton.addEventListener('pointerenter', function () {
      if (!glisse) {
        survoler(note.id);
      }
    });
    bouton.addEventListener('pointerleave', function () {
      if (!glisse) {
        survoler(null);
      }
    });
    boutonsIndex.set(note.id, bouton);
    return bouton;
  }

  function creerIndex() {
    zoneIndex.replaceChildren();
    notes.forEach(function (note) {
      zoneIndex.append(creerBoutonIndex(note));
    });
  }

  function rayonDuNoeud(note, degre) {
    const bonus = note.famille === 'projet' ? 1.2 : 0;
    return 6.5 + Math.min(5.5, degre * 0.85) + bonus;
  }

  function degreDe(note) {
    return aretes.filter(function (arete) {
      return arete[0] === note.id || arete[1] === note.id;
    }).length;
  }

  function creerGroupeNoeud(noeud) {
    const groupe = creerSvg('g', 'graph-node famille--' + noeud.famille);
    groupe.dataset.note = noeud.id;
    groupe.setAttribute('tabindex', '0');
    groupe.setAttribute('role', 'button');
    groupe.setAttribute('aria-label', noeud.titre + ' — ' + noeud.sousTitre);
    const halo = creerSvg('circle', 'graph-node__halo');
    halo.setAttribute('r', String(noeud.rayon + 6));
    const point = creerSvg('circle', 'graph-node__dot');
    point.setAttribute('r', String(noeud.rayon));
    const etiquette = creerSvg('text', 'graph-node__label');
    etiquette.setAttribute('text-anchor', 'middle');
    etiquette.setAttribute('y', String(Math.round(noeud.rayon + 15)));
    etiquette.textContent = noeud.label;
    groupe.append(halo, point, etiquette);
    brancherNoeud(groupe, noeud);
    return groupe;
  }

  function creerLigneArete(arete) {
    const ligne = creerSvg('line', 'graph-edge');
    ligne.dataset.a = arete[0];
    ligne.dataset.b = arete[1];
    svg.append(ligne);
    return ligne;
  }

  function mesurer() {
    const rect = scene.getBoundingClientRect();
    largeur = Math.max(260, Math.round(rect.width));
    hauteur = Math.max(260, Math.round(rect.height));
    svg.setAttribute('viewBox', '0 0 ' + largeur + ' ' + hauteur);
    svg.setAttribute('width', String(largeur));
    svg.setAttribute('height', String(hauteur));
  }

  function initialiserPositions() {
    noeuds.forEach(function (noeud) {
      noeud.x = noeud.origineX * largeur;
      noeud.y = noeud.origineY * hauteur;
      noeud.vx = 0;
      noeud.vy = 0;
    });
  }

  function preparerDonnees() {
    familles = carnet.familles;
    notes = carnet.notes;
    notesParId = new Map();
    notes.forEach(function (note) {
      notesParId.set(note.id, note);
    });
  }

  function construireGraphe() {
    aretes = construireAretes(notes);
    noeuds = notes.map(function (note) {
      return {
        id: note.id,
        label: note.label,
        famille: note.famille,
        titre: note.titre,
        sousTitre: note.sousTitre,
        origineX: note.x,
        origineY: note.y,
        rayon: rayonDuNoeud(note, degreDe(note)),
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        groupe: null
      };
    });
    aretes = aretes.map(function (paire) {
      return { a: paire[0], b: paire[1], ligne: creerLigneArete(paire) };
    });
    noeuds.forEach(function (noeud) {
      noeud.groupe = creerGroupeNoeud(noeud);
      svg.append(noeud.groupe);
    });
  }

  /* Note laterale */
  function creerLienRessource(ressource) {
    const lien = creerElement('a', 'note__link', ressource.label);
    if (ressource.case) {
      lien.href = '#projets';
      lien.dataset.case = ressource.case;
    }
    if (ressource.href) {
      lien.href = ressource.href;
    }
    if (ressource.externe) {
      lien.target = '_blank';
      lien.rel = 'noopener';
    }
    const fleche = creerElement('span', 'note__link-arrow', '↗');
    fleche.setAttribute('aria-hidden', 'true');
    if (ressource.case || (ressource.href && ressource.href.charAt(0) === '#')) {
      fleche.textContent = '→';
    }
    lien.append(fleche);
    return lien;
  }

  function remplirNote(note) {
    const index = notes.indexOf(note);
    panneau.dataset.famille = note.famille;
    const meta = creerElement('div', 'note__meta');
    const famille = creerElement('span', 'note__family');
    famille.append(creerElement('i', 'famille-dot famille-dot--' + note.famille));
    famille.append(document.createTextNode(familles[note.famille]));
    meta.append(famille, creerElement('span', 'note__date', note.date));
    const titre = creerElement('h3', 'note__title', note.titre);
    const sujet = creerElement('p', 'note__subject', note.sousTitre);
    const chapeau = creerElement('p', 'note__lead', note.chapeau);
    const corps = creerElement('div', 'note__body');
    note.corps.forEach(function (paragraphe) {
      corps.append(creerElement('p', '', paragraphe));
    });
    panneau.replaceChildren(meta, titre, sujet, chapeau, corps);
    if (note.ressources && note.ressources.length) {
      const liens = creerElement('div', 'note__links');
      note.ressources.forEach(function (ressource) {
        liens.append(creerLienRessource(ressource));
      });
      panneau.append(liens);
    }
    const pied = creerElement(
      'p',
      'note__foot',
      'Note ' + numeroter(index) + ' / ' + numeroter(notes.length - 1)
    );
    panneau.append(pied);
  }

  /* Mise en evidence */
  function mettreAJourIndex() {
    boutonsIndex.forEach(function (bouton, id) {
      const actif = id === selection;
      bouton.classList.toggle('is-active', actif);
      if (actif) {
        bouton.setAttribute('aria-current', 'true');
        return;
      }
      bouton.removeAttribute('aria-current');
    });
  }

  function mettreEnEvidence(id) {
    const voisins = id ? voisinsDe(id) : new Set();
    noeuds.forEach(function (noeud) {
      noeud.groupe.classList.toggle('is-selected', noeud.id === selection);
      noeud.groupe.classList.toggle('is-voisin', noeud.id !== selection && voisins.has(noeud.id));
      noeud.groupe.classList.toggle('is-survol', noeud.id === id);
      noeud.groupe.classList.toggle('is-dim', Boolean(id) && !voisins.has(noeud.id));
    });
    aretes.forEach(function (arete) {
      const active = Boolean(id) && (arete.a === id || arete.b === id);
      arete.ligne.classList.toggle('is-active', active);
      arete.ligne.classList.toggle('is-dim', Boolean(id) && !active);
    });
  }

  function selectionner(id) {
    const note = notesParId.get(id);
    if (!note) {
      return;
    }
    selection = id;
    remplirNote(note);
    mettreAJourIndex();
    mettreEnEvidence(survolId || id);
  }

  function survoler(id) {
    survolId = id;
    mettreEnEvidence(id || selection);
  }

  /* Simulation douce du graphe */
  function margeDuNoeud(noeud) {
    return noeud.rayon + 18;
  }

  function pasSimulation() {
    noeuds.forEach(function (noeud) {
      noeud.fx = 0;
      noeud.fy = 0;
    });
    appliquerRepulsions();
    appliquerRessorts();
    appliquerGravite();
    return integrer();
  }

  function appliquerRepulsions() {
    for (let i = 0; i < noeuds.length; i += 1) {
      for (let j = i + 1; j < noeuds.length; j += 1) {
        repousser(noeuds[i], noeuds[j]);
      }
    }
  }

  function repousser(a, b) {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const distance = Math.max(1, Math.hypot(dx, dy));
    const force = REPULSION / (distance * distance);
    const ux = dx / distance;
    const uy = dy / distance;
    a.fx -= ux * force;
    a.fy -= uy * force;
    b.fx += ux * force;
    b.fy += uy * force;
    const collision = a.rayon + b.rayon + 30;
    if (distance < collision) {
      const poussee = (collision - distance) * 0.09;
      a.fx -= ux * poussee;
      a.fy -= uy * poussee;
      b.fx += ux * poussee;
      b.fy += uy * poussee;
    }
  }

  function appliquerRessorts() {
    const longueur = Math.min(largeur, hauteur) * DISTANCE_REPOS + 30;
    aretes.forEach(function (arete) {
      const a = noeudParId(arete.a);
      const b = noeudParId(arete.b);
      if (!a || !b) {
        return;
      }
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const distance = Math.max(1, Math.hypot(dx, dy));
      const force = (distance - longueur) * RESSORT;
      const ux = dx / distance;
      const uy = dy / distance;
      a.fx += ux * force;
      a.fy += uy * force;
      b.fx -= ux * force;
      b.fy -= uy * force;
    });
  }

  function appliquerGravite() {
    noeuds.forEach(function (noeud) {
      noeud.fx += (largeur * 0.5 - noeud.x) * GRAVITE;
      noeud.fy += (hauteur * 0.5 - noeud.y) * GRAVITE;
    });
  }

  function integrer() {
    let energie = 0;
    noeuds.forEach(function (noeud) {
      if (noeud === glisse) {
        noeud.vx = 0;
        noeud.vy = 0;
        return;
      }
      noeud.vx = (noeud.vx + noeud.fx) * AMORTI;
      noeud.vy = (noeud.vy + noeud.fy) * AMORTI;
      noeud.vx = borner(noeud.vx, -8, 8);
      noeud.vy = borner(noeud.vy, -8, 8);
      noeud.x += noeud.vx;
      noeud.y += noeud.vy;
      const marge = margeDuNoeud(noeud);
      noeud.x = borner(noeud.x, marge, largeur - marge);
      noeud.y = borner(noeud.y, marge, hauteur - marge);
      energie += noeud.vx * noeud.vx + noeud.vy * noeud.vy;
    });
    return energie;
  }

  function dessiner() {
    noeuds.forEach(function (noeud) {
      noeud.groupe.setAttribute(
        'transform',
        'translate(' + noeud.x.toFixed(1) + ' ' + noeud.y.toFixed(1) + ')'
      );
    });
    aretes.forEach(function (arete) {
      const a = noeudParId(arete.a);
      const b = noeudParId(arete.b);
      if (!a || !b) {
        return;
      }
      arete.ligne.setAttribute('x1', a.x.toFixed(1));
      arete.ligne.setAttribute('y1', a.y.toFixed(1));
      arete.ligne.setAttribute('x2', b.x.toFixed(1));
      arete.ligne.setAttribute('y2', b.y.toFixed(1));
    });
  }

  function animer() {
    animation = null;
    if (!enMouvement) {
      return;
    }
    const energie = pasSimulation();
    dessiner();
    const seuil = 0.14 * noeuds.length;
    if (glisse || energie > seuil) {
      animation = window.requestAnimationFrame(animer);
      return;
    }
    enMouvement = false;
  }

  function relancerSimulation() {
    if (mouvementReduit()) {
      dessiner();
      return;
    }
    enMouvement = true;
    if (!animation) {
      animation = window.requestAnimationFrame(animer);
    }
  }

  /* Interactions */
  function positionDansSvg(evenement) {
    const rect = svg.getBoundingClientRect();
    return {
      x: ((evenement.clientX - rect.left) / rect.width) * largeur,
      y: ((evenement.clientY - rect.top) / rect.height) * hauteur
    };
  }

  function demarrerGlisse(evenement, noeud) {
    if (evenement.button !== undefined && evenement.button !== 0) {
      return;
    }
    evenement.preventDefault();
    glisse = noeud;
    bouge = false;
    depart = { x: evenement.clientX, y: evenement.clientY };
    noeud.groupe.classList.add('is-dragging');
    window.addEventListener('pointermove', surPointerMove);
    window.addEventListener('pointerup', surPointerUp);
    window.addEventListener('pointercancel', surPointerUp);
  }

  function surPointerMove(evenement) {
    if (!glisse) {
      return;
    }
    if (Math.hypot(evenement.clientX - depart.x, evenement.clientY - depart.y) > 4) {
      bouge = true;
    }
    const pos = positionDansSvg(evenement);
    const marge = margeDuNoeud(glisse);
    glisse.x = borner(pos.x, marge, largeur - marge);
    glisse.y = borner(pos.y, marge, hauteur - marge);
    glisse.vx = 0;
    glisse.vy = 0;
    dessiner();
    if (bouge) {
      relancerSimulation();
    }
  }

  function surPointerUp() {
    if (!glisse) {
      return;
    }
    const noeud = glisse;
    glisse = null;
    noeud.groupe.classList.remove('is-dragging');
    window.removeEventListener('pointermove', surPointerMove);
    window.removeEventListener('pointerup', surPointerUp);
    window.removeEventListener('pointercancel', surPointerUp);
    if (bouge) {
      dernierGlisse = Date.now();
      relancerSimulation();
    }
  }

  function deplacerAuClavier(noeud, touche) {
    const pas = PAS_DEPLACEMENT;
    let dx = 0;
    let dy = 0;
    if (touche === 'ArrowLeft') {
      dx = -pas;
    }
    if (touche === 'ArrowRight') {
      dx = pas;
    }
    if (touche === 'ArrowUp') {
      dy = -pas;
    }
    if (touche === 'ArrowDown') {
      dy = pas;
    }
    if (!dx && !dy) {
      return false;
    }
    const marge = margeDuNoeud(noeud);
    noeud.x = borner(noeud.x + dx, marge, largeur - marge);
    noeud.y = borner(noeud.y + dy, marge, hauteur - marge);
    dessiner();
    relancerSimulation();
    return true;
  }

  function brancherNoeud(groupe, noeud) {
    groupe.addEventListener('pointerdown', function (evenement) {
      demarrerGlisse(evenement, noeud);
    });
    groupe.addEventListener('pointerenter', function () {
      if (!glisse) {
        survoler(noeud.id);
      }
    });
    groupe.addEventListener('pointerleave', function () {
      if (!glisse) {
        survoler(null);
      }
    });
    groupe.addEventListener('click', function () {
      if (Date.now() - dernierGlisse < 250) {
        return;
      }
      selectionner(noeud.id);
    });
    groupe.addEventListener('focus', function () {
      if (!glisse) {
        survoler(noeud.id);
      }
    });
    groupe.addEventListener('blur', function () {
      if (!glisse) {
        survoler(null);
      }
    });
    groupe.addEventListener('keydown', function (evenement) {
      if (evenement.key === 'Enter' || evenement.key === ' ') {
        evenement.preventDefault();
        selectionner(noeud.id);
        return;
      }
      if (deplacerAuClavier(noeud, evenement.key)) {
        evenement.preventDefault();
      }
    });
  }

  /* Redimensionnement et recentrage */
  function redimensionner() {
    const ancienneLargeur = largeur;
    const ancienneHauteur = hauteur;
    mesurer();
    if (ancienneLargeur && ancienneHauteur) {
      const echelleX = largeur / ancienneLargeur;
      const echelleY = hauteur / ancienneHauteur;
      noeuds.forEach(function (noeud) {
        noeud.x *= echelleX;
        noeud.y *= echelleY;
        noeud.vx = 0;
        noeud.vy = 0;
      });
    }
    dessiner();
    relancerSimulation();
  }

  function recentrer() {
    initialiserPositions();
    dessiner();
    if (mouvementReduit()) {
      for (let index = 0; index < 120; index += 1) {
        pasSimulation();
      }
      dessiner();
      return;
    }
    relancerSimulation();
  }

  function demarrer() {
    mesurer();
    initialiserPositions();
    dessiner();
    if (mouvementReduit()) {
      for (let index = 0; index < 220; index += 1) {
        pasSimulation();
      }
      dessiner();
      return;
    }
    relancerSimulation();
  }

  function initialiser() {
    carnet = Profile.carnet;
    svg = document.getElementById('graph-svg');
    scene = document.getElementById('graph-stage');
    panneau = document.getElementById('note-panel');
    zoneIndex = document.getElementById('graph-index');
    boutonReset = document.getElementById('graph-reset');
    if (!carnet || !svg || !scene || !panneau || !zoneIndex) {
      return;
    }
    preparerDonnees();
    creerLegende();
    construireGraphe();
    creerIndex();
    boutonReset.addEventListener('click', recentrer);
    window.addEventListener('resize', redimensionner);
    const departSelection = notesParId.has(carnet.selectionDefaut)
      ? carnet.selectionDefaut
      : notes[0].id;
    selectionner(departSelection);
    demarrer();
  }

  return {
    initialiser: initialiser,
    construireAretes: construireAretes
  };
})();
