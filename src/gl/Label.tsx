'use client';

import { Html } from '@react-three/drei';
import type { ReactNode } from 'react';

/**
 * In-world type. Real DOM, positioned in 3D — never text rendered into WebGL.
 * That is what keeps the site selectable, translatable and indexable.
 */
export function Label({
  position,
  children,
  scale = 1,
  align = 'left',
  dim = false,
}: {
  position: [number, number, number];
  children: ReactNode;
  scale?: number;
  align?: 'left' | 'center' | 'right';
  dim?: boolean;
}) {
  return (
    <Html
      position={position}
      transform
      sprite
      scale={scale}
      zIndexRange={[8, 0]}
      style={{
        pointerEvents: 'none',
        userSelect: 'none',
        whiteSpace: 'nowrap',
        textAlign: align,
        opacity: dim ? 0.55 : 1,
      }}
    >
      {children}
    </Html>
  );
}
