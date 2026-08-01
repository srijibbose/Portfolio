'use client';

import { useEffect, useRef } from 'react';
import { onTick } from '@/state/ticker';
import { frame } from '@/state/frame';
import { TRILINGUAL } from '@/content/script';
import { LINKS, PROFILE } from '@/content/profile';

/**
 * One sentence about himself, morphing across three scripts. Cheapest
 * beautiful moment in the site.
 */
export function EndCard() {
  const wrap = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLParagraphElement>(null);
  const idx = useRef(-1);
  const chars = useRef(0);

  useEffect(() => {
    let last = performance.now();
    return onTick((t) => {
      const dt = Math.min((t - last) / 1000, 0.1);
      last = t;
      if (!wrap.current || !line.current) return;

      const p = frame.progress;
      const live = p > 0.925;
      wrap.current.dataset.hidden = String(!live);
      if (!live) {
        idx.current = -1;
        return;
      }

      const k = Math.min(2, Math.floor(((p - 0.928) / 0.024) % 3));
      const want = Math.max(0, k);
      if (want !== idx.current) {
        idx.current = want;
        chars.current = 0;
      }
      const text = TRILINGUAL[idx.current] ?? TRILINGUAL[0];
      if (chars.current < text.length) {
        chars.current = Math.min(text.length, chars.current + dt * 34);
        line.current.textContent = text.slice(0, Math.floor(chars.current));
      }
    });
  }, []);

  return (
    <div className="endcard" ref={wrap} data-hidden="true">
      <p className="tri" ref={line} />
      <nav className="endlinks" aria-label="Contact">
        {LINKS.filter((l) => l.label !== 'X').map((l) => (
          <a key={l.label} href={l.href} target="_blank" rel="noreferrer noopener">
            {l.label}
          </a>
        ))}
        <a href="/resume.pdf">Résumé</a>
      </nav>
      <a className="endmail" href={`mailto:${PROFILE.email}`}>
        {PROFILE.email}
      </a>
    </div>
  );
}
