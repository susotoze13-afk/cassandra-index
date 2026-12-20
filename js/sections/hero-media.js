// Медиа-блок hero: декоративное видео с автозапуском через JS и статичный постер
// при prefers-reduced-motion. Чистый шов heroMediaAllowed(reducedMotion) — без DOM;
// initHeroMedia(root) идемпотентна по root.dataset.heroMediaBound.

export function heroMediaAllowed(reducedMotion) {
  return reducedMotion !== true;
}

export function initHeroMedia(root) {
  if (!root || typeof document === 'undefined' || typeof window === 'undefined') return;
  if (root.dataset && root.dataset.heroMediaBound) return;
  const video = root.querySelector('[data-role="hero-video"]');
  if (!video) return;
  if (root.dataset) root.dataset.heroMediaBound = '1';

  const query = typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null;

  const apply = () => {
    const reduced = query ? query.matches === true : false;
    if (heroMediaAllowed(reduced)) {
      if (typeof video.play === 'function') {
        const started = video.play();
        if (started && typeof started.catch === 'function') started.catch(() => {});
      }
    } else if (typeof video.pause === 'function') {
      video.pause();
    }
  };

  apply();
  if (query && typeof query.addEventListener === 'function') {
    query.addEventListener('change', apply);
  }
}
