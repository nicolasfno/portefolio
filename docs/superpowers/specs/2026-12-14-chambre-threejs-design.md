# Loft 3D — design de la refonte

Date : 2026-12-14
Statut : validé — direction loft (inspirations fournies par Nicolas)
Projet : portfolio de Nicolas Fino (`C:\Users\nicol\Documents\portefolio`)

## 1. Intention

La pièce devient un **loft-atelier industriel nocturne**, en vue isométrique. Ce doit être un autoportrait, pas un décor générique : on doit comprendre en quelques secondes que Nicolas est à la fois **créatif** (dessin, art, code) et **gamer**, sans que l'un écrase l'autre. Le loft doit donner envie d'y rester : brique, acier noir, bois, papier, lumière chaude, grandes vitres sur la ville, objets vivants, et des néons choisis qui soulignent les volumes au lieu de les remplacer.

Inspirations fournies par Nicolas :

- `C:\Users\nicol\Pictures\Predator\loft-de-style-industriel-avec-balcon-intérieur-rendu-3d.webp` — verrière inclinée, brique, mezzanine acier, escalier bois, canapé cuir, plantes, lumière chaude.
- `C:\Users\nicol\Pictures\Predator\loft-industriel-chic-800x530.webp` — grande verrière acier toute hauteur, vue ville, poutres bois/acier, béton, mezzanine, mur de cadres, ampoules Edison, ambiance industriel chic.
- `C:\Users\nicol\Pictures\Predator\e62ac0718efe443a8ca3d82adcc88fa0.webp` — loft très sombre et cinématographique : verrière noire sur la ville, mezzanine acier/escalier, canapé cuir, contraste chaud/froid.
- `C:\Users\nicol\Pictures\Predator\fcc6161b415040f92b544358165e7881.webp` — volume industriel sombre : colonnes et poutres acier, grand canapé Chesterfield, table basse ronde, lustre anneau néon, verrière ville, câbles et gaines.
- `C:\Users\nicol\Pictures\Predator\5c29014022099cd5afb650b5168cc335.webp` — diorama isométrique riche : brique + street art, escalier métal, mezzanine chambre avec néon « PLAY », salon cuir, cuisine/bar, borne d'arcade, néon cloud au sol, plantes et objets accumulés.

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
- Une seule humeur : nuit chaude et néons dosés. Le mode Gaming a été retiré (décision du 15/12/2026) ; le coin gaming reste un décor.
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
| Brique | brique cuite sombre | `#5A3226` |
| Acier | structure / menuiseries | `#141317` |
| Béton | béton ciré sombre | `#2A2730` |
| Ville nuit | bleu froid | `#2B3F66` |

Règle : **deux teintes principales (violet + cyan) + une lumière chaude**. Le violet et le cyan pilotent l'éclairage et le RGB (PC, clavier, manette verrouillés sur ces deux teintes). Une touche de **magenta/rose** (`#FF5AD8`) est autorisée uniquement dans les enseignes néon et le street art (PLAY, diamant), pas comme troisième éclairage général. La lampe, le bois, le papier et le cuir portent la chaleur. Pas d'arc-en-ciel.

### Matières

- Noyer foncé avec veinage visible, légèrement satiné.
- Plâtre mat prune, avec de très légères variations de teinte.
- Lin lavande pour la literie, tissu épais.
- Papier ivoire, kraft, calque : grain, fibres, plis.
- Métal noir mat pour les pieds, bras de lampe, support de manette.
- Verre fumé pour le panneau latéral du PC et certains cadres.
- Néon diffusé : tubes/acryliques opalins, pas des LED nues.
- Poussière en suspension dans les faisceaux lumineux.
- **Brique apparente** sombre sur le mur gauche, joints clairs, variations de teinte.
- **Acier noir mat** : poutres, cadres des grandes vitres, mezzanine, escalier, pieds de bureau.
- **Béton ciré sombre** pour la zone atelier/gaming (sol ou crédence), en contraste avec le parquet noyer.
- **Grandes vitres** avec cadre acier noir ; la ville de nuit est un décor émissif/baké derrière, pas du verre transparent coûteux.
- **Cuir cognac** pour le canapé ou le fauteuil, bois de charpente pour les poutres et l'escalier.

