'use client';

import { useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Label } from '@/gl/Label';
import { Focusable } from '@/gl/Focusable';
import { Motes } from '@/gl/Motes';
import { offsetAt, pointAt } from '@/gl/path';
import { useActiveRange, localOf } from '@/gl/useActiveRange';

const START = 0.585;
const END = 0.782;

const MODALITIES = ['T1', 'T1ce', 'T2', 'FLAIR'];

/* ── the volume ────────────────────────────────────────────────────────── */

const volumeVert = /* glsl */ `
  uniform mat4 uModelInv;
  varying vec3 vOrigin;
  varying vec3 vDirection;
  void main() {
    vOrigin = (uModelInv * vec4(cameraPosition, 1.0)).xyz;
    vDirection = position - vOrigin;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const volumeFrag = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform float uModality;   // 0..3, fractional — the cross-fade
  uniform float uSeg;        // segmentation reveal
  uniform float uSteps;
  uniform float uOpacity;

  varying vec3 vOrigin;
  varying vec3 vDirection;

  /* ── noise ─────────────────────────────────────────────────── */
  float hash13(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.yzx + 33.33);
    return fract((p.x + p.y) * p.z);
  }
  float vnoise(vec3 x) {
    vec3 i = floor(x), f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash13(i + vec3(0,0,0)), hash13(i + vec3(1,0,0)), f.x),
          mix(hash13(i + vec3(0,1,0)), hash13(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hash13(i + vec3(0,0,1)), hash13(i + vec3(1,0,1)), f.x),
          mix(hash13(i + vec3(0,1,1)), hash13(i + vec3(1,1,1)), f.x), f.y),
      f.z);
  }
  float fbm(vec3 p) {
    float a = 0.5, s = 0.0;
    for (int i = 0; i < 4; i++) { s += a * vnoise(p); p *= 2.03; a *= 0.5; }
    return s;
  }

  /* ── the synthetic brain ───────────────────────────────────── */
  // Representative, not real: no dataset, no scan, no patient.
  float shell(vec3 p) {
    vec3 q = p / vec3(0.395, 0.325, 0.455);
    float d = 1.0 - length(q);
    vec3 c = (p - vec3(0.0, -0.195, -0.255)) / vec3(0.185, 0.105, 0.155);
    return max(d, 1.0 - length(c));
  }

  float tumourField(vec3 p) {
    vec3 c = vec3(0.150, 0.060, -0.040);
    float r = length((p - c) / vec3(1.0, 0.94, 1.06));
    return r + (fbm(p * 15.0) - 0.5) * 0.05;
  }

  void main() {
    vec3 rayDir = normalize(vDirection);

    // slab intersection with the unit box
    vec3 inv = 1.0 / rayDir;
    vec3 tmin = (vec3(-0.5) - vOrigin) * inv;
    vec3 tmax = (vec3( 0.5) - vOrigin) * inv;
    vec3 t0v = min(tmin, tmax), t1v = max(tmin, tmax);
    float t0 = max(max(t0v.x, t0v.y), t0v.z);
    float t1 = min(min(t1v.x, t1v.y), t1v.z);
    if (t1 <= max(t0, 0.0)) discard;
    t0 = max(t0, 0.0);

    // per-modality look-up: (grey matter, white matter, fluid, tumour core)
    const vec4 M_T1    = vec4(0.40, 0.86, 0.07, 0.32);
    const vec4 M_T1CE  = vec4(0.38, 0.83, 0.07, 1.55);
    const vec4 M_T2    = vec4(0.60, 0.40, 0.98, 0.98);
    const vec4 M_FLAIR = vec4(0.54, 0.36, 0.06, 1.10);
    // how visible the edema halo is in each
    const vec4 EDEMA   = vec4(0.05, 0.12, 0.86, 1.25);
    // each sequence has its own cast
    const vec3 C_T1    = vec3(1.00, 0.97, 0.92);
    const vec3 C_T1CE  = vec3(1.00, 0.95, 0.88);
    const vec3 C_T2    = vec3(0.88, 0.95, 1.00);
    const vec3 C_FLAIR = vec3(0.92, 0.98, 1.00);

    float w0 = max(0.0, 1.0 - abs(uModality - 0.0));
    float w1 = max(0.0, 1.0 - abs(uModality - 1.0));
    float w2 = max(0.0, 1.0 - abs(uModality - 2.0));
    float w3 = max(0.0, 1.0 - abs(uModality - 3.0));
    vec4  M    = M_T1 * w0 + M_T1CE * w1 + M_T2 * w2 + M_FLAIR * w3;
    float ED   = dot(EDEMA, vec4(w0, w1, w2, w3));
    vec3  TINT = C_T1 * w0 + C_T1CE * w1 + C_T2 * w2 + C_FLAIR * w3;

    float steps = uSteps;
    float dt = (t1 - t0) / steps;
    float jitter = hash13(vec3(gl_FragCoord.xy, uTime * 60.0));

    vec4 acc = vec4(0.0);
    vec3 p = vOrigin + rayDir * (t0 + dt * jitter);
    vec3 step = rayDir * dt;

    for (int i = 0; i < 96; i++) {
      if (float(i) >= steps || acc.a > 0.97) break;

      float sh = shell(p);
      if (sh > -0.30) {
        float depth = sh;
        float gy = fbm(p * 10.5 + vec3(0.0, 0.0, uTime * 0.02));
        float d = depth + (gy - 0.5) * 0.34;

        // longitudinal fissure and ventricles
        d -= exp(-abs(p.x) * 46.0) * 0.34 * smoothstep(-0.12, 0.24, p.y);
        vec3 v = (p - vec3(0.0, -0.015, 0.02)) / vec3(0.105, 0.05, 0.195);
        float vent = smoothstep(1.5, 0.55, length(v));
        d -= vent * 0.58;

        float dens = clamp(d * 2.3, 0.0, 1.0);

        if (dens > 0.004) {
          float wm = smoothstep(0.10, 0.34, depth);
          float tr = tumourField(p);
          float core  = smoothstep(0.085, 0.030, tr);
          float enh   = smoothstep(0.115, 0.082, tr) * (1.0 - smoothstep(0.082, 0.055, tr));
          float edema = smoothstep(0.185, 0.110, tr) * (1.0 - core);

          float lum = mix(M.x, M.y, wm);
          lum = mix(lum, M.z, vent * 0.9);
          lum = mix(lum, M.w, core * 0.92);
          lum = mix(lum, M.w * 1.05, enh * 0.9);
          lum = mix(lum, ED, edema * 0.55);

          vec3 col = TINT * lum;

          // segmentation ignition — the four sub-regions from the paper
          vec3 segCol =
              vec3(0.62, 0.91, 1.00) * (edema * 0.55)
            + vec3(0.75, 0.55, 1.00) * (core * 0.85)
            + vec3(1.00, 0.48, 0.30) * (enh * 1.25);
          float segA = (edema * 0.35 + core * 0.9 + enh * 1.1) * uSeg;
          col = mix(col, col * 0.35 + segCol * 1.6, min(1.0, segA));

          float a = dens * (0.052 + segA * 0.06) * (1.0 + core * 0.7);
          a = clamp(a, 0.0, 1.0);

          acc.rgb += (1.0 - acc.a) * col * a;
          acc.a   += (1.0 - acc.a) * a;
        }
      }
      p += step;
    }

    if (acc.a < 0.002) discard;
    gl_FragColor = vec4(acc.rgb * 1.35, acc.a * uOpacity);
  }
`;

