'use client';

import { useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Label } from '@/gl/Label';
import { Focusable } from '@/gl/Focusable';
import { offsetAt, pointAt, headingAt } from '@/gl/path';
import { useActiveRange, localOf } from '@/gl/useActiveRange';

const START = 0.235;
const END = 0.35;

const ROWS = 5;
const PER_ROW = 34;
const RACKS = ROWS * 2 * PER_ROW;
const LIGHTS_PER_RACK = 7;
const LIGHTS = RACKS * LIGHTS_PER_RACK;

function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

/**
 * "You can't back up what you don't know you have. So the first thing I built
 * wasn't the backup. It was the map."
 *
 * The room is dark until the discovery service runs — then it turns out to be
 * far bigger than it looked.
 */
export function VMware() {
  const active = useActiveRange(START, END);
  const racks = useRef<THREE.InstancedMesh>(null!);
  const lights = useRef<THREE.InstancedMesh>(null!);
  const sweep = useRef<THREE.PointLight>(null!);

  const floor = useMemo(() => pointAt(0.29, new THREE.Vector3()), []);

  const lightMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uReveal: { value: 0 },
          uTime: { value: 0 },
          uFail: { value: 0 },
          uCoolant: { value: new THREE.Color('#7FE3E8') },
          uSteel: { value: new THREE.Color('#5B8FB9') },
        },
        vertexShader: /* glsl */ `
          attribute float aOrder;
          attribute float aHue;
          attribute float aRegion;
          uniform float uReveal;
          uniform float uTime;
          uniform float uFail;
          varying float vOn;
          varying float vHue;
          void main() {
            float on    = smoothstep(aOrder, aOrder + 0.015, uReveal);
            float pulse = exp(-max(0.0, uReveal - aOrder) * 26.0) * 2.4;
            float flick = 0.78 + 0.22 * sin(uTime * (5.0 + aHue * 13.0) + aHue * 44.0);
            float dead  = mix(1.0, 0.02, uFail * step(aRegion, 0.34));
            vOn = on * (1.0 + pulse) * flick * dead;
            vHue = aHue;
            gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          precision mediump float;
          uniform vec3 uCoolant;
          uniform vec3 uSteel;
          varying float vOn;
          varying float vHue;
          void main() {
            if (vOn < 0.01) discard;
            vec3 c = mix(uCoolant, uSteel, vHue * 0.75);
            gl_FragColor = vec4(c * (0.35 + vOn * 1.5), min(1.0, vOn));
          }
        `,
      }),
    [],
  );

  useLayoutEffect(() => {
    if (!racks.current || !lights.current) return;
    const r = rng(6612);
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const p = new THREE.Vector3();
    const s = new THREE.Vector3();
    const e = new THREE.Euler();

    const order = new Float32Array(LIGHTS);
    const hue = new Float32Array(LIGHTS);
    const region = new Float32Array(LIGHTS);

    let li = 0;
    for (let row = 0; row < ROWS; row++) {
      for (const sign of [-1, 1]) {
        for (let i = 0; i < PER_ROW; i++) {
          const idx = (row * 2 + (sign > 0 ? 1 : 0)) * PER_ROW + i;
          const u = 0.232 + (i / PER_ROW) * 0.122;
          const dist = sign * (4.2 + row * 6.2);
          offsetAt(u, dist, -1.62, 0, p);

          const h = 3.1 + r() * 0.9;
          e.set(0, headingAt(u), 0);
          q.setFromEuler(e);
          s.set(2.3, h, 1.15);
          m.compose(p.clone().setY(p.y + h / 2), q, s);
          racks.current.setMatrixAt(idx, m);

          // the discovery order: nearest first, then outward in cascades
          const baseOrder = (i / PER_ROW) * 0.62 + (row / ROWS) * 0.34 + r() * 0.03;

          // indicator strip on the aisle-facing side
          const lp = new THREE.Vector3();
          for (let k = 0; k < LIGHTS_PER_RACK; k++) {
            offsetAt(u, dist - sign * 1.18, -1.62, 0, lp);
            lp.y += 0.45 + (k / LIGHTS_PER_RACK) * (h - 0.85);
            s.set(0.1, 0.1, 0.95);
            m.compose(lp, q, s);
            lights.current.setMatrixAt(li, m);
            order[li] = Math.min(0.95, baseOrder + k * 0.004 + r() * 0.02);
            hue[li] = r();
            region[li] = (i / PER_ROW) * 0.6 + row * 0.08;
            li++;
          }
        }
      }
    }

    racks.current.instanceMatrix.needsUpdate = true;
    lights.current.instanceMatrix.needsUpdate = true;
    lights.current.geometry.setAttribute('aOrder', new THREE.InstancedBufferAttribute(order, 1));
    lights.current.geometry.setAttribute('aHue', new THREE.InstancedBufferAttribute(hue, 1));
    lights.current.geometry.setAttribute('aRegion', new THREE.InstancedBufferAttribute(region, 1));
  }, [floor, active]);

  useFrame((state) => {
    if (!active) return;
    const local = localOf(START, END);
    const reveal = THREE.MathUtils.clamp((local - 0.14) / 0.5, 0, 1);
    lightMat.uniforms.uReveal.value = reveal;
    lightMat.uniforms.uTime.value = state.clock.elapsedTime;

    // the failure, and the un-failure — the only time the site runs backwards
    const fail =
      THREE.MathUtils.clamp((local - 0.64) / 0.06, 0, 1) *
      (1 - THREE.MathUtils.clamp((local - 0.78) / 0.1, 0, 1));
    lightMat.uniforms.uFail.value = fail;

    if (sweep.current) {
      const u = 0.232 + reveal * 0.122;
      offsetAt(u, 0, 0.4, 0, sweep.current.position);
      sweep.current.intensity = 40 + (1 - Math.abs(reveal - 0.5) * 2) * 90;
    }
  });

  const discovery = useMemo(() => offsetAt(0.336, 3.4, 0.9, 0, new THREE.Vector3()), []);

  if (!active) return null;

  return (
    <group>
      <mesh position={[floor.x, floor.y - 1.63, floor.z]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[220, 48]} />
        <meshStandardMaterial color="#16222C" roughness={0.35} metalness={0.5} />
      </mesh>
      <mesh position={[floor.x, floor.y + 8.5, floor.z]} rotation={[Math.PI / 2, 0, 0]}>
        <circleGeometry args={[220, 48]} />
        <meshStandardMaterial color="#070C11" roughness={1} side={THREE.DoubleSide} />
      </mesh>

      <instancedMesh ref={racks} args={[undefined, undefined, RACKS]} frustumCulled={false}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          color="#3E525F"
          emissive="#0E2029"
          emissiveIntensity={0.6}
          roughness={0.45}
          metalness={0.45}
        />
      </instancedMesh>

      <instancedMesh ref={lights} args={[undefined, undefined, LIGHTS]} material={lightMat} frustumCulled={false}>
        <boxGeometry args={[1, 1, 1]} />
      </instancedMesh>

      <pointLight ref={sweep} color="#7FE3E8" distance={46} decay={2} />

      <Label position={[floor.x - 12, floor.y + 6.2, floor.z + 6]} scale={0.75}>
        <span className="world-note">
          VCF · vSphere · vSAN · NSX-T
          <br />
          <em>discovered, not declared</em>
        </span>
      </Label>

      <Focusable slug="backup-restore-discovery" position={[discovery.x, discovery.y, discovery.z]}>
        <mesh>
          <torusKnotGeometry args={[0.55, 0.16, 96, 12]} />
          <meshStandardMaterial
            color="#12212B"
            emissive="#7FE3E8"
            emissiveIntensity={0.7}
            roughness={0.3}
            metalness={0.4}
          />
        </mesh>
      </Focusable>
      <Label position={[discovery.x, discovery.y - 1.25, discovery.z]} scale={0.42} align="center">
        <span className="obj-label">
          <em>2021</em>Backup &amp; Restore Discovery
        </span>
      </Label>
    </group>
  );
}
