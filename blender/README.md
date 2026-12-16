# Loft atelier — fichier Blender éditable

`loft-atelier.blend` est une **copie de travail manuelle** du loft complet. Tu peux l'ouvrir, déplacer des objets, changer les matériaux, les lumières et la caméra directement dans Blender.

C'est la version **v5** : coin dessin sous la mezzanine, bureau codeur/gaming près de la verrière, plantes retravaillées et escalier corrigé, avec les réglages manuels intégrés. Cette version reprend tes derniers changements : le chevalet et sa toile ont été retournés face caméra près du mur de dessins, le pot et les pinceaux ont suivi, et le garde-corps de la mezzanine a reçu deux barres supplémentaires.

**Aperçu :** `blender/apercu.jpg` (image du rendu v5).

## Ouvrir le fichier

1. Lancer **Blender 5.3.1**.
2. `File > Open`.
3. Choisir `blender/loft-atelier.blend`.

Le fichier s'ouvre **en vue caméra** et en **Material Preview**. Si tu as tourné la vue et veux revenir au cadrage du rendu, appuie sur `0` du pavé numérique (ou `View > Cameras > Active Camera`).

Deux points à savoir sur la v5 :

- Le meuble de bar est pivoté de 180° (porte côté bar) : la caméra voit donc son dos en bois. Dis-moi si tu préfères le remettre porte face caméra.
- Le fond ville est un quad aligné sur l'ouverture de la verrière. Le déplacer le fait déborder ; il a été remis dans l'axe pour que la ville reste cadrée dans les vitres.

- `F12` lance le rendu final.
- `Z` permet de passer en Rendered / Material Preview / Solid.
- Le fichier contient aussi un bloc de texte **`LIRE-MOI`** avec l'essentiel des instructions (éditeur de texte dans Blender).

## Organisation

Tout est rangé par collections dans l'Outliner :

| Collection | Contenu |
|---|---|
| `00_Coque` | sol, murs brique, verrière, ville, poutres, gaines, tuyaux |
| `01_Mezzanine_Escalier` | mezzanine, garde-corps, guirlande, escalier, contremarches |
| `02_Chambre` | lit, table de nuit, lampe, liège, néon NF, tapis |
| `03_Mur_Dessins` | graff, néons PLAY/diamant, cartes punaisées, chevalet de présentation, guitare |
| `04_Coin_Dessin` | bureau, tablette graphique, pinboard, planche à dessin, rangements, tabouret |
| `05_Bureau_Code_Gaming` | bureau, écrans code/jeu, clavier, casque, micro, PC, chaise, borne d'arcade |
| `06_Salon` | canapé, table basse, tapis, lampadaire, lustre anneau |
| `07_Cuisine_Bar` | bar, plan de travail, évier, machine à café, tabourets, placard |
| `08_Plantes` | monstera, sansevieria, pothos, succulentes et leurs pots |
| `09_Divers` | réserve pour les objets ajoutés à la main |
| `10_Lumieres` | toutes les lumières |
| `11_Camera` | caméra de rendu |

## Modifier

- Sélectionner un objet dans la vue 3D ou l'Outliner.
- `G` déplacer, `R` tourner, `S` redimensionner.
- `X`, `Y`, `Z` pour contraindre sur un axe.
- `N` ouvre le panneau des valeurs exactes (position/rotation/échelle).
- `Tab` passe en mode édition pour modifier la géométrie.
- `Shift + A` ajoute un objet.
- Onglet **Material Properties** (la boule) pour changer un matériau. Attention : les matériaux sont partagés entre plusieurs objets.
- Onglet **Light Properties** pour l'énergie, la couleur et la taille d'une lumière.
- Sélectionner `Camera` puis `G` pour la déplacer ; `N` pour les valeurs exactes.
- `F12` lance le rendu. Les réglages sont dans l'onglet **Render** (EEVEE).

## Textures

Les textures sont liées, pas incorporées :

- textures générées : `blender/textures/` ;
- textures PBR : `loft/public/textures/`.

Pour rendre le fichier autonome ou le déplacer :

`File > External Data > Pack Resources`, puis `File > Save As`.

## Important : ne pas confondre les deux fichiers

- `.superpowers/blender-loft/loft.blend` est le fichier **source généré par les scripts Python**. Si je relance `build_loft.py`, il est reconstruit et tes modifications manuelles y seraient perdues.
- `blender/loft-atelier.blend` est ta **copie de travail**. Elle ne bouge pas quand je relance le script.

Si tu modifies `blender/loft-atelier.blend` et que tu veux que je continue à partir de ta version, dis-moi simplement de travailler sur ce fichier. Je pourrai le rouvrir, le rendre ou exporter un GLB depuis tes changements.

Si tu veux une modification **reproductible** (qui reste quand on régénère la scène), il faut la faire dans les scripts Python. Dans ce cas, décris-moi le changement et je mets à jour le générateur.
