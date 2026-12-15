export const Profile = {
  github: 'https://github.com/nicolasfno',
  email: 'nicolas@exemple.com',
  eyebrow: 'Étudiant à SupdeVinci · 2e année',
  name: 'Nicolas Fino',
  lead: 'Je me dirige vers le développement full stack, et je me forme à la data et à l\'IA en parallèle.',
  about: 'Je suis Nicolas, étudiant en deuxième année à SupdeVinci. Je me spécialise vers le développement full stack, et je me forme à la data et à l\'IA en parallèle, à travers des projets et de la veille.',
  projects: [
    {
      titre: 'TanaSync',
      tag: 'Tanaverse',
      texte: 'Outil RH du Tanaverse : congés, onboarding et suivi de la performance des équipes.',
      langue: 'Python',
      lien: 'https://github.com/nicolasfno/TanaSync'
    },
    {
      titre: 'TanaTrip',
      tag: 'Dashboard',
      texte: 'Dashboard du voyage Japon 2026 : budget, itinéraire et organisation du groupe Tana.',
      langue: 'HTML',
      lien: 'https://github.com/nicolasfno/TanaTrip'
    },
    {
      titre: 'Jeu Python',
      tag: 'Python',
      texte: 'Jeu en Python : boucle de jeu, interactions et logique de progression.',
      langue: 'Python',
      lien: 'https://github.com/nicolasfno/jeuPython'
    },
    {
      titre: 'Jeux base de données',
      tag: 'Base de données',
      texte: 'Jeux autour des bases de données : requêtes SQL et modèle relationnel.',
      langue: 'Python',
      lien: 'https://github.com/nicolasfno/jeux_base_de_donnees'
    }
  ],
  tanaverse: {
    texte: 'Avec le groupe Tana, je participe au développement de Tanaverse, la plateforme SaaS qui regroupe trois outils pour l\'agriculture, le sport et les ressources humaines.',
    bouton: 'Découvrir la vitrine',
    lien: 'https://app.tanaverse.fr/#',
    produits: [
      { nom: 'Tanasoil', secteur: 'Agriculture' },
      { nom: 'Tanafit', secteur: 'Sport & santé' },
      { nom: 'Tanasync', secteur: 'Ressources humaines' }
    ]
  },
  skills: [
    { title: 'Full Stack', items: ['HTML / CSS / JavaScript', 'React', 'Node.js', 'SQL', 'Python'] },
    { title: 'Data & IA : en apprentissage', items: ['Pandas / NumPy', 'Machine Learning', 'Visualisation de données'] }
  ],
  links: [
    { label: 'nicolas@exemple.com', url: 'mailto:nicolas@exemple.com' },
    { label: 'GitHub', url: 'https://github.com/nicolasfno' },
    { label: 'LinkedIn', url: '#' }
  ]
};

function list(items) {
  return '<ul>' + items.map((item) => '<li>' + item + '</li>').join('') + '</ul>';
}

function projectLinks() {
  return Profile.projects.map((p) => {
    return '<li><a href="' + p.lien + '" target="_blank" rel="noopener">' +
      p.titre + '</a> — ' + p.tag + '</li>';
  }).join('');
}

