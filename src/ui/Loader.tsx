'use client';

import { useEffect, useState } from 'react';
import { useUI } from '@/state/ui';

export function Loader() {
  const ready = useUI((s) => s.ready);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    let raf = 0;
    let v = 0;
    const tick = () => {
      v += (ready ? 100 - v : 82 - v) * 0.035;
      setPct(Math.min(100, Math.round(v)));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [ready]);

  return (
    <div className="loader" data-done={ready && pct > 98}>
      <div className="loader-dot" />
      <div className="loader-label mono">
        <span>Walk with me</span>
        <span>{String(pct).padStart(3, '0')}</span>
      </div>
    </div>
  );
}
