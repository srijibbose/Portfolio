'use client';

import { useEffect, useRef } from 'react';
import { onTick } from '@/state/ticker';
import { frame } from '@/state/frame';

const RATE = 0.0417; // $ per second, and it does not stop
const ANNUAL = 365000;

/**
 * "There's no launch party for the invoice that got smaller."
 * It is meant to feel bad, and then it is meant to stop feeling bad.
 */
export function BurnCounter() {
  const wrap = useRef<HTMLDivElement>(null);
  const amount = useRef<HTMLElement>(null);
  const caption = useRef<HTMLElement>(null);
  const total = useRef(0);

  useEffect(() => {
    let last = performance.now();
    return onTick((t) => {
      const dt = Math.min((t - last) / 1000, 0.1);
      last = t;
      if (!wrap.current || !amount.current || !caption.current) return;

      const p = frame.progress;
      const live = p > 0.526 && p < 0.588;
      wrap.current.dataset.hidden = String(!live);
      if (!live) return;

      // the curve bends on screen as the refactors land
      const cooled = Math.min(1, Math.max(0, (p - 0.552) / 0.026));
      total.current += dt * RATE * (1 - cooled * 0.97);

      wrap.current.classList.toggle('is-saved', cooled > 0.85);

      amount.current.textContent =
        cooled > 0.85
          ? `$${ANNUAL.toLocaleString('en-US')}`
          : `$ ${total.current.toFixed(4)}`;

      caption.current.textContent =
        cooled > 0.85 ? 'saved, every year' : 'burning, right now';
    });
  }, []);

  return (
    <div className="burn" ref={wrap} data-hidden="true" aria-hidden="true">
      <b ref={amount}>$ 0.0000</b>
      <span ref={caption}>burning, right now</span>
    </div>
  );
}
