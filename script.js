(function () {
  const audio = document.getElementById('bg-music');
  const btn = document.getElementById('music-toggle');
  let started = false;

  function setState(playing) {
    btn.setAttribute('data-playing', playing ? 'true' : 'false');
  }

  function play() {
    audio.play().then(() => setState(true)).catch(() => setState(false));
  }

  function pause() {
    audio.pause();
    setState(false);
  }

  // Autoplay is blocked by browsers until the visitor interacts with the
  // page. As soon as they tap/click anywhere the first time, start the music.
  function startOnFirstInteraction() {
    if (started) return;
    started = true;
    play();
    window.removeEventListener('click', startOnFirstInteraction);
    window.removeEventListener('touchstart', startOnFirstInteraction);
    window.removeEventListener('scroll', startOnFirstInteraction);
  }

  window.addEventListener('click', startOnFirstInteraction, { passive: true });
  window.addEventListener('touchstart', startOnFirstInteraction, { passive: true });
  window.addEventListener('scroll', startOnFirstInteraction, { passive: true, once: true });

  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    started = true;
    if (audio.paused) {
      play();
    } else {
      pause();
    }
  });

  setState(false);
})();
