'use client';

type Fn = (t: number) => void;

const subs = new Set<Fn>();
let running = false;

function loop(t: number) {
  for (const fn of subs) fn(t);
  requestAnimationFrame(loop);
}

/** One rAF for all the DOM overlays. They write straight to refs, never to state. */
export function onTick(fn: Fn) {
  subs.add(fn);
  if (!running && typeof window !== 'undefined') {
    running = true;
    requestAnimationFrame(loop);
  }
  return () => {
    subs.delete(fn);
  };
}
