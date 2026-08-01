'use client';

import { Suspense, useEffect } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { JourneyDirector } from '@/gl/JourneyDirector';
import { JourneyPath } from '@/gl/JourneyPath';
import { Walkway } from '@/gl/Walkway';
import { Lighting } from '@/gl/Lighting';
import { Sky } from '@/gl/Sky';
import { Avatar } from '@/gl/Avatar';
import { Effects } from '@/gl/Effects';
import { Hello } from '@/gl/eras/Hello';
import { Kiit } from '@/gl/eras/Kiit';
import { VMware } from '@/gl/eras/VMware';
import { Tata } from '@/gl/eras/Tata';
import { Research } from '@/gl/eras/Research';
import { Electrolux } from '@/gl/eras/Electrolux';
import { EndOfPath } from '@/gl/eras/EndOfPath';
import { useUI } from '@/state/ui';

function Stage() {
  const { scene, gl, camera } = useThree();
  const setReady = useUI((s) => s.setReady);

  useEffect(() => {
    scene.background = new THREE.Color('#0A0908');
    scene.fog = new THREE.Fog('#0A0908', 8, 90);
    gl.toneMappingExposure = 1.05;
    if (process.env.NODE_ENV === 'development') {
      (window as unknown as Record<string, unknown>).__three = { scene, gl, camera };
    }
    const id = window.setTimeout(() => setReady(true), 450);
    return () => window.clearTimeout(id);
  }, [scene, gl, camera, setReady]);

  return null;
}

export function Scene() {
  return (
    <Canvas
      className="canvas"
      dpr={[1, 1.75]}
      camera={{ fov: 46, near: 0.08, far: 3600, position: [0, 1.7, 26] }}
      gl={{
        antialias: false,
        alpha: false,
        powerPreference: 'high-performance',
        stencil: false,
      }}
    >
      <Stage />
      <JourneyDirector />
      <Sky />
      <Lighting />
      <JourneyPath />
      <Walkway />

      <Suspense fallback={null}>
        <Avatar />
        <Hello />
        <Kiit />
        <VMware />
        <Tata />
        <Research />
        <Electrolux />
        <EndOfPath />
      </Suspense>

      <Effects />
    </Canvas>
  );
}
