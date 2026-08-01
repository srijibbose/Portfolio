'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { frame } from '@/state/frame';
import { useUI } from '@/state/ui';
import { palette } from '@/gl/palette';
import { makeToon, gradeToon } from '@/gl/materials/toon';
import { offsetAt, headingAt } from '@/gl/path';
import { SCRIPT } from '@/content/script';

/* ── proportions (metres) ─────────────────────────────────────────────── */
const HIP_Y = 0.93;
const THIGH = 0.44;
const SHIN = 0.42;
const TORSO = 0.52;
const UPPER_ARM = 0.29;
const FOREARM = 0.26;

/* ── idle finite state machine ────────────────────────────────────────── */
const IDLE_SHIFT = 8;
const IDLE_PHONE = 20;
const IDLE_SIT = 45;
const IDLE_SLEEP = 90;

type W = {
  walk: number;
  run: number;
  shift: number;
  phone: number;
  sit: number;
  sleep: number;
  wave: number;
  point: number;
  present: number;
  think: number;
  proud: number;
  tired: number;
  startle: number;
};

const zeroW = (): W => ({
  walk: 0,
  run: 0,
  shift: 0,
  phone: 0,
  sit: 0,
  sleep: 0,
  wave: 0,
  point: 0,
  present: 0,
  think: 0,
  proud: 0,
  tired: 0,
  startle: 0,
});

/** Which emote is armed at this point on the path, and for how long. */
function emoteAt(progress: number): { key: keyof W | null; t: number } {
  let best: { at: number; emote?: string } | null = null;
  for (const l of SCRIPT) {
    if (progress >= l.at) best = l;
    else break;
  }
  if (!best?.emote) return { key: null, t: 0 };
  const dt = progress - best.at;
  const map: Record<string, keyof W> = {
    wave: 'wave',
    goodbye: 'wave',
    present: 'present',
    point: 'point',
    proud: 'proud',
    thinking: 'think',
    tired: 'tired',
  };
  const key = map[best.emote];
  if (!key) return { key: null, t: 0 };
  // hold the emote for roughly two seconds of scrolling, then release
  const window = 0.016;
  return { key, t: dt < window ? 1 - dt / window : 0 };
}

/** He steps out of frame for the fly-through, and thins out over the city. */
function presenceAt(p: number) {
  if (p > 0.664 && p < 0.706) return 0; // inside the volume
  return 1;
}

