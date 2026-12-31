import Lenis from 'lenis';

let lenis: Lenis | null = null;

/**
 * Eases mouse-wheel scrolling. Touch scrolling stays native, and visitors who prefer
 * reduced motion keep normal scrolling. Returns a cleanup function.
 */
export function startSmoothScroll(): () => void {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const update = () => {
    lenis?.destroy();
    lenis = reduceMotion.matches ? null : new Lenis({ autoRaf: true, lerp: 0.12 });
  };

  update();
  reduceMotion.addEventListener('change', update);
  return () => {
    reduceMotion.removeEventListener('change', update);
    lenis?.destroy();
    lenis = null;
  };
}

export function scrollToPosition(top: number, { instant = false } = {}) {
  if (!lenis) {
    window.scrollTo({ top, behavior: instant ? 'instant' : 'auto' });
    return;
  }
  // The page height may have just changed with the route, so measure it again first.
  lenis.resize();
  lenis.scrollTo(top, instant ? { immediate: true, force: true } : { duration: 1.1 });
}

/** Stops the page scrolling behind an open dialog. */
export function setScrollLocked(locked: boolean) {
  if (locked) lenis?.stop();
  else lenis?.start();
}
