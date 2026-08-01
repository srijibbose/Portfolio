'use client';

import { useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Label } from '@/gl/Label';
import { Focusable } from '@/gl/Focusable';
import { offsetAt, pointAt } from '@/gl/path';
import { useActiveRange, localOf } from '@/gl/useActiveRange';

const START = 0.35;
const END = 0.585;

const BUILDINGS = 2600;
const TRANSACTIONS = 2400;
const ARCS = 220;

function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

/* ── the city ──────────────────────────────────────────────────────────── */

function City({
  positions,
  fraudFlags,
}: {
  positions: THREE.Vector3[];
  fraudFlags: Float32Array;
}) {
  const mesh = useRef<THREE.InstancedMesh>(null!);

  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uSodium: { value: new THREE.Color('#FFB65C') },
          uElectric: { value: new THREE.Color('#7FB3FF') },
          uAlarm: { value: new THREE.Color('#FF4A4A') },
          uAlert: { value: 0 },
          uCool: { value: 0 },
          uFog: { value: new THREE.Color('#080A14') },
          uFogNear: { value: 90 },
          uFogFar: { value: 1100 },
        },
        vertexShader: /* glsl */ `
          attribute float aSeed;
          attribute float aFraud;
          varying vec2  vUv;
          varying float vSeed;
          varying float vFraud;
          varying float vUp;
          varying float vDepth;
          void main() {
            vUv = uv;
            vSeed = aSeed;
            vFraud = aFraud;
            vUp = abs(normal.y);
            vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
            vDepth = -mv.z;
            gl_Position = projectionMatrix * mv;
          }
        `,
        fragmentShader: /* glsl */ `
          precision mediump float;
          uniform float uTime, uAlert, uCool, uFogNear, uFogFar;
          uniform vec3  uSodium, uElectric, uAlarm, uFog;
          varying vec2  vUv;
          varying float vSeed, vFraud, vUp, vDepth;

          float hash(vec2 p) {
            return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
          }

          void main() {
            vec3 base = vec3(0.012, 0.014, 0.022);

            // windows — a grid, most of them dark
            vec2 grid = vec2(3.0, 9.0);
            vec2 cell = floor(vUv * grid);
            vec2 f = fract(vUv * grid);
            float h = hash(cell + vSeed * 91.7);
            float win = step(0.26, f.x) * step(f.x, 0.74) * step(0.28, f.y) * step(f.y, 0.68);
            float lit = step(0.66, h) * win * (1.0 - vUp);

            float flick = step(0.985, hash(cell + floor(uTime * 0.7) + vSeed));
            lit *= (1.0 - flick * 0.85);

            vec3 warm = mix(uSodium, uElectric, step(0.72, hash(cell + vSeed * 13.0)));
            warm = mix(warm, mix(uSodium, vec3(0.75, 0.82, 0.95), 0.55), uCool);

            vec3 col = base + warm * lit * 0.85;

            // the district that behaves differently
            float pulse = 0.5 + 0.5 * sin(uTime * 3.4 + vSeed * 6.28);
            col = mix(col, uAlarm * (0.25 + pulse * 1.5), vFraud * uAlert * (0.35 + lit));

            float fogF = smoothstep(uFogNear, uFogFar, vDepth);
            col = mix(col, uFog, fogF);

            gl_FragColor = vec4(col, 1.0);
          }
        `,
      }),
    [],
  );

  useLayoutEffect(() => {
    const r = rng(3312);
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const s = new THREE.Vector3();
    const seeds = new Float32Array(BUILDINGS);
    for (let i = 0; i < BUILDINGS; i++) {
      const p = positions[i];
      const h = 3 + Math.pow(r(), 2.6) * 34;
      const w = 4 + r() * 9;
      const d = 4 + r() * 9;
      q.setFromEuler(new THREE.Euler(0, r() * 6.28, 0));
      s.set(w, h, d);
      m.compose(new THREE.Vector3(p.x, h / 2, p.z), q, s);
      mesh.current.setMatrixAt(i, m);
      seeds[i] = r();
    }
    mesh.current.instanceMatrix.needsUpdate = true;
    mesh.current.geometry.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seeds, 1));
    mesh.current.geometry.setAttribute('aFraud', new THREE.InstancedBufferAttribute(fraudFlags, 1));
  }, [positions, fraudFlags]);

  useFrame((state) => {
    const local = localOf(START, END);
    mat.uniforms.uTime.value = state.clock.elapsedTime;
    mat.uniforms.uAlert.value = THREE.MathUtils.clamp((local - 0.46) / 0.08, 0, 1) *
      (1 - THREE.MathUtils.clamp((local - 0.7) / 0.1, 0, 1));
    mat.uniforms.uCool.value = THREE.MathUtils.clamp((local - 0.82) / 0.16, 0, 1);
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, BUILDINGS]} material={mat} frustumCulled={false}>
      <boxGeometry args={[1, 1, 1]} />
    </instancedMesh>
  );
}

