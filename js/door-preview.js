/*
 * door-preview.js : la porte de l'accueil.
 * - survol : poster entrouvert (CSS)
 * - clic : lecture de la video (poignee qui descend, porte qui s'ouvre, camera qui approche le seuil)
 * - fondu au passage de la porte, puis message + bouton Entrer (aucune navigation automatique)
 * - reduced motion / erreur video : poster ouvert + message, sans video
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
  const FADE_MS = 600;
  const FADE_LEAD = 1.45; // le fondu demarre ~1,45 s avant la fin de la video, des l'approche du seuil

  let playing = false;
  let finished = false;
  let fadeTimer = null;

  trigger.setAttribute('aria-expanded', 'false');

  function clearFadeTimer() {
    if (fadeTimer) {
      clearTimeout(fadeTimer);
      fadeTimer = null;
    }
  }

  function setWelcome(visible) {
    welcome.setAttribute('aria-hidden', visible ? 'false' : 'true');
    preview.classList.toggle('is-finished', visible);
  }

  function goToRoom() {
    clearFadeTimer();
    preview.classList.add('is-entering');
    fadeTimer = setTimeout(function () {
      window.location.href = enter.getAttribute('href') || 'room/index.html';
    }, FADE_MS);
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

  function finishVideo() {
    playing = false;
    finished = true;
    preview.classList.remove('is-playing');
    preview.classList.remove('is-open-still');
    half.classList.add('is-engaged');
    trigger.disabled = true;
    trigger.setAttribute('aria-expanded', 'true');
    setWelcome(true);
    enter.focus({ preventScroll: true });
  }

  function maybeEnterAtThreshold() {
    if (!playing || finished) {
      return;
    }
    const duration = video.duration;
    if (!isFinite(duration)) {
      return;
    }
    if (duration - video.currentTime <= FADE_LEAD) {
      preview.classList.add('is-entering');
      finishVideo();
    }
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
    clearFadeTimer();
    playing = false;
    finished = false;
    preview.classList.remove('is-playing', 'is-finished', 'is-open-still', 'is-entering');
    half.classList.remove('is-engaged');
    trigger.disabled = false;
    trigger.setAttribute('aria-expanded', 'false');
    setWelcome(false);

    video.pause();
    try {
      video.currentTime = 0;
    } catch (error) {
      /* video pas encore chargee */
    }

    trigger.focus({ preventScroll: true });
  }

  trigger.addEventListener('click', playDoor);

  video.addEventListener('playing', function () {
    preview.classList.add('is-playing');
  });

  video.addEventListener('timeupdate', maybeEnterAtThreshold);

  video.addEventListener('ended', function () {
    if (!finished) {
      finishVideo();
    }
    preview.classList.add('is-entering');
  });

  video.addEventListener('error', function () {
    if (playing) {
      finishStatic();
    }
  });

  enter.addEventListener('click', function (event) {
    event.preventDefault();
    goToRoom();
  });

  close.addEventListener('click', resetDoor);

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && (playing || finished || preview.classList.contains('is-entering'))) {
      resetDoor();
    }
  });
})();
