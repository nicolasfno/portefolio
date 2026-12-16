/*
 * classic-ui.js : construit le DOM de la page classique.
 * Le texte ne vit pas ici : il vient de Profile, dans profile.js.
 */
const ClassicUI = (function () {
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

  function numeroter(index) {
    return String(index + 1).padStart(2, '0');
  }

  function trouverDessin(id) {
    return Profile.drawings.find(function (dessin) {
      return dessin.id === id;
    });
  }

  function remplirNomHero() {
    const titre = document.getElementById('hero-name');
    const mots = Profile.name.trim().split(/\s+/);
    titre.setAttribute('aria-label', Profile.name);
    titre.append(creerElement('span', 'hero__name-word', mots[0]));
    if (mots.length < 2) {
      return;
    }
    titre.append(creerElement('em', 'hero__name-em', mots.slice(1).join(' ')));
  }

  function creerBoutonDessin(dessin) {
    const bouton = creerElement('button', 'pin__open');
    bouton.type = 'button';
    bouton.dataset.drawing = dessin.id;
    bouton.setAttribute('aria-label', 'Agrandir le dessin : ' + dessin.titre);
    bouton.append(creerImage(dessin.src, dessin.alt, false));
    return bouton;
  }

  function creerEpingle(dessin) {
    const epingle = creerElement('figure', 'pin pin--' + dessin.id);
    epingle.append(creerBoutonDessin(dessin));
    epingle.append(creerElement('figcaption', 'pin__caption', dessin.titre));
    return epingle;
  }

  function creerNoteMur() {
    const note = creerElement('a', 'pin pin--note');
    note.href = 'dessins.html';
    note.setAttribute('aria-label', 'Ouvrir le portfolio dessins');
    const texte = creerElement('span', 'pin__note-text');
    texte.append(document.createTextNode('Tout le mur'));
    texte.append(creerElement('br'));
    texte.append(document.createTextNode('de dessins'));
    note.append(texte, creerElement('span', 'pin__note-arrow', '↗'));
    note.lastChild.setAttribute('aria-hidden', 'true');
    return note;
  }

  function construireMurAccueil() {
    const conteneur = document.getElementById('hero-wall');
    Profile.heroWall.forEach(function (id) {
      const dessin = trouverDessin(id);
      if (!dessin) {
        return;
      }
      conteneur.append(creerEpingle(dessin));
    });
    conteneur.append(creerNoteMur());
  }

  function creerBoutonMini(dessin) {
    const bouton = creerElement('button', 'drawing__open');
    bouton.type = 'button';
    bouton.dataset.drawing = dessin.id;
    bouton.setAttribute('aria-label', 'Agrandir le dessin : ' + dessin.titre);
    bouton.append(creerImage(dessin.src, dessin.alt, true));
    const zoom = creerElement('span', 'drawing__zoom', 'Agrandir');
    zoom.setAttribute('aria-hidden', 'true');
    bouton.append(zoom);
    return bouton;
  }

  function creerLegendeMini(dessin, index) {
    const legende = creerElement('figcaption', 'drawing__caption');
    legende.append(creerElement('span', 'drawing__index', numeroter(index)));
    const texte = creerElement('span', 'drawing__text');
    texte.append(creerElement('strong', 'drawing__title', dessin.titre));
    texte.append(creerElement('span', 'drawing__legend', dessin.legende));
    legende.append(texte);
    return legende;
  }

  function creerDessinMini(dessin, index) {
    const figure = creerElement('figure', 'drawing mini-drawing');
    figure.dataset.dessin = dessin.id;
    const feuille = creerElement('div', 'drawing__sheet');
    feuille.append(creerBoutonMini(dessin));
    figure.append(feuille, creerLegendeMini(dessin, index));
    return figure;
  }

  function construireMiniMur() {
    const conteneur = document.getElementById('mini-wall');
    if (!conteneur) {
      return;
    }
    const ids = Array.isArray(Profile.miniWall) ? Profile.miniWall : Profile.heroWall;
    ids.forEach(function (id, index) {
      const dessin = trouverDessin(id);
      if (!dessin) {
        return;
      }
      conteneur.append(creerDessinMini(dessin, index));
    });
  }

  function creerLigneProjet(projet, index) {
    const ligne = creerElement('button', 'project');
    ligne.type = 'button';
    ligne.dataset.case = projet.slug;
    ligne.setAttribute('aria-haspopup', 'dialog');
    ligne.setAttribute('aria-controls', 'case-study');
    ligne.setAttribute('aria-label', 'Ouvrir l\'étude de cas : ' + projet.titre);
    ligne.append(creerElement('span', 'project__index', numeroter(index)));
    const principal = creerElement('span', 'project__main');
    principal.append(creerElement('span', 'project__tag', projet.tag));
    principal.append(creerElement('span', 'project__title', projet.titre));
    const texte = creerElement('span', 'project__text', projet.texte);
    const meta = creerElement('span', 'project__meta');
    meta.append(creerLangueProjet(projet));
    const ouvrir = creerElement('span', 'project__open');
    ouvrir.append(creerElement('span', 'project__cta', 'Étude de cas'));
    const fleche = creerElement('span', 'project__arrow', '→');
    fleche.setAttribute('aria-hidden', 'true');
    ouvrir.append(fleche);
    meta.append(ouvrir);
    ligne.append(principal, texte, meta);
    return ligne;
  }

  function creerLangueProjet(projet) {
    const langue = creerElement('span', 'project__lang');
    if (projet.couleurLangue) {
      const pastille = creerElement('i', 'project__dot');
      pastille.style.background = projet.couleurLangue;
      pastille.setAttribute('aria-hidden', 'true');
      langue.append(pastille);
    }
    langue.append(document.createTextNode(projet.langue));
    return langue;
  }

  function construireProjets() {
    const conteneur = document.getElementById('projects');
    Profile.projects.forEach(function (projet, index) {
      conteneur.append(creerLigneProjet(projet, index));
    });
  }

  function creerProduit(produit, index) {
    const item = creerElement('li', 'product');
    const lien = creerElement('a', 'product__link');
    lien.href = Profile.tanaverse.lien;
    lien.target = '_blank';
    lien.rel = 'noopener';
    lien.append(creerElement('span', 'product__index', numeroter(index)));
    const corps = creerElement('span', 'product__body');
    corps.append(creerElement('span', 'product__sector', produit.secteur));
    corps.append(creerElement('span', 'product__name', produit.nom));
    corps.append(creerElement('span', 'product__desc', produit.description));
    const fleche = creerElement('span', 'product__arrow', '↗');
    fleche.setAttribute('aria-hidden', 'true');
    lien.append(corps, fleche);
    item.append(lien);
    return item;
  }

  function construireProduits(conteneur, produits) {
    produits.forEach(function (produit, index) {
      conteneur.append(creerProduit(produit, index));
    });
  }

  function creerEtape(etape) {
    const item = creerElement('li', 'step');
    item.append(creerElement('span', 'step__year', etape.annee));
    item.append(creerElement('h3', 'step__title', etape.titre));
    item.append(creerElement('p', 'step__text', etape.texte));
    return item;
  }

  function construireParcours() {
    const conteneur = document.getElementById('parcours-liste');
    Profile.parcours.forEach(function (etape) {
      conteneur.append(creerEtape(etape));
    });
  }

  function creerGroupeCompetences(groupe) {
    const bloc = creerElement('div', 'skill-group');
    bloc.append(creerElement('h4', 'skill-group__title', groupe.title));
    const liste = creerElement('ul', 'skill-list');
    groupe.items.forEach(function (competence) {
      liste.append(creerElement('li', 'skill-list__item', competence));
    });
    bloc.append(liste);
    return bloc;
  }

  function construireCompetences() {
    const conteneur = document.getElementById('skills');
    Profile.skills.forEach(function (groupe) {
      conteneur.append(creerGroupeCompetences(groupe));
    });
  }

  function estEmail(lien) {
    return lien.kind === 'email' || lien.url.indexOf('mailto:') === 0;
  }

  function creerLienSocial(lien) {
    const item = creerElement('li', 'contact__link-item');
    if (lien.url === '#') {
      const span = creerElement('span', 'contact__link contact__link--soon');
      span.append(document.createTextNode(lien.label + ' '));
      span.append(creerElement('em', 'contact__soon', 'bientôt'));
      item.append(span);
      return item;
    }
    const ancre = creerElement('a', 'contact__link', lien.label);
    ancre.href = lien.url;
    if (lien.url.indexOf('http') === 0) {
      ancre.target = '_blank';
      ancre.rel = 'noopener';
    }
    item.append(ancre);
    return item;
  }

  function remplirEmail(liens) {
    const email = liens.find(estEmail);
    const cible = document.getElementById('contact-email');
    if (!email || !cible) {
      return;
    }
    cible.href = email.url;
    cible.append(document.createTextNode(email.label));
    const fleche = creerElement('span', 'contact__email-arrow', '↗');
    fleche.setAttribute('aria-hidden', 'true');
    cible.append(fleche);
  }

  function construireLiens() {
    const conteneur = document.getElementById('links');
    remplirEmail(Profile.links);
    Profile.links.filter(function (lien) {
      return !estEmail(lien);
    }).forEach(function (lien) {
      conteneur.append(creerLienSocial(lien));
    });
  }

  function remplirAccueil() {
    document.getElementById('hero-eyebrow').textContent = Profile.eyebrow;
    document.getElementById('hero-role').textContent = Profile.role;
    document.getElementById('hero-lead').textContent = Profile.lead;
    document.getElementById('about').textContent = Profile.about;
    document.getElementById('hero-github').href = Profile.github;
    remplirNomHero();
  }

  function remplirTanaverse() {
    const donnees = Profile.tanaverse;
    document.getElementById('tanaverse-texte').textContent = donnees.texte;
    construireProduits(
      document.getElementById('tanaverse-produits'),
      donnees.produits
    );
    const bouton = document.getElementById('tanaverse-lien');
    bouton.href = donnees.lien;
    bouton.append(document.createTextNode(donnees.bouton + ' '));
    const fleche = creerElement('span', '', '↗');
    fleche.setAttribute('aria-hidden', 'true');
    bouton.append(fleche);
  }

  function rendre() {
    remplirAccueil();
    construireMurAccueil();
    construireMiniMur();
    construireProjets();
    remplirTanaverse();
    construireParcours();
    construireCompetences();
    construireLiens();
  }

  return { rendre: rendre };
})();
