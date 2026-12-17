const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const racine = path.resolve(__dirname, '..');

function lireFichier(relatif) {
  return fs.readFileSync(path.join(racine, relatif), 'utf8');
}

function chargerProfil() {
  const contexte = {};
  vm.runInNewContext(lireFichier('js/profile.js') + '\n;globalThis.__profil = Profile;', contexte);
  return contexte.__profil;
}

function chargerModule(relatif, nomGlobal, dependances) {
  const contexte = { window: {}, document: {}, console: console };
  let code = '';
  (dependances || []).forEach(function (dependance) {
    code += lireFichier(dependance) + '\n';
  });
  code += lireFichier(relatif) + '\n;globalThis.__module = ' + nomGlobal + ';';
  vm.runInNewContext(code, contexte);
  return contexte.__module;
}

test('chaque projet expose une etude de cas complete et unique', function () {
  const profil = chargerProfil();
  const slugs = new Set();

  assert.equal(profil.projects.length, 4);

  profil.projects.forEach(function (projet) {
    assert.match(projet.slug, /^[a-z0-9-]+$/);
    assert.equal(slugs.has(projet.slug), false, 'slug en double : ' + projet.slug);
    slugs.add(projet.slug);

    const etude = projet.etude;
    assert.ok(etude, 'etude manquante pour ' + projet.titre);
    assert.ok(etude.type.length > 5);
    assert.match(etude.annee, /^\d{4}$/);
    assert.ok(etude.contexte.length > 60);
    assert.ok(etude.role.length > 60);
    assert.ok(etude.schema.legende.length > 3);
    assert.ok(Array.isArray(etude.schema.etapes));
    assert.ok(etude.schema.etapes.length >= 3);
    assert.ok(Array.isArray(etude.points));
    assert.ok(etude.points.length >= 2);
    etude.points.forEach(function (point) {
      assert.ok(point.titre.length > 3);
      assert.ok(point.texte.length > 40);
    });
    assert.ok(Array.isArray(etude.stack));
    assert.ok(etude.stack.length >= 2);
    verifierOnglets(projet);
  });
});

function verifierOnglets(projet) {
  const onglets = projet.etude.onglets;
  assert.ok(Array.isArray(onglets), 'onglets manquants pour ' + projet.titre);
  assert.ok(onglets.length >= 2, 'au moins deux onglets de code pour ' + projet.titre);
  const ids = new Set();
  const langages = new Set(['html', 'css', 'js', 'python']);
  onglets.forEach(function (onglet) {
    assert.match(onglet.id, /^[a-z0-9-]+$/);
    assert.equal(ids.has(onglet.id), false);
    ids.add(onglet.id);
    assert.ok(onglet.label.length > 1);
    assert.ok(langages.has(onglet.langage));
    assert.ok(onglet.fichier.length > 4);
    assert.ok(onglet.legende.length > 20);
    assert.ok(onglet.code.split('\n').length >= 8);
  });
}

test('chaque projet fournit un apercu visuel avec un fichier existant', function () {
  const profil = chargerProfil();
  profil.projects.forEach(function (projet) {
    const apercu = projet.etude.apercu;
    assert.ok(apercu, 'apercu manquant pour ' + projet.titre);
    assert.match(apercu.src, /^assets\/classic\/apercus\/[a-z0-9-]+\.(jpg|png)$/);
    assert.ok(fs.existsSync(path.join(racine, apercu.src)), 'fichier introuvable : ' + apercu.src);
    assert.ok(apercu.alt.length > 30);
    assert.ok(apercu.legende.length > 5);
    assert.ok(apercu.source.length > 5);
  });
});

test('chaque projet propose des onglets de code adaptes a sa stack', function () {
  const profil = chargerProfil();
  const attendus = {
    tanasync: ['html', 'css', 'python'],
    tanatrip: ['html', 'css', 'js'],
    'jeu-python': ['python'],
    'jeux-bdd': ['python']
  };
  profil.projects.forEach(function (projet) {
    const langages = projet.etude.onglets.map(function (onglet) {
      return onglet.langage;
    });
    attendus[projet.slug].forEach(function (langage) {
      assert.ok(langages.includes(langage), projet.slug + ' doit avoir un onglet ' + langage);
    });
  });
});

test('le portfolio classique expose une selection de dessins pour le mini mur', function () {
  const profil = chargerProfil();
  const ids = new Set(profil.drawings.map(function (dessin) { return dessin.id; }));
  assert.ok(Array.isArray(profil.miniWall));
  assert.ok(profil.miniWall.length >= 3 && profil.miniWall.length <= 6);
  const vus = new Set();
  profil.miniWall.forEach(function (id) {
    assert.ok(ids.has(id), 'dessin du mini mur inconnu : ' + id);
    assert.equal(vus.has(id), false, 'doublon dans le mini mur : ' + id);
    vus.add(id);
  });
});

