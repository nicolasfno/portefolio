# Chambre 3D — design de la refonte

Date : 2026-12-14
Statut : proposition à valider
Projet : portfolio de Nicolas Fino (`C:\Users\nicol\Documents\portefolio`)

## 1. Intention

La pièce doit être un autoportrait, pas un décor générique. On doit comprendre en quelques secondes que Nicolas est à la fois **créatif** (dessin, art, code) et **gamer**, sans que l'un écrase l'autre. La pièce doit donner envie d'y rester : bois, papier, lumière chaude, objets vivants, et des néons choisis qui soulignent les volumes au lieu de les remplacer.

Le prototype actuel (`room.html`) a déjà la bonne structure : une chambre en coupe, des hotspots, des panneaux, des modèles GLB et une boucle de rendu. Il plafonne à cause de :

- three.js r128 (2021) et scripts CDN classiques ;
- des meubles majoritairement en boîtes aux arêtes vives ;
- des textures canvas qui ne sont que des couleurs, sans normal/roughness/AO ;
- aucune lumière d'environnement (pas de HDRI), donc les métaux sont plats ;
- aucun post-processing (les néons ne brillent pas) ;
- aucun baking, donc pas de lumière indirecte crédible ;
- une UI posée au-dessus du rendu, sans lien visuel avec la scène.

La refonte vise un saut de qualité visible tout en conservant le contenu et les interactions du portfolio.

## 2. Objectifs, non-objectifs, anti-objectifs

### Objectifs

- Atteindre une finition proche de la **Portal Scene** de Three.js Journey : lumière crédible, matières riches, détail maîtrisé, composition léchée.
- Garder l'ambiance de **Haunted House** : une pièce sombre, chaude, habitée, avec un contraste chaud/froid fort.
- Créer deux humeurs basculables : **Création** et **Gaming**.
- Intégrer un **mur de dessins** superposés, avec patafix, scotch, coins qui se décollent.
- Faire de la **tablette graphique** la pièce maîtresse du bureau.
- Faire en sorte que l'**interface** (panneaux, hotspots, transitions) semble éclairée par la pièce, pas posée dessus.
- Garder le contenu existant : projets, bilan, passeport de compétences, Tanaverse, à propos, contact, booster, tiroirs.
- Fonctionner sur desktop et mobile avec une dégradation propre.
- Permettre de **remplacer les dessins provisoires par les vrais scans** sans toucher au code.

### Non-objectifs

- Jeu à la première personne avec déplacement WASD.
- Personnages ou visages photoréalistes.
- Démonstration WebGPU/TSL : on reste en WebGL pour la compatibilité.
- Son ambiant ou musique (pourra être ajouté plus tard).
- CMS ou back-office.
- Réécriture du contenu éditorial du portfolio.
- Faire de la chambre la page d'accueil ou l'expérience principale : elle reste un bonus, une expérience secondaire du portfolio.

### Anti-objectifs

- Un showroom cyberpunk avec du RGB partout, sans respiration.
- Des néons qui tuent la lisibilité ou la chaleur de la pièce.
- Une scène lourde qui met 15 secondes à charger.
- Une UI générique (modal blanc, boutons système) qui casse l'immersion.
- Des faux dessins présentés comme ceux de Nicolas.
- Casser la version classique qui fonctionne en double-clic.

## 3. Direction artistique

### Palette

| Rôle | Couleur | Hex |
|---|---|---|
| Fond nuit | noir prune | `#120F1C` |
| Mur | prune profond | `#241A38` |
| Néon principal | violet électrique | `#8B5CF6` |
| Néon secondaire | cyan glacé | `#67E8F9` |
| Lumière chaude | ambre | `#FFB36B` |
| Papier | ivoire | `#F1E7D3` |
| Bois | noyer | `#6B4426` |
| Végétal | sauge | `#3F8F5A` |

Règle : **deux teintes de néon maximum + une lumière chaude**. Le violet et le cyan restent des accents ; la lampe, le bois et le papier portent la chaleur. « Deux néons » veut dire deux couleurs, pas deux objets : on peut avoir plusieurs rubans/tubes violet et cyan, mais tout le RGB (PC, clavier, manette) est verrouillé sur ces deux teintes. Pas d'arc-en-ciel.

