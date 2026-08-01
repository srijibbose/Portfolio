'use client';

import { useEffect, useRef } from 'react';
import { onTick } from '@/state/ticker';
import { frame } from '@/state/frame';
import { useUI } from '@/state/ui';
import { lineAt } from '@/content/script';

/**
 * His voice. Serif, revealed character by character, one line at a time.
 * Everything the site says is in the sans; everything he says is in here.
 */
export function Subtitles() {
  const p = useRef<HTMLParagraphElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const shown = useRef('');
  const target = useRef('');
  const chars = useRef(0);
  const openProject = useUI((s) => s.openProject);

  useEffect(() => {
    let last = performance.now();
    return onTick((t) => {
      const dt = Math.min((t - last) / 1000, 0.1);
      last = t;
      if (!p.current || !wrap.current) return;

      const line = lineAt(frame.progress);
      const text = line?.text ?? '';

      if (text !== target.current) {
        target.current = text;
        chars.current = 0;
        shown.current = '';
      }

      if (chars.current < text.length) {
        chars.current = Math.min(text.length, chars.current + dt * 46);
        const next = text.slice(0, Math.floor(chars.current));
        if (next !== shown.current) {
          shown.current = next;
          p.current.textContent = next;
          p.current.appendChild(caret());
        }
      }

      const hide = !!openProject || frame.progress < 0.05;
      wrap.current.style.opacity = hide ? '0' : '1';
      wrap.current.style.transform = hide ? 'translateY(10px)' : 'translateY(0)';
    });
  }, [openProject]);

  return (
    <div
      className="speech"
      ref={wrap}
      style={{ opacity: 0, transition: 'opacity .7s var(--ease), transform .7s var(--ease)' }}
      aria-live="polite"
    >
      <span className="speech-who">Srijib</span>
      <p ref={p} className="serif" />
    </div>
  );
}

function caret() {
  const s = document.createElement('span');
  s.className = 'caret';
  return s;
}
