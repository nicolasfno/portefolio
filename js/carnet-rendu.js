/*
 * carnet-rendu.js : création et mise à jour des éléments SVG et du panneau
 * de note du carnet. Ne gère ni la physique ni les interactions.
 */
const CarnetRendu = (function () {
  const NS = 'http://www.w3.org/2000/svg';
  const { creerElement, numeroter } = DomHelpers;

  function creerSvg(balise, classe) {
    const element = document.createElementNS(NS, balise);
    if (classe) {
      element.setAttribute('class', classe);
    }
    return element;
  }

  function creerLegende(conteneur, familles) {
    if (!conteneur) {
      return;
    }
    conteneur.replaceChildren();
    Object.keys(familles).forEach(function (id) {
      const item = creerElement('span', 'graph-legend__item');
      item.append(creerElement('i', 'famille-dot famille-dot--' + id));
      item.append(document.createTextNode(familles[id]));
      conteneur.append(item);
    });
  }

  function creerBoutonIndex(note, handlers) {
    const bouton = creerElement('button', 'graph-index__item');
    bouton.type = 'button';
    bouton.dataset.note = note.id;
    bouton.append(creerElement('i', 'famille-dot famille-dot--' + note.famille));
    bouton.append(document.createTextNode(note.label));
    bouton.addEventListener('click', function () {
      handlers.click(note.id);
    });
    bouton.addEventListener('pointerenter', function () {
      handlers.enter(note.id);
    });
    bouton.addEventListener('pointerleave', function () {
      handlers.leave();
    });
    return bouton;
  }

  function creerGroupeNoeud(noeud, handlers) {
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
    brancherNoeud(groupe, noeud, handlers);
    return groupe;
  }

  function creerLigneArete(svg, arete) {
    const ligne = creerSvg('line', 'graph-edge');
    ligne.dataset.a = arete[0];
    ligne.dataset.b = arete[1];
    svg.append(ligne);
    return ligne;
  }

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

  function remplirNote(panneau, note, infos) {
    panneau.dataset.famille = note.famille;
    const meta = creerElement('div', 'note__meta');
    const famille = creerElement('span', 'note__family');
    famille.append(creerElement('i', 'famille-dot famille-dot--' + note.famille));
    famille.append(document.createTextNode(infos.familles[note.famille]));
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
      'Note ' + numeroter(infos.index) + ' / ' + numeroter(infos.total - 1)
    );
    panneau.append(pied);
  }

  function dessiner(noeuds, aretes) {
    const parId = new Map();
    noeuds.forEach(function (noeud) {
      parId.set(noeud.id, noeud);
      noeud.groupe.setAttribute(
        'transform',
        'translate(' + noeud.x.toFixed(1) + ' ' + noeud.y.toFixed(1) + ')'
      );
    });
    aretes.forEach(function (arete) {
      const a = parId.get(arete.a);
      const b = parId.get(arete.b);
      if (!a || !b) {
        return;
      }
      arete.ligne.setAttribute('x1', a.x.toFixed(1));
      arete.ligne.setAttribute('y1', a.y.toFixed(1));
      arete.ligne.setAttribute('x2', b.x.toFixed(1));
      arete.ligne.setAttribute('y2', b.y.toFixed(1));
    });
  }

  function brancherNoeud(groupe, noeud, handlers) {
    groupe.addEventListener('pointerdown', function (evenement) {
      handlers.dragStart(evenement, noeud);
    });
    groupe.addEventListener('pointerenter', function () {
      handlers.enter(noeud);
    });
    groupe.addEventListener('pointerleave', function () {
      handlers.leave();
    });
    groupe.addEventListener('click', function () {
      handlers.click(noeud);
    });
    groupe.addEventListener('focus', function () {
      handlers.focus(noeud);
    });
    groupe.addEventListener('blur', function () {
      handlers.blur();
    });
    groupe.addEventListener('keydown', function (evenement) {
      handlers.keydown(evenement, noeud);
    });
  }

  return {
    creerLegende: creerLegende,
    creerBoutonIndex: creerBoutonIndex,
    creerGroupeNoeud: creerGroupeNoeud,
    creerLigneArete: creerLigneArete,
    remplirNote: remplirNote,
    dessiner: dessiner
  };
})();
