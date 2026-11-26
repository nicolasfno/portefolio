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

  function creerBarreFenetre() {
    const barre = creerElement('div', 'shot-window__bar');
    for (let index = 0; index < 3; index += 1) {
      barre.append(creerElement('i'));
    }
    return barre;
  }

  function creerLangueApercu(projet) {
    const langue = creerElement('span', 'shot-window__lang');
    const pastille = creerElement('i', 'shot-window__dot');
    pastille.style.background = projet.couleurLangue;
    langue.append(pastille);
    langue.append(document.createTextNode(projet.langue));
    return langue;
  }

  function creerEnteteApercu(projet) {
    const entete = creerElement('div', 'shot-window__head');
    entete.append(creerElement('span', 'shot-window__title', projet.titre));
    entete.append(creerLangueApercu(projet));
    return entete;
  }

  function creerLignesApercu() {
    const lignes = creerElement('div', 'shot-window__lines');
    for (let index = 0; index < 3; index += 1) {
      lignes.append(creerElement('i'));
    }
    return lignes;
  }

  function creerPiedApercu(projet) {
    const pied = creerElement('div', 'shot-window__foot');
    pied.append(creerElement('span', 'shot-window__domaine', projet.tag));
    return pied;
  }

  function creerApercu(projet) {
    const fenetre = creerElement('div', 'shot-window');
    fenetre.append(creerBarreFenetre(), creerEnteteApercu(projet));
    fenetre.append(creerLignesApercu(), creerPiedApercu(projet));
    const cadre = creerElement('div', 'card__shot');
    cadre.append(fenetre);
    return cadre;
  }

  function classeEtiquette(projet) {
    if (!projet.isIA) {
      return 'tag';
    }
    return 'tag tag--ia';
  }

  function creerCorpsCarte(projet) {
    const corps = creerElement('div', 'card__body');
    corps.append(
      creerElement('span', classeEtiquette(projet), projet.tag)
    );
    corps.append(creerElement('h3', '', projet.titre));
    corps.append(creerElement('p', '', projet.texte));
    corps.append(creerElement('span', 'card__cta', 'Voir sur GitHub →'));
    return corps;
  }

  function creerCarte(projet) {
    const carte = creerElement('a', 'card');
    carte.href = projet.lien || Profile.github;
    carte.target = '_blank';
    carte.rel = 'noopener';
    carte.style.setProperty('--hue', projet.hue);
    carte.append(creerApercu(projet), creerCorpsCarte(projet));
    return carte;
  }

  function creerColonnesApercu() {
    const colonnes = creerElement('div', 'produit__graph');
    for (let index = 0; index < 5; index += 1) {
      colonnes.append(creerElement('b'));
    }
    return colonnes;
  }

  function creerApercuProduit(produit) {
    const cadre = creerElement('div', 'produit__shot');
    cadre.style.setProperty('--hue', produit.hue);
    const fenetre = creerElement('div', 'produit__win');
    fenetre.append(creerBarreFenetre(), creerColonnesApercu());
    cadre.append(fenetre);
    return cadre;
  }

  function creerCorpsProduit(produit) {
    const corps = creerElement('div', 'produit__body');
    corps.append(creerElement('h4', '', produit.nom));
    corps.append(creerElement('p', 'produit__secteur', produit.secteur));
    corps.append(creerElement('p', '', produit.description));
    corps.append(creerElement('span', 'produit__cta', 'Voir la vitrine →'));
    return corps;
  }

  function creerProduit(produit) {
    const carte = creerElement('a', 'produit');
    carte.href = Profile.tanaverse.lien;
    carte.target = '_blank';
    carte.rel = 'noopener';
    carte.style.setProperty('--hue', produit.hue);
    carte.append(creerApercuProduit(produit), creerCorpsProduit(produit));
    return carte;
  }

  function creerStat(valeur, nom) {
    const stat = creerElement('span', 'stat');
    stat.append(creerElement('strong', '', valeur));
    stat.append(creerElement('em', '', nom));
    return stat;
  }

  function creerEtape(etape) {
    const entree = creerElement('li', 'etape');
    entree.append(creerElement('span', 'etape__annee', etape.annee));
    entree.append(creerElement('h4', '', etape.titre));
    entree.append(creerElement('p', '', etape.texte));
    return entree;
  }

  function creerEtiquettes(competences) {
    const rang = creerElement('div', 'chips');
    competences.forEach(function (competence) {
      rang.append(creerElement('span', 'chip', competence));
    });
    return rang;
  }

  function creerGroupeCompetences(groupe) {
    const bloc = creerElement('div');
    bloc.append(creerElement('h3', '', groupe.title));
    bloc.append(creerEtiquettes(groupe.items));
    return bloc;
  }

  function creerLien(lien) {
    const entree = creerElement('li');
    const ancre = creerElement('a', '', lien.label);
    ancre.href = lien.url;
    entree.append(ancre);
    return entree;
  }

  function construireProduits(conteneur, produits) {
    produits.forEach(function (produit) {
      conteneur.append(creerProduit(produit));
    });
  }

  function construireStats() {
    const conteneur = document.getElementById('hero-stats');
    const stats = [
      [Profile.projects.length, 'projets publics'],
      [Profile.skills.length, 'domaines'],
      [Profile.tanaverse.produits.length, 'outils Tanaverse']
    ];
    stats.forEach(function (stat) {
      conteneur.append(creerStat(stat[0], stat[1]));
    });
  }

  function construireParcours() {
    const conteneur = document.getElementById('parcours-liste');
    Profile.parcours.forEach(function (etape) {
      conteneur.append(creerEtape(etape));
    });
  }

  function remplirAccueil() {
    document.getElementById('hero-eyebrow').textContent = Profile.eyebrow;
    document.getElementById('hero-name').textContent = Profile.name;
    document.getElementById('hero-lead').textContent = Profile.lead;
    document.getElementById('about').textContent = Profile.about;
    document.getElementById('hero-github').href = Profile.github;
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
    bouton.textContent = donnees.bouton;
  }

  function construireProjets() {
    const conteneur = document.getElementById('projects');
    Profile.projects.forEach(function (projet) {
      conteneur.append(creerCarte(projet));
    });
  }

  function construireCompetences() {
    const conteneur = document.getElementById('skills');
    Profile.skills.forEach(function (groupe) {
      conteneur.append(creerGroupeCompetences(groupe));
    });
  }

  function construireLiens() {
    const conteneur = document.getElementById('links');
    Profile.links.forEach(function (lien) {
      conteneur.append(creerLien(lien));
    });
  }

  function rendre() {
    remplirAccueil();
    construireStats();
    construireProjets();
    remplirTanaverse();
    construireParcours();
    construireCompetences();
    construireLiens();
  }

  return { rendre: rendre };
})();
