'use client';

import { useRef, type ReactNode } from 'react';
import { useFrame, type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import { frame } from '@/state/frame';
import { useUI } from '@/state/ui';

interface Props {
  slug: string;
  position?: [number, number, number];
  /** how much it lifts and grows on hover */
  lift?: number;
  children: ReactNode;
}

/**
 * Hover → it lifts, and the avatar's gaze has something to follow.
 * Click → the camera pushes in. Never a modal; the world stays behind you.
 */
export function Focusable({ slug, position = [0, 0, 0], lift = 0.35, children }: Props) {
  const g = useRef<THREE.Group>(null!);
  const hovered = useUI((s) => s.hovered);
  const open = useUI((s) => s.open);
  const hover = useUI((s) => s.hover);
  const openProject = useUI((s) => s.openProject);
  const world = useRef(new THREE.Vector3());

  const isHot = hovered === slug;
  const isOpen = openProject === slug;

  useFrame((_, rawDt) => {
    const dt = Math.min(rawDt, 1 / 20);
    const k = isHot || isOpen ? 1 : 0;
    g.current.position.y = THREE.MathUtils.damp(
      g.current.position.y,
      position[1] + k * lift,
      5,
      dt,
    );
    const s = THREE.MathUtils.damp(g.current.scale.x, 1 + k * 0.09, 5, dt);
    g.current.scale.setScalar(s);
    g.current.rotation.y += dt * (0.12 + k * 0.35);

    if (isOpen) {
      g.current.getWorldPosition(world.current);
      frame.focusPoint.copy(world.current);
    }
  });

  const onOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    hover(slug);
    document.body.dataset.cursor = 'active';
  };
  const onOut = () => {
    hover(null);
    delete document.body.dataset.cursor;
  };
  const onClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    g.current.getWorldPosition(world.current);
    frame.focusPoint.copy(world.current);
    frame.focused = true;
    open(slug);
  };

  return (
    <group
      ref={g}
      position={position}
      onPointerOver={onOver}
      onPointerOut={onOut}
      onClick={onClick}
    >
      {children}
    </group>
  );
}
