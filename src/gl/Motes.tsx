'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { palette } from '@/gl/palette';

/** Dust in sunlight, embers, snow, whatever the era needs. Cheap, and it sells depth. */
export function Motes({
  count = 400,
  radius = 40,
  height = 14,
  size = 0.09,
  speed = 0.12,
  color,
  useAccent = false,
  opacity = 0.5,
}: {
  count?: number;
  radius?: number;
  height?: number;
  size?: number;
  speed?: number;
  color?: string;
  useAccent?: boolean;
  opacity?: number;
}) {
  const mat = useRef<THREE.ShaderMaterial>(null!);

  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    const seed = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = Math.sqrt(Math.random()) * radius;
      pos[i * 3] = Math.cos(a) * r;
      pos[i * 3 + 1] = Math.random() * height;
      pos[i * 3 + 2] = Math.sin(a) * r;
      seed[i] = Math.random();
    }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
    g.computeBoundingSphere();
    return g;
  }, [count, radius, height]);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uSize: { value: size },
          uColor: { value: new THREE.Color(color ?? '#ffffff') },
          uOpacity: { value: opacity },
          uHeight: { value: height },
        },
        vertexShader: /* glsl */ `
          attribute float aSeed;
          uniform float uTime;
          uniform float uSize;
          uniform float uHeight;
          varying float vA;
          void main() {
            vec3 p = position;
            float t = uTime * (0.15 + aSeed * 0.35);
            p.y = mod(p.y + t, uHeight);
            p.x += sin(t * 1.3 + aSeed * 40.0) * 1.4;
            p.z += cos(t * 1.1 + aSeed * 31.0) * 1.4;
            vec4 mv = modelViewMatrix * vec4(p, 1.0);
            vA = 0.35 + 0.65 * abs(sin(aSeed * 20.0 + uTime * 0.6));
            gl_PointSize = uSize * (300.0 / -mv.z) * (0.5 + aSeed);
            gl_Position = projectionMatrix * mv;
          }
        `,
        fragmentShader: /* glsl */ `
          precision mediump float;
          uniform vec3 uColor;
          uniform float uOpacity;
          varying float vA;
          void main() {
            vec2 c = gl_PointCoord - 0.5;
            float d = 1.0 - smoothstep(0.12, 0.5, length(c));
            if (d <= 0.001) discard;
            gl_FragColor = vec4(uColor, d * vA * uOpacity);
          }
        `,
      }),
    [size, color, opacity, height],
  );

  useFrame((state) => {
    material.uniforms.uTime.value = state.clock.elapsedTime * speed * 8;
    if (useAccent) material.uniforms.uColor.value.copy(palette.accent);
    void mat;
  });

  return <points geometry={geo} material={material} frustumCulled={false} />;
}