### Matières

- Noyer foncé avec veinage visible, légèrement satiné.
- Plâtre mat prune, avec de très légères variations de teinte.
- Lin lavande pour la literie, tissu épais.
- Papier ivoire, kraft, calque : grain, fibres, plis.
- Métal noir mat pour les pieds, bras de lampe, support de manette.
- Verre fumé pour le panneau latéral du PC et certains cadres.
- Néon diffusé : tubes/acryliques opalins, pas des LED nues.
- Poussière en suspension dans les faisceaux lumineux.

### Lumière

- **Clé chaude** : lampe de chevet + lampe de bureau, 2700 K, ombres douces.
- **Fill froid** : lune/ville par la fenêtre, bleu très désaturé.
- **Accents** : violet sous le lit et derrière l'écran, cyan sous le bureau, néon « NF » sur le mur, RGB du PC et du clavier.
- **Environnement** : HDRI sombre à faible intensité pour les reflets, PMREM.
- **Baking** : AO + lumière indirecte douce cuites dans un lightmap pour la coque et les gros meubles statiques. Les néons restent dynamiques pour pouvoir changer d'humeur.
- **Post** : ACES Filmic, bloom subtil, SMAA, vignette, grain fin, légère aberration chromatique sur les bords si nécessaire. DOF uniquement en mode focus.
- **Atmosphère** : brouillard très léger, poussière, halos autour des néons.

### Les deux humeurs

**Création** (mode par défaut)

- Lampe chaude dominante, néons à ~30 %.
- Écran : illustration, carnet de croquis ou painting en cours.
- Mur de dessins éclairé à la lampe rasante.
- Bloom doux, presque invisible.
- Ambiance calme, concentration, atelier.

**Gaming**

- Violet/cyan à ~80 %, contraste plus fort.
- PC vitré, clavier, manette, casque mis en avant.
- Écran : scène 3D ou jeu.
- Bloom plus présent, bords soulignés.
- Ambiance plus graphique, « repaire ».

Transition : 1,2 s, les lumières se croisent, les textures d'écran se fondent, le bloom suit. Aucun flash brutal. La géométrie ne bouge pas.

### Composition

- Vue « maison de poupée » en coupe, caméra trois-quarts depuis l'avant-droit.
- Lit à gauche, bureau contre le mur du fond, fenêtre ville à droite.
- **Mur de dessins au-dessus du bureau**, visible dès l'arrivée.
- Tableau de liège/projets au-dessus du lit.
- Rayon et plantes pour casser les lignes droites.
- La caméra cadre la pièce entière, puis se rapproche des hotspots.

La composition doit rester lisible même sans néons allumés : c'est la lumière chaude et les volumes qui doivent tenir la scène.

## 4. Expérience et interface

### Arrivée

La chambre s'ouvre depuis le poster de l'accueil (`index.html`), pas au chargement du portfolio. L'écran de chargement et l'intro ne concernent donc que `room.html`.

1. Écran de chargement sombre : logo `NF.`, barre de progression, pourcentage, petit texte d'ambiance.
2. Une fois les assets critiques prêts : bouton « Entrer dans la chambre » (ou fondu automatique après chargement).
3. Intro caméra lente : la pièce se révèle, la lampe s'allume, les néons montent doucement.
4. Ensuite, micro-mouvement idle de la caméra (respiration), désactivable via `prefers-reduced-motion`.

### Navigation

- Glisser pour tourner, molette pour zoomer, double-clic pour recentrer.
- Limites de rotation et de zoom pour ne jamais sortir de la pièce.
- Clic sur un hotspot : transition caméra douce vers une vue rapprochée, ouverture du panneau.
- Bouton retour / Échap : retour à la vue d'ensemble.
- Sur mobile : gestes tactiles équivalents, panneaux en bottom sheet.

### Hotspots

Conserver les 7 hotspots existants :

- bureau — Booster de projets
- écran — Bilan récent
- tiroir — Passeport
- liège — Tableau de collection
- apropos — Lit : à propos
- tanaverse — Table de nuit
- contact — Fenêtre : contact

Ajouter :

- **dessins** — Mur de dessins / Créations personnelles.

Rendu :