### Lumière

- **Clé chaude** : lampes de bureau, suspensions Edison au-dessus du bureau/plan de travail, lampe de chevet sur la mezzanine, 2700 K, ombres douces.
- **Fill froid** : la ville de nuit derrière la verrière, bleu désaturé, plus présente que dans la chambre mais jamais au point de laver la pièce.
- **Contre-jour** : la verrière découpe les silhouettes (plantes, chaise gaming, structure acier) et donne de la profondeur.
- **Accents** : violet sous la mezzanine et derrière l'écran, cyan sous le bureau, néon « NF » sur la brique, RGB du PC et du clavier.
- **Environnement** : HDRI sombre à faible intensité pour les reflets, PMREM.
- **Baking** : AO + lumière indirecte douce cuites dans un lightmap pour la coque et les gros meubles statiques. Les néons restent dynamiques pour pouvoir changer d'humeur.
- **Post** : ACES Filmic, bloom subtil, SMAA, vignette, grain fin, légère aberration chromatique sur les bords si nécessaire. DOF uniquement en mode focus.
- **Atmosphère** : brouillard très léger, poussière, halos autour des néons.

### Une seule humeur (décision 15/12/2026)

Le mode Gaming a été retiré : une seule ambiance, chaude et nocturne, avec les néons et enseignes en accents.

- Lampes chaudes dominantes, néons violet/cyan/rose dosés.
- Écran : illustration, carnet de croquis ou painting en cours.
- Mur de dessins éclairé à la lampe rasante ; bloom doux.
- Ambiance calme, atelier, avec un coin gaming assumé (arcade, PC, casque, manette) mais sans bascule d'éclairage.
- Plus de bouton de mode ni de transition d'humeur : la pièce garde la même lumière.

### Composition du loft

- **Coupe isométrique** sur deux murs, caméra trois-quarts depuis l'avant-droit, plongée douce (FOV ~30°, pas de vraie orthographique pour garder de la profondeur).
- **Mur du fond** : grande **verrière acier toute hauteur** (cadres noirs, grille de meneaux) sur la ville de nuit, sur la partie droite ; la partie gauche du fond est en brique.
- **Mur de gauche** : brique sombre, avec le **mur de dessins** superposés, le tableau de liège et le néon « NF ».
- **Mezzanine partielle** acier + bois sur l'arrière-gauche : lit, table de nuit, rambarde acier/câbles ; escalier acier/bois le long du mur de gauche.
- **Sous la mezzanine** : coin dessin (grande tablette graphique sur bureau, planche à dessin sur chevalet, pinboard, rangements d'art, lampe d'atelier), éclairé chaudement.
- **Près de la verrière** : bureau codeur/gaming face à la ville (écran code + écran vertical jeu, clavier RGB, casque, micro, manette, tour PC, chaise gaming). La borne d'arcade est déplacée à côté du bureau, contre la verrière.
- **Mur brique** : dessins, liège, étagères, néon ; lampe rasante pour révéler le papier.
- **Coin atelier** : chevalet de présentation/toile, carnets, palette, lampe d'atelier près du mur de dessins.
- **Zone détente** : canapé cuir cognac ou fauteuil bas, grand tapis, plante haute, près de la verrière ou au centre-droit.
- **Sol** : parquet noyer côté bureau/mezzanine, béton ciré sombre côté atelier/gaming, tapis pour délimiter.
- **Plafond** : poutres acier/bois exposées, gaines, suspensions Edison au-dessus du bureau, câbles choisis.
- La caméra cadre le loft entier, puis se rapproche des hotspots.
- La composition doit rester lisible même sans néons : la verrière + les lampes chaudes + la structure tiennent la scène.

