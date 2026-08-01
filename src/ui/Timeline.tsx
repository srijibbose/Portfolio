'use client';

import { useEffect, useRef } from 'react';
import { onTick } from '@/state/ticker';
import { frame } from '@/state/frame';
import { ERAS, yearAt, eraAt } from '@/content/journey';
import { travelTo } from '@/ui/scroll';

/**
 * The only persistent navigation, because the site is a timeline.
 * Watching the year tick over as you scroll is a small, constant, satisfying
 * feedback loop.
 */
export function Timeline() {
  const fill = useRef<HTMLDivElement>(null);
  const head = useRef<HTMLDivElement>(null);
  const yearEl = useRef<HTMLElement>(null);
  const placeEl = useRef<HTMLElement>(null);
  const stations = useRef<HTMLButtonElement[]>([]);

  useEffect(() =>
    onTick(() => {
      const p = frame.progress;
      if (fill.current) fill.current.style.transform = `scaleX(${p})`;
      if (head.current) head.current.style.left = `${p * 100}%`;

      const y = String(yearAt(p));
      if (yearEl.current && yearEl.current.textContent !== y) yearEl.current.textContent = y;

      const era = eraAt(p);
      const label = era.place || era.label;
      if (placeEl.current && placeEl.current.textContent !== label) {
        placeEl.current.textContent = label;
      }

      stations.current.forEach((el, i) => {
        if (!el) return;
        const on = ERAS[i].id === era.id;
        if (el.dataset.on !== String(on)) el.dataset.on = String(on);
      });
    }),
  );

  return (
    <nav className="timeline" aria-label="Journey">
      <div className="timeline-head">
        <div className="year">
          <b ref={yearEl}>2018</b>
          <span ref={placeEl} />
        </div>
        <div className="year">
          <span>scroll to walk</span>
        </div>
      </div>

      <div className="track">
        <div className="track-fill" ref={fill} style={{ transform: 'scaleX(0)' }} />
        <div className="track-head" ref={head} style={{ left: '0%' }} />

        {ERAS.map((e, i) => (
          <button
            key={e.id}
            ref={(el) => {
              if (el) stations.current[i] = el;
            }}
            className={`station${e.branch ? ' is-branch' : ''}`}
            style={{ left: `${((e.start + (e.branch ? 0.04 : 0.006)) * 100).toFixed(2)}%` }}
            onClick={() => travelTo(e.start + 0.004)}
            aria-label={`Go to ${e.label}`}
          >
            <i />
            <b>{e.label}</b>
          </button>
        ))}
      </div>
    </nav>
  );
}
