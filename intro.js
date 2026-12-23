(() => {
  const box = document.getElementById('aalo-intro');
  if (!box || typeof box.showModal !== 'function') return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData) return;
  if (location.hash) return;
  try {
    if (sessionStorage.getItem('aalo-logo-intro-v1')) return;
    sessionStorage.setItem('aalo-logo-intro-v1', 'seen');
  } catch { return; }
  const vid = box.querySelector('video');
  const skip = box.querySelector('[data-intro-skip]');
  const play = box.querySelector('[data-intro-play]');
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
    play.hidden = true;
    box.classList.remove('intro-awaiting-play');
    maxTimeout = setTimeout(() => dismiss(), 13000);
  }, { once: true });
  function blocked() {
    if (finished) return;
    clearTimeout(startTimeout);
    clearTimeout(maxTimeout);
    box.classList.add('intro-awaiting-play');
    play.hidden = false;
    play.focus();
    // An autoplay-blocked browser must wait for a real tap to start music.
    // The visitor may choose either the animation or the homepage.
  }
  function begin() {
    if (finished) return;
    clearTimeout(startTimeout);
    startTimeout = setTimeout(() => dismiss(), 4500);
    const promise = vid.play();
    if (promise && typeof promise.catch === 'function') promise.catch(error => {
      if (error.name === 'NotAllowedError') blocked();
      else dismiss();
    });
  }
  play.addEventListener('click', () => {
    play.hidden = true;
    begin();
  });
  vid.muted = false;
  vid.volume = 1;
  try { box.showModal(); } catch { return; }
  vid.poster = 'logo.png';
  vid.src = 'AALO_Logo_Reveal.mp4';
  begin();
})();
