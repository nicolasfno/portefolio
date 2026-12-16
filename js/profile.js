/*
 * profile.js : les donnees personnelles, et rien d'autre.
 * Les garder a part evite de toucher aux scripts pour changer un texte.
 */
const Profile = {
  github: 'https://github.com/nicolasfno',
  eyebrow: 'Étudiant à SupdeVinci · 2e année',
  name: 'Nicolas Fino',
  role: 'Développeur full stack · Dessinateur · Gamer à ses heures',
  lead: 'Je me dirige vers le développement full stack et je me forme ' +
        'à la data et à l\'IA en parallèle. À côté du clavier, il y a ' +
        'toujours un carnet de dessin, et quelques idées qui finissent ' +
        'épinglées sur les murs du loft.',
  about: 'Je suis Nicolas, étudiant en deuxième année à SupdeVinci. ' +
         'Je me spécialise vers le développement full stack et je me ' +
         'forme à la data et à l\'IA à travers des projets et de la veille. ' +
         'Le dessin m\'accompagne à côté du code : c\'est mon autre façon ' +
         'de construire des idées, plus libre et plus instinctive. Le loft ' +
         '3D du portfolio rassemble les deux univers : un coin dessin sous ' +
         'la mezzanine, un bureau face à la ville, une borne d\'arcade et ' +
         'un mur entier de feuilles épinglées.',
  drawings: [
    {
      id: 'luciole',
      titre: 'Idée 02 — Luciole',
      legende: 'Recherche de personnage au crayon, annotée dans la marge.',
      src: 'assets/classic/dessins/luciole.png',
      alt: 'Croquis de recherche de personnage : visage rond, grand chapeau ' +
           'et annotations manuscrites autour de la feuille.'
    },
    {
      id: 'nuit',
      titre: 'Nuit sur la ville',
      legende: 'La toile du chevalet, posée près de l\'escalier du loft.',
      src: 'assets/classic/dessins/nuit-sur-la-ville.png',
      alt: 'Peinture d\'un paysage nocturne : lune jaune, montagnes sombres ' +
           'et lignes colorées au-dessus d\'une ville.'
    },
    {
      id: 'portrait',
      titre: 'Portrait sourire',
      legende: 'Feutre noir sur papier clair. Un visage, deux points, une ligne.',
      src: 'assets/classic/dessins/portrait-sourire.png',
      alt: 'Dessin au feutre noir d\'un visage souriant aux yeux ronds, ' +
           'sur une feuille beige.'
    },
    {
      id: 'ville',
      titre: 'La ville',
      legende: 'Les immeubles de la verrière, revus au feutre.',
      src: 'assets/classic/dessins/ville.png',
      alt: 'Dessin au feutre de quatre immeubles de hauteurs différentes, ' +
           'sur un papier kraft clair.'
    },
    {
      id: 'perspective',
      titre: 'Perspective',
      legende: 'Le mur, l\'escalier, la mezzanine — en quelques lignes.',
      src: 'assets/classic/dessins/perspective.png',
      alt: 'Croquis abstrait au feutre de lignes brisées évoquant une ' +
           'perspective architecturale.'
    },
    {
      id: 'nuancier',
      titre: 'Nuancier',
      legende: 'Les couleurs du loft : vert, violet, cyan, orange, magenta.',
      src: 'assets/classic/dessins/nuancier.png',
      alt: 'Dessin d\'une palette de couleurs : deux rangées de carrés cyan, ' +
           'orange, magenta, vert et violet.'
    },
    {
      id: 'portrait-kraft',
      titre: 'Portrait kraft',
      legende: 'Variante sur papier brun, pour le plaisir du trait.',
      src: 'assets/classic/dessins/portrait-kraft.png',
      alt: 'Dessin au feutre d\'un personnage souriant aux yeux plissés, ' +
           'sur papier kraft.'
    }
  ],
  heroWall: ['luciole', 'nuit', 'portrait', 'nuancier'],
  projects: [
    {
      titre: 'TanaSync',
      tag: 'Tanaverse',
      texte: 'Outil RH du Tanaverse : congés, onboarding et suivi ' +
             'de la performance des équipes.',
      langue: 'Python',
      couleurLangue: '#3572A5',
      lien: 'https://github.com/nicolasfno/TanaSync'
    },
    {
      titre: 'TanaTrip',
      tag: 'Dashboard',
      texte: 'Dashboard du voyage Japon 2026 : budget, itinéraire ' +
             'et organisation du groupe Tana.',
      langue: 'HTML',
      couleurLangue: '#e34c26',
      lien: 'https://github.com/nicolasfno/TanaTrip'
    },
    {
      titre: 'Jeu Python',
      tag: 'Jeu',
      texte: 'Jeu en Python : boucle de jeu, interactions et logique ' +
             'de progression.',
      langue: 'Python',
      couleurLangue: '#3572A5',
      lien: 'https://github.com/nicolasfno/jeuPython'
    },
    {
      titre: 'Jeux base de données',
      tag: 'Base de données',
      texte: 'Jeux autour des bases de données : requêtes SQL et ' +
             'modèle relationnel.',
      langue: 'Python',
      couleurLangue: '#3572A5',
      lien: 'https://github.com/nicolasfno/jeux_base_de_donnees'
    }
  ],
  tanaverse: {
    texte: 'Avec le groupe Tana, je participe au développement de ' +
           'Tanaverse, la plateforme qui réunit trois outils pour ' +
           'l\'agriculture, le sport et les ressources humaines.',
    bouton: 'Découvrir la vitrine',
    lien: 'https://app.tanaverse.fr/#',
    produits: [
      {
        nom: 'Tanasoil',
        secteur: 'Agriculture',
        description: 'Suivi des parcelles, alertes météo et historique ' +
                     'des récoltes.'
      },
      {
        nom: 'Tanafit',
        secteur: 'Sport & santé',
        description: 'Suivi des entraînements, nutrition et objectifs ' +
                     'mesurables.'
      },
      {
        nom: 'Tanasync',
        secteur: 'Ressources humaines',
        description: 'Congés, onboarding et suivi de la performance ' +
                     'des équipes.'
      }
    ]
  },
  parcours: [
    {
      annee: '2024',
      titre: 'Entrée à Sup de Vinci',
      texte: 'Début de mes études en informatique et premiers ' +
             'apprentissages du développement.'
    },
    {
      annee: '2025',
      titre: 'Premiers projets',
      texte: 'Exercices, projets personnels et découverte de Python, ' +
             'des bases de données et du web.'
    },
    {
      annee: '2026',
      titre: 'Le groupe Tana',
      texte: 'Participation au développement de Tanaverse avec le ' +
             'groupe Tana, dont TanaSync et TanaTrip.'
    }
  ],
  skills: [
    {
      title: 'Full Stack',
      items: ['HTML / CSS / JavaScript', 'React', 'Node.js', 'SQL',
              'Python']
    },
    {
      title: 'Data & IA : en apprentissage',
      items: ['Pandas / NumPy', 'Machine Learning',
              'Visualisation de données']
    }
  ],
  links: [
    {
      label: 'nicolas@exemple.com',
      url: 'mailto:nicolas@exemple.com',
      kind: 'email'
    },
    {
      label: 'GitHub',
      url: 'https://github.com/nicolasfno',
      kind: 'social'
    },
    {
      label: 'LinkedIn',
      url: '#',
      kind: 'social'
    }
  ]
};
