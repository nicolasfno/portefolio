/*
 * panels.js : responsabilite unique = afficher et masquer le panneau
 * de contenu (le texte vient de content.js).
 */
const Panels = (function () {
  const panel = document.getElementById('panel');
  const title = document.getElementById('panel-title');
  const body = document.getElementById('panel-body');

  function open(id) {
    const item = Content[id];
    if (!item) return;
    title.textContent = item.title;
    body.innerHTML = item.html; // contenu ecrit par nous, pas par un visiteur
    panel.hidden = false;
  }

  function close() {
    panel.hidden = true;
  }

  return { open: open, close: close };
})();
