/*
 * classic-carnet.js : contrôleur de la section Carnet.
 * Relie les données de Profile.carnet, la physique (CarnetGraphe), le rendu
 * SVG (CarnetRendu) et les interactions souris / clavier.
 */
const ClassicCarnet = (function () {
  const PAS_DEPLACEMENT = 12;

  let svg = null;
  let scene = null;
  let panneau = null;
  let zoneIndex = null;
  let boutonReset = null;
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

  function mouvementReduit() {
    return window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function noeudParId(id) {
    return noeuds.find(function (noeud) {
      return noeud.id === id;
    });
  }

  function voisinsDe(id) {
    return CarnetGraphe.voisinsDe(id, notesParId);
  }

  /* Construction du graphe */
  function preparerDonnees(carnet) {
    familles = carnet.familles;
    notes = carnet.notes;
    notesParId = new Map();
    notes.forEach(function (note) {
      notesParId.set(note.id, note);
    });
  }

  function creerIndex() {
    zoneIndex.replaceChildren();
    boutonsIndex = new Map();
    const handlers = {
      click: function (id) {
        selectionner(id);
      },
      enter: function (id) {
        if (!glisse) {
          survoler(id);
        }
      },
      leave: function () {
        if (!glisse) {
          survoler(null);
        }
      }
    };
    notes.forEach(function (note) {
      const bouton = CarnetRendu.creerBoutonIndex(note, handlers);
      boutonsIndex.set(note.id, bouton);
      zoneIndex.append(bouton);
    });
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
    CarnetGraphe.initialiserPositions(noeuds, largeur, hauteur);
  }

  function construireGraphe() {
    aretes = CarnetGraphe.construireAretes(notes);
    noeuds = CarnetGraphe.creerNoeuds(notes, aretes);
    aretes = aretes.map(function (paire) {
      return { a: paire[0], b: paire[1], ligne: CarnetRendu.creerLigneArete(svg, paire) };
    });
    noeuds.forEach(function (noeud) {
      noeud.groupe = CarnetRendu.creerGroupeNoeud(noeud, noeudHandlers);
      svg.append(noeud.groupe);
    });
  }

  /* Note latérale */
  function remplirNote(note) {
    CarnetRendu.remplirNote(panneau, note, {
      index: notes.indexOf(note),
      total: notes.length,
      familles: familles
    });
  }

  /* Mise en évidence */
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
  function pasSimulation() {
    return CarnetGraphe.pasSimulation(noeuds, aretes, largeur, hauteur, glisse);
  }

  function dessiner() {
    CarnetRendu.dessiner(noeuds, aretes);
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
    const marge = CarnetGraphe.margeDuNoeud(glisse);
    glisse.x = CarnetGraphe.borner(pos.x, marge, largeur - marge);
    glisse.y = CarnetGraphe.borner(pos.y, marge, hauteur - marge);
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
    const marge = CarnetGraphe.margeDuNoeud(noeud);
    noeud.x = CarnetGraphe.borner(noeud.x + dx, marge, largeur - marge);
    noeud.y = CarnetGraphe.borner(noeud.y + dy, marge, hauteur - marge);
    dessiner();
    relancerSimulation();
    return true;
  }

  const noeudHandlers = {
    dragStart: demarrerGlisse,
    enter: function (noeud) {
      if (!glisse) {
        survoler(noeud.id);
      }
    },
    leave: function () {
      if (!glisse) {
        survoler(null);
      }
    },
    click: function (noeud) {
      if (Date.now() - dernierGlisse < 250) {
        return;
      }
      selectionner(noeud.id);
    },
    focus: function (noeud) {
      if (!glisse) {
        survoler(noeud.id);
      }
    },
    blur: function () {
      if (!glisse) {
        survoler(null);
      }
    },
    keydown: function (evenement, noeud) {
      if (evenement.key === 'Enter' || evenement.key === ' ') {
        evenement.preventDefault();
        selectionner(noeud.id);
        return;
      }
      if (deplacerAuClavier(noeud, evenement.key)) {
        evenement.preventDefault();
      }
    }
  };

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
    const carnet = Profile.carnet;
    svg = document.getElementById('graph-svg');
    scene = document.getElementById('graph-stage');
    panneau = document.getElementById('note-panel');
    zoneIndex = document.getElementById('graph-index');
    boutonReset = document.getElementById('graph-reset');
    if (!carnet || !svg || !scene || !panneau || !zoneIndex) {
      return;
    }
    preparerDonnees(carnet);
    CarnetRendu.creerLegende(document.getElementById('graph-legend'), familles);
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
    construireAretes: CarnetGraphe.construireAretes
  };
})();