- Ancrage 3D projeté à l'écran, pas de position fixe en CSS.
- Anneau fin + point lumineux, label au survol.
- Au survol : l'anneau s'illumine, l'objet 3D associé gagne un léger halo.
- Au clic : focus caméra + panneau.
- Accessible au clavier : tabulation, Entrée, focus visible.
- Sur mobile, pas de hover-only : les hotspots restent visibles et tactiles.

### Panneaux

- Verre fumé, flou d'arrière-plan, bord violet 1 px, ombre douce, bruit très léger.
- Desktop : panneau latéral droit, largeur ~380-420 px.
- Mobile : bottom sheet, coins arrondis, drag pour fermer.
- Typographie : **Instrument Serif** pour les titres, **Sora** pour le texte. La serif apporte l'atelier, la sans apporte la tech.
- Contenu : réutiliser `RoomContent` / `Profile`, avec un rendu HTML propre.
- Boutons : dégradé violet, halo au survol, focus ring accessible.
- Fermeture : croix, Échap, clic hors panneau.

### Bascule Création / Gaming

- Interrupteur physique modélisé sur le bureau (petit levier ou bouton lumineux).
- Pilule UI discrète en haut à droite, synchronisée avec l'état 3D.
- État conservé en `localStorage`.
- Transition de 1,2 s sur les lumières, les émissions, les écrans, le bloom et l'exposition.
- Aucun rechargement de scène.

### Écrans et images animées

- Le moniteur et la tablette affichent des textures authored (CanvasTexture / images) : en Création, une illustration ou un carnet ; en Gaming, une scène 3D stylisée.
- v1 : pas de vidéo, pas de render-to-texture imbriqué. Les écrans sont des textures animées légères (défilement, glow, grain) pour rester dans le budget 60 fps.
- Le contenu est déclaré dans `src/data/screens.js` et remplaçable par de vrais visuels/captures plus tard.
- Si une vidéo est ajoutée plus tard : boucle muette, 1080p max, < 6 Mo, chargée après l'entrée.

### Mur de dessins

- 18 à 24 feuilles, formats et papiers variés, rotations légères, chevauchements.
- Patafix, scotch, épingles, coins décollés.
- Au survol : la feuille se soulève de 1-2 cm, ombre douce.
- Au clic : la caméra se rapproche, le panneau affiche le dessin en grand + titre, année, médium.
- Les dessins provisoires sont clairement identifiables comme placeholders (ou choisis en domaine public) ; les vrais scans remplacent via un manifeste.

### Accessibilité

- `prefers-reduced-motion` : pas d'intro animée, pas de respiration, transitions réduites.
- Navigation clavier complète, focus visible, `aria-label` sur les hotspots et boutons.
- Contraste suffisant pour le texte sur verre.
- Fallback sans WebGL : poster statique + contenu HTML accessible.
- Pas d'information portée uniquement par la couleur.

## 5. Contenu

- Le contenu existant de `Profile` et `RoomContent` est conservé.
- Le mur de dessins utilise un manifeste `src/data/artworks.js` :

```js
export const artworks = [
  { id: 'art-01', src: '/art/art-01.jpg', title: 'Sans titre', year: '2024', medium: 'Encre', aspect: 0.75 },
  // ...
];
```

- Les images sont déposées dans `public/art/`.
- Un script `npm run art` génère un atlas et les données de placement, ou met à jour le manifeste.
- Tant que les vrais dessins ne sont pas fournis : placeholders (dessins procéduraux ou domaine public) + mention dans le panneau.
- Les textes des panneaux restent en français.
- Les liens projets et contacts existants sont conservés.

## 6. Contraintes techniques

### Stack

- **Vite** + **three.js** récent (r18x minimum), ES modules, JavaScript vanilla.
- Pas de framework UI : le portfolio actuel est en vanilla, on garde cette légèreté.
- `postprocessing` (pmndrs) pour bloom, SMAA, vignette, bruit, DOF, éventuellement SSAO.
- `GLTFLoader`, `KTX2Loader`, `DRACOLoader`/meshopt, `RGBELoader`, `PMREMGenerator`.
- `stats.js` en dev uniquement.
- Tests visuels avec Playwright (captures desktop/mobile), tests légers avec Vitest si de la logique le mérite.

### Migration

