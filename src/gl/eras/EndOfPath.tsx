'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Motes } from '@/gl/Motes';
import { pointAt } from '@/gl/path';
import { useActiveRange } from '@/gl/useActiveRange';

const START = 0.888;
const END = 1.0;

/** The path crests a rise. Sunset. Open horizon. */
export function EndOfPath() {
  // a tight pad: this era owns a 520-unit ground plane and must not bleed
  // backwards into the Nordic white of Electrolux
  const active = useActiveRange(START, END, 0.008);
  const sun = useRef<THREE.Mesh>(null!);
  const anchor = useMemo(() => pointAt(0.96, new THREE.Vector3()), []);

  useFrame((state) => {
    if (sun.current) {
      sun.current.position.y = anchor.y + 1.5 + Math.sin(state.clock.elapsedTime * 0.1) * 0.4;
    }
  });

  if (!active) return null;

  return (
    <group>
      <mesh position={[anchor.x, anchor.y - 6.2, anchor.z]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[520, 48]} />
        <meshStandardMaterial color="#3A1E15" roughness={1} />
      </mesh>

      <mesh ref={sun} position={[anchor.x + 8, anchor.y + 1.5, anchor.z - 260]}>
        <sphereGeometry args={[22, 32, 32]} />
        <meshBasicMaterial color="#FFD9A6" toneMapped={false} />
      </mesh>
      <directionalLight position={[anchor.x + 8, anchor.y + 6, anchor.z - 120]} color="#FFB877" intensity={2.2} />

      <group position={[anchor.x, anchor.y - 6, anchor.z]}>
        <Motes count={320} radius={70} height={20} size={0.08} speed={0.03} color="#FFD9A6" opacity={0.4} />
      </group>
    </group>
  );
}
