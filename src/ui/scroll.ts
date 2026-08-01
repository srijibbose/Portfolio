'use client';

import Lenis from 'lenis';

let lenis: Lenis | null = null;

export function setLenis(l: Lenis | null) {
  lenis = l;
}

export function getLenis() {
  return lenis;
}

/**
 * Clicking a station travels there along the path rather than cutting — you
 * see the journey compress. Much better than a jump.
 */
export function travelTo(progress: number, duration = 2.2) {
  const l = lenis;
  const limit = l ? l.limit : document.body.scrollHeight - window.innerHeight;
  const y = progress * limit;
  if (l) l.scrollTo(y, { duration, easing: (t: number) => 1 - Math.pow(1 - t, 3) });
  else window.scrollTo({ top: y, behavior: 'smooth' });
}

export function nudge(delta: number) {
  const l = lenis;
  if (l) l.scrollTo(l.targetScroll + delta, { duration: 0.9 });
  else window.scrollBy({ top: delta, behavior: 'smooth' });
}