- Le nouveau projet vit à la racine avec `package.json`, `vite.config.js`, `src/`.
- L'ancienne version est conservée intacte sous `room-classic.html` (copie de `room.html` actuelle).
- `room.html` devient l'expérience Vite **plein écran**, pas la page d'accueil.
- `index.html` reste l'accueil et le sélecteur de versions. La moitié « chambre » ne charge plus la scène : elle affiche une **porte 3D rendue dans Blender** (poster + vidéo courte). Au clic, la caméra traverse la porte et entre dans la pièce, puis enchaîne sur `room.html` en plein écran. La moitié « classique » garde son iframe live.
- `classic.html` reste la version portfolio complète (projets, compétences, parcours, contact) et n'est pas modifiée en profondeur.
- Le double-clic ne fonctionnera plus pour la nouvelle chambre (modules ES + assets) ; c'est le prix de la qualité. La version classique et `room-classic.html` restent disponibles en double-clic.
- Déploiement : `npm run build` → `dist/`, déployable sur un hébergement statique. Configurer `base` si le site n'est pas à la racine.

### Porte d'entrée : une porte 3D rendue dans Blender

La chambre reste un **bonus**, pas le cœur du portfolio. `index.html` reste l'accueil. La moitié droite devient une **vraie porte 3D**, pas une maquette CSS ni une image générée : un modèle construit dans Blender, avec un bois noyer texturé, du laiton, un cadre mouluré et une lumière calculée. Pour l'accueil, on utilise un **poster + une vidéo courte** de l'ouverture (plus photoréaliste qu'un WebGL supplémentaire, et plus léger). Le même modèle peut resservir en GLB pour la scène three.js.

**Décision** : le style **A (noyer mouluré, poignée laiton)** est retenu. Les posters, la vidéo et l'intégration sont dans `assets/door/` ; la porte est branchée sur `index.html`.

**Composition** : la porte occupe exactement la moitié droite (50 %), plein cadre. La caméra est légèrement décalée pour voir l'épaisseur du cadre, les jambages et le sol en perspective. Le panneau de gauche reste le portfolio classique. Sur mobile, la porte prend tout l'écran.

**Rendu** : bois noyer avec veinage, moulures, charnières laiton, plaque de propreté, poignée levier laiton, serrure, seuil, jambages, linteau, lumière chaude/froide, haze, bloom. Rendu Blender 1080 × 1350 (4:5), Eevee/Cycles.

États :

- **Repos** : poster de la porte fermée (WebP) + label « Explorer ma chambre ».
- **Survol / focus** : poster de la porte entrouverte (~9°), filet de lumière, poignée qui s'incline légèrement.
- **Clic / Entrée** : lecture de la **vidéo** (~3,0 s) : la poignée descend d'abord (~0,3 s), puis la porte s'ouvre, la caméra avance vers le seuil. La vidéo s'arrête juste après le passage.
- **Fondu au seuil** : dès que la caméra approche et franchit la porte (~1,45 s avant la fin de la vidéo, soit vers 1,55 s), un voile sombre monte en 0,6 s et « Bienvenue dans ma chambre » apparaît par-dessus. L'écran est noir avant que la pièce simplifiée du rendu ne devienne visible : pas de rupture avec la vue isométrique de `room.html`. **Aucune navigation automatique** : le visiteur garde tout son temps pour cliquer sur « Entrer » (ou « Refermer » / Échap pour annuler et revenir à la porte fermée).
- **Échap / Refermer** : retour au poster fermé, la vidéo s'arrête, le message disparaît.

Technique :

