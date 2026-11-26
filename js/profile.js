/*
 * profile.js : les donnees personnelles, et rien d'autre.
 * Les garder a part evite de toucher aux scripts pour changer un texte.
 */
const Profile = {
  github: 'https://github.com/nicolasfno',
  eyebrow: 'Étudiant à SupdeVinci · 2e année',
  name: 'Nicolas Fino',
  lead: 'Je me dirige vers le développement full stack, et je me ' +
        'forme à la data et à l\'IA en parallèle.',
  about: 'Je suis Nicolas, étudiant en deuxième année à SupdeVinci. ' +
         'Je me spécialise vers le développement full stack, et je ' +
         'me forme à la data et à l\'IA en parallèle, à travers ' +
         'des projets et de la veille.',
  projects: [
    {
      titre: 'TanaSync',
      tag: 'Tanaverse',
      isIA: false,
      hue: 265,
      texte: 'Outil RH du Tanaverse : congés, onboarding et suivi ' +
             'de la performance des équipes.',
      langue: 'Python',
      couleurLangue: '#3572A5',
      lien: 'https://github.com/nicolasfno/TanaSync'
    },
    {
      titre: 'TanaTrip',
      tag: 'Dashboard',
      isIA: true,
      hue: 195,
      texte: 'Dashboard du voyage Japon 2026 : budget, itinéraire ' +
             'et organisation du groupe Tana.',
      langue: 'HTML',
      couleurLangue: '#e34c26',
      lien: 'https://github.com/nicolasfno/TanaTrip'
    },
    {
      titre: 'Jeu Python',
      tag: 'Python',
      isIA: false,
      hue: 320,
      texte: 'Jeu en Python : boucle de jeu, interactions et logique ' +
             'de progression.',
      langue: 'Python',
      couleurLangue: '#3572A5',
      lien: 'https://github.com/nicolasfno/jeuPython'
    },
    {
      titre: 'Jeux base de données',
      tag: 'Base de données',
      isIA: true,
      hue: 35,
      texte: 'Jeux autour des bases de données : requêtes SQL et ' +
             'modèle relationnel.',
      langue: 'Python',
      couleurLangue: '#3572A5',
      lien: 'https://github.com/nicolasfno/jeux_base_de_donnees'
    }
  ],
  tanaverse: {
    texte: 'Avec le groupe Tana, je participe au développement de ' +
           'Tanaverse, la plateforme SaaS qui regroupe trois outils ' +
           'pour l\'agriculture, le sport et les ressources humaines.',
    bouton: 'Découvrir la vitrine',
    lien: 'https://app.tanaverse.fr/#',
    produits: [
      {
        nom: 'Tanasoil',
        secteur: 'Agriculture',
        hue: 130,
        description: 'Suivi des parcelles, alertes météo et historique ' +
                     'des récoltes.'
      },
      {
        nom: 'Tanafit',
        secteur: 'Sport & santé',
        hue: 25,
        description: 'Suivi des entraînements, nutrition et objectifs ' +
                     'mesurables.'
      },
      {
        nom: 'Tanasync',
        secteur: 'Ressources humaines',
        hue: 210,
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
    { label: 'nicolas@exemple.com', url: 'mailto:nicolas@exemple.com' },
    { label: 'GitHub', url: 'https://github.com/nicolasfno' },
    { label: 'LinkedIn', url: '#' }
  ]
};
