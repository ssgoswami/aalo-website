(() => {
  const box = document.getElementById('aalo-intro');
  if (!box || typeof box.showModal !== 'function') return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData) return;
  if (location.hash) return;
  try {
    if (sessionStorage.getItem('aalo-logo-intro-v3')) return;
    sessionStorage.setItem('aalo-logo-intro-v3', 'seen');
  } catch { return; }
  const vid = box.querySelector('video');
  const skip = box.querySelector('[data-intro-skip]');
  let finished = false, startTimeout, maxTimeout;
  function dismiss(fade = false) {
    if (finished) return;
    finished = true;
    clearTimeout(startTimeout);
    clearTimeout(maxTimeout);
    vid.pause();
    const close = () => {
      if (box.open) box.close();
      vid.removeAttribute('src');
      vid.load();
    };
    if (fade && box.open) {
      box.classList.add('intro-fade');
      setTimeout(close, 350);
    } else close();
  }
  skip.addEventListener('click', () => dismiss());
  box.addEventListener('cancel', (event) => {
    event.preventDefault(); dismiss();
  });
  box.addEventListener('close', () => dismiss());
  vid.addEventListener('ended', () => dismiss(true));
  vid.addEventListener('error', () => dismiss());
  vid.addEventListener('playing', () => {
    clearTimeout(startTimeout);
    clearTimeout(maxTimeout);
    maxTimeout = setTimeout(() => dismiss(), 13000);
  }, { once: true });
  vid.muted = false;
  vid.volume = 1;
  try { box.showModal(); } catch { return; }
  vid.src = 'AALO_Logo_Reveal.mp4';
  startTimeout = setTimeout(() => dismiss(), 5000);
  // Attempt audible autoplay first. Never block the animation behind a play
  // button: if the visitor's browser prohibits audible autoplay, play muted.
  async function autoplay() {
    try {
      await vid.play();
    } catch (error) {
      if (finished) return;
      if (error.name !== 'NotAllowedError') { dismiss(); return; }
      vid.muted = true;
      vid.defaultMuted = true;
      try { await vid.play(); } catch { dismiss(); }
    }
  }
  autoplay();
})();
