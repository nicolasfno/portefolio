/*
 * case-rendu.js : construction du DOM des onglets Aperçu, Code et Fiche
 * sans gérer la modale ni le routage.
 */
const CaseRendu = (function () {
  const { creerElement, numeroter } = DomHelpers;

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

  function creerVueCode(onglet, copierTexte) {
    const code = CodeHighlight.nettoyerCode(onglet.code);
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
    const numeros = creerElement('span', 'case__line-numbers', CodeHighlight.numerosLignes(code));
    numeros.setAttribute('aria-hidden', 'true');
    const zoneCode = creerElement('code', 'case__code-text');
    CodeHighlight.decouperCode(code, onglet.langage).forEach(function (token) {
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

  return { creerVueApercu, creerBlocsFiche, creerVueCode };
})();
