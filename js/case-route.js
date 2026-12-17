/*
 * case-route.js : fonctions pures pour le hash partageable des fiches projets.
 */
const CaseRoute = (function () {
  function estHashProjet(hash) {
    return /^#projet-[a-z0-9-]+$/.test(hash || '');
  }

  function slugDepuisHash(hash) {
    return estHashProjet(hash) ? hash.slice('#projet-'.length) : null;
  }

  function hashSansProjet(hash) {
    return estHashProjet(hash) ? '' : (hash || '');
  }

  function adresseAvecHash(pathname, search, hash) {
    return pathname + search + hash;
  }

  return { estHashProjet, slugDepuisHash, hashSansProjet, adresseAvecHash };
})();
