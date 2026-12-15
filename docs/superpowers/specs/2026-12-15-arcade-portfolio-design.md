# NF. Arcade — borne jouable du portfolio

Date : 15/12/2026

## Intention

La borne d'arcade du loft n'est plus un décor : elle ouvre une vraie interface d'arcade par-dessus la scène 3D, avec un mini-jeu jouable et des projets à débloquer. Le jeu doit rester fun même sans enjeu, et les projets débloqués restent visibles dans la borne.

## Accès

- Pastille « Jouer sur la borne » ancrée au-dessus de la borne dans le loft.
- Clic direct sur le meuble 3D de la borne (raycast).
- Bouton « Jouer sur la borne » dans le panneau `gaming` (Coin codeur · Gaming).

L'overlay est modal : il couvre le loft, met la scène 3D en pause, piège le focus clavier et se ferme avec `Échap` ou le bouton `ESC · QUITTER`. La touche Échap du loft est ignorée pendant que l'arcade est ouverte.

## Interface

- Coque de borne en trois parties : marquee néon `NF. ARCADE`, écran CRT (scanlines, vignette, allumage), deck de contrôle avec joystick décoratif et boutons A / B / C.
- Polices : `Press Start 2P` pour les titres et `Space Mono` pour le texte.
- Palette : violet, cyan, magenta et ambre sur fond aubergine, dans l'esprit de la borne du loft.
- Menu : liste des cartouches à gauche, détail de la cartouche et des missions à droite.
- Cartouches : `SHIP IT!` jouable, `NEON BREAKER`, `DEBUG RUSH` et `PIXEL LOFT` en atelier.
- Le CTA reste visible en bas du détail (collant), même quand la liste des projets s'allonge.

### Cartouche 01 : SHIP IT!

- Shoot'em up vertical : le vaisseau `NF.` se déplace horizontalement, tire automatiquement et détruit des bugs.
- Bugs normaux (10 pts) et gros bugs (30 pts, 3 points de vie).
- 3 vies. Un bug qui passe en bas ou qui percute le vaisseau coûte une vie, avec brève invulnérabilité.
- Une impulsion `PULSE` par partie (Espace, A ou flèche haut) détruit tous les ennemis à l'écran.
- Contrôles : flèches gauche/droite ou A/D, glisser sur mobile. `Échap` revient au menu.
- HUD : score, prochain projet avec barre de progression, intégrité, pulse.
- Fin de partie : score, record, nombre de projets débloqués, `REJOUER` et `MENU`.

### Déblocage des projets

- Chaque projet de `Profile.projects` est une mission, avec un palier de score : 80, 210, 340, 470 pts pour les quatre projets actuels.
- Un cinquième emplacement « ??? » représente le futur projet (600 pts). Quand un projet est ajouté à `Profile.projects`, il apparaît automatiquement et le slot futur se décale.
- Palier atteint : toast `PROJET DÉBLOQUÉ` avec le nom et la description courte, fanfare sonore, projet marqué débloqué dans le menu.
- Progression et record sauvegardés dans `localStorage` (`nf-arcade-v1`). Le son peut être coupé avec `C` ou `M` ; le réglage est conservé.

## Notes d'implémentation

- `loft/src/ui/arcade.js` : interface, machine à états (menu, jeu, game over), audio WebAudio, jeu canvas.
- `loft/src/ui/arcade.css` : styles de l'overlay, du CRT, du menu, du HUD et du game over.
- `loft/src/main.js` : création de l'arcade, accès par hotspot, clic 3D, bouton de panneau, pause du rendu 3D quand l'overlay est ouvert.
- `loft/src/ui/loft-ui.js` : hotspot `arcade` dédié et garde Échap.
- `loft/src/data/content.js` : bouton d'accès dans le panneau gaming.
- `loft/src/world/furniture.js` : groupe `arcade-cabinet` nommé pour le raycast.
- `loft/src/style.css` : styles de la pastille et du bouton de panneau.
- `loft/index.html` : chargement des polices Press Start 2P et Space Mono.

## Suite

- Ajouter les cartouches `NEON BREAKER`, `DEBUG RUSH` et `PIXEL LOFT` quand leur design est validé.
- Relier les projets débloqués aux fiches ou aux liens réels du portfolio.
- Prévoir une option « voir sans jouer » pour les recruteurs pressés si les projets deviennent réellement verrouillés.
- Tester sur mobile en paysage et ajuster le mapping tactile du canvas si besoin.
