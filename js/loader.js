/*
 * loader.js : responsabilite unique = charger les modeles GLB du dossier
 * models/. Un modele introuvable renvoie null : room.js garde alors son
 * meuble de secours, ce qui laisse le site utilisable sans serveur local.
 */
const Loader = (function () {
  const DOSSIER = 'models/';

  function estDisponible() {
    return typeof THREE.GLTFLoader === 'function';
  }

  function chargerAvecChargeur(fichier) {
    return new Promise(function (resoudre) {
      const chargeur = new THREE.GLTFLoader();
      chargeur.load(DOSSIER + fichier, function (gltf) {
        resoudre(gltf.scene);
      }, null, function () {
        resoudre(null);
      });
    });
  }

  function charger(fichier) {
    if (!estDisponible()) {
      return Promise.resolve(null);
    }
    return chargerAvecChargeur(fichier);
  }

  function chargerTous(modeles) {
    return Promise.all(modeles.map(function (modele) {
      return charger(modele.fichier).then(function (scene) {
        return { id: modele.id, scene: scene };
      });
    }));
  }

  return { chargerTous: chargerTous };
})();
