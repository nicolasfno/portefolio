/*
 * drawers.js : responsabilite unique = faire glisser les tiroirs du caisson.
 * Un seul tiroir peut etre ouvert a la fois ; setOpen(null) les referme tous.
 */
const Drawers = (function () {
  const OPEN_DISTANCE = 0.5; // distance de sortie vers la camera (unites de scene)
  const SPEED = 5;           // vitesse d'ouverture

  let items = [];
  let openIndex = null;

  function init(groups) {
    items = groups.map(function (group, index) {
      return { group: group, index: index, home: group.position.z, amount: 0 };
    });
  }

  function setOpen(index) {
    openIndex = index;
  }

  Scene.onFrame(function (dt) {
    items.forEach(function (item) {
      const target = item.index === openIndex ? 1 : 0;
      item.amount += (target - item.amount) * Math.min(dt * SPEED, 1);
      item.group.position.z = item.home + OPEN_DISTANCE * item.amount;
    });
  });

  return { init: init, setOpen: setOpen };
})();
