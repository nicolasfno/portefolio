/*
 * door-preview.js : la porte de l'accueil.
 * - survol : poster entrouvert (CSS)
 * - clic : lecture de la video (poignee qui descend, porte qui s'ouvre, camera qui entre)
 * - fin : message de bienvenue puis fondu et ouverture de room.html
 * - reduced motion / erreur video : poster ouvert + message, puis entree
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
  const ENTER_DELAY = 1400;
  const FADE_MS = 600;
  const FADE_LEAD = 0.58; // la video commence a s'effacer juste avant de franchir le seuil

  let playing = false;
  let finished = false;
  let enterTimer = null;
  let fadeTimer = null;

  trigger.setAttribute('aria-expanded', 'false');

  function clearEnterTimers() {
    if (enterTimer) {
      clearTimeout(enterTimer);
      enterTimer = null;
    }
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
    clearEnterTimers();
    preview.classList.add('is-entering');
    fadeTimer = setTimeout(function () {
      window.location.href = enter.getAttribute('href') || 'room.html';
    }, FADE_MS);
  }

  function scheduleEnter() {
    clearEnterTimers();
    enterTimer = setTimeout(goToRoom, ENTER_DELAY);
  }

  function finishStatic() {
    playing = false;
    finished = true;
    preview.classList.remove('is-playing');
    preview.classList.remove('is-open-still');
    preview.classList.add('is-open-still');
    half.classList.add('is-engaged');
    trigger.disabled = true;
    trigger.setAttribute('aria-expanded', 'true');
    setWelcome(true);
    enter.focus({ preventScroll: true });
    scheduleEnter();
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
    scheduleEnter();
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
    clearEnterTimers();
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
