'use client';

import { useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Label } from '@/gl/Label';
import { Focusable } from '@/gl/Focusable';
import { Motes } from '@/gl/Motes';
import { offsetAt, pointAt } from '@/gl/path';
import { useActiveRange } from '@/gl/useActiveRange';

const START = 0.782;
const END = 0.888;
const PILLARS = 46;

function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

/**
 * After four years of night city and a trip inside a brain, clean daylight is
 * a genuine relief — and it is honest, because he just started.
 */
export function Electrolux() {
  const active = useActiveRange(START, END);
  const pillars = useRef<THREE.InstancedMesh>(null!);

  const ground = useMemo(() => pointAt(0.835, new THREE.Vector3()), []);
  const app = useMemo(() => offsetAt(0.862, 6.5, 0.9, 0, new THREE.Vector3()), []);

  useLayoutEffect(() => {
    if (!pillars.current) return;
    const r = rng(5150);
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const p = new THREE.Vector3();
    const s = new THREE.Vector3();
    for (let i = 0; i < PILLARS; i++) {
      const u = 0.778 + (i / PILLARS) * 0.115;
      const sign = i % 2 === 0 ? 1 : -1;
      offsetAt(u, sign * (5 + r() * 3), -1.62, 0, p);
      const h = 5.5 + r() * 3.5;
      q.identity();
      s.set(0.34, h, 0.34);
      m.compose(p.clone().setY(p.y + h / 2), q, s);
      pillars.current.setMatrixAt(i, m);
    }
    pillars.current.instanceMatrix.needsUpdate = true;
  }, [active]);

  if (!active) return null;

  return (
    <group>
      <mesh position={[ground.x, ground.y - 1.63, ground.z]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[240, 48]} />
        <meshStandardMaterial color="#EDEAE4" roughness={0.95} />
      </mesh>
      <mesh position={[ground.x, ground.y + 9.5, ground.z]} rotation={[Math.PI / 2, 0, 0]}>
        <circleGeometry args={[240, 48]} />
        <meshStandardMaterial color="#FBFAF8" roughness={1} side={THREE.DoubleSide} />
      </mesh>

      <instancedMesh ref={pillars} args={[undefined, undefined, PILLARS]} frustumCulled={false} castShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#D9C7AE" roughness={0.85} />
      </instancedMesh>

      <group position={[ground.x, ground.y - 1.6, ground.z]}>
        <Motes count={200} radius={40} height={9} size={0.05} speed={0.03} color="#FFFFFF" opacity={0.28} />
      </group>

      <Focusable slug="product-app" position={[app.x, app.y, app.z]}>
        <mesh rotation={[0.35, 0.6, 0]}>
          <boxGeometry args={[1.1, 1.1, 1.1]} />
          <meshStandardMaterial color="#F7F5F2" roughness={0.35} metalness={0.05} />
        </mesh>
        <mesh rotation={[0.35, 0.6, 0]} scale={1.35}>
          <boxGeometry args={[1.1, 1.1, 1.1]} />
          <meshBasicMaterial color="#7C98A6" wireframe transparent opacity={0.35} />
        </mesh>
      </Focusable>
      <Label position={[app.x, app.y - 1.25, app.z]} scale={0.42} align="center">
        <span className="obj-label is-light">
          <em>2026</em>product-app · Kotlin / Ktor
        </span>
      </Label>

      <Label position={[ground.x - 5.5, ground.y + 3.4, ground.z - 8]} scale={0.75}>
        <span className="world-note is-light">
          Core Commerce
          <br />
          <em>end to end</em>
        </span>
      </Label>
    </group>
  );
}