function Volume() {
  const mesh = useRef<THREE.Mesh>(null!);
  const anchor = useMemo(() => pointAt(0.702, new THREE.Vector3()), []);

  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: volumeVert,
        fragmentShader: volumeFrag,
        transparent: true,
        depthWrite: false,
        side: THREE.BackSide,
        blending: THREE.NormalBlending,
        uniforms: {
          uModelInv: { value: new THREE.Matrix4() },
          uTime: { value: 0 },
          uModality: { value: 0 },
          uSeg: { value: 0 },
          uSteps: { value: 64 },
          uOpacity: { value: 1 },
        },
      }),
    [],
  );

  useFrame((state) => {
    const local = localOf(START, END);
    mesh.current.updateMatrixWorld();
    mat.uniforms.uModelInv.value.copy(mesh.current.matrixWorld).invert();
    mat.uniforms.uTime.value = state.clock.elapsedTime;

    // four ways of seeing the same tissue — done before you reach it
    const cyc = THREE.MathUtils.clamp((local - 0.12) / 0.28, 0, 1);
    mat.uniforms.uModality.value = cyc * 3;

    // the segmentation blooms out of the greyscale as you come back out of it
    mat.uniforms.uSeg.value = THREE.MathUtils.clamp((local - 0.66) / 0.07, 0, 1);

    // it breathes. small enough that you approach it as an object for a long
    // while before you are ever inside it.
    const b = 1 + Math.sin(state.clock.elapsedTime * 0.55) * 0.012;
    const grow = THREE.MathUtils.smoothstep(local, 0.02, 0.2);
    const s = 21 * b * (0.55 + 0.45 * grow);
    mesh.current.scale.set(s, s, s);
    mesh.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.06) * 0.25 - 0.35;

    mat.uniforms.uOpacity.value =
      grow * (1 - THREE.MathUtils.clamp((local - 0.78) / 0.08, 0, 1));
  });

  return (
    <mesh ref={mesh} position={anchor} material={mat} frustumCulled={false}>
      <boxGeometry args={[1, 1, 1]} />
    </mesh>
  );
}