- Modèle Blender : porte, cadre, architrave, seuil, poignée levier, charnières, pièce derrière la porte. Textures PBR (bois noyer Poly Haven, laiton), lumières area/spot, haze volumétrique.
- Animation Blender : le levier pivote vers le bas **avant** l'ouverture, puis le battant tourne sur ses gonds ; la caméra avance ensuite à travers l'ouverture (track-to sur une cible animée) et s'arrête juste après le seuil. Rendu 72 frames à 24 fps, 1080 × 1350.
- Intégration : `<video muted playsinline preload="none" poster="...">`, posters WebP/JPEG (40-90 Ko), vidéo H.264 ~543 Ko chargée au clic. Fallback poster ouvert + message si la vidéo échoue.
- Enchaînement : `timeupdate` déclenche le voile (`is-entering`) et le message quand `duration - currentTime <= 1,45 s` ; le voile dure 0,6 s et masque la pièce simplifiée avant le passage. Aucun timer de navigation automatique : le clic sur « Entrer » ajoute le fondu puis navigue vers `room.html` après 0,6 s. `Refermer` / Échap retirent le voile et remettent la porte fermée.
- Aucun WebGL sur l'accueil, aucune iframe 3D. `room.html` est une expérience plein écran séparée avec un lien « Retour au portfolio ».
- Mobile : tap pour lancer la vidéo et entrer ; pas de survol.
- Accessibilité : porte = `<button>`, focus visible, Échap, `prefers-reduced-motion` (poster ouvert + message + entrée automatique sans vidéo).

Pourquoi cette porte plutôt qu'un poster ou une iframe : elle raconte l'entrée dans la chambre, garde l'accueil léger, donne un rendu 3D crédible, et la caméra passe réellement le seuil avant de charger la scène complète.

### Navigateurs, fallback et SEO

- Chrome/Edge/Firefox/Safari récents, WebGL2.
- `classic.html` reste la version accessible et indexable : elle contient déjà le contenu complet en HTML.
- En cas d'absence de WebGL, `room.html` affiche un poster + un lien clair vers `classic.html`.
- `room.html` n'a pas besoin d'être la surface SEO principale : l'accueil et `classic.html` portent le contenu indexable.
- Mobile : scène allégée (DPR max 1,5, pas de SSAO/DOF, ombres 1024, bloom demi-résolution, moins de poussière).

### Budget performance

- 60 fps à 1080p sur GPU milieu de gamme (GTX 1060 / Apple M1).
- 30 fps minimum sur GPU intégré récent, en 720p-1080p.
- < 8 Mo d'assets critiques compressés au premier chargement.
- < 60 Mo de textures en VRAM.
- < 500 k triangles, < 120 draw calls.
- Un seul lightmap statique + une shadow map dynamique 2048 max.
- Textures : 1K pour la majorité, 2K pour le sol/mur/atlas de dessins, KTX2 si possible.
- Géométrie : fusion des meshes statiques par matériau, instancing pour livres/feuilles/poussière, LOD simple pour les props secondaires.

### Structure proposée

```
portefolio/
  index.html
  classic.html
  room.html                 # expérience plein écran (Vite)
  room-classic.html         # ancienne version, intacte
  package.json
  vite.config.js
  src/
    main.js
    core/
      renderer.js
      camera.js
      post.js
      loop.js
    world/
      room.js
      shell.js
      furniture.js
      props.js
      drawing-wall.js
      lighting.js
      modes.js
      materials.js
    ui/
      loader.js
      hud.js
      hotspots.js
      panels.js
      mode-toggle.js
    data/
      profile.js
      content.js
      artworks.js
    assets/
      models/
      textures/
      hdri/
      fonts/
  public/
    art/                    # scans de Nicolas
    door/                   # cadre, battant, poignée, aperçu pré-rendus
  tools/
    blender/
      build_shell.py
      build_furniture.py
      build_props.py
      bake_lightmap.py
      export_glb.py
      build_door.py           # modèle + rendu poster/vidéo
      door_textures/          # bois noyer PBR
    art-atlas.mjs
  docs/
    superpowers/specs/2026-12-14-chambre-threejs-design.md
```

## 7. Pipeline d'assets

1. **Audit des GLB existants** (`lit`, `chaise`, `bureau`, `clavier`, `souris`, `plantes`, `lampadaire`, `carton`, `peluche`) : conserver ceux dont la silhouette et les matériaux tiennent le budget ; remplacer les autres.
2. **Blender headless** (5.3.1, installé via Steam) :
   - scripts Python paramétriques pour la coque, le bureau, l'étagère, le PC, l'écran, la tablette, les néons, le mur de dessins ;
   - biseaux, chanfreins, UVs propres ;
   - AO + lightmap cuits avec Cycles ;
   - export GLB.
