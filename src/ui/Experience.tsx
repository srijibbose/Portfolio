'use client';

import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { Scene } from '@/gl/Scene';
import { palette } from '@/gl/palette';
import { frame } from '@/state/frame';
import { onTick } from '@/state/ticker';
import { useUI } from '@/state/ui';
import { setLenis, travelTo, nudge } from '@/ui/scroll';
import { ERAS } from '@/content/journey';
import { Chrome } from '@/ui/Chrome';
import { Intro } from '@/ui/Intro';
import { Subtitles } from '@/ui/Subtitles';
import { Timeline } from '@/ui/Timeline';
import { BurnCounter } from '@/ui/BurnCounter';
import { EndCard } from '@/ui/EndCard';
import { ProjectPanel } from '@/ui/ProjectPanel';
import { Cursor } from '@/ui/Cursor';
import { Loader } from '@/ui/Loader';
import { ShortVersion } from '@/ui/ShortVersion';

const SCROLL_VH = 1400;

export function Experience() {
  const shortVersion = useUI((s) => s.shortVersion);
  const toggleShort = useUI((s) => s.toggleShort);
  const open = useUI((s) => s.open);
  const idleStage = useUI((s) => s.idleStage);
  const idleNote = useRef<HTMLDivElement>(null);

  /* ── reduced motion → the short version, and the canvas never mounts ── */
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    frame.reduceMotion = mq.matches;
    if (mq.matches && !useUI.getState().shortVersion) useUI.setState({ shortVersion: true });
  }, []);

  /* ── smooth scroll drives everything ─────────────────────────────── */
  useEffect(() => {
    if (shortVersion) {
      setLenis(null);
      document.documentElement.style.overflow = '';
      return;
    }

    const lenis = new Lenis({
      lerp: 0.075,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
      infinite: false,
    });
    setLenis(lenis);
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

    let raf = 0;
    const loop = (t: number) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onScroll = () => {
      const limit = lenis.limit || 1;
      frame.progress = Math.min(1, Math.max(0, lenis.scroll / limit));
      frame.hasScrolled = true;
    };
    lenis.on('scroll', onScroll);
    onScroll();

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      setLenis(null);
    };
  }, [shortVersion]);

  /* ── keyboard ─────────────────────────────────────────────────────── */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        nudge(window.innerHeight * 0.55);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        nudge(-window.innerHeight * 0.55);
      } else if (e.key >= '1' && e.key <= '7') {
        const era = ERAS[Number(e.key) - 1];
        if (era) travelTo(era.start + 0.004);
      } else if (e.key.toLowerCase() === 'r') {
        travelTo(0.59);
      } else if (e.key.toLowerCase() === 's') {
        toggleShort();
      } else if (e.key === 'Escape') {
        open(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [toggleShort, open]);

  /* ── one grade for DOM and WebGL ──────────────────────────────────── */
  useEffect(() =>
    onTick(() => {
      const root = document.documentElement;
      root.style.setProperty('--accent', `#${palette.accent.getHexString()}`);
      root.style.setProperty('--accent-2', `#${palette.accent2.getHexString()}`);
      const bg = palette.bg;
      root.style.setProperty(
        '--bg',
        `${Math.round(bg.r * 255)}, ${Math.round(bg.g * 255)}, ${Math.round(bg.b * 255)}`,
      );
      const l = palette.light;
      const fg = [
        Math.round(244 + (26 - 244) * l),
        Math.round(241 + (24 - 241) * l),
        Math.round(236 + (22 - 236) * l),
      ];
      root.style.setProperty('--fg', fg.join(', '));
      root.style.setProperty(
        '--hairline',
        l > 0.5 ? 'rgba(10, 9, 8, 0.16)' : 'rgba(244, 241, 236, 0.14)',
      );

      if (idleNote.current) {
        const on = frame.idleTime > 92 && frame.progress > 0.03;
        if (idleNote.current.dataset.on !== String(on)) idleNote.current.dataset.on = String(on);
      }
    }),
  );

  return (
    <>
      {!shortVersion && (
        <>
          <div className="stage" id="top">
            <Scene />
          </div>
          <div className="spacer" style={{ height: `${SCROLL_VH}vh` }} aria-hidden="true" />

          <div className="grain" aria-hidden="true" />

          <Chrome />
          <Intro />
          <Subtitles />
          <BurnCounter />
          <EndCard />
          <Timeline />
          <ProjectPanel />
          <Cursor />
          <Loader />

          <div className="idle-note" ref={idleNote} data-on="false" aria-hidden="true">
            {idleStage >= 4 ? 'he’s asleep. scroll to wake him.' : 'still here?'}
          </div>
        </>
      )}

      <ShortVersion />
    </>
  );
}