/* ── Light-UNet++ ──────────────────────────────────────────────────────── */

function Network() {
  const group = useRef<THREE.Group>(null!);
  const nodesRef = useRef<THREE.InstancedMesh>(null!);
  const anchor = useMemo(() => offsetAt(0.762, -14, 2, 0, new THREE.Vector3()), []);

  const { nodes, edgeGeo, edgeCount } = useMemo(() => {
    // a U: encoders descending on the left, decoders ascending on the right,
    // with the dense nested skips of U-Net++ across the middle
    const levels = 5;
    const pts: THREE.Vector3[] = [];
    const grid: THREE.Vector3[][] = [];
    for (let i = 0; i < levels; i++) {
      const row: THREE.Vector3[] = [];
      const cols = levels - i;
      for (let j = 0; j < cols; j++) {
        const v = new THREE.Vector3(
          (j - (cols - 1) / 2) * 3.1,
          -i * 2.6 + 5,
          j * 0.4 - i * 0.3,
        );
        row.push(v);
        pts.push(v);
      }
      grid.push(row);
    }

    const positions: number[] = [];
    const order: number[] = [];
    const kind: number[] = [];
    let e = 0;
    const push = (a: THREE.Vector3, b: THREE.Vector3, k: number) => {
      positions.push(a.x, a.y, a.z, b.x, b.y, b.z);
      const o = Math.random();
      order.push(o, o);
      kind.push(k, k);
      e++;
    };
    for (let i = 0; i < levels; i++) {
      for (let j = 0; j < grid[i].length; j++) {
        if (j + 1 < grid[i].length) push(grid[i][j], grid[i][j + 1], 0); // skip chain
        if (i + 1 < levels && j < grid[i + 1].length) push(grid[i][j], grid[i + 1][j], 1); // down
        if (i + 1 < levels && j > 0 && j - 1 < grid[i + 1].length)
          push(grid[i + 1][j - 1], grid[i][j], 2); // up, the dense nested part
      }
    }

    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    g.setAttribute('aOrder', new THREE.Float32BufferAttribute(order, 1));
    g.setAttribute('aKind', new THREE.Float32BufferAttribute(kind, 1));
    return { nodes: pts, edgeGeo: g, edgeCount: e };
  }, []);

  const edgeMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uBuild: { value: 0 },
          uPrune: { value: 0 },
          uNeuron: { value: new THREE.Color('#9FE8FF') },
          uEmber: { value: new THREE.Color('#FF7A4D') },
        },
        vertexShader: /* glsl */ `
          attribute float aOrder;
          attribute float aKind;
          varying float vOrder;
          varying float vKind;
          void main() {
            vOrder = aOrder;
            vKind = aKind;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          precision mediump float;
          uniform float uTime, uBuild, uPrune;
          uniform vec3 uNeuron, uEmber;
          varying float vOrder;
          varying float vKind;
          void main() {
            float born = smoothstep(vOrder, vOrder + 0.06, uBuild);
            // the dense skips go out one at a time, like lights in a building
            float died = vKind > 1.5 ? smoothstep(vOrder, vOrder + 0.04, uPrune) : 0.0;
            float a = born * (1.0 - died);
            if (a < 0.02) discard;
            float pulse = 0.6 + 0.4 * sin(uTime * 2.4 + vOrder * 28.0);
            vec3 c = mix(uNeuron, uEmber, vKind * 0.25);
            gl_FragColor = vec4(c * (0.8 + pulse * 0.8), a * 0.55);
          }
        `,
      }),
    [],
  );

  useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    nodes.forEach((p, i) => {
      m.makeTranslation(p.x, p.y, p.z);
      nodesRef.current.setMatrixAt(i, m);
    });
    nodesRef.current.instanceMatrix.needsUpdate = true;
  }, [nodes]);

  useFrame((state) => {
    const local = localOf(START, END);
    edgeMat.uniforms.uTime.value = state.clock.elapsedTime;
    edgeMat.uniforms.uBuild.value = THREE.MathUtils.clamp((local - 0.72) / 0.10, 0, 1);
    edgeMat.uniforms.uPrune.value = THREE.MathUtils.clamp((local - 0.84) / 0.10, 0, 1);
    group.current.rotation.y = -0.5 + Math.sin(state.clock.elapsedTime * 0.12) * 0.14;
    group.current.visible = local > 0.68;
    void edgeCount;
  });

  return (
    <group ref={group} position={anchor}>
      <lineSegments geometry={edgeGeo} material={edgeMat} frustumCulled={false} />
      <instancedMesh ref={nodesRef} args={[undefined, undefined, nodes.length]} frustumCulled={false}>
        <sphereGeometry args={[0.26, 12, 10]} />
        <meshBasicMaterial color="#CFF3FF" toneMapped={false} />
      </instancedMesh>
      <Label position={[0, 7.2, 0]} scale={0.55} align="center">
        <span className="world-note">
          UNET++ <em>→ Light-UNet++</em>
        </span>
      </Label>
    </group>
  );
}

