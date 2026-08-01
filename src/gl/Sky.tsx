'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { palette } from '@/gl/palette';

/**
 * A gradient dome that rides with the camera. Horizon takes the era's fog
 * colour, the zenith takes its base — so every era gets a sky for free and the
 * grade reads even where there is no geometry.
 */
export function Sky() {
  const mesh = useRef<THREE.Mesh>(null!);

  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        depthTest: false,
        fog: false,
        uniforms: {
          uHorizon: { value: new THREE.Color('#0A0908') },
          uZenith: { value: new THREE.Color('#0A0908') },
          uAccent: { value: new THREE.Color('#E8B04B') },
          uTime: { value: 0 },
        },
        vertexShader: /* glsl */ `
          varying vec3 vDir;
          void main() {
            vDir = normalize(position);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          precision mediump float;
          uniform vec3 uHorizon, uZenith, uAccent;
          uniform float uTime;
          varying vec3 vDir;

          float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }

          void main() {
            float h = vDir.y;

            // a tight warm band at the horizon, cooling upward and downward
            float up = smoothstep(-0.02, 0.55, h);
            vec3 c = mix(uHorizon, uZenith, up);
            c = mix(c, uZenith * 0.6, smoothstep(-0.08, -0.6, h));

            // a faint glow sitting on the horizon line
            c += uAccent * exp(-abs(h) * 26.0) * 0.16;

            // stars, only where it is properly dark
            float dark = 1.0 - smoothstep(0.02, 0.28, dot(uZenith, vec3(0.33)));
            vec2 g = floor(vDir.xz * 260.0 / max(0.15, abs(h) + 0.35));
            float s = step(0.9975, hash(g)) * smoothstep(0.05, 0.5, h) * dark;
            c += vec3(s) * (0.5 + 0.5 * sin(uTime * 2.0 + hash(g) * 30.0));

            gl_FragColor = vec4(c, 1.0);
          }
        `,
      }),
    [],
  );

  useFrame(({ camera, clock }) => {
    mesh.current.position.copy(camera.position);
    mat.uniforms.uHorizon.value.copy(palette.fog);
    mat.uniforms.uZenith.value.copy(palette.bg);
    mat.uniforms.uAccent.value.copy(palette.accent);
    mat.uniforms.uTime.value = clock.elapsedTime;
  });

  return (
    <mesh ref={mesh} material={mat} renderOrder={-1000} frustumCulled={false}>
      <sphereGeometry args={[1200, 32, 24]} />
    </mesh>
  );
}
