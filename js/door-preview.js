/*
 * door-preview.js : la porte de l'accueil.
 * - survol : poster entrouvert (CSS)
 * - clic : lecture de la video (poignee qui descend puis porte qui s'ouvre)
 * - fin : message de bienvenue + bouton Entrer
 * - reduced motion / erreur video : poster ouvert + message, sans animation
 */
(function () {
  const half = document.querySelector('[data-door-preview]');
  if (!half) {
    return;
  }

  const preview = document.getElementById('door-preview');
  const trigger = document.getElementById('door-trigger');
  const video = document.getElementById('door-video');
  const welcome = document.getElementById('door-welcome');
  const enter = document.getElementById('door-enter');
  const close = document.getElementById('door-close');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let playing = false;
  let finished = false;

  function setWelcome(visible) {
    welcome.setAttribute('aria-hidden', visible ? 'false' : 'true');
    preview.classList.toggle('is-finished', visible);
  }

  function finishStatic() {
    playing = false;
    finished = true;
    preview.classList.remove('is-playing');
    preview.classList.add('is-open-still');
    half.classList.add('is-engaged');
    trigger.disabled = true;
    trigger.setAttribute('aria-expanded', 'true');
    setWelcome(true);
    enter.focus({ preventScroll: true });
  }

  function playDoor() {
    if (playing || finished) {
      return;
    }

    if (reduceMotion) {
      finishStatic();
      return;
    }

    playing = true;
    half.classList.add('is-engaged');
    trigger.setAttribute('aria-expanded', 'true');
    preview.classList.add('is-playing');

    const result = video.play();
    if (result && typeof result.catch === 'function') {
      result.catch(finishStatic);
    }
  }

  function resetDoor() {
    playing = false;
    finished = false;
    preview.classList.remove('is-playing', 'is-finished', 'is-open-still');
    half.classList.remove('is-engaged');
    trigger.disabled = false;
    trigger.setAttribute('aria-expanded', 'false');
    setWelcome(false);

    video.pause();
    video.currentTime = 0;

    trigger.focus({ preventScroll: true });
  }

  trigger.addEventListener('click', playDoor);

  video.addEventListener('playing', function () {
    preview.classList.add('is-playing');
  });

  video.addEventListener('ended', function () {
    playing = false;
    finished = true;
    preview.classList.remove('is-playing');
    half.classList.add('is-engaged');
    trigger.disabled = true;
    trigger.setAttribute('aria-expanded', 'true');
    setWelcome(true);
    enter.focus({ preventScroll: true });
  });

  video.addEventListener('error', finishStatic);

  close.addEventListener('click', resetDoor);

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && (playing || finished)) {
      resetDoor();
    }
  });
})();