/* ── era ───────────────────────────────────────────────────────────────── */

export function Research() {
  const active = useActiveRange(START, END, 0.05);
  const modLabel = useRef<HTMLSpanElement>(null);
  const centre = useMemo(() => pointAt(0.687, new THREE.Vector3()), []);
  const scoresAt = useMemo(() => offsetAt(0.722, 11, 1.5, 0, new THREE.Vector3()), []);
  const p1 = useMemo(() => offsetAt(0.776, -5.5, 0.6, 0, new THREE.Vector3()), []);
  const p2 = useMemo(() => offsetAt(0.779, 5.5, 0.6, 0, new THREE.Vector3()), []);
  const modAt = useMemo(() => offsetAt(0.63, 9, 1.2, 0, new THREE.Vector3()), []);

  useFrame(() => {
    if (!modLabel.current) return;
    const local = localOf(START, END);
    const cyc = THREE.MathUtils.clamp((local - 0.16) / 0.3, 0, 1) * 3;
    const i = Math.round(cyc);
    if (modLabel.current.textContent !== MODALITIES[i]) {
      modLabel.current.textContent = MODALITIES[i];
    }
  });

  if (!active) return null;

  return (
    <group>
      <Volume />
      <Network />

      <group position={centre}>
        <Motes count={700} radius={70} height={60} size={0.06} speed={0.03} color="#9FE8FF" opacity={0.4} />
      </group>
      <pointLight position={centre} color="#9FE8FF" intensity={800} distance={140} decay={2} />

      <Label position={[modAt.x, modAt.y, modAt.z]} scale={0.8}>
        <span className="modality">
          <em>sequence</em>
          <span ref={modLabel}>T1</span>
        </span>
      </Label>

      <Label position={[scoresAt.x, scoresAt.y, scoresAt.z]} scale={0.6}>
        <span className="scores">
          <b>F1 by sub-region</b>
          <i>
            <span>whole tumour</span>
            <span>0.92</span>
          </i>
          <i>
            <span>tumour core</span>
            <span>0.95</span>
          </i>
          <i>
            <span>enhancing tumour</span>
            <span>0.93</span>
          </i>
          <i>
            <span>edema</span>
            <span>0.84</span>
          </i>
          <u>
            BraTS 2017 · three encoder–decoder models, ensembled by highest
            Matthews Correlation Coefficient per MRI modality
          </u>
        </span>
      </Label>

      {[
        { slug: 'ensemble-segmentation-paper', v: p1, label: 'Open Computer Science · 2022', cites: 29 },
        { slug: 'light-unet-plus-plus', v: p2, label: 'IEEE InC4 · 2023', cites: 6 },
      ].map(({ slug, v, label, cites }) => (
        <group key={slug}>
          <Focusable slug={slug} position={[v.x, v.y, v.z]} lift={0.4}>
            <mesh rotation={[0.2, 0, 0.06]}>
              <boxGeometry args={[1.5, 2.0, 0.06]} />
              <meshStandardMaterial
                color="#0E1436"
                emissive="#9FE8FF"
                emissiveIntensity={0.35}
                roughness={0.4}
              />
            </mesh>
            <mesh rotation={[0.2, 0, 0.06]} position={[0, 0, 0.04]} scale={1.02}>
              <boxGeometry args={[1.5, 2.0, 0.06]} />
              <meshBasicMaterial color="#9FE8FF" wireframe transparent opacity={0.22} />
            </mesh>
          </Focusable>
          <Label position={[v.x, v.y - 1.5, v.z]} scale={0.4} align="center">
            <span className="obj-label">
              <em>{cites} citations</em>
              {label}
            </span>
          </Label>
        </group>
      ))}
    </group>
  );
}