### Zones et hotspots du loft

| Hotspot existant | Emplacement dans le loft |
|---|---|
| `bureau` — Booster de projets | Bureau codeur/gaming près de la verrière (code, écran secondaire, clavier) |
| `ecran` — Bilan récent | Écran du bureau, dos à la ville |
| `tiroir` — Passeport | Caisson du bureau / tour PC vitrée |
| `liege` — Tableau de collection | Tableau de liège sur la brique, à côté du mur de dessins |
| `apropos` — Lit : à propos | Lit sur la mezzanine |
| `tanaverse` — Table de nuit | Table de nuit de la mezzanine |
| `contact` — Fenêtre : contact | Grande verrière / ville de nuit |
| `dessins` — Créations personnelles | Mur de dessins sur la brique |
| `gaming` (nouveau) | Bureau codeur/gaming près de la verrière (PC, écran code, écran vertical, arcade) |

Les noms et contenus des hotspots existants restent ceux de `Profile` / `RoomContent` ; on ajoute `gaming` et on adapte les points de vue caméra.

### Style v2 — industriel sombre, street art et diorama habité

La v2 se rapproche des trois dernières inspirations : plus sombre, plus dense, plus « lieu de vie » qu'un showroom.

- **Ambiance** : acier noir, brique patinée, sol bois très sombre + béton ciré, cuir cognac, néons rose/violet/cyan, ampoules chaudes. La ville passe en **crépuscule** (ciel violet, horizon orange/rosé, fenêtres allumées) pour donner de la profondeur et un contre-jour chaud/froid.
- **Architecture** : colonnes acier aux extrémités de la verrière, poutres et traverses, grosse gaine de ventilation au-dessus de la mezzanine, tuyauteries et goulottes le long du mur brique, cap de béton sur les murs coupés.
- **Street art & néons** : graff mural coloré derrière le mur de dessins, néon **PLAY** (magenta) sur le mur gauche, néon **NF.** sur la brique du fond, diamant néon, guirlande d'ampoules sur la rambarde de la mezzanine. Le néon cloud au sol a été supprimé le 15/12/2026.
- **Mobilier & zones** : cuisine/bar sur le bord avant droit (plan de travail sombre, évier, machine à café, placards, bocaux, tabourets, placard à magnets), borne d'arcade déplacée contre la verrière à côté du bureau codeur/gaming, table basse ronde, lustre anneau néon chaud au-dessus du salon, canapé cuir, tapis sombre, plantes retravaillées, livres et objets.
- **Lumière** : ambiance abaissée, contraste renforcé, néons et enseignes en accents, ampoules chaudes (suspensions, lustre anneau, guirlande, bar), fill crépusculaire de la verrière. Une seule ambiance lumineuse (le mode Gaming a été retiré) ; les néons et ampoules chaudes restent des accents.
- **Lisibilité** : malgré la densité, le bureau codeur/gaming, la mezzanine, le mur de dessins, le coin dessin sous la mezzanine et le bar doivent rester identifiables depuis la caméra d'ensemble ; les hotspots restent projetés et cliquables.

### Recalage Blender du 15/12/2026

Décisions prises après la première version 3D du loft complet :

