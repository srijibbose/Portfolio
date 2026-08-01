'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import {
  EffectComposer,
  Bloom,
  ChromaticAberration,
  Vignette,
  Noise,
  ToneMapping,
} from '@react-three/postprocessing';
import { BlendFunction, ToneMappingMode } from 'postprocessing';
import * as THREE from 'three';
import { palette } from '@/gl/palette';
import { frame } from '@/state/frame';

type Tweakable = { intensity?: number; darkness?: number };

/**
 * One grade for DOM and WebGL alike — grain, a touch of aberration and a
 * vignette on every frame, so the two never look like separate layers.
 *
 * The refs are callbacks on purpose: the library memoises effect args with
 * JSON.stringify(props), and React 19 puts `ref` in props. A ref object holding
 * a Pass drags a whole THREE.Scene into that stringify and throws on the cycle.
 */
export function Effects() {
  const bloom = useRef<Tweakable | null>(null);
  const vig = useRef<Tweakable | null>(null);

  const caOffset = useMemo(() => new THREE.Vector2(0.0007, 0.0004), []);

  useFrame((_, rawDt) => {
    const dt = Math.min(rawDt, 1 / 20);

    if (bloom.current) {
      bloom.current.intensity = THREE.MathUtils.damp(
        bloom.current.intensity ?? 0.75,
        THREE.MathUtils.lerp(0.8, 0.28, palette.light),
        3,
        dt,
      );
    }
    if (vig.current) {
      vig.current.darkness = THREE.MathUtils.damp(
        vig.current.darkness ?? 0.62,
        THREE.MathUtils.lerp(0.64, 0.3, palette.light) + frame.focus * 0.16,
        3,
        dt,
      );
    }

    const s = 0.0006 + Math.min(frame.speed * 900, 1) * 0.0018;
    caOffset.set(s, s * 0.6);
  });

  return (
    <EffectComposer multisampling={0} enableNormalPass={false}>
      <Bloom
        ref={(e) => {
          bloom.current = e as unknown as Tweakable;
        }}
        intensity={0.75}
        luminanceThreshold={0.42}
        luminanceSmoothing={0.45}
        mipmapBlur
        radius={0.62}
      />
      <ChromaticAberration offset={caOffset} radialModulation={false} modulationOffset={0} />
      <Noise premultiply blendFunction={BlendFunction.OVERLAY} opacity={0.4} />
      <Vignette
        ref={(e) => {
          vig.current = e as unknown as Tweakable;
        }}
        eskil={false}
        offset={0.28}
        darkness={0.62}
      />
      <ToneMapping mode={ToneMappingMode.AGX} />
    </EffectComposer>
  );
}
