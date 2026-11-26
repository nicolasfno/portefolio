/*
 * app.js : responsabilite unique = assembler les modules.
 * La piece se construit, les modeles se chargent, puis les interactions
 * s'activent. Clic sur un objet -> camera -> tiroir (si besoin) -> panneau.
 */
(function () {
  const TOP_DRAWER = 2;           // le tiroir du haut porte le passeport
  const PANEL_DELAY_DRAWER = 900; // le temps que le tiroir sorte
  const PANEL_DELAY = 300;        // le temps que la camera s'approche

  let panelTimer = null;
  let hotspots = [];

  function ouvrirPanneau(id) {
    Panels.open(id);
    if (id === 'bureau') {
      Booster.initialiser();
    }
  }

  function fermerPanneau() {
    clearTimeout(panelTimer);
    Panels.close();
    Drawers.setOpen(null);
    CameraController.reset();
  }

  function approcherCamera(id) {
    const spot = hotspots.find(function (h) { return h.id === id; });
    CameraController.volerVers(spot.view);
  }

  function ouvrirPanneauTiroir(id) {
    Drawers.setOpen(TOP_DRAWER);
    panelTimer = setTimeout(function () {
      ouvrirPanneau(id);
    }, PANEL_DELAY_DRAWER);
  }

  function ouvrirPanneauSimple(id) {
    Drawers.setOpen(null);
    panelTimer = setTimeout(function () {
      ouvrirPanneau(id);
    }, PANEL_DELAY);
  }

  function surChoix(id) {
    approcherCamera(id);
    clearTimeout(panelTimer);
    if (id === 'tiroir') {
      ouvrirPanneauTiroir(id);
      return;
    }
    ouvrirPanneauSimple(id);
  }

  Room.build(function (construction) {
    hotspots = construction.hotspots;
    Drawers.init(construction.drawers);
    Interactions.init(construction.hotspots, surChoix);
    document.getElementById('chargement').hidden = true;
  });

  document.getElementById('panel-close')
    .addEventListener('click', fermerPanneau);
})();