/* ── traffic: every light is a person about to trust a system with money ── */

function Transactions({ positions }: { positions: THREE.Vector3[] }) {
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uRate: { value: 0 },
          uElectric: { value: new THREE.Color('#7FB3FF') },
          uAlarm: { value: new THREE.Color('#FF4A4A') },
        },
        vertexShader: /* glsl */ `
          attribute vec3  aStart;
          attribute vec3  aEnd;
          attribute float aOffset;
          attribute float aSpeed;
          attribute float aArc;
          attribute float aBad;
          uniform float uTime, uRate;
          varying float vA;
          varying float vBad;
          void main() {
            float t = fract(aOffset + uTime * aSpeed * (0.35 + uRate));
            vec3 p = mix(aStart, aEnd, t);
            p.y += sin(t * 3.14159) * aArc;
            vec4 mv = modelViewMatrix * vec4(p, 1.0);
            vA = sin(t * 3.14159) * uRate;
            vBad = aBad;
            gl_PointSize = (2.2 + aArc * 0.03) * (260.0 / -mv.z);
            gl_Position = projectionMatrix * mv;
          }
        `,
        fragmentShader: /* glsl */ `
          precision mediump float;
          uniform vec3 uElectric, uAlarm;
          varying float vA, vBad;
          void main() {
            vec2 c = gl_PointCoord - 0.5;
            float d = 1.0 - smoothstep(0.1, 0.5, length(c));
            if (d < 0.01 || vA < 0.01) discard;
            gl_FragColor = vec4(mix(uElectric, uAlarm, vBad), d * vA * 0.85);
          }
        `,
      }),
    [],
  );

  const geo = useMemo(() => {
    const r = rng(881);
    const g = new THREE.BufferGeometry();
    const pos = new Float32Array(TRANSACTIONS * 3);
    const start = new Float32Array(TRANSACTIONS * 3);
    const end = new Float32Array(TRANSACTIONS * 3);
    const offset = new Float32Array(TRANSACTIONS);
    const speed = new Float32Array(TRANSACTIONS);
    const arc = new Float32Array(TRANSACTIONS);
    const bad = new Float32Array(TRANSACTIONS);
    for (let i = 0; i < TRANSACTIONS; i++) {
      const a = positions[Math.floor(r() * positions.length)];
      const b = positions[Math.floor(r() * positions.length)];
      start.set([a.x, 6 + r() * 24, a.z], i * 3);
      end.set([b.x, 6 + r() * 24, b.z], i * 3);
      offset[i] = r();
      speed[i] = 0.05 + r() * 0.12;
      arc[i] = 12 + r() * 46;
      bad[i] = r() > 0.94 ? 1 : 0;
    }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('aStart', new THREE.BufferAttribute(start, 3));
    g.setAttribute('aEnd', new THREE.BufferAttribute(end, 3));
    g.setAttribute('aOffset', new THREE.BufferAttribute(offset, 1));
    g.setAttribute('aSpeed', new THREE.BufferAttribute(speed, 1));
    g.setAttribute('aArc', new THREE.BufferAttribute(arc, 1));
    g.setAttribute('aBad', new THREE.BufferAttribute(bad, 1));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5);
    return g;
  }, [positions]);

  useFrame((state) => {
    const local = localOf(START, END);
    mat.uniforms.uTime.value = state.clock.elapsedTime;
    mat.uniforms.uRate.value = THREE.MathUtils.clamp((local - 0.4) / 0.14, 0, 1);
  });

  return <points geometry={geo} material={mat} frustumCulled={false} />;
}