- **Nuage néon au sol supprimé** : il chargeait la composition et faisait doublon avec les autres néons.
- **Dessous de mezzanine = coin dessin** : bureau avec grande tablette graphique inclinée, planche à dessin sur chevalet, pinboard de recherches, rangements d'art, lampe d'atelier et tabouret. Le coin gaming qui s'y trouvait a été retiré.
- **Bureau face à la verrière = coin codeur/gaming** : moniteur principal avec éditeur de code, écran vertical avec jeu rétro, clavier RGB, casque, micro, manette, souris, tour PC vitrée et chaise gaming. La borne d'arcade longe la verrière, à côté du bureau.
- **Plantes refaites** : monstera avec feuilles découpées et tiges courbes, sansevieria, pothos suspendu sous la mezzanine, succulentes sur la table basse et le bureau. Feuilles en volume, plis, variations de verts, pots céramique et terre.
- **Escalier corrigé** : les limons et la main courante étaient inclinés dans le sens inverse des marches (effet croisé et flottant). Ils suivent maintenant la pente, avec des limons acier fins, des contremarches bois, un garde-corps à balustres fins et des poteaux d'about aux deux extrémités.
- Le mur de dessins, le chevalet de présentation, la ville crépusculaire et le bar restent inchangés.
- **Report dans le portfolio web** (15/12/2026) : les mêmes arbitrages sont appliqués dans `loft/` et le build `room/` — nuage néon supprimé, coin dessin sous la mezzanine, bureau codeur/gaming face à la verrière, borne d'arcade déplacée, plantes et escalier refaits. Les hotspots existants sont conservés ; le hotspot `gaming` cible maintenant la borne près de la verrière.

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

### Mode unique (ex-bascule Création / Gaming)

La bascule a été retirée le 15/12/2026. Plus d'interrupteur, de pilule UI ni d'état `localStorage` : le loft reste dans l'ambiance chaude nocturne. Le coin gaming, la borne d'arcade et les néons restent des éléments de décor et de contenu.

### Écrans et images animées

- Le moniteur du bureau codeur/gaming affiche un éditeur de code, l'écran vertical un jeu rétro ; la tablette du coin dessin affiche une application de dessin ; l'arcade garde son écran de jeu.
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

### Spécificités du loft

- **Dimensions cibles** : emprise ~11 m × 8 m, hauteur ~4,8 m côté verrière, mezzanine à ~2,5 m. Ajustables au blockout.
- **Coupe** : murs du fond et de gauche seulement ; les murs avant/droite sont coupés pour la vue isométrique, avec des tranches de mur/dalle visibles (béton + acier) pour l'effet maquette.
- **Verrière** : grille de meneaux acier noirs (instanciés ou fusionnés), ville de nuit en **décor émissif/baké** derrière (plan large + lumières de fenêtres), pas de couches de verre transparent coûteuses ; au plus un fin voile réfléchissant à faible opacité.
- **Mezzanine** : structure acier (poutres IPN simplifiées), plancher bois, rambarde acier/câbles, escalier droit acier/bois le long du mur gauche. Pas de collision physique nécessaire.
- **Matériaux** : brique (PBR), parquet noyer, béton ciré, acier noir, cuir cognac, bois de charpente, tissus, papier. Textures 1K/2K, KTX2 si possible.
- **Lumière** : fill bleu froid venant de la verrière, lampes chaudes locales, suspensions Edison, néons, écran/PC. L'ambiance lumineuse unique reste pilotée par lumières + émissions + bloom.
- **Assets Blender** : coque du loft (murs, verrière, poutres, mezzanine, escalier), bureau + tablette + écran + PC, lit, table de nuit, canapé/fauteuil, chevalet, étagères, plantes ; les petits props peuvent être procéduraux ou sourcés (CC0).
- **Caméra** : vue d'ensemble isométrique depuis l'avant-droit ; focus par hotspot ; ne jamais passer derrière les murs coupés.
- **Ville** : texture/panneau émissif de skyline nocturne + quelques points lumineux ; flou léger pour la profondeur ; pas de géométrie de ville complète.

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
      materials.js
    ui/
      loader.js
      hud.js
      hotspots.js
      panels.js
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
- `ui/*` : loader, HUD, hotspots projetés, panneaux.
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

### Phase 1 — Blockout du loft

- Dalle, murs coupés (fond + gauche), verrière et meneaux acier, poutres, mezzanine, escalier, zones bureau / gaming / lit / atelier / détente.
- Caméra isométrique et proportions ; lumière provisoire (pas de textures finales).
- Placeholders : bureau + écran + tablette, PC, lit, mur de dessins, néons, ville derrière la verrière.
- **Validation** : la silhouette de loft est lisible, la verrière et la mezzanine structurent la vue, chaque zone est identifiable en screenshot.

