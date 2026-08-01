'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { curve } from '@/gl/path';
import { palette } from '@/gl/palette';
import { frame } from '@/state/frame';

/**
 * The path itself — one unbroken ribbon through eight years. It lights up just
 * ahead of the walk and dims behind, so there is always somewhere to go.
 */
export function JourneyPath() {
  const mat = useRef<THREE.ShaderMaterial>(null!);

  // the ribbon lies on the ground, not through the lens — the camera rides the
  // same curve, so the tube has to be dropped to eye-height-below
  const geo = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 600; i++) {
      const v = curve.getPointAt(i / 600).clone();
      v.y -= 1.6;
      pts.push(v);
    }
    const ground = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.5);
    return new THREE.TubeGeometry(ground, 1200, 0.05, 6, false);
  }, []);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uProgress: { value: 0 },
          uColor: { value: new THREE.Color('#E8B04B') },
          uTime: { value: 0 },
          uLight: { value: 0 },
        },
        vertexShader: /* glsl */ `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          precision highp float;
          uniform float uProgress;
          uniform float uTime;
          uniform float uLight;
          uniform vec3  uColor;
          varying vec2 vUv;

          void main() {
            float d = vUv.x - uProgress;

            // bright crest just ahead of the walker, long tail behind
            float ahead  = smoothstep(0.030, 0.0, d) * step(0.0, d) * 0.55;
            float behind = smoothstep(-0.24, 0.0, d) * step(d, 0.0) * 0.16;
            float future = smoothstep(0.30, 0.02, d) * step(0.0, d) * 0.07;

            float pulse = 0.85 + 0.15 * sin(vUv.x * 260.0 - uTime * 2.2);
            float a = (ahead + behind + future) * pulse;
            a *= mix(1.0, 0.35, uLight);
            if (a < 0.004) discard;
            gl_FragColor = vec4(uColor * (0.7 + a * 1.3), a);
          }
        `,
      }),
    [],
  );

  useFrame((state) => {
    material.uniforms.uProgress.value = frame.progress;
    material.uniforms.uTime.value = state.clock.elapsedTime;
    material.uniforms.uColor.value.copy(palette.accent);
    material.uniforms.uLight.value = palette.light;
    void mat;
  });

  return <mesh geometry={geo} material={material} frustumCulled={false} />;
}
