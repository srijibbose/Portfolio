'use client';

import { useEffect, useRef } from 'react';
import { onTick } from '@/state/ticker';
import { frame } from '@/state/frame';
import { useUI } from '@/state/ui';

/** A soft light that follows the pointer and swells over anything you can open. */
export function Cursor() {
  const wrap = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: -100, y: -100, rx: -100, ry: -100 });
  const hovered = useUI((s) => s.hovered);

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!fine) return;
    document.body.dataset.cursorOn = 'true';

    const move = (e: PointerEvent) => {
      pos.current.x = e.clientX;
      pos.current.y = e.clientY;
      frame.pointer.set(
        (e.clientX / window.innerWidth) * 2 - 1,
        -(e.clientY / window.innerHeight) * 2 + 1,
      );
    };
    window.addEventListener('pointermove', move, { passive: true });

    const stop = onTick(() => {
      const p = pos.current;
      p.rx += (p.x - p.rx) * 0.16;
      p.ry += (p.y - p.ry) * 0.16;
      if (dot.current) dot.current.style.transform = `translate(${p.x}px, ${p.y}px)`;
      if (ring.current) ring.current.style.transform = `translate(${p.rx}px, ${p.ry}px)`;
    });

    return () => {
      window.removeEventListener('pointermove', move);
      delete document.body.dataset.cursorOn;
      stop();
    };
  }, []);

  useEffect(() => {
    if (hovered) document.body.dataset.cursor = 'active';
    else delete document.body.dataset.cursor;
  }, [hovered]);

  return (
    <div className="cursor" ref={wrap} aria-hidden="true">
      <div className="cursor-ring" ref={ring} />
      <div className="cursor-dot" ref={dot} />
    </div>
  );
}
