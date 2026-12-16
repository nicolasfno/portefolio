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
  miniWall: ['luciole', 'nuit', 'portrait-kraft', 'ville'],
  projects: [
    {
      slug: 'tanasync',
      titre: 'TanaSync',
      tag: 'Tanaverse',
      texte: 'Outil RH du Tanaverse : congés, onboarding et suivi ' +
             'de la performance des équipes.',
      langue: 'Python',
      couleurLangue: '#3572A5',
      lien: 'https://github.com/nicolasfno/TanaSync',
      etude: {
        type: 'Application web RH · Projet à trois',
        annee: '2026',
        accroche: 'Une application de gestion RH en Django : chacun gère ' +
                  'ses congés et ses fiches de paie, les RH valident et ' +
                  'suivent l\'équipe.',
        apercu: {
          src: 'assets/classic/apercus/tanasync.jpg',
          alt: 'Tableau de bord TanaSync : barre latérale avec le logo et ' +
               'la navigation, barre du haut avec le profil de Jean Dupont, ' +
               'cartes de congés et calendrier.',
          legende: 'Espace employé — tableau de bord TanaSync',
          source: 'Capture de l\'application lancée depuis le dépôt'
        },
        schema: {
          legende: 'Du salarié aux RH',
          etapes: ['Demande de congé', 'Validation RH', 'Planning & paie']
        },
        contexte: 'TanaSync est une application web de gestion RH réalisée ' +
                  'à trois. Chaque salarié gère ses congés et consulte ses ' +
                  'fiches de paie ; côté RH, on valide les demandes, on suit ' +
                  'le planning de l\'équipe et on édite les bulletins.',
        role: 'Au sein de l\'équipe, je me suis occupé de l\'identité ' +
              'visuelle et de la mise en page de l\'interface : le logo, ' +
              'la barre du haut et la barre latérale qui structurent les ' +
              'espaces employé et RH. J\'ai travaillé sur les gabarits et ' +
              'les styles de ces éléments avec le reste du groupe.',
        points: [
          {
            titre: 'Deux espaces, une même application',
            texte: 'La connexion redirige chaque personne vers son espace : ' +
                   'tableau de bord, congés et fiches de paie côté employé ; ' +
                   'effectif, demandes en attente, planning et bulletins côté RH.'
          },
          {
            titre: 'Des documents prêts à télécharger',
            texte: 'Les fiches de paie sont générées en PDF avec fpdf, ' +
                   'consultables et téléchargeables depuis l\'espace employé.'
          },
          {
            titre: 'Une identité qui structure l\'écran',
            texte: 'Logo, barre du haut et barre latérale donnent des repères ' +
                   'constants d\'un écran à l\'autre et laissent la place aux ' +
                   'plannings et aux tableaux.'
          }
        ],
        stack: ['Python', 'Django 6', 'SQLite', 'HTML / CSS', 'fpdf'],
        onglets: [
          {
            id: 'html',
            label: 'HTML',
            langage: 'html',
            fichier: 'employees/templates/employees/sidebar.html',
            legende: 'La navigation de l\'espace employé : chaque lien pointe ' +
                     'vers une vue Django et s\'active selon la page courante.',
            code:
`{% load static %}

<aside class="sidebar">
  <div class="sidebar-logo">
    <img src="{% static 'employees/logo.svg' %}" alt="Logo TanaSync" width="100" height="100">
    <span class="sidebar-logo-text"></span>
  </div>

  <hr class="sidebar-divider">

  <nav class="sidebar-nav">
    <a href="{% url 'home_employee' %}"
       class="nav-item {% if request.resolver_match.url_name == 'home_employee' %}active{% endif %}">
      <img src="{% static 'employees/home.svg' %}" alt="" width="24" height="24">
      <span>Accueil</span>
    </a>
    <a href="{% url 'my_pay_slips' %}"
       class="nav-item {% if request.resolver_match.url_name == 'my_pay_slips' %}active{% endif %}">
      <img src="{% static 'employees/liste.svg' %}" alt="" width="24" height="24">
      <span>Mes fiches de paie</span>
    </a>
  </nav>
</aside>`
          },
          {
            id: 'css',
            label: 'CSS',
            langage: 'css',
            fichier: 'employees/static/employees/css/base.css',
            legende: 'Le design system de TanaSync : structure de la barre ' +
                     'latérale et état actif des liens de navigation.',
            code:
`/* Sidebar */
.sidebar {
  width: 260px;
  min-height: 100vh;
  background: #ffffff;
  border-right: 1px solid #E5E7EB;
  display: flex;
  flex-direction: column;
  padding: 24px 16px;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border-left: 3px solid transparent;
  border-radius: 8px;
  color: #374151;
  font-size: 14px;
  font-weight: 500;
}

.nav-item.active {
  background: #FAE8EC;
  color: #7D1E2E;
  border-left-color: #7D1E2E;
}`
          },
          {
            id: 'python',
            label: 'Python',
            langage: 'python',
            fichier: 'rh/models.py',
            legende: 'Le modèle de données qui porte les demandes de congé ' +
                     'et les fiches de paie de l\'application.',
            code:
`from django.db import models
from employees.models import EmployeeProfile


class Conge(models.Model):
    employee_profile = models.ForeignKey(EmployeeProfile, on_delete=models.CASCADE)
    start_date = models.DateField()
    end_date = models.DateField()
    reason = models.TextField()
    status = models.CharField(max_length=20, default='Pending')
    created_at = models.DateTimeField(auto_now_add=True, null=True)


class ficheDePaie(models.Model):
    employee_profile = models.ForeignKey(EmployeeProfile, on_delete=models.CASCADE)
    month = models.CharField(max_length=20)
    year = models.IntegerField()
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    pdf_file = models.FileField(upload_to=user_directory_path)`
          }
        ]
      }
    },
    {
      slug: 'tanatrip',
      titre: 'TanaTrip',
      tag: 'Carnet web',
      texte: 'Carnet de voyage Japon 2026 du groupe Tana : itinéraire, ' +
             'billets, photos, carte et playlist.',
      langue: 'HTML',
      couleurLangue: '#e34c26',
      lien: 'https://github.com/nicolasfno/TanaTrip',
      etude: {
        type: 'Carnet de voyage web · Projet personnel',
        annee: '2026',
        accroche: 'Un carnet de voyage numérique pour le Japon 2026 : ' +
                  'itinéraire, billets, photos, carte et playlist réunis ' +
                  'dans une seule page.',
        apercu: {
          src: 'assets/classic/apercus/tanatrip.jpg',
          alt: 'Page d\'accueil de TanaTrip : barre latérale sombre, hero ' +
               'sur le mont Fuji, compte à rebours J-30 et cartes ' +
               'Itinéraire, Billets, Photos et Playlist.',
          legende: 'Accueil — le carnet de voyage TanaTrip',
          source: 'Capture du site lancé depuis le dépôt'
        },
        schema: {
          legende: 'Un voyage, plusieurs vues',
          etapes: ['Itinéraire', 'Billets', 'Photos', 'Carte & playlist']
        },
        contexte: 'TanaTrip rassemble le voyage du groupe Tana au Japon 2026 ' +
                  'dans un carnet numérique : itinéraire, billets, photos, ' +
                  'carte du voyage et playlist partagée. L\'ensemble tient ' +
                  'dans une seule page, pensée d\'abord pour le téléphone.',
        role: 'Conception et développement de bout en bout : direction ' +
              'artistique, structure des vues, mise en page responsive, ' +
              'navigation et intégration des contenus (photos, carte, ' +
              'playlist).',
        points: [
          {
            titre: 'Un carnet à emporter partout',
            texte: 'Le site est pensé pour le téléphone : navigation par ' +
                   'vues, en-tête façon carnet et grandes pages faciles à ' +
                   'feuilleter une fois sur place.'
          },
          {
            titre: 'Tout le voyage dans une page',
            texte: 'Itinéraire, billets, photos, carte et playlist partagée ' +
                   'cohabitent sans framework, en HTML, CSS et JavaScript, ' +
                   'avec un manifest pour l\'installer sur l\'écran d\'accueil.'
          },
          {
            titre: 'Une direction artistique à part',
            texte: 'Titres serif, papier, rouge et or, touches de japonais : ' +
                   'TanaTrip a son propre langage visuel, inspiré des carnets ' +
                   'et affiches de voyage.'
          }
        ],
        stack: ['HTML', 'CSS', 'JavaScript', 'Manifest PWA'],
        onglets: [
          {
            id: 'html',
            label: 'HTML',
            langage: 'html',
            fichier: 'index.html',
            legende: 'L\'accueil du carnet : le hero vidéo, puis les cartes ' +
                     'qui ouvrent les autres vues du voyage.',
            code:
`<section class="view" id="view-accueil">
  <div class="container">
    <div class="hero">
      <video autoplay muted loop playsinline poster="assets/japon-poster.jpg">
        <source src="assets/japon.mp4" type="video/mp4">
      </video>
      <div class="shade"></div>
      <div class="hero-txt">
        <div class="hero-kick">Dossier de voyage · Groupe Tana</div>
        <h2>TanaTrip</h2>
        <div class="hero-jp jp">日本 2026 · 三人の旅</div>
      </div>
    </div>

    <p class="sec-title">Tout le dossier</p>
    <div class="quick">
      <a class="qcard" data-go="itineraire" href="#itineraire">
        <div class="q-t">Itinéraire</div>
        <div class="q-d">10 jours · 6 villes</div>
      </a>
      <a class="qcard" data-go="photos" href="#photos">
        <div class="q-t">Photos</div>
        <div class="q-d">Album partagé</div>
      </a>
    </div>
  </div>
</section>`
          },
          {
            id: 'css',
            label: 'CSS',
            langage: 'css',
            fichier: 'index.html · <style>',
            legende: 'Les variables du carnet et le fondu d\'apparition des ' +
                     'vues, directement dans la page.',
            code:
`:root {
  --ink: #181410;
  --paper: #ece2ca;
  --red: #b3121b;
  --gold: #8a6d1f;
  --night: #0a0c14;
  --pad-bottom: 84px;
}

.stage {
  min-height: 100dvh;
  background: linear-gradient(180deg, var(--paper), var(--paper-2));
}

.view {
  display: none;
  animation: viewin 0.4s cubic-bezier(0.16, 1, 0.3, 1) both;
}

.view.active {
  display: block;
}

@keyframes viewin {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: none; }
}`
          },
          {
            id: 'js',
            label: 'JavaScript',
            langage: 'js',
            fichier: 'index.html · <script>',
            legende: 'Une navigation par hash, sans framework : chaque lien ' +
                     'active sa vue et remonte en haut de page.',
            code:
`(function () {
  var DEFAULT = "accueil";
  var views = ["accueil", "itineraire", "billets", "photos", "carte", "playlist"];

  function show(id) {
    if (views.indexOf(id) === -1) id = DEFAULT;
    views.forEach(function (v) {
      var el = document.getElementById("view-" + v);
      if (el) el.classList.toggle("active", v === id);
    });
    document.querySelectorAll("[data-go]").forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("data-go") === id);
    });
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }

  function fromHash() {
    var h = (location.hash || "").replace("#", "");
    show(h || DEFAULT);
  }

  window.addEventListener("hashchange", fromHash);
  fromHash();
})();`
          }
        ]
      }
    },
    {
      slug: 'jeu-python',
      titre: 'Jeu Python',
      tag: 'Jeu',
      texte: 'Jeu en Python : boucle de jeu, interactions et logique ' +
             'de progression.',
      langue: 'Python',
      couleurLangue: '#3572A5',
      lien: 'https://github.com/nicolasfno/jeuPython',
      etude: {
        type: 'RPG en console · Projet personnel',
        annee: '2026',
        accroche: 'Un RPG en console : une équipe de trois personnages, ' +
                  'des vagues de monstres, de l\'équipement, des sauvegardes ' +
                  'et un classement.',
        apercu: {
          src: 'assets/classic/apercus/jeu-python.jpg',
          alt: 'Aperçu de l\'écran console Rich du jeu : panneaux Tour du ' +
               'personnage, Choix d\'action et Ennemis, avec l\'équipe et ' +
               'les statistiques.',
          legende: 'Tour de jeu — interface console Rich',
          source: 'Reconstitution de l\'écran d\'après les vues Rich du dépôt'
        },
        schema: {
          legende: 'La boucle de jeu',
          etapes: ['Créer son équipe', 'Combattre les vagues',
                   'Butin & sauvegarde', 'Classement']
        },
        contexte: 'Jeu Python est un RPG en console : on compose une équipe ' +
                  'de trois personnages, on affronte des vagues de monstres, ' +
                  'on récupère des objets et on fait progresser son score. ' +
                  'Les parties et le classement sont conservés dans MongoDB.',
        role: 'Modélisation orientée objet, logique de combat et de vagues, ' +
              'équipement et inventaire, sauvegarde et chargement des ' +
              'parties, affichage en console avec Rich et classement des ' +
              'meilleurs scores.',
        points: [
          {
            titre: 'Une architecture qui tient debout',
            texte: 'Le jeu s\'appuie sur une hiérarchie de classes claire — ' +
                   'Entity, Character, Enemy, Item, Player, Vague, Game — ' +
                   'documentée par un diagramme de classes UML.'
          },
          {
            titre: 'Des parties que l\'on retrouve',
            texte: 'Les personnages, ennemis, équipes et scores sont stockés ' +
                   'dans MongoDB : on peut sauvegarder, recharger une partie ' +
                   'et consulter un leaderboard.'
          },
          {
            titre: 'Un écran de console lisible',
            texte: 'Rich structure l\'affichage en colonnes : écran titre, ' +
                   'choix de l\'équipe, tours de combat, inventaire et game over.'
          }
        ],
        stack: ['Python', 'POO', 'MongoDB', 'Rich'],
        onglets: [
          {
            id: 'python',
            label: 'Python',
            langage: 'python',
            fichier: 'game.py',
            legende: 'La boucle de partie : sauvegarde dans MongoDB puis ' +
                     'rechargement d\'une équipe, de son inventaire et de son score.',
            code:
`class Game:
    def __init__(self, mongo_url: str):
        self.mongoClient = pymongo.MongoClient(mongo_url)
        self.db = self.mongoClient["game_db"]
        self.player = None
        self.vague = None

    def SaveGame(self) -> None:
        if self.player is None:
            return
        doc = {
            "player_name": self.player.name,
            "score": self.player.score,
            "equipe": [
                self._team_member_to_doc(c) for c in self.player.team
            ],
            "monsters": [
                self._monster_to_doc(m) for m in self.vague.monsters
            ],
            "inventaire": [item.name for item in self.player.inventory],
        }
        self.db["saves"].insert_one(doc)`
          },
          {
            id: 'poo',
            label: 'POO',
            langage: 'python',
            fichier: 'entities.py',
            legende: 'La classe abstraite Entity et ses règles communes : ' +
                     'dégâts, soins et attaque, avant les spécialisations.',
            code:
`class Entity(ABC):
    def __init__(self, name, hp, maxHp, attack, defense):
        if maxHp < 0:
            raise ValueError("maxHp doit être positif ou nul.")
        self.name = name
        self.maxHp = maxHp
        self.hp = min(max(hp, 0), maxHp)
        self.attack = attack
        self.defense = defense

    def IsAlive(self) -> bool:
        return self.hp > 0

    def TakeDamage(self, amount: int) -> None:
        self.hp = max(0, self.hp - max(0, amount))

    def Attack(self, target: Entity) -> int:
        damage = max(1, self.attack - target.defense)
        target.TakeDamage(damage)
        return damage

    @abstractmethod
    def PlayTurn(self) -> object:
        raise NotImplementedError`
          },
          {
            id: 'donnees',
            label: 'Données',
            langage: 'python',
            fichier: 'model.py',
            legende: 'La dataclass qui décrit une sauvegarde complète avant ' +
                     'de l\'écrire dans la collection MongoDB.',
            code:
`@dataclass
class SaveDB:
    player_name: str
    score: int
    equipe: List[CharacterSaveDB]
    monsters: List[MonsterSaveDB]
    inventaire: List["Item"]
    vague_actuel: int = 1

    def __dict__(self):
        return {
            "player_name": self.player_name,
            "score": self.score,
            "equipe": [char.__dict__() for char in self.equipe],
            "monsters": [mon.__dict__() for mon in self.monsters],
            "inventaire": [item.name for item in self.inventaire],
            "vague_actuel": self.vague_actuel,
        }`
          }
        ]
      }
    },
    {
      slug: 'jeux-bdd',
      titre: 'Jeux base de données',
      tag: 'Base de données',
      texte: 'Jeux autour des bases de données : modèle, requêtes et ' +
             'classement, en Python et MongoDB.',
      langue: 'Python',
      couleurLangue: '#3572A5',
      lien: 'https://github.com/nicolasfno/jeux_base_de_donnees',
      etude: {
        type: 'RPG & base de données · Exercice de modélisation',
        annee: '2026',
        accroche: 'Un RPG en console pour manipuler une base de données : ' +
                  'équipe, vagues de monstres, dégâts et classement.',
        apercu: {
          src: 'assets/classic/apercus/jeux-bdd.jpg',
          alt: 'Aperçu de la console du RPG MongoDB : menu principal, ' +
               'équipe de trois personnages, combat contre un Gobelin et ' +
               'top 3 des scores.',
          legende: 'Partie en console — menu, combat et classement',
          source: 'Reconstitution de l\'écran d\'après les sorties du jeu'
        },
        schema: {
          legende: 'Du choix au classement',
          etapes: ['Choisir son équipe', 'Combattre les vagues',
                   'Enregistrer le score', 'Lire le top 3']
        },
        contexte: 'Pour mettre les bases de données en pratique, j\'ai ' +
                  'construit un RPG en console où le joueur choisit une ' +
                  'équipe, affronte des vagues de monstres et enregistre ' +
                  'son score. Autour de la boucle de jeu, tout le travail ' +
                  'porte sur le modèle de données et les requêtes.',
        role: 'Conception du modèle et des collections, initialisation de la ' +
              'base, fonctions d\'accès pour les personnages, l\'équipe et ' +
              'les monstres, logique de combat et classement des trois ' +
              'meilleurs scores.',
        points: [
          {
            titre: 'Le jeu comme prétexte',
            texte: 'Chaque action — choisir un personnage, calculer des ' +
                   'dégâts, conserver un score — passe par une fonction ' +
                   'dédiée et une requête sur la base.'
          },
          {
            titre: 'Un modèle simple à lire',
            texte: 'Les entités du jeu sont décrites séparément de la ' +
                   'logique et manipulées par des fonctions claires, pour ' +
                   'garder le code lisible et testable.'
          },
          {
            titre: 'Premiers réflexes de données',
            texte: 'Ce projet m\'a fait manipuler une base NoSQL dans un ' +
                   'vrai flux de jeu : écriture, lecture, tri et affichage ' +
                   'du classement.'
          }
        ],
        stack: ['Python', 'MongoDB', 'Modélisation', 'Console'],
        onglets: [
          {
            id: 'python',
            label: 'Python',
            langage: 'python',
            fichier: 'game.py',
            legende: 'La boucle de combat : calcul des dégâts, tours de ' +
                     'l\'équipe et riposte du monstre.',
            code:
`def calculer_degats(attaquant, defenseur):
    val = max(1, attaquant.attack - defenseur.defense)
    return val


def vivants(equipe):
    return [p for p in equipe if p.hp > 0]


def tour(equipe, monstre):
    for perso in vivants(equipe):
        degats = calculer_degats(perso, monstre)
        monstre.hp -= degats
        print(f"  {perso.name} inflige {degats} degats a {monstre.name}")
        if monstre.hp <= 0:
            return True

    # Riposte du monstre s'il est toujours en vie.
    cible = random.choice(vivants(equipe))
    degats = calculer_degats(monstre, cible)
    cible.hp -= degats
    return False`
          },
          {
            id: 'requetes',
            label: 'Requêtes',
            langage: 'python',
            fichier: 'utils.py',
            legende: 'MongoDB côté pratique : lire les personnages, tirer un ' +
                     'monstre au hasard et classer les scores.',
            code:
`def get_chars():
    docs = db[COL_CHARACTERS].find()
    out = []
    for d in docs:
        out.append(_mk_ent(d, "character"))
    return out


def pick_monster():
    lst = list(db[COL_MONSTERS].aggregate([{"$sample": {"size": 1}}]))
    d = lst[0]
    return _mk_ent(d, "monster")


def save_score(username, waves):
    db[COL_SCORES].insert_one({"username": username, "waves": waves})


def get_top():
    res = db[COL_SCORES].find().sort("waves", -1).limit(TOP_N)
    return list(res)`
          },
          {
            id: 'modele',
            label: 'Modèle',
            langage: 'python',
            fichier: 'models.py',
            legende: 'La base du jeu : une entité unique, que le type ' +
                     'identifie comme personnage ou comme monstre.',
            code:
`# Ce fichier contient des classes et fonctions de base pour le jeu.
class Entity:
    def __init__(self, name, attack, defense, hp, type_entite):
        self.name = name
        self.attack = attack
        self.defense = defense
        self.hp = hp
        # type_entite sert surtout a savoir d'ou vient l'entite.
        self.type_entite = type_entite  # "character" ou "monster"`
          }
        ]
      }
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
      label: 'nicolas.fino20@gmail.com',
      url: 'mailto:nicolas.fino20@gmail.com',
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

/*
 * Carnet : les notes reliées entre elles, affichées dans la vue graphique.
 * Chaque note déclare ses voisines dans « connexions » (de façon réciproque).
 */
Profile.carnet = {
  selectionDefaut: 'tanasync',
  familles: {
    projet: 'Projets',
    techno: 'Langages & outils',
    notion: 'Notions',
    atelier: 'Atelier'
  },
  notes: [
    {
      id: 'tanasync',
      label: 'TanaSync',
      famille: 'projet',
      x: 0.84,
      y: 0.18,
      titre: 'TanaSync',
      sousTitre: 'Application RH · Django',
      date: '2026 · Projet de groupe',
      chapeau: 'Une application de gestion RH où chaque salarié gère ses ' +
               'congés et ses fiches de paie, pendant que les RH valident ' +
               'et suivent l\'équipe.',
      corps: [
        'Réalisée à trois, l\'application sépare deux espaces : côté ' +
        'salarié, on pose ses congés, on consulte son planning et on ' +
        'télécharge ses fiches de paie ; côté RH, on valide les demandes, ' +
        'on suit l\'équipe et on édite les bulletins.',
        'Je me suis chargé de l\'identité visuelle et de la mise en page : ' +
        'logo, barre du haut et barre latérale. Les fiches de paie sont ' +
        'générées en PDF avec fpdf.'
      ],
      connexions: ['python', 'sql', 'fullstack'],
      ressources: [
        { label: 'Voir l\'étude de cas', case: 'tanasync' },
        { label: 'Dépôt GitHub', href: 'https://github.com/nicolasfno/TanaSync', externe: true }
      ]
    },
    {
      id: 'tanatrip',
      label: 'TanaTrip',
      famille: 'projet',
      x: 0.86,
      y: 0.58,
      titre: 'TanaTrip',
      sousTitre: 'Carnet de voyage · Japon 2026',
      date: '2026 · Projet personnel',
      chapeau: 'Un carnet de voyage numérique pour le Japon 2026 : ' +
               'itinéraire, billets, photos, carte et playlist réunis dans ' +
               'une seule page.',
      corps: [
        'TanaTrip est né pour le groupe Tana : un hub mobile-first, avec ' +
        'une navigation par vues et des contenus qui donnent envie de ' +
        'partir — itinéraire, billets, photos, carte du voyage et playlist ' +
        'partagée.',
        'C\'est un projet HTML, CSS et JavaScript sans framework, avec une ' +
        'direction artistique de carnet et un manifest pour l\'installer ' +
        'sur l\'écran d\'accueil.'
      ],
      connexions: ['javascript', 'fullstack', 'dataviz'],
      ressources: [
        { label: 'Voir l\'étude de cas', case: 'tanatrip' },
        { label: 'Dépôt GitHub', href: 'https://github.com/nicolasfno/TanaTrip', externe: true }
      ]
    },
    {
      id: 'jeu-python',
      label: 'Jeu Python',
      famille: 'projet',
      x: 0.62,
      y: 0.85,
      titre: 'Jeu Python',
      sousTitre: 'RPG en console · Python & MongoDB',
      date: '2026 · Projet personnel',
      chapeau: 'Un RPG en console : une équipe de trois personnages, des ' +
               'vagues de monstres, de l\'équipement, des sauvegardes et ' +
               'un classement.',
      corps: [
        'On compose une équipe de trois personnages, on affronte des vagues ' +
        'de monstres, on gère équipement et inventaire, puis on sauvegarde ' +
        'la partie ou on grimpe dans le leaderboard.',
        'Le code s\'appuie sur une architecture orientée objet documentée ' +
        'par un diagramme UML — Entity, Character, Enemy, Item, Player, ' +
        'Vague, Game — et sur Rich pour structurer l\'affichage en console.'
      ],
      connexions: ['python', 'jeux-bdd'],
      ressources: [
        { label: 'Voir l\'étude de cas', case: 'jeu-python' },
        { label: 'Dépôt GitHub', href: 'https://github.com/nicolasfno/jeuPython', externe: true }
      ]
    },
    {
      id: 'jeux-bdd',
      label: 'Jeux BDD',
      famille: 'projet',
      x: 0.84,
      y: 0.82,
      titre: 'Jeux base de données',
      sousTitre: 'RPG & base de données · MongoDB',
      date: '2026 · Exercice de modélisation',
      chapeau: 'Un RPG en console pour manipuler une base de données : ' +
               'équipe, vagues de monstres, dégâts et classement.',
      corps: [
        'Un jeu en console pour mettre les mains dans une base NoSQL : ' +
        'constitution de l\'équipe, choix des attaques, calcul des dégâts, ' +
        'vagues successives et classement des trois meilleurs scores.',
        'Chaque étape passe par une fonction et une requête dédiées : ' +
        'charger les personnages, enregistrer un score, trier le classement. ' +
        'C\'est le projet qui m\'a fait relier une logique de jeu à un vrai ' +
        'modèle de données.'
      ],
      connexions: ['python', 'sql', 'jeu-python'],
      ressources: [
        { label: 'Voir l\'étude de cas', case: 'jeux-bdd' },
        { label: 'Dépôt GitHub', href: 'https://github.com/nicolasfno/jeux_base_de_donnees', externe: true }
      ]
    },
    {
      id: 'python',
      label: 'Python',
      famille: 'techno',
      x: 0.62,
      y: 0.43,
      titre: 'Python',
      sousTitre: 'Langage · Logique & données',
      date: 'Depuis 2025',
      chapeau: 'Mon langage principal pour apprendre la logique, construire ' +
               'des jeux et manipuler des données.',
      corps: [
        'Python m\'accompagne dans des projets très différents : le RPG en ' +
        'console, les exercices de modélisation, les bases de données et ' +
        'le back-end Django de TanaSync.',
        'J\'y travaille la structuration du code — classes, modèles, ' +
        'fonctions séparées — autant que les bibliothèques : Rich pour la ' +
        'console, Pandas et NumPy pour la data.'
      ],
      connexions: ['tanasync', 'jeux-bdd', 'jeu-python', 'fullstack', 'pandas', 'machinelearning'],
      ressources: [
        { label: 'Voir le parcours', href: '#parcours' }
      ]
    },
    {
      id: 'sql',
      label: 'SQL & bases',
      famille: 'techno',
      x: 0.55,
      y: 0.66,
      titre: 'SQL & bases de données',
      sousTitre: 'Données · Relationnel & NoSQL',
      date: 'En pratique',
      chapeau: 'Penser les données en tables, en collections et en ' +
               'relations, puis les interroger pour répondre à une question.',
      corps: [
        'SQL m\'a fait comprendre les jointures, les filtres et le tri ; ' +
        'côté NoSQL, MongoDB m\'a servi à stocker personnages, équipes et ' +
        'scores dans les projets de jeu.',
        'TanaSync m\'a montré la même idée dans une application réelle : ' +
        'un modèle de données clair derrière un outil RH, avec Django et ' +
        'SQLite.'
      ],
      connexions: ['tanasync', 'fullstack', 'jeux-bdd'],
      ressources: [
        { label: 'Voir les projets', href: '#projets' }
      ]
    },
    {
      id: 'javascript',
      label: 'JavaScript',
      famille: 'techno',
      x: 0.34,
      y: 0.33,
      titre: 'JavaScript',
      sousTitre: 'Web · Interactions & modules',
      date: 'En pratique',
      chapeau: 'Le langage du navigateur, pour rendre une page vivante et ' +
               'transformer une idée en expérience manipulable.',
      corps: [
        'JavaScript sert aussi bien à la navigation de TanaTrip qu\'aux ' +
        'interactions du portfolio ou à la scène 3D du loft immersive.',
        'J\'y apprends à organiser le code en petits modules, à gérer les ' +
        'événements, le DOM et les données sans alourdir la page.'
      ],
      connexions: ['fullstack', 'react', 'nodejs', 'tanatrip', 'loft'],
      ressources: [
        { label: 'Voir TanaTrip', case: 'tanatrip' }
      ]
    },
    {
      id: 'react',
      label: 'React',
      famille: 'techno',
      x: 0.21,
      y: 0.45,
      titre: 'React',
      sousTitre: 'Bibliothèque · Interfaces',
      date: 'En apprentissage',
      chapeau: 'Une façon de découper une interface en composants ' +
               'réutilisables, que je pratique dans le cadre de ma ' +
               'formation full stack.',
      corps: [
        'React m\'aide à penser une interface comme un assemblage : un ' +
        'composant par morceau, des props qui descendent et un état qui ' +
        'reste lisible.',
        'C\'est un des outils de mon terrain full stack, avec JavaScript ' +
        'et Node.js.'
      ],
      connexions: ['fullstack', 'javascript'],
      ressources: [
        { label: 'Voir le parcours', href: '#parcours' }
      ]
    },
    {
      id: 'nodejs',
      label: 'Node.js',
      famille: 'techno',
      x: 0.31,
      y: 0.67,
      titre: 'Node.js',
      sousTitre: 'Environnement · Back-end',
      date: 'En apprentissage',
      chapeau: 'Le JavaScript côté serveur, pour construire des outils et ' +
               'des API avec un seul langage du front au back.',
      corps: [
        'Node.js complète le trio full stack : il permet d\'écrire la ' +
        'logique serveur, de manipuler des fichiers ou des données et de ' +
        'servir une application web.',
        'Je m\'y forme en parallèle de React et des bases de données, avec ' +
        'l\'envie de relier les deux bouts d\'un projet.'
      ],
      connexions: ['fullstack', 'javascript'],
      ressources: [
        { label: 'Voir le parcours', href: '#parcours' }
      ]
    },
    {
      id: 'fullstack',
      label: 'Full stack',
      famille: 'notion',
      x: 0.46,
      y: 0.50,
      titre: 'Développement full stack',
      sousTitre: 'Terrain de jeu · De l\'interface aux données',
      date: 'En formation',
      chapeau: 'Relier une interface, une logique et des données pour ' +
               'qu\'un produit fonctionne de bout en bout.',
      corps: [
        'C\'est la direction que je me suis donnée : comprendre chaque ' +
        'couche d\'une application web, du HTML/CSS à la base de données ' +
        'en passant par le serveur.',
        'Mes projets sont mon terrain d\'entraînement : une application RH ' +
        'en Django, un carnet de voyage en JavaScript et un portfolio pensé ' +
        'comme un objet à part entière.'
      ],
      connexions: ['javascript', 'react', 'nodejs', 'sql', 'python', 'tanasync', 'tanatrip'],
      ressources: [
        { label: 'Voir les projets', href: '#projets' }
      ]
    },
    {
      id: 'pandas',
      label: 'Pandas / NumPy',
      famille: 'notion',
      x: 0.68,
      y: 0.17,
      titre: 'Pandas & NumPy',
      sousTitre: 'Data · Manipulation',
      date: 'En apprentissage',
      chapeau: 'Les bibliothèques Python pour lire, nettoyer et transformer ' +
               'des tableaux de données.',
      corps: [
        'Avec Pandas et NumPy, j\'apprends à faire parler des données : ' +
        'sélectionner des lignes, calculer des indicateurs, nettoyer des ' +
        'valeurs et croiser plusieurs sources.',
        'C\'est le premier étage de la chaîne data, avant la visualisation ' +
        'ou le machine learning.'
      ],
      connexions: ['python', 'machinelearning', 'dataviz'],
      ressources: [
        { label: 'Voir les compétences', href: '#competences' }
      ]
    },
    {
      id: 'machinelearning',
      label: 'Machine Learning',
      famille: 'notion',
      x: 0.45,
      y: 0.11,
      titre: 'Machine Learning',
      sousTitre: 'Data & IA · En apprentissage',
      date: 'En cours',
      chapeau: 'Comprendre comment un programme apprend à partir d\'exemples ' +
               'plutôt que de règles écrites à la main.',
      corps: [
        'Je découvre les principes et le vocabulaire : jeux d\'entraînement ' +
        'et de test, variables, modèles, évaluation et limites.',
        'L\'objectif n\'est pas d\'empiler des mots-clés, mais de savoir ' +
        'reconnaître quand un modèle a du sens et comment le vérifier.'
      ],
      connexions: ['python', 'pandas', 'dataviz'],
      ressources: [
        { label: 'Voir les compétences', href: '#competences' }
      ]
    },
    {
      id: 'dataviz',
      label: 'Data viz',
      famille: 'notion',
      x: 0.86,
      y: 0.37,
      titre: 'Visualisation de données',
      sousTitre: 'Data · Raconter',
      date: 'En apprentissage',
      chapeau: 'Transformer des données en graphiques lisibles, où ' +
               'l\'essentiel se comprend d\'un coup d\'œil.',
      corps: [
        'La visualisation est le moment où une donnée devient une histoire : ' +
        'choisir le bon graphique, hiérarchiser l\'information et laisser ' +
        'respirer la page.',
        'On la retrouve dans TanaTrip, où budget, étapes et repères du ' +
        'voyage se lisent comme un carnet.'
      ],
      connexions: ['pandas', 'machinelearning', 'tanatrip'],
      ressources: [
        { label: 'Voir TanaTrip', case: 'tanatrip' }
      ]
    },
    {
      id: 'dessin',
      label: 'Dessin',
      famille: 'atelier',
      x: 0.12,
      y: 0.74,
      titre: 'Dessin',
      sousTitre: 'Carnet · Crayon, encre & couleur',
      date: 'Toujours ouvert',
      chapeau: 'Le crayon, l\'encre et la couleur : une autre manière de ' +
               'réfléchir, plus libre et plus instinctive.',
      corps: [
        'Les dessins du portfolio viennent du mur de l\'atelier : recherche ' +
        'de personnage, ville au feutre, nuanciers et portraits.',
        'Le dessin n\'est pas un décor à côté du code : c\'est le même élan, ' +
        'celui de construire des idées et de les rendre visibles.'
      ],
      connexions: ['loft'],
      ressources: [
        { label: 'Voir le mur de dessins', href: '#dessins' }
      ]
    },
    {
      id: 'loft',
      label: 'Loft 3D',
      famille: 'atelier',
      x: 0.25,
      y: 0.89,
      titre: 'Le loft-atelier',
      sousTitre: 'Atelier 3D · Portfolio',
      date: '2026',
      chapeau: 'Un loft d\'artiste-codeur modélisé dans Blender, qui sert de ' +
               'fil rouge au portfolio.',
      corps: [
        'Le loft rassemble tout ce qu\'on retrouve ici : le coin dessin sous ' +
        'la mezzanine, le bureau face à la verrière, la borne d\'arcade, les ' +
        'plantes et un mur entier de feuilles épinglées.',
        'La scène est explorable en 3D dans le portfolio, et le fichier ' +
        'Blender éditable accompagne le projet.'
      ],
      connexions: ['dessin', 'javascript'],
      ressources: [
        { label: 'Entrer dans le loft 3D', href: 'room/index.html' }
      ]
    }
  ]
};
