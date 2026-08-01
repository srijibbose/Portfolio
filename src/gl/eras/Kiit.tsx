'use client';

import { useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Motes } from '@/gl/Motes';
import { Label } from '@/gl/Label';
import { Focusable } from '@/gl/Focusable';
import { offsetAt, pointAt, headingAt } from '@/gl/path';
import { useActiveRange, localOf } from '@/gl/useActiveRange';
import { WALL_REPOS, wallY } from '@/content/repos';
import { FACTS } from '@/content/profile';
import { palette } from '@/gl/palette';

const START = 0.05;
const END = 0.235;

const TREE_COUNT = 190;
const GRASS_COUNT = 900;

function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

/* ── the campus ────────────────────────────────────────────────────────── */

function Trees() {
  const trunks = useRef<THREE.InstancedMesh>(null!);
  const leaves = useRef<THREE.InstancedMesh>(null!);

  useLayoutEffect(() => {
    const r = rng(9182);
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const p = new THREE.Vector3();
    const s = new THREE.Vector3();
    const col = new THREE.Color();

    for (let i = 0; i < TREE_COUNT; i++) {
      const u = 0.042 + r() * 0.208;
      const sideSign = r() > 0.5 ? 1 : -1;
      const dist = 6 + Math.pow(r(), 0.6) * 62;
      offsetAt(u, sideSign * dist, -1.62, (r() - 0.5) * 8, p);

      const h = 3.4 + r() * 5.6;
      const w = 0.9 + r() * 0.7;

      q.setFromEuler(new THREE.Euler(0, r() * 6.28, (r() - 0.5) * 0.06));

      s.set(w * 0.13, h * 0.5, w * 0.13);
      m.compose(p.clone().setY(p.y + h * 0.25), q, s);
      trunks.current.setMatrixAt(i, m);

      s.set(w * 1.15, h * 0.78, w * 1.15);
      m.compose(p.clone().setY(p.y + h * 0.72), q, s);
      leaves.current.setMatrixAt(i, m);

      col.setHSL(0.23 + r() * 0.07, 0.3 + r() * 0.2, 0.17 + r() * 0.14);
      leaves.current.setColorAt(i, col);
    }
    trunks.current.instanceMatrix.needsUpdate = true;
    leaves.current.instanceMatrix.needsUpdate = true;
    if (leaves.current.instanceColor) leaves.current.instanceColor.needsUpdate = true;
  }, []);

  return (
    <>
      <instancedMesh ref={trunks} args={[undefined, undefined, TREE_COUNT]} frustumCulled={false}>
        <cylinderGeometry args={[0.7, 1, 2, 6]} />
        <meshStandardMaterial color="#3B2A1B" roughness={1} />
      </instancedMesh>
      <instancedMesh ref={leaves} args={[undefined, undefined, TREE_COUNT]} frustumCulled={false}>
        <coneGeometry args={[0.62, 1, 7]} />
        <meshStandardMaterial roughness={1} flatShading />
      </instancedMesh>
    </>
  );
}

function Grass() {
  const ref = useRef<THREE.InstancedMesh>(null!);
  useLayoutEffect(() => {
    const r = rng(4471);
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const p = new THREE.Vector3();
    const s = new THREE.Vector3();
    for (let i = 0; i < GRASS_COUNT; i++) {
      const u = 0.042 + r() * 0.208;
      offsetAt(u, (r() - 0.5) * 90, -1.62, (r() - 0.5) * 10, p);
      q.setFromEuler(new THREE.Euler(0, r() * 6.28, 0));
      s.set(0.5 + r() * 1.4, 0.06 + r() * 0.35, 0.5 + r() * 1.4);
      m.compose(p, q, s);
      ref.current.setMatrixAt(i, m);
    }
    ref.current.instanceMatrix.needsUpdate = true;
  }, []);
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, GRASS_COUNT]} frustumCulled={false}>
      <coneGeometry args={[1, 1, 5]} />
      <meshStandardMaterial color="#4A5B34" roughness={1} flatShading />
    </instancedMesh>
  );
}

/* ── the commit wall ───────────────────────────────────────────────────── */

const WALL_U = 0.158;
const WALL_H = 11.5;
const WALL_W = 17;
const STRATA = 74;