test('la page portfolio dessins existe avec son mur et sa visionneuse', function () {
  const page = lireFichier('dessins.html');
  assert.match(page, /id="dessins-mur"/);
  assert.match(page, /id="drawing-lightbox"/);
  assert.match(page, /js\/dessins-page\.js/);
  assert.match(page, /css\/dessins\.css/);
  assert.ok(fs.existsSync(path.join(racine, 'js/dessins-page.js')));
  assert.ok(fs.existsSync(path.join(racine, 'css/dessins.css')));
});

test('le rendu Blender v5 est publie sur le portfolio classique', function () {
  assert.ok(fs.existsSync(path.join(racine, 'assets/loft/blender-loft-v5.jpg')));
  const page = lireFichier('classic.html');
  assert.ok(page.includes('assets/loft/blender-loft-v5.jpg'));
  assert.equal(page.includes('blender-loft-v4.jpg'), false);
  assert.ok(lireFichier('blender/README.md').includes('v5'));
});

test('le vrai email est partage et LinkedIn reste en attente sur les deux portfolios', function () {
  const profil = chargerProfil();
  const email = profil.links.find(function (lien) {
    return lien.url.indexOf('mailto:') === 0;
  });
  assert.equal(email.url, 'mailto:nicolas.fino20@gmail.com');
  assert.equal(email.label, 'nicolas.fino20@gmail.com');
  const linkedin = profil.links.find(function (lien) {
    return lien.label === 'LinkedIn';
  });
  assert.ok(linkedin, 'LinkedIn doit rester present');
  assert.equal(linkedin.url, '#');
  const loft = lireFichier('loft/src/data/content.js');
  assert.ok(loft.includes('nicolas.fino20@gmail.com'));
  assert.equal(loft.includes('nicolas@exemple.com'), false);
  assert.ok(loft.includes("label: 'LinkedIn', url: '#'"));
  const fichiers = ['classic.html', 'dessins.html', 'js/profile.js', 'loft/src/data/content.js'];
  fichiers.forEach(function (fichier) {
    assert.equal(lireFichier(fichier).includes('nicolas@exemple.com'), false, fichier);
  });
});

test('les anciens fichiers inutilises de la chambre classique sont retires', function () {
  const obsoletes = [
    'room-classic.html',
    'room.html',
    'models',
    'css/style.css',
    'css/effects.css',
    'js/room.js',
    'js/room-content.js',
    'js/scene.js',
    'js/booster.js',
    'js/app.js',
    'js/loader.js',
    'js/panels.js',
    'js/drawers.js',
    'js/interactions.js',
    'js/textures.js',
    'js/camera-controller.js',
    'assets/loft/blender-loft-v3.jpg',
    'assets/loft/blender-loft-v4.jpg',
    'assets/loft/blender-loft-v4-small.jpg',
    'blender/apercu-small.jpg',
    'assets/loft/blender-loft-v2.jpg',
    'assets/loft/blender-loft-v1.jpg'
  ];
  obsoletes.forEach(function (chemin) {
    assert.equal(fs.existsSync(path.join(racine, chemin)), false, 'toujours present : ' + chemin);
  });
});

test('le carnet forme un graphe de notes coherent et connecte', function () {
  const profil = chargerProfil();
  const carnet = profil.carnet;
  assert.ok(carnet, 'carnet manquant');
  assert.ok(carnet.notes.length >= 12);

  const ids = new Set();
  const familles = new Set(Object.keys(carnet.familles));
  carnet.notes.forEach(function (note) {
    assert.match(note.id, /^[a-z0-9-]+$/);
    assert.equal(ids.has(note.id), false, 'id en double : ' + note.id);
    ids.add(note.id);
    assert.ok(familles.has(note.famille), 'famille inconnue : ' + note.famille);
    assert.ok(note.label.length > 1);
    assert.ok(note.titre.length > 1);
    assert.ok(note.sousTitre.length > 3);
    assert.ok(note.date.length > 2);
    assert.ok(note.chapeau.length > 50);
    assert.ok(Array.isArray(note.corps) && note.corps.length >= 1);
    assert.ok(note.x >= 0.08 && note.x <= 0.92);
    assert.ok(note.y >= 0.08 && note.y <= 0.92);
    assert.ok(Array.isArray(note.connexions));
  });

  assert.ok(ids.has(carnet.selectionDefaut));

  const visites = new Set();
  const aVoir = [carnet.selectionDefaut];
  while (aVoir.length) {
    const courant = aVoir.pop();
    if (visites.has(courant)) {
      continue;
    }
    visites.add(courant);
    const note = carnet.notes.find(function (n) { return n.id === courant; });
    note.connexions.forEach(function (voisin) {
      assert.ok(ids.has(voisin), 'connexion inconnue : ' + voisin);
      assert.notEqual(voisin, courant);
      const autre = carnet.notes.find(function (n) { return n.id === voisin; });
      assert.ok(autre.connexions.includes(courant), 'connexion non reciproque : ' + courant + ' / ' + voisin);
      aVoir.push(voisin);
    });
  }
  assert.equal(visites.size, ids.size, 'le graphe doit etre entierement connecte');

  profil.projects.forEach(function (projet) {
    const note = carnet.notes.find(function (n) { return n.id === projet.slug; });
    assert.ok(note, 'note projet manquante : ' + projet.slug);
    assert.equal(note.famille, 'projet');
    const liensCas = (note.ressources || []).filter(function (r) {
      return r.case === projet.slug;
    });
    assert.equal(liensCas.length, 1);
  });
});

