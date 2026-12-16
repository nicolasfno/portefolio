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

function chargerModule(relatif, nomGlobal) {
  const contexte = { window: {}, document: {}, console: console };
  const code = lireFichier(relatif) + '\n;globalThis.__module = ' + nomGlobal + ';';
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

  const cases = chargerModule('js/classic-cases.js', 'ClassicCases');
  assert.equal(cases.projetSuivant([projetA, projetB, projetC], 'a'), projetB);
  assert.equal(cases.projetSuivant([projetA, projetB, projetC], 'c'), projetA);
  assert.equal(cases.projetSuivant([projetA, projetB], 'inconnu'), projetA);

  const carnet = chargerModule('js/classic-carnet.js', 'ClassicCarnet');
  const notes = [
    { id: 'a', connexions: ['b', 'inconnu'] },
    { id: 'b', connexions: ['a', 'c'] },
    { id: 'c', connexions: ['b', 'c'] }
  ];
  const aretes = JSON.parse(JSON.stringify(carnet.construireAretes(notes)));
  assert.deepEqual(aretes, [['a', 'b'], ['b', 'c']]);
});
