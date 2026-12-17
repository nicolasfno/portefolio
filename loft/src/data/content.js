export const Profile = {
  github: 'https://github.com/nicolasfno',
  email: 'nicolas.fino20@gmail.com',
  eyebrow: 'Étudiant à SupdeVinci · 2e année',
  name: 'Nicolas Fino',
  lead: 'Je me dirige vers le développement full stack et je me forme à la data et à l\'IA en parallèle. À côté du clavier, il y a toujours un carnet de dessin, et quelques idées qui finissent épinglées sur les murs du loft.',
  about: 'Je suis Nicolas, étudiant en deuxième année à SupdeVinci. Je me spécialise vers le développement full stack et je me forme à la data et à l\'IA à travers des projets et de la veille. Le dessin m\'accompagne à côté du code : c\'est mon autre façon de construire des idées, plus libre et plus instinctive. Le loft 3D du portfolio rassemble les deux univers : un coin dessin sous la mezzanine, un bureau face à la ville, une borne d\'arcade et un mur entier de feuilles épinglées.',
  projects: [
    {
      slug: 'tanasync',
      titre: 'TanaSync',
      tag: 'Tanaverse',
      texte: 'Outil RH du Tanaverse : congés, onboarding et suivi de la performance des équipes.',
      langue: 'Python',
      couleurLangue: '#3572A5',
      lien: 'https://github.com/nicolasfno/TanaSync',
      fiche: '../classic.html#projet-tanasync',
      apercu: '../assets/classic/apercus/tanasync.jpg'
    },
    {
      slug: 'tanatrip',
      titre: 'TanaTrip',
      tag: 'Carnet web',
      texte: 'Carnet de voyage Japon 2026 du groupe Tana : itinéraire, billets, photos, carte et playlist.',
      langue: 'HTML',
      couleurLangue: '#e34c26',
      lien: 'https://github.com/nicolasfno/TanaTrip',
      fiche: '../classic.html#projet-tanatrip',
      apercu: '../assets/classic/apercus/tanatrip.jpg'
    },
    {
      slug: 'jeu-python',
      titre: 'Jeu Python',
      tag: 'Jeu',
      texte: 'Jeu en Python : boucle de jeu, interactions et logique de progression.',
      langue: 'Python',
      couleurLangue: '#3572A5',
      lien: 'https://github.com/nicolasfno/jeuPython',
      fiche: '../classic.html#projet-jeu-python',
      apercu: '../assets/classic/apercus/jeu-python.jpg'
    },
    {
      slug: 'jeux-bdd',
      titre: 'Jeux base de données',
      tag: 'Base de données',
      texte: 'Jeux autour des bases de données : modèle, requêtes et classement, en Python et MongoDB.',
      langue: 'Python',
      couleurLangue: '#3572A5',
      lien: 'https://github.com/nicolasfno/jeux_base_de_donnees',
      fiche: '../classic.html#projet-jeux-bdd',
      apercu: '../assets/classic/apercus/jeux-bdd.jpg'
    }
  ],
  tanaverse: {
    texte: 'Avec le groupe Tana, je participe au développement de Tanaverse, la plateforme qui réunit trois outils pour l\'agriculture, le sport et les ressources humaines.',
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
    { label: 'nicolas.fino20@gmail.com', url: 'mailto:nicolas.fino20@gmail.com' },
    { label: 'GitHub', url: 'https://github.com/nicolasfno' },
    { label: 'LinkedIn', url: '#' }
  ],
  drawings: [
    {
      titre: 'Samouraï sous les cerisiers',
      src: '../assets/classic/dessins/samourai.png',
      alt: 'Illustration numérique d\'un samouraï sous un grand cerisier rose.'
    },
    {
      titre: 'Masque oni',
      src: '../assets/classic/dessins/masque-oni.png',
      alt: 'Illustration numérique d\'un masque de démon japonais bleu aux cornes argentées.'
    },
    {
      titre: 'Lapin aux marguerites',
      src: '../assets/classic/dessins/lapin.png',
      alt: 'Illustration numérique d\'un petit lapin gris et rose entre deux marguerites.'
    },
    {
      titre: 'Dragon céleste',
      src: '../assets/classic/dessins/dragon.png',
      alt: 'Illustration numérique d\'un dragon asiatique enroulé dans un médaillon sombre.'
    },
    {
      titre: 'Chien démon',
      src: '../assets/classic/dessins/chien-demon.png',
      alt: 'Illustration numérique d\'une tête de chien démoniaque aux crocs acérés.'
    }
  ]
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
  liege: { position: [0.4, 5.8, 1.0], target: [-3.7, 3.93, -3.85] },
  apropos: { position: [0.8, 6.1, 1.2], target: [-4.15, 3.15, -3.0] },
  tanaverse: { position: [0.6, 5.8, 1.2], target: [-3.05, 3.15, -3.55] },
  contact: { position: [7.4, 5.2, 2.0], target: [3.2, 2.4, -4.0] },
  dessins: { position: [-1.4, 3.8, 5.6], target: [-5.3, 2.35, 2.35] },
  gaming: { position: [4.6, 3.4, 1.2], target: [0.4, 1.05, -3.25] }
};

export const OVERVIEW = { position: [12.1, 10.8, 14.8], target: [0.1, 1.55, -0.4] };
