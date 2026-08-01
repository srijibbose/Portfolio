'use client';

import { useEffect, useRef } from 'react';
import { onTick } from '@/state/ticker';
import { frame } from '@/state/frame';
import { useUI } from '@/state/ui';
import { travelTo } from '@/ui/scroll';

export function Intro() {
  const wrap = useRef<HTMLDivElement>(null);
  const enter = useUI((s) => s.enter);
  const toggleShort = useUI((s) => s.toggleShort);
  const ready = useUI((s) => s.ready);

  useEffect(() =>
    onTick(() => {
      if (!wrap.current) return;
      const hide = frame.progress > 0.022;
      if (wrap.current.dataset.hidden !== String(hide)) {
        wrap.current.dataset.hidden = String(hide);
      }
    }),
  );

  return (
    <div className="intro" ref={wrap} data-hidden="false" data-ready={ready}>
      <h1 className="serif">
        Hi — I’m Srijib.
        <br />
        Come for a <em>walk</em>.
      </h1>
      <p style={{ maxWidth: '40ch', lineHeight: 1.7, opacity: 0.62, margin: 0, fontSize: 15 }}>
        I build backend systems, and I do research on medical imaging. Those sound
        unrelated. They’re really not. Eight years, one path, no cuts.
      </p>

      <button
        className="cta"
        onClick={() => {
          enter();
          travelTo(0.062, 3.4);
        }}
      >
        Let’s go <i aria-hidden="true">↓</i>
      </button>

      <button className="skip" onClick={toggleShort}>
        Skip the tour — read the short version →
      </button>
    </div>
  );
}
