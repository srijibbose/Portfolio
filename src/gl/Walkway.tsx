'use client';

import { useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { curve } from '@/gl/path';
import { palette } from '@/gl/palette';
import { frame } from '@/state/frame';

const SEGMENTS = 900;
const WIDTH = 2.6;

/**
 * The thing he is actually walking on. On the ground it reads as a walkway;
 * over the city it becomes a bridge in the air. It thins to nothing inside the
 * research volume, because you are not walking there — you are flying.
 */
export function Walkway() {
  const geo = useMemo(() => {
    const pos = new Float32Array((SEGMENTS + 1) * 2 * 3);
    const uv = new Float32Array((SEGMENTS + 1) * 2 * 2);
    const idx: number[] = [];
    const up = new THREE.Vector3(0, 1, 0);
    const p = new THREE.Vector3();
    const t = new THREE.Vector3();
    const right = new THREE.Vector3();

    for (let i = 0; i <= SEGMENTS; i++) {
      const u = i / SEGMENTS;
      curve.getPointAt(u, p);
      curve.getTangentAt(u, t).normalize();
      right.crossVectors(t, up).normalize();

      const y = p.y - 1.6;
      const a = i * 6;
      pos[a] = p.x - right.x * WIDTH * 0.5;
      pos[a + 1] = y;
      pos[a + 2] = p.z - right.z * WIDTH * 0.5;
      pos[a + 3] = p.x + right.x * WIDTH * 0.5;
      pos[a + 4] = y;
      pos[a + 5] = p.z + right.z * WIDTH * 0.5;

      const b = i * 4;
      uv[b] = u;
      uv[b + 1] = 0;
      uv[b + 2] = u;
      uv[b + 3] = 1;

      if (i < SEGMENTS) {
        const v = i * 2;
        idx.push(v, v + 1, v + 2, v + 1, v + 3, v + 2);
      }
    }

    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  }, []);

  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        side: THREE.DoubleSide,
        uniforms: {
          uProgress: { value: 0 },
          uAccent: { value: new THREE.Color('#E8B04B') },
          uFog: { value: new THREE.Color('#0A0908') },
          uFogNear: { value: 10 },
          uFogFar: { value: 120 },
          uLight: { value: 0 },
          uReach: { value: 80 },
        },
        vertexShader: /* glsl */ `
          varying vec2 vUv;
          varying float vDepth;
          void main() {
            vUv = uv;
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            vDepth = -mv.z;
            gl_Position = projectionMatrix * mv;
          }
        `,
        fragmentShader: /* glsl */ `
          precision mediump float;
          uniform float uProgress, uFogNear, uFogFar, uLight, uReach;
          uniform vec3 uAccent, uFog;
          varying vec2 vUv;
          varying float vDepth;

          void main() {
            // it dissolves inside the research volume
            float gone = smoothstep(0.615, 0.645, vUv.x) * (1.0 - smoothstep(0.735, 0.765, vUv.x));
            float a = 1.0 - gone;

            float edge = smoothstep(0.5, 0.96, abs(vUv.y - 0.5) * 2.0);
            float near = 1.0 - smoothstep(0.0, 0.05, abs(vUv.x - uProgress));

            vec3 deck = mix(vec3(0.045, 0.040, 0.036), vec3(0.80, 0.78, 0.74), uLight);
            vec3 col = deck + uAccent * edge * (0.20 + near * 0.8);

            // the path only exists near the walker — beyond that it is dark ahead
            // and dark behind. without this it renders to the horizon and, over
            // the city where the camera looks down, swallows the whole frame.
            a *= 1.0 - smoothstep(uReach * 0.30, uReach, vDepth);

            float fogF = smoothstep(uFogNear, uFogFar, vDepth);
            col = mix(col, uFog, fogF);
            a *= 1.0 - fogF * 0.9;

            if (a < 0.01) discard;
            gl_FragColor = vec4(col, a);
          }
        `,
      }),
    [],
  );

  useFrame(() => {
    mat.uniforms.uProgress.value = frame.progress;
    mat.uniforms.uAccent.value.copy(palette.accent);
    mat.uniforms.uFog.value.copy(palette.fog);
    mat.uniforms.uFogNear.value = palette.fogNear;
    mat.uniforms.uFogFar.value = palette.fogFar;
    mat.uniforms.uLight.value = palette.light;
    mat.uniforms.uReach.value = palette.era.id === 'tata' ? 46 : 80;
  });

  return <mesh geometry={geo} material={mat} frustumCulled={false} renderOrder={-1} />;
}