### Phase 2 — Assets et matières du loft

- Modélisation Blender des éléments clés (coque, verrière, mezzanine, escalier, bureau, tablette, écran, PC, lit, canapé, chevalet, étagères), biseaux, UVs.
- Textures PBR : brique, parquet noyer, béton ciré, acier noir, cuir, bois de charpente, papier.
- Intégration des GLB, remplacement des placeholders.
- **Validation** : captures rapprochées du bureau, de la mezzanine, du mur de dessins, de la verrière ; cohérence des matières.

### Phase 3 — Lumière, ville et humeurs

- Décor ville émissif/baké derrière la verrière, HDRI/PMREM, baking AO/lightmap.
- Éclairage chaud/froid : suspensions Edison, lampes, néons, RGB, bloom, tone mapping.
- Lumière chaude/froide, néons, bloom (pas de bascule de mode).
- **Validation** : deux captures de la même vue, une par mode ; la différence est claire mais crédible, la verrière ne lave pas la scène.

### Phase 4 — UI et interactions

- Loader, intro, hotspots adaptés au loft (dont `gaming`), panneaux, clavier, mobile.
- Transitions caméra, focus, retour.
- Accueil : la porte 3D rendue et son fondu sont déjà en place ; vérifier l'arrivée sur le loft après « Entrer ».
- **Validation** : parcours complet accueil → porte → fondu → loft → retour, desktop + mobile, aucun clic mort.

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
| La migration Vite casse le double-clic | Perte de la version classique | Conserver `room-classic.html` intact et le lien de secours |
| Les vrais dessins arrivent tard | Mur générique | Système de placeholders + manifeste + script d'atlas |
| Dérive de scope | Retard | Phases courtes, validation par captures, non-objectifs écrits |
| Verrière/ville coûteuse ou lave la lumière | FPS, contraste | Décor ville émissif/baké, pas de couches de verre transparentes, fill froid contrôlé |
| La mezzanine masque le coin gaming ou le mur de dessins | Lisibilité | Blockout tôt, caméra 3/4, hauteur et position ajustées |
| Le loft demande plus d'assets que la chambre | Retard | Blockout + assets héros, props procéduraux/CC0, itérations par captures |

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
- Le loft est immédiatement lisible comme un **loft-atelier industriel nocturne** : grande verrière sur la ville, mezzanine, brique, acier, bois, zones bureau / gaming / art.
- Le style v2 correspond aux inspirations sombres/street-art : brique + graff mural, néons PLAY / diamant, bar-cuisine et borne d'arcade, lustre anneau, ville crépusculaire, colonnes et gaines acier.
- La pièce est chaude, habitée, avec des néons dosés ; elle ne ressemble ni à un showroom ni à un entrepôt froid.
- La verrière donne la ville de nuit et un contre-jour bleu/froid sans laver la scène ; le contraste avec les lampes chaudes et les néons fonctionne.
- Le coin dessin sous la mezzanine et le bureau codeur/gaming près de la verrière restent visibles dans la vue isométrique.
- Le bureau codeur/gaming et la borne d'arcade sont lisibles sans bascule de mode.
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
- Inspirations loft : `C:\Users\nicol\Pictures\Predator\loft-de-style-industriel-avec-balcon-intérieur-rendu-3d.webp`, `C:\Users\nicol\Pictures\Predator\loft-industriel-chic-800x530.webp`, `C:\Users\nicol\Pictures\Predator\e62ac0718efe443a8ca3d82adcc88fa0.webp`, `C:\Users\nicol\Pictures\Predator\fcc6161b415040f92b544358165e7881.webp`, `C:\Users\nicol\Pictures\Predator\5c29014022099cd5afb650b5168cc335.webp`.
- Porte d'accueil : `docs/superpowers/specs/` + `assets/door/` + scripts Blender dans `.superpowers/blender-door/` (à déplacer dans `tools/blender/` lors de la phase assets).