3. **Textures PBR** : HDRI sombre et textures CC0 (Poly Haven, ambientCG) pour bois, tissu, papier, métal, mur. Normal/roughness/AO.
4. **Dessins** : atlas 2K/4K, cartes individuelles avec UVs, matière papier. Placeholders remplaçables.
5. **Optimisation** : `gltf-transform` pour Draco/meshopt + KTX2, suppression des nodes inutiles, compression des textures, validation des tailles.
6. **Porte d'accueil** : modèle Blender (porte, cadre, poignée, pièce derrière), animation de la poignée puis du battant, rendu de stills (poster fermé/entrouvert) et d'une vidéo de 2-3 s. Export WebP pour les posters et H.264/WebM pour la vidéo. Poids cible : poster < 250 Ko, vidéo < 2 Mo.
7. **Chargement** : précharger la coque, la lumière et les assets critiques ; charger les props secondaires et les dessins en progressif. Loader avec progression réelle.

## 8. Architecture logicielle

- `core/renderer.js` : création du `WebGLRenderer`, color management, tone mapping, shadow map, resize, DPR adaptatif.
- `core/camera.js` : caméra perspective, orbit controls maison ou `OrbitControls` adapté, transitions de focus, limites, intro.
- `core/post.js` : composer `postprocessing`, bloom, SMAA, vignette, bruit, DOF, qualité mobile.
- `core/loop.js` : boucle unique, delta clampé, callbacks, visibilité onglet.
- `world/*` : construction de la scène, matériaux, lumières, props, mur de dessins, modes.
- `ui/*` : loader, HUD, hotspots projetés, panneaux, toggle.
- `data/*` : contenu, profil, artworks.
- État simple : `{ mode, activeHotspot, loaded, quality }`. Pas de store externe.
- Un seul `requestAnimationFrame`, pas de boucles concurrentes.
- Les hotspots sont des objets 3D/meshs dans la scène, avec un mapping vers le contenu UI.
- Les panneaux sont en HTML au-dessus du canvas, mais leur style reprend la palette et la lumière de la scène.

## 9. Phases de construction et validation

Chaque phase se termine par des captures desktop/mobile et une validation avant de passer à la suivante.

### Phase 0 — Audit et socle

- Sauvegarde de l'ancienne chambre (`room-classic.html`).
- Scaffold Vite + three.js + `postprocessing`.
- Test du pipeline Blender headless (import/export/mini bake).
- Audit des GLB existants.
- **Validation** : `npm run dev` affiche une scène vide avec renderer, caméra, lumières de base.

### Phase 1 — Blockout et composition

- Coque, meubles principaux, caméra, proportions.
- Lumière provisoire (pas de textures finales).
- Mur de dessins en placeholder, tablette, PC, néons.
- **Validation** : la pièce est lisible, la composition et les volumes fonctionnent en screenshot.

### Phase 2 — Assets et matières

- Modélisation Blender des éléments clés, biseaux, UVs.
- Textures PBR, matériaux, verre, métal, papier.
- Intégration des GLB, remplacement des placeholders.
- **Validation** : captures rapprochées du bureau, du lit, du mur de dessins ; cohérence des matières.

### Phase 3 — Lumière, baking et humeurs

- HDRI, PMREM, baking AO/lightmap.
- Éclairage chaud/froid, néons, bloom, tone mapping.
- Implémentation du mode Création/Gaming et de la transition.
- **Validation** : deux captures de la même vue, une par mode ; la différence est claire mais crédible.

### Phase 4 — UI et interactions

- Loader, intro, hotspots, panneaux, toggle, clavier, mobile.
- Transitions caméra, focus, retour.
- Intégration de l'accueil : la moitié chambre de `index.html` devient la porte 3D rendue (poster fermé/entrouvert, vidéo de l'ouverture, message « Bienvenue dans ma chambre », bouton « Entrer ») ; plus d'iframe 3D.
- Séquence poignée → porte → caméra qui entre dans la pièce → message/fondu → `room.html`, et retour poignée haute à la fermeture.
- **Validation** : parcours complet accueil → chambre → retour, desktop + mobile, aucun clic mort.

### Phase 5 — Finition, vrais dessins, performance

- Intégration des scans de Nicolas (ou placeholders validés).
- Optimisation, compression, tests de fps, fallback WebGL.
- Accessibilité, reduced motion.
- Build et déploiement.
- **Validation** : build de production, captures finales, budget performance respecté.

## 10. Risques et mitigations