function CommitWall() {
  const strata = useRef<THREE.InstancedMesh>(null!);
  const bars = useRef<THREE.InstancedMesh>(null!);
  const barMat = useRef<THREE.MeshStandardMaterial>(null!);

  const anchor = useMemo(() => {
    const p = offsetAt(WALL_U, -15.5, -1.66, 0, new THREE.Vector3());
    // canted toward the oncoming camera so you read it as you approach
    return { p, rotY: headingAt(WALL_U) - Math.PI / 2 + 0.42 };
  }, []);

  useLayoutEffect(() => {
    const r = rng(2077);
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const p = new THREE.Vector3();
    const s = new THREE.Vector3();
    const col = new THREE.Color();

    for (let i = 0; i < STRATA; i++) {
      const y = (i / STRATA) * WALL_H;
      const w = WALL_W * (0.55 + r() * 0.45);
      s.set(w, 0.055 + r() * 0.1, 0.34 + r() * 0.3);
      p.set((r() - 0.5) * (WALL_W - w) * 0.7, y + (r() - 0.5) * 0.05, (r() - 0.5) * 0.25);
      q.identity();
      m.compose(p, q, s);
      strata.current.setMatrixAt(i, m);
      const v = 0.1 + r() * 0.07;
      col.setRGB(v * 1.55, v * 1.25, v * 0.95);
      strata.current.setColorAt(i, col);
    }
    strata.current.instanceMatrix.needsUpdate = true;
    if (strata.current.instanceColor) strata.current.instanceColor.needsUpdate = true;

    WALL_REPOS.forEach((repo, i) => {
      const y = 0.45 + wallY(repo.date) * (WALL_H - 0.9);
      const w = repo.hero ? 8.2 : repo.tutorial ? 5.2 : 6.2;
      s.set(w, 0.17, 0.75);
      p.set(-WALL_W / 2 + w / 2 + 0.7, y, 0.38);
      q.identity();
      m.compose(p, q, s);
      bars.current.setMatrixAt(i, m);
      col.set(repo.hero ? '#FFD79A' : repo.tutorial ? '#C4703F' : '#E8B04B');
      bars.current.setColorAt(i, col);
    });
    bars.current.instanceMatrix.needsUpdate = true;
    if (bars.current.instanceColor) bars.current.instanceColor.needsUpdate = true;
  }, []);

  useFrame((state) => {
    const local = localOf(START, END);
    const reveal = THREE.MathUtils.clamp((local - 0.34) / 0.22, 0, 1);
    if (barMat.current) {
      barMat.current.emissiveIntensity =
        (0.8 + reveal * 2.2) * (0.92 + Math.sin(state.clock.elapsedTime * 1.4) * 0.08);
    }
  });

  return (
    <group position={anchor.p} rotation={[0, anchor.rotY, 0]}>
      <mesh position={[0, WALL_H / 2, -0.6]}>
        <boxGeometry args={[WALL_W + 2.0, WALL_H + 1.6, 1.1]} />
        <meshStandardMaterial color="#2A2016" roughness={1} />
      </mesh>
      <pointLight position={[3, WALL_H * 0.55, 4]} color="#FFC98A" intensity={90} distance={34} decay={2} />

      <instancedMesh ref={strata} args={[undefined, undefined, STRATA]} frustumCulled={false}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial roughness={1} flatShading />
      </instancedMesh>

      <instancedMesh ref={bars} args={[undefined, undefined, WALL_REPOS.length]} frustumCulled={false}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial ref={barMat} roughness={0.6} emissive="#E8B04B" emissiveIntensity={0.9} toneMapped={false} />
      </instancedMesh>

      {WALL_REPOS.map((repo) => {
        const y = 0.45 + wallY(repo.date) * (WALL_H - 0.9);
        const w = repo.hero ? 8.2 : repo.tutorial ? 5.2 : 6.2;
        return (
          <Label key={repo.name} position={[-WALL_W / 2 + w + 1.1, y, 0.45]} scale={0.34}>
            <span className="wall-row">
              <span className="wall-date">
                {new Date(repo.date).toLocaleDateString('en-GB', {
                  day: '2-digit',
                  month: 'short',
                  year: 'numeric',
                })}
              </span>
              <span className={`wall-name${repo.hero ? ' is-hero' : ''}`}>{repo.name}</span>
              {repo.fork && <span className="wall-tag">fork</span>}
            </span>
          </Label>
        );
      })}

      <Label position={[-WALL_W / 2 + 0.4, WALL_H + 1.4, 0.5]} scale={0.55}>
        <span className="wall-title">The commit wall</span>
      </Label>
      <Label position={[WALL_W / 2 - 2.0, 6.4, 0.5]} scale={0.4}>
        <span className="wall-callout">
          nine Spring repos
          <br />
          in eight days
        </span>
      </Label>
    </group>
  );
}

