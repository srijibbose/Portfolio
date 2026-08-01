'use client';

import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { frame } from '@/state/frame';
import { useUI } from '@/state/ui';
import { palette, updatePalette } from '@/gl/palette';
import { pointAt } from '@/gl/path';
import { eraAt, yearAt } from '@/content/journey';

/**
 * The one camera. Its position is a pure function of journey progress along the
 * spline; everything else in the site derives from that number.
 */

/** Tangent of the camera pitch. The city is beneath you; look at it. */
function lookPitch(p: number) {
  const over = (a: number, b: number, amt: number) =>
    amt *
    THREE.MathUtils.smoothstep(p, a - 0.025, a + 0.03) *
    (1 - THREE.MathUtils.smoothstep(p, b - 0.035, b + 0.02));
  return over(0.352, 0.585, 0.30) + over(0.752, 0.795, 0.20);
}

export function JourneyDirector() {
  const { camera, scene } = useThree();
  const setEra = useUI((s) => s.setEra);
  const setYear = useUI((s) => s.setYear);

  const prev = useRef(0);
  const look = useRef(new THREE.Vector3(0, 1.7, -6));
  const pos = useRef(new THREE.Vector3(0, 1.7, 26));
  const tmp = useRef({
    a: new THREE.Vector3(),
    b: new THREE.Vector3(),
    c: new THREE.Vector3(),
  });
  const acc = useRef(0);

  useFrame((state, rawDt) => {
    const dt = Math.min(rawDt, 1 / 20);
    const t = state.clock.elapsedTime;
    const p = frame.progress;

    /* ── derive velocity and idleness from progress ──────────────── */
    const dp = (p - prev.current) / Math.max(dt, 1e-4);
    prev.current = p;
    frame.velocity = THREE.MathUtils.damp(frame.velocity, dp, 8, dt);
    frame.speed = THREE.MathUtils.damp(frame.speed, Math.abs(dp), 6, dt);
    if (Math.abs(dp) > 0.00002) frame.idleTime = 0;
    else frame.idleTime += dt;

    updatePalette(p);

    /* ── fog + background cross-fade ─────────────────────────────── */
    const fog = scene.fog as THREE.Fog;
    if (fog) {
      fog.color.copy(palette.fog);
      fog.near = palette.fogNear;
      fog.far = palette.fogFar;
    }
    (scene.background as THREE.Color)?.copy(palette.bg);

    /* ── camera on the spline ────────────────────────────────────── */
    const { a, b, c } = tmp.current;
    pointAt(p, a);

    // it never sits perfectly still — stillness reads as broken
    const drift = new THREE.Vector3(
      Math.sin(t * 0.21) * 0.22 + Math.sin(t * 0.07) * 0.3,
      Math.sin(t * 0.29) * 0.16 + Math.sin(t * 0.11) * 0.12,
      0,
    );

    // look a little way down the path, and bias toward the avatar's side
    const ahead = THREE.MathUtils.clamp(p + 0.016, 0, 1);
    pointAt(ahead, b);
    pointAt(THREE.MathUtils.clamp(p + 0.009, 0, 1), c);
    b.lerp(c, 0.3);
    b.y -= a.distanceTo(b) * lookPitch(p);

    // focus push: dolly toward the opened project
    const wantFocus = frame.focused ? 1 : 0;
    frame.focus = THREE.MathUtils.damp(frame.focus, wantFocus, 3.0, dt);
    const f = frame.focus * frame.focus * (3 - 2 * frame.focus);

    a.add(drift);
    if (f > 0.001) {
      const fp = frame.focusPoint;
      const dolly = new THREE.Vector3().copy(fp).sub(a).normalize().multiplyScalar(1.2);
      a.lerp(new THREE.Vector3().copy(fp).sub(dolly).add(new THREE.Vector3(0, 0.25, 0)), f * 0.7);
      b.lerp(fp, f * 0.92);
    }

    pos.current.lerp(a, 1 - Math.exp(-6 * dt));
    look.current.lerp(b, 1 - Math.exp(-5 * dt));
    camera.position.copy(pos.current);
    camera.lookAt(look.current);

    // gentle roll into the curves, and a fov breath under speed
    const roll = THREE.MathUtils.clamp(frame.velocity * 120, -0.045, 0.045);
    camera.rotation.z += roll;

    const cam = camera as THREE.PerspectiveCamera;
    const targetFov = 46 - f * 12 + Math.min(frame.speed * 900, 1) * 3;
    if (Math.abs(cam.fov - targetFov) > 0.01) {
      cam.fov = THREE.MathUtils.damp(cam.fov, targetFov, 4, dt);
      cam.updateProjectionMatrix();
    }

    /* ── gaze target for the avatar ──────────────────────────────── */
    frame.gazeTarget
      .set(frame.pointer.x, frame.pointer.y, 0.5)
      .unproject(camera);

    /* ── era + year, throttled into React ────────────────────────── */
    acc.current += dt;
    if (acc.current > 0.12) {
      acc.current = 0;
      setEra(eraAt(p).id);
      setYear(yearAt(p));
    }
  }, -100);

  return null;
}