function ArcLines({ positions }: { positions: THREE.Vector3[] }) {
  const geo = useMemo(() => {
    const r = rng(1290);
    const pts: number[] = [];
    for (let i = 0; i < ARCS; i++) {
      const a = positions[Math.floor(r() * positions.length)];
      const b = positions[Math.floor(r() * positions.length)];
      const h = 14 + r() * 44;
      const segs = 14;
      for (let k = 0; k < segs; k++) {
        const t0 = k / segs;
        const t1 = (k + 1) / segs;
        for (const t of [t0, t1]) {
          pts.push(
            THREE.MathUtils.lerp(a.x, b.x, t),
            8 + Math.sin(t * Math.PI) * h,
            THREE.MathUtils.lerp(a.z, b.z, t),
          );
        }
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    return g;
  }, [positions]);

  return (
    <lineSegments geometry={geo} frustumCulled={false}>
      <lineBasicMaterial color="#7FB3FF" transparent opacity={0.06} blending={THREE.AdditiveBlending} depthWrite={false} />
    </lineSegments>
  );
}

/* ── the rules firing, in order, in the sky ────────────────────────────── */

function DecisionTree() {
  const group = useRef<THREE.Group>(null!);
  const mat = useRef<THREE.LineBasicMaterial>(null!);
  const nodes = useRef<THREE.InstancedMesh>(null!);

  const anchor = useMemo(() => offsetAt(0.492, -34, 16, 0, new THREE.Vector3()), []);

  const { geo, nodePos } = useMemo(() => {
    const r = rng(455);
    const pts: number[] = [];
    const np: THREE.Vector3[] = [];
    const depth = 5;
    const place = (x: number, y: number, d: number) => {
      np.push(new THREE.Vector3(x, y, 0));
      if (d >= depth) return;
      const spread = 13 / (d + 1.1);
      for (const dir of [-1, 1]) {
        const nx = x + dir * spread * (0.6 + r() * 0.7);
        const ny = y - 3.6;
        pts.push(x, y, 0, nx, ny, 0);
        place(nx, ny, d + 1);
      }
    };
    place(0, 16, 0);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    return { geo: g, nodePos: np };
  }, []);

  useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    nodePos.forEach((p, i) => {
      m.makeTranslation(p.x, p.y, p.z);
      nodes.current.setMatrixAt(i, m);
    });
    nodes.current.instanceMatrix.needsUpdate = true;
  }, [nodePos]);

  useFrame((state) => {
    const local = localOf(START, END);
    const k = THREE.MathUtils.clamp((local - 0.5) / 0.14, 0, 1);
    const flicker = 0.75 + 0.25 * Math.sin(state.clock.elapsedTime * 6);
    if (mat.current) mat.current.opacity = k * 0.5 * flicker;
    group.current.visible = k > 0.01;
    group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.15) * 0.12;
  });

  return (
    <group ref={group} position={anchor}>
      <lineSegments geometry={geo}>
        <lineBasicMaterial ref={mat} color="#7FB3FF" transparent opacity={0} depthWrite={false} blending={THREE.AdditiveBlending} />
      </lineSegments>
      <instancedMesh ref={nodes} args={[undefined, undefined, nodePos.length]} frustumCulled={false}>
        <sphereGeometry args={[0.32, 10, 8]} />
        <meshBasicMaterial color="#BFD8FF" toneMapped={false} />
      </instancedMesh>
      <Label position={[0, 19, 0]} scale={0.9} align="center">
        <span className="world-note">
          <em>rules firing, in order</em>
        </span>
      </Label>
    </group>
  );
}

/* ── the machine running hot ───────────────────────────────────────────── */

function TheMachine() {
  const ref = useRef<THREE.InstancedMesh>(null!);
  const mat = useRef<THREE.MeshStandardMaterial>(null!);
  const COUNT = 90;
  const anchor = useMemo(() => offsetAt(0.556, 16, -6, 0, new THREE.Vector3()), []);

  useLayoutEffect(() => {
    const r = rng(707);
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const s = new THREE.Vector3();
    for (let i = 0; i < COUNT; i++) {
      q.setFromEuler(new THREE.Euler(r() * 0.4, r() * 6.28, r() * 0.4));
      s.set(1 + r() * 5, 1 + r() * 5, 1 + r() * 5);
      m.compose(
        new THREE.Vector3((r() - 0.5) * 42, (r() - 0.5) * 26, (r() - 0.5) * 42),
        q,
        s,
      );
      ref.current.setMatrixAt(i, m);
    }
    ref.current.instanceMatrix.needsUpdate = true;
  }, []);

  useFrame((state) => {
    const local = localOf(START, END);
    const cool = THREE.MathUtils.clamp((local - 0.8) / 0.18, 0, 1);
    if (mat.current) {
      mat.current.emissive.setRGB(1 - cool * 0.75, 0.42 + cool * 0.1, 0.12 + cool * 0.72);
      mat.current.emissiveIntensity = 1.5 - cool * 1.25;
    }
    ref.current.rotation.y = state.clock.elapsedTime * 0.03;
  });

  return (
    <instancedMesh ref={ref} position={anchor} args={[undefined, undefined, COUNT]} frustumCulled={false}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial ref={mat} color="#150C06" roughness={0.7} emissive="#FF6A1E" emissiveIntensity={1.4} />
    </instancedMesh>
  );
}

