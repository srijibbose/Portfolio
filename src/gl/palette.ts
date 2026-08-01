import * as THREE from 'three';
import { ERAS, eraAt, type Era } from '@/content/journey';

/**
 * One interpolated palette for the whole frame. Written once per frame by the
 * JourneyDirector, read by every material. Eras cross-fade over the last 6% of
 * their span so nothing ever cuts.
 */
export const palette = {
  bg: new THREE.Color('#0A0908'),
  fog: new THREE.Color('#0A0908'),
  accent: new THREE.Color('#E8B04B'),
  accent2: new THREE.Color('#C4703F'),
  key: new THREE.Color('#FFE0B0'),
  ambient: new THREE.Color('#241C14'),
  fogNear: 8,
  fogFar: 90,
  /** 0 = dark world, 1 = light world (Electrolux) */
  light: 0,
  era: ERAS[0] as Era,
};

const _a = new THREE.Color();
const _b = new THREE.Color();

const BLEND = 0.035;

export function updatePalette(progress: number) {
  const i = ERAS.findIndex((e) => progress < e.end);
  const idx = i === -1 ? ERAS.length - 1 : i;
  const cur = ERAS[idx];
  const next = ERAS[Math.min(ERAS.length - 1, idx + 1)];

  const distToEnd = cur.end - progress;
  const t =
    next === cur ? 0 : 1 - THREE.MathUtils.clamp(distToEnd / BLEND, 0, 1);
  const k = t * t * (3 - 2 * t);

  const mix = (key: 'bg' | 'fog' | 'accent' | 'accent2' | 'key' | 'ambient') => {
    _a.set(cur.palette[key]);
    _b.set(next.palette[key]);
    palette[key].copy(_a).lerp(_b, k);
  };

  mix('bg');
  mix('fog');
  mix('accent');
  mix('accent2');
  mix('key');
  mix('ambient');

  palette.fogNear = THREE.MathUtils.lerp(cur.fogNear, next.fogNear, k);
  palette.fogFar = THREE.MathUtils.lerp(cur.fogFar, next.fogFar, k);
  palette.light = THREE.MathUtils.lerp(cur.light ? 1 : 0, next.light ? 1 : 0, k);
  palette.era = eraAt(progress);
}
