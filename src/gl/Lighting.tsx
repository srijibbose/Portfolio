'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { palette } from '@/gl/palette';

/**
 * Two lights and a hemisphere, graded per era. Everything in the world is lit
 * by exactly these — one light rig for eight years keeps the eras coherent.
 */
export function Lighting() {
  const key = useRef<THREE.DirectionalLight>(null!);
  const fill = useRef<THREE.DirectionalLight>(null!);
  const hemi = useRef<THREE.HemisphereLight>(null!);
  const amb = useRef<THREE.AmbientLight>(null!);

  useFrame(({ camera }, dt) => {
    key.current.color.copy(palette.key);
    key.current.position.set(
      camera.position.x + 12,
      camera.position.y + 22,
      camera.position.z + 9,
    );
    key.current.target.position.copy(camera.position);
    key.current.target.updateMatrixWorld();
    key.current.intensity = THREE.MathUtils.lerp(1.15, 2.1, palette.light);

    fill.current.color.copy(palette.accent);
    fill.current.position.set(
      camera.position.x - 16,
      camera.position.y + 5,
      camera.position.z - 14,
    );
    fill.current.intensity = THREE.MathUtils.lerp(0.75, 0.35, palette.light);

    hemi.current.color.copy(palette.key);
    hemi.current.groundColor.copy(palette.ambient);
    hemi.current.intensity = THREE.MathUtils.lerp(0.8, 1.7, palette.light);

    amb.current.color.copy(palette.ambient);
    amb.current.intensity = THREE.MathUtils.lerp(1.7, 2.4, palette.light);
    void dt;
  });

  return (
    <>
      <ambientLight ref={amb} />
      <hemisphereLight ref={hemi} />
      <directionalLight ref={key} />
      <directionalLight ref={fill} />
    </>
  );
}
