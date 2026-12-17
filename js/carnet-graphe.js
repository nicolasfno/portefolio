/*
 * carnet-graphe.js : logique pure du graphe du carnet (arêtes, nœuds, physique).
 * Aucun accès au DOM : tout est testable indépendamment de la page.
 */
const CarnetGraphe = (function () {
  const DISTANCE_REPOS = 0.22;
  const REPULSION = 6200;
  const RESSORT = 0.012;
  const GRAVITE = 0.0017;
  const AMORTI = 0.86;

  function borner(valeur, minimum, maximum) {
    return Math.min(maximum, Math.max(minimum, valeur));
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

  function voisinsDe(id, notesParId) {
    const note = notesParId.get(id);
    return new Set([id].concat(note ? note.connexions : []));
  }

  function rayonDuNoeud(note, degre) {
    const bonus = note.famille === 'projet' ? 1.2 : 0;
    return 6.5 + Math.min(5.5, degre * 0.85) + bonus;
  }

  function degreDe(note, aretes) {
    return aretes.filter(function (arete) {
      return arete[0] === note.id || arete[1] === note.id;
    }).length;
  }

  function creerNoeuds(notes, aretes) {
    return notes.map(function (note) {
      return {
        id: note.id,
        label: note.label,
        famille: note.famille,
        titre: note.titre,
        sousTitre: note.sousTitre,
        origineX: note.x,
        origineY: note.y,
        rayon: rayonDuNoeud(note, degreDe(note, aretes)),
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        fx: 0,
        fy: 0
      };
    });
  }

  function initialiserPositions(noeuds, largeur, hauteur) {
    noeuds.forEach(function (noeud) {
      noeud.x = noeud.origineX * largeur;
      noeud.y = noeud.origineY * hauteur;
      noeud.vx = 0;
      noeud.vy = 0;
    });
  }

  function noeudParId(noeuds, id) {
    return noeuds.find(function (noeud) {
      return noeud.id === id;
    });
  }

  function margeDuNoeud(noeud) {
    return noeud.rayon + 18;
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

  function appliquerRepulsions(noeuds) {
    for (let i = 0; i < noeuds.length; i += 1) {
      for (let j = i + 1; j < noeuds.length; j += 1) {
        repousser(noeuds[i], noeuds[j]);
      }
    }
  }

  function appliquerRessorts(noeuds, aretes, largeur, hauteur) {
    const longueur = Math.min(largeur, hauteur) * DISTANCE_REPOS + 30;
    aretes.forEach(function (arete) {
      const a = noeudParId(noeuds, arete.a);
      const b = noeudParId(noeuds, arete.b);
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

  function appliquerGravite(noeuds, largeur, hauteur) {
    noeuds.forEach(function (noeud) {
      noeud.fx += (largeur * 0.5 - noeud.x) * GRAVITE;
      noeud.fy += (hauteur * 0.5 - noeud.y) * GRAVITE;
    });
  }

  function integrer(noeuds, largeur, hauteur, noeudGlisse) {
    let energie = 0;
    noeuds.forEach(function (noeud) {
      if (noeud === noeudGlisse) {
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

  function pasSimulation(noeuds, aretes, largeur, hauteur, noeudGlisse) {
    noeuds.forEach(function (noeud) {
      noeud.fx = 0;
      noeud.fy = 0;
    });
    appliquerRepulsions(noeuds);
    appliquerRessorts(noeuds, aretes, largeur, hauteur);
    appliquerGravite(noeuds, largeur, hauteur);
    return integrer(noeuds, largeur, hauteur, noeudGlisse);
  }

  return {
    construireAretes: construireAretes,
    voisinsDe: voisinsDe,
    creerNoeuds: creerNoeuds,
    initialiserPositions: initialiserPositions,
    pasSimulation: pasSimulation,
    margeDuNoeud: margeDuNoeud,
    borner: borner
  };
})();
