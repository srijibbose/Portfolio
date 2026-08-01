'use client';

import { useMemo } from 'react';
import * as THREE from 'three';
import { Motes } from '@/gl/Motes';
import { offsetAt, pointAt } from '@/gl/path';
import { useActiveRange } from '@/gl/useActiveRange';

const START = 0.0;
const END = 0.05;

/**
 * Darkness, one distant light, and the ground you are standing on.
 * Everything else in this scene is DOM.
 */
export function Hello() {
  const active = useActiveRange(START, END, 0.05);

  const { origin, beacon } = useMemo(() => {
    const o = pointAt(0.006, new THREE.Vector3());
    const b = offsetAt(0.052, 0, 3.5, 0, new THREE.Vector3());
    return { origin: o, beacon: b };
  }, []);

  if (!active) return null;

  return (
    <group>
      {/* the distant light that resolves into a person */}
      <mesh position={beacon}>
        <sphereGeometry args={[0.32, 24, 24]} />
        <meshBasicMaterial color="#FFD79A" toneMapped={false} />
      </mesh>
      <pointLight position={beacon} color="#FFC98A" intensity={22} distance={44} decay={2} />

      <group position={[origin.x, origin.y - 1.6, origin.z - 10]}>
        <Motes count={260} radius={26} height={9} size={0.055} speed={0.05} color="#FFD79A" opacity={0.45} />
      </group>
    </group>
  );
}