/* ── era ───────────────────────────────────────────────────────────────── */

const TATA_PROJECTS = [
  { slug: 'anonymous-journey', u: 0.408, side: -9, up: -3, label: 'Anonymous Journey' },
  { slug: 'consumer-service', u: 0.418, side: 8, up: -5, label: 'Consumer Service' },
  { slug: 'user-consent-service', u: 0.428, side: -11, up: -7, label: 'User Consent Service' },
  { slug: 'sso-admin-console', u: 0.438, side: 10, up: -4, label: 'SSO Admin Console' },
  { slug: 'centralised-recaptcha-engine', u: 0.448, side: -8, up: -6, label: 'reCAPTCHA Engine' },
  { slug: 'company-documentation-portal', u: 0.458, side: 9, up: -8, label: 'Documentation Portal' },
  { slug: 'fraud-risk-management', u: 0.5, side: 11, up: -4, label: 'Fraud & Risk Management' },
  { slug: 'loyalty', u: 0.522, side: -10, up: -7, label: 'Loyalty' },
  { slug: 'cost-optimisation', u: 0.566, side: -9, up: -3, label: 'Cost Optimisation' },
];

export function Tata() {
  const active = useActiveRange(START, END, 0.05);

  const { positions, fraudFlags, centre } = useMemo(() => {
    const r = rng(20220);
    const pos: THREE.Vector3[] = [];
    const flags = new Float32Array(BUILDINGS);
    const tmp = new THREE.Vector3();
    for (let i = 0; i < BUILDINGS; i++) {
      const u = 0.325 + r() * 0.31;
      const side = (r() - 0.5) * 1300;
      offsetAt(u, side, 0, (r() - 0.5) * 120, tmp);
      pos.push(new THREE.Vector3(tmp.x, 0, tmp.z));
      const inDistrict = u > 0.468 && u < 0.492 && side > 40 && side < 190;
      flags[i] = inDistrict ? 1 : 0;
    }
    return { positions: pos, fraudFlags: flags, centre: pointAt(0.46, new THREE.Vector3()) };
  }, []);

  if (!active) return null;

  return (
    <group>
      <mesh position={[centre.x, 0, centre.z]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[900, 48]} />
        <meshBasicMaterial color="#020306" />
      </mesh>

      <City positions={positions} fraudFlags={fraudFlags} />
      <ArcLines positions={positions} />
      <Transactions positions={positions} />
      <DecisionTree />
      <TheMachine />

      {TATA_PROJECTS.map((p) => {
        const v = offsetAt(p.u, p.side, p.up, 0, new THREE.Vector3());
        return (
          <group key={p.slug}>
            <Focusable slug={p.slug} position={[v.x, v.y, v.z]} lift={0.5}>
              <mesh>
                <icosahedronGeometry args={[0.62, 1]} />
                <meshStandardMaterial
                  color="#0D1220"
                  emissive="#FFB65C"
                  emissiveIntensity={0.55}
                  roughness={0.35}
                  metalness={0.3}
                  flatShading
                />
              </mesh>
              <mesh scale={1.5}>
                <icosahedronGeometry args={[0.62, 0]} />
                <meshBasicMaterial color="#7FB3FF" wireframe transparent opacity={0.16} />
              </mesh>
            </Focusable>
            <Label position={[v.x, v.y - 1.15, v.z]} scale={0.42} align="center">
              <span className="obj-label">{p.label}</span>
            </Label>
          </group>
        );
      })}
    </group>
  );
}
