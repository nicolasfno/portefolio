/*
 * room-content.js : responsabilite unique = textes des panneaux de la chambre.
 * Les donnees personnelles viennent de Profile (profile.js), jamais recopiees.
 */
const RoomContent = (function () {
  function listeHtml(elements) {
    return elements.map(function (element) {
      return '<li>' + element + '</li>';
    }).join('');
  }

  function produitsHtml(produits) {
    return produits.map(function (produit) {
      return '<li>' + produit.nom + ' : ' + produit.secteur + '</li>';
    }).join('');
  }

  function boutonHtml(texte, lien) {
    return '<a class="bouton" href="' + lien +
           '" target="_blank" rel="noopener">' + texte + '</a>';
  }

  function compteProjetsParLangue(langue) {
    return Profile.projects.filter(function (projet) {
      return projet.langue === langue;
    }).length;
  }

  function barreHtml(nom, nombre) {
    const pourcent = Math.round(nombre / Profile.projects.length * 100);
    return '<p>' + nom + ' : ' + nombre +
           '<span class="barre"><span style="width:' + pourcent +
           '%"></span></span></p>';
  }

  function barresLanguesHtml() {
    return barreHtml('Python', compteProjetsParLangue('Python')) +
           barreHtml('HTML', compteProjetsParLangue('HTML'));
  }

  function htmlBilan() {
    const totalCompetences = Profile.skills.reduce(function (total, groupe) {
      return total + groupe.items.length;
    }, 0);
    return '<p>' + Profile.projects.length + ' projets publics et ' +
           totalCompetences + ' compétences à mon actif.</p>' +
           barresLanguesHtml();
  }

  function htmlTanaverse() {
    const donnees = Profile.tanaverse;
    const produits = '<ul>' + produitsHtml(donnees.produits) + '</ul>';
    return '<p>' + donnees.texte + '</p>' + produits +
           boutonHtml(donnees.bouton, donnees.lien);
  }

  function htmlBooster() {
    return '<p>Chaque booster contient une carte de mes projets.</p>' +
           '<button class="bouton" id="ouvrir-booster" type="button">' +
           'Ouvrir un booster</button>' +
           '<div id="booster-resultat"></div>';
  }

  function projetsEpinglesHtml() {
    return Profile.projects.map(function (projet) {
      return '<li><a href="' + projet.lien + '" target="_blank" ' +
             'rel="noopener">' + projet.titre + '</a> : ' +
             projet.tag + '</li>';
    }).join('');
  }

  const skillItems = Profile.skills.reduce(function (all, group) {
    return all.concat(group.items);
  }, []);

  const passport = '<ul>' + listeHtml(skillItems) + '</ul>';

  return {
    bureau: {
      title: 'Booster de projets',
      html: htmlBooster()
    },
    ecran: {
      title: 'Bilan récent',
      html: htmlBilan()
    },
    tiroir: {
      title: 'Passeport',
      html: '<p>Mes compétences acquises, et celles en cours ' +
            'd\'apprentissage :</p>' + passport
    },
    liege: {
      title: 'Tableau de collection',
      html: '<p>Mes projets, épinglés au tableau :</p><ul>' +
            projetsEpinglesHtml() + '</ul>'
    },
    tanaverse: {
      title: 'Tanaverse',
      html: htmlTanaverse()
    },
    apropos: {
      title: 'À propos',
      html: '<p>' + Profile.about + '</p>'
    },
    contact: {
      title: 'Contact',
      html: '<p>Email : nicolas@exemple.com</p>' +
            '<p><a href="' + Profile.github +
            '" target="_blank" rel="noopener">GitHub</a></p>'
    }
  };
})();

// Nom impose par panels.js, charge avant ce fichier.
const Content = RoomContent;
