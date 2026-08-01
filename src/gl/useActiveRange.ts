'use client';

import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { frame } from '@/state/frame';

/**
 * Mounts children only while the camera is within `pad` of [start, end].
 * This is the streaming + disposal rule — without it, everything is resident
 * at once and mobile dies somewhere around Tata Digital.
 */
export function useActiveRange(start: number, end: number, pad = 0.06) {
  const [active, setActive] = useState(
    frame.progress > start - pad && frame.progress < end + pad,
  );
  const cur = useRef(active);
  useFrame(() => {
    const a = frame.progress > start - pad && frame.progress < end + pad;
    if (a !== cur.current) {
      cur.current = a;
      setActive(a);
    }
  });
  return active;
}

/** 0..1 through the era, clamped. */
export function localOf(start: number, end: number) {
  return Math.min(1, Math.max(0, (frame.progress - start) / (end - start)));
}
