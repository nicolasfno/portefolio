import { Profile } from '../data/content.js';

function list(items) {
  return '<ul>' + items.map((item) => '<li>' + item + '</li>').join('') + '</ul>';
}

function projectLinks() {
  return Profile.projects.map((p) => {
    return '<li><a href="' + p.fiche + '">' + p.titre + '</a> — ' + p.tag + '</li>';
  }).join('');
}

function projectCards() {
  return Profile.projects.map((p) => {
    return '<article class="project-card">' +
      '<a class="project-card__thumb" href="' + p.fiche + '" aria-label="Ouvrir la fiche ' + p.titre + '">' +
        '<img src="' + p.apercu + '" alt="Aperçu du projet ' + p.titre + '" loading="lazy" decoding="async">' +
      '</a>' +
      '<div class="project-card__main">' +
        '<span class="project-card__meta">' + p.tag + ' · ' + p.langue + '</span>' +
        '<strong class="project-card__title">' + p.titre + '</strong>' +
        '<span class="project-card__text">' + p.texte + '</span>' +
      '</div>' +
      '<div class="project-card__links">' +
        '<a href="' + p.fiche + '">Ouvrir la fiche ↗</a>' +
        '<a href="' + p.lien + '" target="_blank" rel="noopener">GitHub ↗</a>' +
      '</div>' +
    '</article>';
  }).join('');
}

function languageBars() {
  const total = Profile.projects.length;
  return ['Python', 'HTML'].map((lang) => {
    const count = Profile.projects.filter((p) => p.langue === lang).length;
    const pct = Math.round((count / total) * 100);
    return '<p class="lang-row"><span>' + lang + ' · ' + count + '</span>' +
      '<span class="lang-bar"><span style="width:' + pct + '%"></span></span></p>';
  }).join('');
}

function drawingCards() {
  return Profile.drawings.map((dessin) => {
    return '<a class="panel-drawing" href="../dessins.html" aria-label="Voir ' + dessin.titre + ' dans le portfolio dessins">' +
      '<img src="' + dessin.src + '" alt="' + dessin.alt + '" loading="lazy" decoding="async">' +
      '<span>' + dessin.titre + '</span>' +
    '</a>';
  }).join('');
}

function socialLinks() {
  return Profile.links.filter((lien) => lien.url.indexOf('mailto:') !== 0).map((lien) => {
    if (lien.url === '#') {
      return '<li class="contact-soon-row"><span class="contact-soon">' + lien.label + '</span>' +
        '<em class="soon-tag">bientôt</em></li>';
    }
    return '<li><a href="' + lien.url + '" target="_blank" rel="noopener">' + lien.label + '</a></li>';
  }).join('');
}

const skillItems = Profile.skills.reduce((all, group) => all.concat(group.items), []);

export const Content = {
  bureau: {
    title: 'Projets — booster de fiches',
    html: '<p>Mes projets publics, posés sur le bureau. Chaque carte ouvre l\'étude de cas complète : aperçu visuel, code et fiche.</p>' +
      '<div class="project-grid">' + projectCards() + '</div>'
  },
  ecran: {
    title: 'Bilan récent',
    html: '<div class="panel-stats">' +
      '<div><strong>' + Profile.projects.length + '</strong><span>projets publics</span></div>' +
      '<div><strong>' + Profile.skills.length + '</strong><span>domaines</span></div>' +
      '<div><strong>' + Profile.tanaverse.produits.length + '</strong><span>outils Tanaverse</span></div>' +
      '</div>' +
      '<p>Répartition des projets par langage principal :</p>' + languageBars() +
      '<a class="panel-btn" href="../classic.html#competences">Voir les compétences ↗</a>'
  },
  tiroir: {
    title: 'Passeport',
    html: '<p>Mes compétences acquises, et celles en cours d\'apprentissage :</p>' + list(skillItems) +
      '<a class="panel-btn" href="../classic.html#parcours">Voir le parcours ↗</a>'
  },
  liege: {
    title: 'Tableau de collection',
    html: '<p>Mes projets, épinglés au tableau. Chaque titre ouvre sa fiche complète :</p>' + '<ul>' + projectLinks() + '</ul>' +
      '<a class="panel-btn" href="../classic.html#projets">Ouvrir les études de cas ↗</a>'
  },
  tanaverse: {
    title: 'Tanaverse',
    html: '<p>' + Profile.tanaverse.texte + '</p>' +
      list(Profile.tanaverse.produits.map((p) => p.nom + ' : ' + p.secteur)) +
      '<a class="panel-btn" href="' + Profile.tanaverse.lien + '" target="_blank" rel="noopener">' +
      Profile.tanaverse.bouton + ' ↗</a>'
  },
  apropos: {
    title: 'À propos',
    html: '<p>' + Profile.about + '</p>' +
      '<div class="panel-actions">' +
        '<a class="panel-btn" href="../classic.html">Ouvrir le portfolio classique ↗</a>' +
        '<a class="panel-btn panel-btn--ghost" href="../dessins.html">Voir tous les dessins ↗</a>' +
      '</div>'
  },
  contact: {
    title: 'Contact',
    html: '<p>Un projet, une idée, une envie de collaborer ? Le plus simple reste un message.</p>' +
      '<a class="contact-mail" href="mailto:' + Profile.email + '">' + Profile.email + '</a>' +
      '<ul class="contact-list">' + socialLinks() + '</ul>' +
      '<div class="panel-actions">' +
        '<a class="panel-btn panel-btn--ghost" href="../classic.html#contact">Page contact du portfolio ↗</a>' +
      '</div>'
  },
  dessins: {
    title: 'Le mur de dessins',
    html: '<p>Illustrations et dessins de l\'atelier : samouraï, masque oni, dragon, lapin et chien démon, réalisés sur tablette.</p>' +
      '<div class="panel-drawings">' + drawingCards() + '</div>' +
      '<p class="panel-note">Tout le mur est exposé en grand dans le portfolio dessins.</p>' +
      '<div class="panel-actions">' +
        '<a class="panel-btn" href="../dessins.html">Ouvrir le portfolio dessins ↗</a>' +
        '<a class="panel-btn panel-btn--ghost" href="../classic.html#dessins">Voir le mini mur ↗</a>' +
      '</div>'
  },
  gaming: {
    title: 'Coin codeur · Gaming',
    html: '<p>Face à la verrière : le poste de code et de jeu, avec le PC, le casque, la manette, le micro et les deux écrans. C\'est là que je code, que je teste mes jeux et que je déconnecte.</p>' +
      '<p class="panel-note">La borne d\'arcade est juste à côté du bureau, contre la verrière. Clique sur la machine dans la scène ou lance le jeu ici : tes scores débloquent les projets.</p>' +
      '<button class="panel-btn panel-btn--arcade" type="button" data-arcade-open>▶ Jouer sur la borne</button>'
  }
};