function projectCards() {
  return Profile.projects.map((p) => {
    return '<a class="project-card" href="' + p.lien + '" target="_blank" rel="noopener">' +
      '<strong>' + p.titre + '</strong><span>' + p.texte + '</span>' +
      '<em>' + p.tag + ' · ' + p.langue + '</em></a>';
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

const skillItems = Profile.skills.reduce((all, group) => all.concat(group.items), []);

export const Content = {
  bureau: {
    title: 'Booster de projets',
    html: '<p>Mes projets publics, posés sur le bureau comme des cartes :</p>' +
      '<div class="project-grid">' + projectCards() + '</div>'
  },
  ecran: {
    title: 'Bilan récent',
    html: '<p>' + Profile.projects.length + ' projets publics et ' + skillItems.length +
      ' compétences à mon actif.</p>' + languageBars()
  },
  tiroir: {
    title: 'Passeport',
    html: '<p>Mes compétences acquises, et celles en cours d\'apprentissage :</p>' + list(skillItems)
  },
  liege: {
    title: 'Tableau de collection',
    html: '<p>Mes projets, épinglés au tableau :</p><ul>' + projectLinks() + '</ul>'
  },
  tanaverse: {
    title: 'Tanaverse',
    html: '<p>' + Profile.tanaverse.texte + '</p>' +
      list(Profile.tanaverse.produits.map((p) => p.nom + ' : ' + p.secteur)) +
      '<a class="panel-btn" href="' + Profile.tanaverse.lien + '" target="_blank" rel="noopener">' +
      Profile.tanaverse.bouton + '</a>'
  },
  apropos: {
    title: 'À propos',
    html: '<p>' + Profile.about + '</p>'
  },
  contact: {
    title: 'Contact',
    html: '<p>Un projet, une idée, une envie de collaborer ?</p>' +
      '<ul class="contact-list">' + Profile.links.map((l) =>
        '<li><a href="' + l.url + '" target="_blank" rel="noopener">' + l.label + '</a></li>'
      ).join('') + '</ul>'
  },
  dessins: {
    title: 'Créations personnelles',
    html: '<p>Le mur de dessins : croquis, encres, essais de couleur et recherches graphiques ' +
      'punaisés pêle-mêle au-dessus de l\'établi.</p>' +
      '<p class="panel-note">Les scans des vrais dessins de Nicolas remplaceront ces planches ' +
      'provisoires sans changer la scène.</p>'
  },
  gaming: {
    title: 'Coin codeur · Gaming',
    html: '<p>Face à la verrière : le poste de code et de jeu, avec le PC, le casque, ' +
      'la manette, le micro et les deux écrans. C\'est là que je code, que je teste mes jeux ' +
      'et que je déconnecte.</p>' +
      '<p class="panel-note">La borne d\'arcade est juste à côté du bureau, contre la verrière. ' +
      'Allume-la pour jouer et débloquer les projets.</p>' +
      '<button class="panel-btn panel-btn--arcade" type="button" data-arcade-open>▶ Jouer sur la borne</button>'
  }
};

export const HOTSPOT_LABELS = {
  bureau: 'Bureau · Projets',
  ecran: 'Écran · Bilan',
  tiroir: 'Tiroir · Passeport',
  liege: 'Liège · Collection',
  apropos: 'Mezzanine · À propos',
  tanaverse: 'Table de nuit · Tanaverse',
  contact: 'Verrière · Contact',
  dessins: 'Mur de dessins',
  gaming: 'Coin codeur · Gaming'
};

export const HOTSPOT_VIEWS = {
  bureau: { position: [7.6, 5.0, 0.4], target: [2.4, 1.05, -3.25] },
  ecran: { position: [5.8, 3.6, -0.5], target: [2.55, 1.38, -3.6] },
  tiroir: { position: [7.2, 3.2, -0.4], target: [3.72, 0.45, -3.15] },
  liege: { position: [0.4, 5.8, 1.0], target: [-3.7, 3.72, -3.85] },
  apropos: { position: [0.8, 6.1, 1.2], target: [-4.15, 3.15, -3.0] },
  tanaverse: { position: [0.6, 5.8, 1.2], target: [-3.05, 3.15, -3.55] },
  contact: { position: [7.4, 5.2, 2.0], target: [3.2, 2.4, -4.0] },
  dessins: { position: [-1.4, 3.8, 5.6], target: [-5.3, 2.35, 2.35] },
  gaming: { position: [4.6, 3.4, 1.2], target: [0.4, 1.05, -3.25] }
};

export const OVERVIEW = { position: [12.1, 10.8, 14.8], target: [0.1, 1.55, -0.4] };