| Risque | Impact | Mitigation |
|---|---|---|
| Le baking Cycles est lent ou échoue | Retard sur la lumière | Commencer par AO/lightmap simple, fallback lighting dynamique + SSAO |
| Les GLB existants sont trop faibles | Mauvaise qualité | Audit tôt ; remplacer ou re-modéliser les héros (bureau, tablette, lit) |
| La scène devient trop lourde | FPS et chargement | Budget strict, KTX2, fusion, instancing, LOD, mesures à chaque phase |
| La bascule de mode fait gadget | Crédibilité | Transition douce, pas d'effet gratuit, le mode par défaut reste Création |
| La migration Vite casse le double-clic | Perte de la version classique | Conserver `room-classic.html` intact et le lien de secours |
| Les vrais dessins arrivent tard | Mur générique | Système de placeholders + manifeste + script d'atlas |
| Dérive de scope | Retard | Phases courtes, validation par captures, non-objectifs écrits |

## 11. Décisions laissées au builder

- Choix exact entre `postprocessing` et les passes three.js ; privilégier la qualité et la stabilité.
- Orbit controls maison ou `OrbitControls` adapté.
- Résolution des lightmaps, nombre de samples Cycles, stratégie de bake.
- Audit et sort des GLB existants.
- Placement final des props, valeurs de caméra, FOV, focales.
- Technique d'atlas et de mapping des dessins.
- Bibliothèque de polices auto-hébergées ou Google Fonts.
- Découpage exact des modules dans `src/`.
- Seuil de qualité mobile et détection de GPU.

## 12. Ce qui reste à fournir par Nicolas

- Les scans/photos de ses dessins (pas urgents : placeholders en attendant).
- D'éventuels visuels réels pour le moniteur/la tablette (sinon placeholders).
- Validation de la porte d'accueil (rendu + interaction survol/ouverture) avant intégration.
- Validation des captures à chaque phase.
- Eventuelles corrections de contenu (textes, projets, liens).
- La cible de déploiement (GitHub Pages, Netlify, Vercel, autre) et l'URL finale.
- Son logo/identité s'il en a un (sinon on garde `NF.`).

## 13. Critères de réussite

- En une capture, on comprend « artiste + gamer » sans lire un mot.
- La pièce est chaude, habitée, avec des néons dosés ; elle ne ressemble pas à un showroom.
- La bascule Création/Gaming est fluide et donne envie de la tester.
- Le mur de dessins est un vrai point focal, pas un décor.
- L'interface semble appartenir à la scène (verre, lumière, typo).
- Les hotspots et panneaux existants fonctionnent toujours.
- 60 fps desktop, mobile stable, chargement < 8 Mo critiques.
- Les vrais dessins peuvent être intégrés sans refonte.
- La version classique en double-clic reste disponible.
- L'accueil reste le portfolio principal : la chambre est un bonus, et la scène 3D ne se charge pas avant l'ouverture de la porte et le clic « Entrer ».
- La porte d'accueil est un rendu 3D Blender crédible (poster + vidéo), pas une maquette CSS ni une image générée ; elle reste légère (pas de WebGL sur l'accueil).
- La vidéo montre la poignée qui descend **avant** l'ouverture de la porte, puis la caméra qui traverse le seuil et entre dans la pièce ; la séquence est fluide et lisible.
- Le fondu démarre dès l'approche du seuil et masque la pièce simplifiée du rendu ; l'arrivée sur la vue isométrique de `room.html` se fait uniquement après clic sur « Entrer », sans navigation automatique, et le visiteur a tout le temps de cliquer ; `Refermer` / Échap annulent.
- Le poster et la vidéo respectent le budget (poster < 250 Ko, vidéo < 2 Mo) et se chargent à la demande.
- La porte a une vraie profondeur (perspective, jambages, ombre, parallaxe) et ne lit pas comme un aplat 2D.

## 14. Annexe — références

- Three.js Journey, chapitres « Lights », « Shadows », « Haunted House », « Environment map », « Realistic render », « Post-processing », « Portal Scene ».
- Three.js Journey WebGPU/TSL, pour la direction future (non utilisée en v1).
- Moodboard local : `.superpowers/brainstorm/1119-1797253842/content/01-planche.html` (non commité).
