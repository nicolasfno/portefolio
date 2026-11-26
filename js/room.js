/*
 * room.js : responsabilite unique = modeliser la piece (meubles, decor,
 * lumieres locales) et declarer les objets cliquables (hotspots).
 * Chaque hotspot regroupe toutes les pieces de son objet, pour que le
 * halo du survol les illumine ensemble.
 * Les textures viennent de textures.js.
 */
const Room = (function () {
  const scene = Scene.scene;
  const T = Textures;

  function material(o) {
    return new THREE.MeshStandardMaterial({
      color: o.color !== undefined ? o.color : 0xffffff,
      map: o.map || null,
      roughness: o.roughness !== undefined ? o.roughness : 0.75,
      metalness: o.metalness || 0,
      emissive: o.emissive || 0x000000,
      emissiveIntensity: o.emissiveIntensity || 0,
      side: o.side || THREE.FrontSide
    });
  }

  const M = {
    slab: material({ color: 0x1c1230, roughness: 0.9 }),
    floor: material({ map: T.floor(), roughness: 0.55 }),
    wall: material({ map: T.wallpaper(), roughness: 0.95 }),
    woodLight: material({ map: T.wood('#b07a48'), roughness: 0.6 }),
    woodDark: material({ map: T.wood('#6b4426'), roughness: 0.6 }),
    fabricLav: material({ color: 0x8b6cd0, roughness: 0.95 }),
    duvet: material({ map: T.duvet(), roughness: 0.95 }),
    fabricPale: material({ color: 0xe6dcf7, roughness: 0.95 }),
    rideau: material({ color: 0x5a4a8a, roughness: 0.9 }),
    brass: material({ color: 0xc9a24a, metalness: 0.8, roughness: 0.3 }),
    dark: material({ color: 0x1a1230, roughness: 0.5 }),
    terracotta: material({ color: 0xa0522d, roughness: 0.9 }),
    leaf: material({ color: 0x3f8f5a, roughness: 0.8 }),
    leafDark: material({ color: 0x2d6b43, roughness: 0.8 }),
    leafLight: material({ color: 0x5aa872, roughness: 0.8 }),
    rug: material({ map: T.rug(), roughness: 1 }),
    cork: material({ map: T.cork(), roughness: 0.9 }),
    paper: material({ color: 0xf5f0ff, roughness: 0.9 }),
    shade: material({ color: 0xf5e6c8, emissive: 0xffb36b, emissiveIntensity: 0.7, side: THREE.DoubleSide, roughness: 0.9 }),
    screen: new THREE.MeshBasicMaterial({ map: T.screen() }),
    city: new THREE.MeshBasicMaterial({ map: T.city() }),
    led: material({ color: 0x8b5cf6, emissive: 0x8b5cf6, emissiveIntensity: 1.6, roughness: 0.5 }),
    postA: material({ map: T.poster(0), roughness: 0.8 }),
    postB: material({ map: T.poster(1), roughness: 0.8 }),
    postC: material({ map: T.poster(2), roughness: 0.8 }),
    horloge: material({ map: T.clockFace(), roughness: 0.7 }),
    pc: material({ color: 0x1a1230, roughness: 0.4, metalness: 0.3 }),
    rgb: material({ color: 0x7dd3fc, emissive: 0x7dd3fc, emissiveIntensity: 1.2, roughness: 0.3 }),
    or: material({ color: 0xe8c86a, metalness: 0.85, roughness: 0.25 })
  };

  // Ajoute un mesh (dans la scene ou dans un groupe parent) avec ombres
  function mesh(geometry, mat, x, y, z, ry, parent) {
    const m = new THREE.Mesh(geometry, mat);
    m.position.set(x, y, z);
    if (ry) m.rotation.y = ry;
    m.castShadow = true;
    m.receiveShadow = true;
    (parent || scene).add(m);
    return m;
  }

  function box(w, h, d, mat, x, y, z, ry, parent) {
    return mesh(new THREE.BoxGeometry(w, h, d), mat, x, y, z, ry, parent);
  }

  function cyl(rt, rb, h, mat, x, y, z) {
    return mesh(new THREE.CylinderGeometry(rt, rb, h, 24), mat, x, y, z);
  }

  function ball(r, mat, x, y, z) {
    return mesh(new THREE.SphereGeometry(r, 16, 12), mat, x, y, z);
  }

  // Point de vue : camera en diagonale de l'objet, zoom sur lui
  function focus(x, y, z) {
    return {
      target: new THREE.Vector3(x, y, z),
      position: new THREE.Vector3(x + 7, y + 7, z + 7),
      fov: 28
    };
  }

  // Coque : dalle, sol, murs, plinthes et bandeau LED au plafond
  function buildShell() {
    box(8.4, 0.5, 8.4, M.slab, 0, -0.25, 0);
    box(8, 0.1, 8, M.floor, 0, 0.05, 0);
    box(8, 4, 0.2, M.wall, 0, 2.1, -4.1);
    box(0.2, 4, 8, M.wall, -4.1, 2.1, 0);
    box(8, 0.14, 0.05, M.woodDark, 0, 0.17, -3.98);
    box(0.05, 0.14, 8, M.woodDark, -3.98, 0.17, 0);
    box(7.4, 0.06, 0.05, M.led, 0, 3.9, -3.9);
    box(0.05, 0.06, 7.4, M.led, -3.9, 3.9, 0);
  }

  // Lit : cadre, tete de lit, matelas, couette, oreillers, plaid
  function buildLit() {
    const pieces = [
      box(3.4, 0.5, 2.4, M.woodLight, -2.2, 0.35, 0.3),
      box(0.22, 1.3, 2.5, M.fabricLav, -3.8, 0.75, 0.3),
      box(3.1, 0.3, 2.2, M.fabricPale, -2.05, 0.7, 0.3),
      box(2.4, 0.14, 2.3, M.duvet, -1.6, 0.92, 0.3),
      box(0.45, 0.17, 2.36, M.fabricPale, -0.55, 0.95, 0.3),
      box(0.5, 0.22, 0.9, M.fabricPale, -3.35, 1.05, -0.2, 0.08),
      box(0.5, 0.22, 0.9, M.fabricLav, -3.35, 1.05, 0.8, -0.08),
      box(0.42, 0.2, 0.42, M.fabricLav, -3.45, 1.03, 0.35, -0.5),
      box(0.9, 0.08, 1.9, M.fabricLav, -0.25, 1.02, 0.35)
    ];
    return pieces;
  }

  // Lampe de chevet : lumiere chaude
  function allumerChevet() {
    const lumiere = new THREE.PointLight(0xffb36b, 2.2, 6, 1);
    lumiere.position.set(-3.5, 1.5, -2.2);
    scene.add(lumiere);
    Scene.registerLamp(lumiere);
  }

  function construireLampe() {
    const pieces = [
      box(0.2, 0.03, 0.03, M.brass, -3.5, 0.62, -1.78),
      cyl(0.12, 0.16, 0.3, M.brass, -3.5, 0.95, -2.2),
      cyl(0.03, 0.03, 0.4, M.brass, -3.5, 1.3, -2.2),
      mesh(new THREE.CylinderGeometry(0.22, 0.3, 0.4, 24, 1, true),
           M.shade, -3.5, 1.65, -2.2)
    ];
    allumerChevet();
    return pieces;
  }

  // Tablette violette posee sur la table de nuit
  function construireTablette() {
    const tablette = box(0.52, 0.05, 0.34, M.dark, -3.5, 0.86, -2.4);
    const ecran = mesh(new THREE.PlaneGeometry(0.44, 0.26),
      material({ color: 0x8b5cf6, emissive: 0x6d28d9,
                 emissiveIntensity: 0.9, roughness: 0.4 }),
      -3.5, 0.9, -2.4);
    ecran.rotation.x = -Math.PI / 2;
    ecran.castShadow = false;
    return [tablette, ecran];
  }

  function buildTableNuit() {
    const table = box(0.8, 0.7, 0.8, M.woodLight, -3.5, 0.45, -2.2);
    return [table].concat(construireLampe(), construireTablette());
  }

  // Etagere murale : livres, plante, trophee et boite
  function buildEtagere() {
    const pieces = [
      box(0.3, 0.06, 2.2, M.woodLight, -3.85, 2.3, -1.5)
    ];
    const couleurs = [0x8b5cf6, 0x7dd3fc, 0xf0c674, 0xc4b5fd,
                      0xa0522d, 0xe6dcf7];
    for (let i = 0; i < 11; i++) {
      const h = 0.3 + Math.random() * 0.22;
      const z = -2.4 + i * 0.165;
      const livre = box(0.2, h, 0.12,
        material({ color: couleurs[i % couleurs.length], roughness: 0.7 }),
        -3.85, 2.33 + h / 2, z);
      pieces.push(livre);
    }
    pieces.push(
      cyl(0.08, 0.06, 0.14, M.terracotta, -3.85, 2.37, -0.9),
      ball(0.13, M.leaf, -3.85, 2.56, -0.9),
      cyl(0.09, 0.07, 0.22, M.or, -3.85, 2.44, -1.15),
      cyl(0.05, 0.07, 0.05, M.woodDark, -3.85, 2.31, -1.15),
      box(0.24, 0.16, 0.24, M.woodLight, -3.85, 2.41, 0.2)
    );
    return pieces;
  }

  // Applique laiton sur le mur de gauche
  function buildApplique() {
    box(0.1, 0.3, 0.2, M.brass, -3.95, 3.1, 0.6);
    box(0.06, 0.08, 0.1, material({ color: 0xffe9b0, emissive: 0xffb36b, emissiveIntensity: 1 }), -4.0, 3.1, 0.6);
  }

  // Affiches encadrees sur le mur du fond
  function buildAffiches() {
    const affiches = [
      { x: -3.05, y: 2.5, mat: M.postA },
      { x: 0.0, y: 2.55, mat: M.postB },
      { x: 1.05, y: 3.0, mat: M.postC }
    ];
    const pieces = [];
    affiches.forEach(function (affiche) {
      pieces.push(box(0.72, 0.96, 0.04, M.woodDark,
                      affiche.x, affiche.y, -3.95));
      const visuel = mesh(new THREE.PlaneGeometry(0.62, 0.86), affiche.mat,
                          affiche.x, affiche.y, -3.92);
      visuel.castShadow = false;
      pieces.push(visuel);
    });
    return pieces;
  }

  // Horloge murale : cadran texture et aiguilles a l'heure reelle
  function buildHorloge() {
    const face = mesh(new THREE.CircleGeometry(0.34, 32), M.horloge,
                      0.3, 3.35, -3.9);
    face.castShadow = false;
    const heure = creerAiguille(0.02, 0.15, 0.02, 0.3, 3.35, -3.89);
    const minute = creerAiguille(0.013, 0.23, 0.03, 0.3, 3.35, -3.88);
    animerHorloge(heure, minute);
    return [face];
  }

  function creerAiguille(largeur, longueur, profondeur, x, y, z) {
    const aiguille = new THREE.Group();
    aiguille.position.set(x, y, z);
    const corps = new THREE.Mesh(
      new THREE.BoxGeometry(largeur, longueur, profondeur),
      new THREE.MeshStandardMaterial({ color: 0x1a1230, roughness: 0.4 })
    );
    corps.position.y = longueur / 2;
    aiguille.add(corps);
    scene.add(aiguille);
    return aiguille;
  }

  function animerHorloge(heure, minute) {
    Scene.onFrame(function () {
      const maintenant = new Date();
      const minutes = maintenant.getMinutes();
      const heures = maintenant.getHours() % 12;
      heure.rotation.z = -(heures + minutes / 60) * (Math.PI / 6);
      minute.rotation.z = -minutes * (Math.PI / 30);
    });
  }

  function buildBureau() {
    const clavier = box(0.75, 0.03, 0.25, M.dark, 0.6, 1.115, -2.95);
    const souris = box(0.1, 0.03, 0.16, M.dark, 1.2, 1.115, -2.95);
    const pieces = [
      box(3.4, 0.1, 1.2, M.woodLight, 1.2, 1.05, -3.2),
      box(0.12, 1.0, 1.1, M.woodDark, -0.45, 0.5, -3.2),
      clavier,
      souris,
      cyl(0.09, 0.09, 0.2, material({ color: 0xc4b5fd, roughness: 0.6 }), 1.7, 1.2, -2.85),
      box(0.4, 0.02, 0.5, M.fabricLav, 1.9, 1.115, -2.75, 0.3),
      cyl(0.012, 0.012, 0.14, M.dark, 1.75, 1.11, -2.8)
    ];
    return { pieces: pieces, clavier: clavier, souris: souris };
  }

  // Ecran : pied, col, cadre, surface affichee
  function buildEcran() {
    const pieces = [
      cyl(0.22, 0.25, 0.03, M.dark, 0.6, 1.12, -3.3),
      box(0.08, 0.45, 0.06, M.dark, 0.6, 1.35, -3.4),
      box(1.6, 0.95, 0.06, M.dark, 0.6, 1.9, -3.45)
    ];
    const surface = mesh(new THREE.PlaneGeometry(1.46, 0.85), M.screen,
                         0.6, 1.9, -3.41);
    surface.castShadow = false;
    pieces.push(surface);
    return pieces;
  }

  // Tour d'ordinateur avec bande RGB
  function buildTourPC() {
    const pieces = [
      box(0.34, 0.9, 0.55, M.pc, 3.4, 0.55, -3.25),
      box(0.3, 0.12, 0.02, M.rgb, 3.4, 0.75, -2.96),
      cyl(0.012, 0.012, 0.005,
          material({ color: 0x67e8f9, emissive: 0x67e8f9, emissiveIntensity: 1 }),
          3.4, 0.52, -2.96)
    ];
    return pieces;
  }

  // Lampe de bureau a bras incline
  function buildLampeBureau() {
    const pieces = [
      cyl(0.14, 0.16, 0.04, M.dark, -0.35, 1.12, -3.0),
      box(0.03, 0.35, 0.03, M.dark, -0.35, 1.3, -3.0),
      box(0.3, 0.03, 0.03, M.dark, -0.22, 1.45, -3.0, -0.35),
      box(0.16, 0.05, 0.12, M.dark, -0.1, 1.4, -2.9, -0.35)
    ];
    const ampoule = new THREE.Mesh(
      new THREE.PlaneGeometry(0.13, 0.1),
      material({ color: 0xfff0d8, emissive: 0xffd9a0,
                 emissiveIntensity: 1.4, side: THREE.DoubleSide })
    );
    ampoule.position.set(-0.08, 1.36, -2.88);
    ampoule.rotation.x = -1.05;
    ampoule.castShadow = false;
    scene.add(ampoule);
    pieces.push(ampoule);
    const lumiere = new THREE.PointLight(0xffd9a0, 1.4, 4, 1);
    lumiere.position.set(-0.05, 1.35, -2.85);
    scene.add(lumiere);
    Scene.registerLamp(lumiere);
    return pieces;
  }

  // Chaise : assise, dossier, accoudoirs et roulettes
  function buildChaise() {
    const pieces = [
      box(0.72, 0.1, 0.72, M.fabricPale, 1.2, 0.68, -1.8),
      box(0.72, 0.85, 0.1, M.fabricPale, 1.2, 1.12, -2.14, -0.07),
      cyl(0.05, 0.05, 0.55, M.dark, 1.2, 0.36, -1.8),
      cyl(0.32, 0.34, 0.05, M.dark, 1.2, 0.06, -1.8),
      box(0.07, 0.05, 0.52, M.fabricPale, 0.82, 0.95, -1.8),
      box(0.07, 0.05, 0.52, M.fabricPale, 1.58, 0.95, -1.8)
    ];
    return pieces;
  }

  // Caisson a tiroirs : chaque tiroir est un groupe qui peut glisser
  function buildDrawers() {
    const body = box(1.0, 1.0, 1.1, M.woodLight, 2.4, 0.5, -3.2);
    const drawerGroups = [];
    const fronts = [];

    for (let k = 0; k < 3; k++) {
      const y = 0.18 + k * 0.32;
      const group = new THREE.Group();
      group.position.set(2.4, y + 0.02, -2.63);
      scene.add(group);

      const front = box(0.92, 0.26, 0.02, M.woodDark, 0, 0, 0, 0, group);
      const handle = box(0.2, 0.03, 0.03, M.brass, 0, 0.08, 0.02, 0, group);
      box(0.86, 0.22, 0.9, M.woodDark, 0, 0, -0.45, 0, group);

      drawerGroups.push(group);
      fronts.push(front, handle);
    }

    return { body: body, fronts: fronts, groups: drawerGroups };
  }

  // Tableau en liege avec cartes epinglees
  function buildTableauLiege() {
    return [
      box(1.6, 1.1, 0.06, M.cork, -1.6, 2.4, -3.93),
      box(0.3, 0.4, 0.01, M.paper, -1.9, 2.5, -3.87, 0.05),
      box(0.3, 0.4, 0.01, material({ color: 0xf0c674, roughness: 0.9 }), -1.3, 2.7, -3.87, -0.08),
      box(0.3, 0.4, 0.01, material({ color: 0x7dd3fc, roughness: 0.9 }), -1.3, 2.2, -3.87, 0.04)
    ];
  }

  // Fenetre sur la ville de nuit, avec rideaux
  function buildFenetre() {
    const z = -3.985;
    const pieces = [
      box(1.9, 0.15, 0.03, M.dark, 2.6, 3.075, z),
      box(1.9, 0.15, 0.03, M.dark, 2.6, 1.725, z),
      box(0.15, 1.2, 0.03, M.dark, 2.6 - 0.875, 2.4, z),
      box(0.15, 1.2, 0.03, M.dark, 2.6 + 0.875, 2.4, z),
      box(0.03, 1.2, 0.03, M.dark, 2.6, 2.4, -3.975),
      box(1.6, 0.03, 0.03, M.dark, 2.6, 2.4, -3.975),
      box(0.34, 1.35, 0.06, M.rideau, 1.55, 2.5, -3.86),
      box(0.34, 1.35, 0.06, M.rideau, 3.65, 2.5, -3.86)
    ];
    const vitre = mesh(new THREE.PlaneGeometry(1.6, 1.2), M.city,
                       2.6, 2.4, -3.99);
    vitre.castShadow = false;
    pieces.push(vitre);
    return pieces;
  }

  // Grand plant au sol (decor)
  function buildPlante() {
    const pieces = [cyl(0.28, 0.2, 0.5, M.terracotta, 3.5, 0.25, -2.7)];
    [
      [0, 0.85, 0, 0.45, M.leaf],
      [0.3, 0.7, 0.1, 0.3, M.leafDark],
      [-0.3, 0.75, -0.1, 0.32, M.leafLight],
      [0.1, 1.12, -0.2, 0.3, M.leafLight],
      [-0.15, 1.15, 0.15, 0.28, M.leaf]
    ].forEach(function (l) {
      pieces.push(ball(l[3], l[4], 3.5 + l[0], l[1], -2.7 + l[2]));
    });
    return pieces;
  }

  function buildTapis() {
    box(3.4, 0.03, 2.4, M.rug, -0.2, 0.115, 0.5);
  }

  function buildHotspots() {
    buildShell();
    buildTapis();
    buildEtagere();
    buildApplique();
    buildAffiches();
    buildHorloge();
    const plante = buildPlante();

    const lit = buildLit();
    const tableNuit = buildTableNuit();
    const bureauObj = buildBureau();
    const bureau = bureauObj.pieces;
    const ecran = buildEcran();
    const tour = buildTourPC();
    const lampeBureau = buildLampeBureau();
    const chaise = buildChaise();
    const drawers = buildDrawers();
    const liege = buildTableauLiege();
    const fenetre = buildFenetre();

    const zoneBureau = bureau.concat(tour, lampeBureau, chaise);

    const hotspots = [
      { id: 'bureau', label: 'Booster de projets', meshes: zoneBureau, view: focus(1.2, 1.0, -3.0) },
      { id: 'ecran', label: 'Bilan récent', meshes: ecran, view: focus(0.6, 1.9, -3.4) },
      { id: 'tiroir', label: 'Passeport', meshes: [drawers.body].concat(drawers.fronts), view: focus(2.4, 0.6, -3.0) },
      { id: 'liege', label: 'Tableau de collection', meshes: liege, view: focus(-1.6, 2.4, -3.9) },
      { id: 'apropos', label: 'Lit : à propos', meshes: lit, view: focus(-2.1, 0.8, 0.3) },
      { id: 'tanaverse', label: 'Tanaverse', meshes: tableNuit, view: focus(-3.5, 1.0, -2.2) },
      { id: 'contact', label: 'Fenêtre : contact', meshes: fenetre, view: focus(2.6, 2.4, -3.9) }
    ];

    return {
      hotspots: hotspots,
      drawers: drawers.groups,
      parties: {
        lit: lit,
        chaise: chaise,
        clavier: [bureauObj.clavier],
        souris: [bureauObj.souris],
        plante: plante
      }
    };
  }

  // Modeles GLB telecharges dans models/, avec leur remplacant
  const REMPLACEMENTS = [
    { id: 'lit', fichier: 'lit.glb', largeur: 3.5, x: -2.2, z: 0.3, sol: 0, ry: 0, aligneX: true, hotspot: 'apropos' },
    { id: 'chaise', fichier: 'chaise.glb', largeur: 0.85, x: 1.2, z: -1.85, sol: 0, ry: Math.PI, aligneX: true, hotspot: 'bureau' },
    { id: 'clavier', fichier: 'clavier.glb', largeur: 0.72, x: 0.6, z: -2.95, sol: 1.1, ry: 0, aligneX: false, hotspot: 'bureau' },
    { id: 'souris', fichier: 'souris.glb', largeur: 0.12, x: 1.25, z: -2.95, sol: 1.1, ry: 0, aligneX: false, hotspot: 'bureau' },
    { id: 'plante1', fichier: 'plante1.glb', largeur: 0.55, x: 3.5, z: -2.7, sol: 0, ry: 0, aligneX: false, hotspot: null },
    { id: 'plante2', fichier: 'plante2.glb', largeur: 0.9, x: -3.6, z: 2.9, sol: 0, ry: 0, aligneX: false, hotspot: null },
    { id: 'lampadaire', fichier: 'lampadaire.glb', largeur: 0.7, x: -3.3, z: 3.1, sol: 0, ry: 0, aligneX: false, hotspot: null },
    { id: 'carton', fichier: 'carton.glb', largeur: 0.75, x: 3.6, z: -0.9, sol: 0, ry: 0.6, aligneX: false, hotspot: null },
    { id: 'peluche', fichier: 'peluche.glb', largeur: 0.5, x: -0.9, z: 0.6, sol: 1.0, ry: -0.4, aligneX: false, hotspot: null }
  ];

  // Place un modele a l'echelle, au sol, a la position et a la rotation demandees
  function installerModele(sceneModele, config) {
    const boite = new THREE.Box3().setFromObject(sceneModele);
    const taille = new THREE.Vector3();
    boite.getSize(taille);
    if (config.aligneX && taille.z > taille.x) {
      sceneModele.rotation.y += Math.PI / 2;
    }
    const grande = Math.max(taille.x, taille.z);
    sceneModele.scale.setScalar(config.largeur / grande);
    sceneModele.rotation.y += config.ry || 0;
    const apres = new THREE.Box3().setFromObject(sceneModele);
    const centre = new THREE.Vector3();
    apres.getCenter(centre);
    sceneModele.position.set(
      config.x - centre.x,
      config.sol - apres.min.y,
      config.z - centre.z
    );
    const meshes = [];
    sceneModele.traverse(function (m) {
      if (!m.isMesh) {
        return;
      }
      m.castShadow = true;
      m.receiveShadow = true;
      meshes.push(m);
    });
    scene.add(sceneModele);
    return meshes;
  }

  function retirerDeLaScene(parties) {
    parties.forEach(function (partie) {
      scene.remove(partie);
    });
  }

  // Remplace un meuble procedural par son modele, si le modele est arrive
  function remplacer(construction, modeles, config) {
    const sceneModele = modeles[config.id];
    const parties = construction.parties[config.id];
    if (!parties) {
      if (sceneModele) {
        installerModele(sceneModele, config);
      }
      return;
    }
    if (!sceneModele) {
      return;
    }
    const meshes = installerModele(sceneModele, config);
    retirerDeLaScene(parties);
    if (!config.hotspot) {
      return;
    }
    const spot = construction.hotspots.find(function (h) {
      return h.id === config.hotspot;
    });
    spot.meshes = spot.meshes
      .filter(function (m) { return parties.indexOf(m) === -1; })
      .concat(meshes);
  }

  // Construit la piece, charge les modeles, puis previent l'appelant
  function build(termine) {
    const construction = buildHotspots();
    Loader.chargerTous(REMPLACEMENTS).then(function (modeles) {
      const recus = {};
      modeles.forEach(function (m) { recus[m.id] = m.scene; });
      REMPLACEMENTS.forEach(function (config) {
        remplacer(construction, recus, config);
      });
      termine(construction);
    });
  }

  return {
    build: build
  };
})();