/* ── the three that lift out of the wall ───────────────────────────────── */

const HEROES = [
  { slug: 'boston-house-price-prediction', u: 0.198, side: -6.5, label: 'Boston House Prices', year: '2019' },
  { slug: 'ensemble-model', u: 0.209, side: 6.2, label: 'Ensemble-Model', year: '2021' },
  { slug: 'spring5-recipe-app', u: 0.221, side: -6.8, label: 'spring5-recipe-app', year: '2021' },
];

function HeroObjects() {
  return (
    <>
      {HEROES.map((h, i) => {
        const p = offsetAt(h.u, h.side, 0.55, 0, new THREE.Vector3());
        return (
          <group key={h.slug}>
            <Focusable slug={h.slug} position={[p.x, p.y, p.z]}>
              <mesh rotation={[0.5, 0.4, 0]}>
                {i === 1 ? (
                  <icosahedronGeometry args={[0.92, 1]} />
                ) : i === 0 ? (
                  <octahedronGeometry args={[0.95, 0]} />
                ) : (
                  <boxGeometry args={[1.3, 1.3, 1.3]} />
                )}
                <meshStandardMaterial
                  color="#2A1F14"
                  emissive="#E8B04B"
                  emissiveIntensity={0.7}
                  roughness={0.35}
                  metalness={0.1}
                  flatShading
                />
              </mesh>
            </Focusable>
            <Label position={[p.x, p.y - 1.5, p.z]} scale={0.42} align="center">
              <span className="obj-label">
                <em>{h.year}</em>
                {h.label}
              </span>
            </Label>
          </group>
        );
      })}
    </>
  );
}

/* ── the era ───────────────────────────────────────────────────────────── */

export function Kiit() {
  const active = useActiveRange(START, END);
  const sun = useRef<THREE.Mesh>(null!);

  const ground = useMemo(() => pointAt(0.115, new THREE.Vector3()), []);
  const cgpa = useMemo(() => offsetAt(0.082, 7.2, 1.4, 0, new THREE.Vector3()), []);

  useFrame(() => {
    if (sun.current) (sun.current.material as THREE.MeshBasicMaterial).color.copy(palette.key);
  });

  if (!active) return null;

  return (
    <group>
      <mesh position={[ground.x, ground.y - 1.68, ground.z]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[420, 64]} />
        <meshStandardMaterial color="#241A0F" roughness={1} />
      </mesh>

      <Trees />
      <Grass />

      {/* dusk sun, low and hazy */}
      <mesh ref={sun} position={[ground.x + 120, ground.y + 26, ground.z - 150]}>
        <sphereGeometry args={[9, 24, 24]} />
        <meshBasicMaterial color="#FFD79A" />
      </mesh>

      <group position={[ground.x, ground.y - 1.6, ground.z]}>
        <Motes count={520} radius={70} height={16} size={0.07} speed={0.045} color="#FFD79A" opacity={0.4} />
      </group>

      {/* CGPA as an object in the world, catching the light */}
      <group position={cgpa}>
        <mesh rotation={[0, -0.5, 0]}>
          <boxGeometry args={[3.0, 1.5, 0.14]} />
          <meshStandardMaterial color="#1A130C" roughness={0.9} />
        </mesh>
        <Label position={[0, 0, 0.16]} scale={0.55} align="center">
          <span className="world-stat">
            <b>{FACTS.cgpa}</b>
            <em>CGPA</em>
          </span>
        </Label>
      </group>

      <CommitWall />
      <HeroObjects />
    </group>
  );
}
