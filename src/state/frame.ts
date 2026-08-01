import * as THREE from 'three';

/**
 * Mutable, non-reactive frame state. Written by the scroll driver and the
 * pointer listener, read by the render loop. Never put this in React state —
 * it changes every frame.
 */
export const frame = {
  /** 0..1 across eight years */
  progress: 0,
  /** smoothed d(progress)/dt, signed */
  velocity: 0,
  /** |velocity| smoothed, used to blend idle → walk → run */
  speed: 0,
  /** seconds since the visitor last moved the scroll */
  idleTime: 0,
  /** normalised device coords of the pointer, -1..1 */
  pointer: new THREE.Vector2(0, 0),
  /** world-space point the pointer projects to, for gaze */
  gazeTarget: new THREE.Vector3(0, 1.6, -6),
  /** 0..1, how far the project focus camera push has travelled */
  focus: 0,
  /** set true while a project panel is open */
  focused: false,
  /** world point the focus push aims at */
  focusPoint: new THREE.Vector3(),
  hasScrolled: false,
  /** 0..1 blend into the research volume, used by the raymarcher */
  reduceMotion: false,
};

export function damp(current: number, target: number, lambda: number, dt: number) {
  return THREE.MathUtils.damp(current, target, lambda, dt);
}