test('les utilitaires des fiches et du graphe sont purs et fiables', function () {
  const projetA = { slug: 'a', titre: 'A' };
  const projetB = { slug: 'b', titre: 'B' };
  const projetC = { slug: 'c', titre: 'C' };

  assert.ok(fs.existsSync(path.join(racine, 'js/classic-cases.js')));
  assert.ok(fs.existsSync(path.join(racine, 'js/classic-carnet.js')));

  const cases = chargerModule('js/classic-cases.js', 'ClassicCases', [
    'js/dom-helpers.js', 'js/code-highlight.js', 'js/case-route.js', 'js/case-rendu.js'
  ]);
  assert.equal(cases.projetSuivant([projetA, projetB, projetC], 'a'), projetB);
  assert.equal(cases.projetSuivant([projetA, projetB, projetC], 'c'), projetA);
  assert.equal(cases.projetSuivant([projetA, projetB], 'inconnu'), projetA);

  assert.equal(cases.nettoyerCode('\n    <a href="#">\n      Lien\n    </a>\n  '), '<a href="#">\n  Lien\n</a>');

  const tokensPython = JSON.parse(JSON.stringify(
    cases.decouperCode('def f():\n    return "ok"  # fin', 'python')
  ));
  const typesPython = {};
  tokensPython.forEach(function (token) {
    typesPython[token.texte] = token.type;
  });
  assert.equal(typesPython['def'], 'keyword');
  assert.equal(typesPython['return'], 'keyword');
  assert.equal(typesPython['"ok"'], 'string');
  assert.equal(typesPython['# fin'], 'comment');

  const tokensHtml = JSON.parse(JSON.stringify(cases.decouperCode('<a href="#x">Lien</a>', 'html')));
  const typesHtml = {};
  tokensHtml.forEach(function (token) {
    typesHtml[token.texte] = token.type;
  });
  assert.equal(typesHtml['<a'], 'tag');
  assert.equal(typesHtml['href'], 'attr');
  assert.equal(typesHtml['"#x"'], 'string');

  const tokensCss = JSON.parse(JSON.stringify(
    cases.decouperCode('a { color: #fff; background: var(--paper); }', 'css')
  ));
  const typesCss = {};
  tokensCss.forEach(function (token) {
    typesCss[token.texte] = token.type;
  });
  assert.equal(typesCss['color'], 'property');
  assert.equal(typesCss['#fff'], 'color');
  assert.equal(typesCss['--paper'], 'variable');

  const tokensJs = JSON.parse(JSON.stringify(
    cases.decouperCode('const x = "ok"; // fin', 'js')
  ));
  const typesJs = {};
  tokensJs.forEach(function (token) {
    typesJs[token.texte] = token.type;
  });
  assert.equal(typesJs['const'], 'keyword');
  assert.equal(typesJs['"ok"'], 'string');
  assert.equal(typesJs['// fin'], 'comment');

  const carnet = chargerModule('js/classic-carnet.js', 'ClassicCarnet', [
    'js/dom-helpers.js', 'js/carnet-graphe.js', 'js/carnet-rendu.js'
  ]);
  const notes = [
    { id: 'a', connexions: ['b', 'inconnu'] },
    { id: 'b', connexions: ['a', 'c'] },
    { id: 'c', connexions: ['b', 'c'] }
  ];
  const aretes = JSON.parse(JSON.stringify(carnet.construireAretes(notes)));
  assert.deepEqual(aretes, [['a', 'b'], ['b', 'c']]);
});