export function Avatar() {
  const root = useRef<THREE.Group>(null!);
  const body = useRef<THREE.Group>(null!);
  const hips = useRef<THREE.Group>(null!);
  const torso = useRef<THREE.Group>(null!);
  const head = useRef<THREE.Group>(null!);
  const armL = useRef<THREE.Group>(null!);
  const armR = useRef<THREE.Group>(null!);
  const foreL = useRef<THREE.Group>(null!);
  const foreR = useRef<THREE.Group>(null!);
  const legL = useRef<THREE.Group>(null!);
  const legR = useRef<THREE.Group>(null!);
  const shinL = useRef<THREE.Group>(null!);
  const shinR = useRef<THREE.Group>(null!);
  const phone = useRef<THREE.Mesh>(null!);
  const zzz = useRef<THREE.Group>(null!);

  const setIdleStage = useUI((s) => s.setIdleStage);

  const mats = useMemo(() => {
    const skin = makeToon({ color: '#C08A5E', bands: 3, rimStrength: 0.5 });
    const hoodie = makeToon({ color: '#48525F', bands: 3, rimStrength: 0.7 });
    const jeans = makeToon({ color: '#2B3648', bands: 3, rimStrength: 0.62 });
    const shoe = makeToon({ color: '#E9E3D8', bands: 2, rimStrength: 0.45 });
    const hair = makeToon({ color: '#241A12', bands: 2, rimStrength: 0.95 });
    const glass = makeToon({
      color: '#0E0E10',
      bands: 2,
      rimStrength: 1.1,
      rimPower: 1.6,
    });
    return { skin, hoodie, jeans, shoe, hair, glass, all: [skin, hoodie, jeans, shoe, hair, glass] };
  }, []);

  useEffect(() => () => mats.all.forEach((m) => m.dispose()), [mats]);

  const w = useRef<W>(zeroW());
  const target = useRef<W>(zeroW());
  const phase = useRef(0);
  const gaze = useRef(new THREE.Vector2());
  const startleT = useRef(0);
  const lastStage = useRef(0);
  const tmp = useRef({
    a: new THREE.Vector3(),
    b: new THREE.Vector3(),
    q: new THREE.Quaternion(),
  });

  useFrame((state, rawDt) => {
    const dt = Math.min(rawDt, 1 / 20);
    const t = state.clock.elapsedTime;
    const p = frame.progress;

    /* ── placement: always relative to the path, never world-absolute ── */
    const lead = 0.0115;
    const u = THREE.MathUtils.clamp(p + lead, 0, 1);
    const heading = headingAt(u);

    // he walks to the right of the line, so the copy on the left stays legible
    offsetAt(u, 2.35, -1.62, 0, tmp.current.a);
    root.current.position.lerp(tmp.current.a, 1 - Math.exp(-9 * dt));
    root.current.rotation.y = THREE.MathUtils.damp(
      root.current.rotation.y,
      heading + (frame.velocity < -0.00004 ? Math.PI * 0.86 : 0),
      4,
      dt,
    );

    /* ── locomotion ──────────────────────────────────────────────── */
    const speed = frame.speed;
    const walking = THREE.MathUtils.clamp(speed * 900, 0, 1);
    const running = THREE.MathUtils.clamp((speed - 0.0011) * 900, 0, 1);

    /* ── idle FSM ────────────────────────────────────────────────── */
    const idle = frame.idleTime;
    const tg = target.current;
    Object.assign(tg, zeroW());

    let stage = 0;
    if (walking < 0.06) {
      if (idle > IDLE_SLEEP) stage = 4;
      else if (idle > IDLE_SIT) stage = 3;
      else if (idle > IDLE_PHONE) stage = 2;
      else if (idle > IDLE_SHIFT) stage = 1;
    }
    if (stage !== lastStage.current) {
      if (lastStage.current >= 2 && stage === 0) startleT.current = 1;
      lastStage.current = stage;
      setIdleStage(stage);
    }

    tg.walk = walking * (1 - running);
    tg.run = running;
    tg.shift = stage === 1 ? 1 : 0;
    tg.phone = stage === 2 ? 1 : 0;
    tg.sit = stage >= 3 ? 1 : 0;
    tg.sleep = stage === 4 ? 1 : 0;

    const em = emoteAt(p);
    if (em.key && walking < 0.85) (tg as never as Record<string, number>)[em.key] = em.t;

    startleT.current = Math.max(0, startleT.current - dt * 1.6);
    tg.startle = startleT.current;

    const cw = w.current;
    for (const k of Object.keys(cw) as (keyof W)[]) {
      const lambda = k === 'startle' ? 14 : k === 'sit' || k === 'sleep' ? 2.4 : 5;
      cw[k] = THREE.MathUtils.damp(cw[k], tg[k], lambda, dt);
    }

    /* ── the walk cycle ──────────────────────────────────────────── */
    const stride = 2.6 + cw.run * 3.4;
    phase.current += dt * (1.9 + speed * 620) * (0.35 + walking + cw.run);
    const ph = phase.current;
    const dir = frame.velocity < 0 ? -1 : 1;
    const loco = Math.min(1, cw.walk + cw.run);

    const swing = Math.sin(ph) * (0.5 + cw.run * 0.35) * loco * dir;
    const swing2 = Math.sin(ph + Math.PI) * (0.5 + cw.run * 0.35) * loco * dir;
    const kneeA = Math.max(0, Math.sin(ph - 0.6)) * (0.9 + cw.run * 0.5) * loco;
    const kneeB = Math.max(0, Math.sin(ph + Math.PI - 0.6)) * (0.9 + cw.run * 0.5) * loco;

    const breathe = Math.sin(t * (cw.sleep > 0.4 ? 0.9 : 1.8)) * 0.5 + 0.5;
    const bob = Math.abs(Math.sin(ph)) * 0.045 * loco;
    const shiftPose = Math.sin(t * 0.55) * cw.shift;

    /* ── compose the pose ────────────────────────────────────────── */
    const sitDrop = cw.sit * 0.42;
    hips.current.position.y = HIP_Y + bob - sitDrop + breathe * 0.006;
    hips.current.rotation.z = shiftPose * 0.05;
    hips.current.rotation.x = cw.sit * 0.18 + cw.sleep * 0.05;

    body.current.rotation.z = shiftPose * 0.03;
    body.current.position.x = shiftPose * 0.035;

    torso.current.rotation.x =
      -0.04 - loco * 0.11 - cw.run * 0.14 + cw.phone * 0.1 + cw.sleep * 0.12 + cw.tired * 0.1;
    torso.current.rotation.y = Math.sin(ph) * 0.07 * loco * dir;
    torso.current.scale.y = 1 + breathe * 0.012;

    // legs
    legL.current.rotation.x = swing * 0.72 + cw.sit * 1.42;
    legR.current.rotation.x = swing2 * 0.72 + cw.sit * 1.35;
    shinL.current.rotation.x = -kneeA - cw.sit * 1.5;
    shinR.current.rotation.x = -kneeB - cw.sit * 1.42;
    legL.current.rotation.z = 0.03 + cw.sit * 0.06;
    legR.current.rotation.z = -0.03 - cw.sit * 0.06;

    // arms — counter-swing, then whatever the emote wants
    const waveOsc = Math.sin(t * 7.5) * 0.42;
    const armIdle = -0.06 + shiftPose * 0.05;

    const rTargetX =
      swing2 * 0.62 * loco +
      armIdle +
      cw.phone * -1.25 +
      cw.sit * -0.35 +
      cw.sleep * -0.12 +
      cw.wave * -2.55 +
      cw.point * -1.5 +
      cw.present * -1.0 +
      cw.think * -1.9 +
      cw.proud * -0.9 +
      cw.startle * -1.1;

    const lTargetX =
      swing * 0.62 * loco +
      armIdle +
      cw.phone * -1.25 +
      cw.sit * -0.3 +
      cw.sleep * -0.1 +
      cw.present * -0.35 +
      cw.proud * -0.9 +
      cw.startle * -0.9;

    armR.current.rotation.x = THREE.MathUtils.damp(armR.current.rotation.x, rTargetX, 9, dt);
    armL.current.rotation.x = THREE.MathUtils.damp(armL.current.rotation.x, lTargetX, 9, dt);

    armR.current.rotation.z = THREE.MathUtils.damp(
      armR.current.rotation.z,
      -0.13 - cw.wave * 0.55 - cw.point * 0.5 - cw.present * 0.7 - cw.proud * 0.75 - cw.phone * 0.28,
      9,
      dt,
    );
    armL.current.rotation.z = THREE.MathUtils.damp(
      armL.current.rotation.z,
      0.13 + cw.proud * 0.75 + cw.present * 0.2 + cw.phone * 0.28,
      9,
      dt,
    );

    foreR.current.rotation.x = THREE.MathUtils.damp(
      foreR.current.rotation.x,
      -0.25 -
        Math.abs(swing2) * 0.35 * loco -
        cw.phone * 0.75 -
        cw.think * 0.95 -
        cw.proud * 1.1 -
        cw.wave * 0.35,
      9,
      dt,
    );
    foreR.current.rotation.z = THREE.MathUtils.damp(
      foreR.current.rotation.z,
      cw.wave * (0.5 + waveOsc),
      12,
      dt,
    );
    foreL.current.rotation.x = THREE.MathUtils.damp(
      foreL.current.rotation.x,
      -0.25 - Math.abs(swing) * 0.35 * loco - cw.phone * 0.75 - cw.proud * 1.1,
      9,
      dt,
    );

    /* ── gaze — head follows the pointer, damped and clamped ─────── */
    const gx = THREE.MathUtils.clamp(frame.pointer.x, -1, 1);
    const gy = THREE.MathUtils.clamp(frame.pointer.y, -1, 1);
    const attentive = 1 - Math.max(cw.sleep, cw.phone * 0.8);
    gaze.current.x = THREE.MathUtils.damp(gaze.current.x, gx * attentive, 3.2, dt);
    gaze.current.y = THREE.MathUtils.damp(gaze.current.y, gy * attentive, 3.2, dt);

    head.current.rotation.y =
      THREE.MathUtils.clamp(gaze.current.x * 0.85, -1.05, 1.05) - Math.sin(ph) * 0.05 * loco * dir;
    head.current.rotation.x =
      THREE.MathUtils.clamp(-gaze.current.y * 0.42, -0.52, 0.52) +
      cw.phone * 0.55 +
      cw.sleep * 0.62 +
      cw.think * 0.18 +
      cw.tired * 0.2 -
      cw.proud * 0.12 +
      Math.sin(t * 0.7) * 0.02;
    head.current.rotation.z = shiftPose * 0.06 + cw.sleep * 0.22 + cw.think * 0.1;

    /* ── props ───────────────────────────────────────────────────── */
    phone.current.visible = cw.phone > 0.06;
    (phone.current.material as THREE.MeshBasicMaterial).opacity = cw.phone;
    zzz.current.visible = cw.sleep > 0.15;
    if (zzz.current.visible) {
      zzz.current.children.forEach((c, i) => {
        const k = (t * 0.42 + i * 0.33) % 1;
        c.position.y = k * 0.5;
        c.position.x = Math.sin(k * 5 + i) * 0.07;
        c.scale.setScalar((0.5 + k * 0.9) * cw.sleep);
        ((c as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity =
          Math.sin(k * Math.PI) * 0.8 * cw.sleep;
      });
    }

    /* ── grade + dissolve at era seams ───────────────────────────── */
    gradeToon(mats.all, {
      rim: palette.accent,
      key: palette.key,
      ambient: palette.ambient,
      time: t,
    });

    const presence = presenceAt(p);
    const wantDissolve = 1 - presence;
    for (const m of mats.all) {
      m.uniforms.uDissolve.value = THREE.MathUtils.damp(
        m.uniforms.uDissolve.value,
        wantDissolve,
        3.5,
        dt,
      );
    }
    root.current.visible = mats.skin.uniforms.uDissolve.value < 0.985;
  });

  const skin = <primitive attach="material" object={mats.skin} />;
  const hoodie = <primitive attach="material" object={mats.hoodie} />;
  const jeans = <primitive attach="material" object={mats.jeans} />;
  const shoe = <primitive attach="material" object={mats.shoe} />;

  return (
    <group ref={root} dispose={null}>
      {/* contact shadow — cheap, and it stops him floating */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0.02]}>
        <circleGeometry args={[0.42, 24]} />
        <meshBasicMaterial color="#000000" transparent opacity={0.32} depthWrite={false} />
      </mesh>

      <group ref={body}>
        <group ref={hips} position={[0, HIP_Y, 0]}>
          {/* ── torso ─────────────────────────────────────────── */}
          <group ref={torso}>
            <mesh position={[0, TORSO * 0.5, 0]} scale={[1.06, 1, 0.72]} castShadow>
              <capsuleGeometry args={[0.185, TORSO * 0.62, 6, 18]} />
              {hoodie}
            </mesh>
            {/* hood bunched at the neck */}
            <mesh position={[0, TORSO * 0.9, -0.07]} scale={[1.1, 0.55, 0.8]}>
              <sphereGeometry args={[0.15, 20, 14]} />
              {hoodie}
            </mesh>

            {/* ── head ──────────────────────────────────────── */}
            <group ref={head} position={[0, TORSO + 0.12, 0]}>
              <mesh position={[0, -0.075, 0]} scale={[0.62, 1, 0.62]}>
                <capsuleGeometry args={[0.06, 0.08, 4, 12]} />
                {skin}
              </mesh>
              <mesh scale={[1, 1.09, 0.94]}>
                <sphereGeometry args={[0.118, 32, 24]} />
                {skin}
              </mesh>
              {/* hair — a cap, swept */}
              <mesh position={[0, 0.022, -0.008]} scale={[1.04, 1.0, 1.03]}>
                <sphereGeometry args={[0.121, 28, 22, 0, Math.PI * 2, 0, Math.PI * 0.56]} />
                <primitive attach="material" object={mats.hair} />
              </mesh>
              <mesh position={[0.03, 0.056, 0.078]} rotation={[0.3, 0, -0.35]} scale={[1, 0.5, 0.55]}>
                <sphereGeometry args={[0.075, 18, 14]} />
                <primitive attach="material" object={mats.hair} />
              </mesh>
              {/* glasses */}
              <group position={[0, 0.006, 0.104]}>
                <mesh position={[-0.045, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
                  <torusGeometry args={[0.037, 0.006, 8, 22]} />
                  <primitive attach="material" object={mats.glass} />
                </mesh>
                <mesh position={[0.045, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
                  <torusGeometry args={[0.037, 0.006, 8, 22]} />
                  <primitive attach="material" object={mats.glass} />
                </mesh>
                <mesh>
                  <boxGeometry args={[0.022, 0.005, 0.005]} />
                  <primitive attach="material" object={mats.glass} />
                </mesh>
              </group>
              {/* sleep motes */}
              <group ref={zzz} position={[0.14, 0.12, 0]} visible={false}>
                {[0, 1, 2].map((i) => (
                  <mesh key={i}>
                    <sphereGeometry args={[0.016, 8, 8]} />
                    <meshBasicMaterial color="#ffffff" transparent opacity={0} depthWrite={false} />
                  </mesh>
                ))}
              </group>
            </group>

            {/* ── arms ──────────────────────────────────────── */}
            <group ref={armR} position={[-0.215, TORSO * 0.86, 0]}>
              <mesh>
                <sphereGeometry args={[0.062, 14, 12]} />
                {hoodie}
              </mesh>
              <mesh position={[0, -UPPER_ARM * 0.5, 0]}>
                <capsuleGeometry args={[0.052, UPPER_ARM * 0.66, 4, 12]} />
                {hoodie}
              </mesh>
              <group ref={foreR} position={[0, -UPPER_ARM, 0]}>
                <mesh>
                  <sphereGeometry args={[0.05, 12, 10]} />
                  {hoodie}
                </mesh>
                <mesh position={[0, -FOREARM * 0.5, 0]}>
                  <capsuleGeometry args={[0.045, FOREARM * 0.62, 4, 12]} />
                  {hoodie}
                </mesh>
                <mesh position={[0, -FOREARM - 0.035, 0]} scale={[1, 1, 0.7]}>
                  <sphereGeometry args={[0.048, 14, 12]} />
                  {skin}
                </mesh>
                <mesh
                  ref={phone}
                  position={[0.055, -FOREARM - 0.04, 0.03]}
                  rotation={[0.4, 0, 0.2]}
                  visible={false}
                >
                  <planeGeometry args={[0.055, 0.1]} />
                  <meshBasicMaterial color="#9FE8FF" transparent opacity={0} side={THREE.DoubleSide} />
                </mesh>
              </group>
            </group>

            <group ref={armL} position={[0.215, TORSO * 0.86, 0]}>
              <mesh>
                <sphereGeometry args={[0.062, 14, 12]} />
                {hoodie}
              </mesh>
              <mesh position={[0, -UPPER_ARM * 0.5, 0]}>
                <capsuleGeometry args={[0.052, UPPER_ARM * 0.66, 4, 12]} />
                {hoodie}
              </mesh>
              <group ref={foreL} position={[0, -UPPER_ARM, 0]}>
                <mesh>
                  <sphereGeometry args={[0.05, 12, 10]} />
                  {hoodie}
                </mesh>
                <mesh position={[0, -FOREARM * 0.5, 0]}>
                  <capsuleGeometry args={[0.045, FOREARM * 0.62, 4, 12]} />
                  {hoodie}
                </mesh>
                <mesh position={[0, -FOREARM - 0.035, 0]} scale={[1, 1, 0.7]}>
                  <sphereGeometry args={[0.048, 14, 12]} />
                  {skin}
                </mesh>
              </group>
            </group>
          </group>

          {/* ── legs ────────────────────────────────────────── */}
          <mesh position={[0, -0.02, 0]} scale={[1.15, 0.62, 0.86]}>
            <sphereGeometry args={[0.175, 18, 14]} />
            {jeans}
          </mesh>

          <group ref={legR} position={[-0.095, 0, 0]}>
            <mesh position={[0, -THIGH * 0.5, 0]}>
              <capsuleGeometry args={[0.076, THIGH * 0.6, 4, 12]} />
              {jeans}
            </mesh>
            <group ref={shinR} position={[0, -THIGH, 0]}>
              <mesh>
                <sphereGeometry args={[0.068, 12, 10]} />
                {jeans}
              </mesh>
              <mesh position={[0, -SHIN * 0.5, 0]}>
                <capsuleGeometry args={[0.061, SHIN * 0.62, 4, 12]} />
                {jeans}
              </mesh>
              <mesh position={[0, -SHIN - 0.02, 0.035]} scale={[1, 0.62, 1.9]}>
                <sphereGeometry args={[0.062, 14, 12]} />
                {shoe}
              </mesh>
            </group>
          </group>

          <group ref={legL} position={[0.095, 0, 0]}>
            <mesh position={[0, -THIGH * 0.5, 0]}>
              <capsuleGeometry args={[0.076, THIGH * 0.6, 4, 12]} />
              {jeans}
            </mesh>
            <group ref={shinL} position={[0, -THIGH, 0]}>
              <mesh>
                <sphereGeometry args={[0.068, 12, 10]} />
                {jeans}
              </mesh>
              <mesh position={[0, -SHIN * 0.5, 0]}>
                <capsuleGeometry args={[0.061, SHIN * 0.62, 4, 12]} />
                {jeans}
              </mesh>
              <mesh position={[0, -SHIN - 0.02, 0.035]} scale={[1, 0.62, 1.9]}>
                <sphereGeometry args={[0.062, 14, 12]} />
                {shoe}
              </mesh>
            </group>
          </group>
        </group>
      </group>
    </group>
  );
}
