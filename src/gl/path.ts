import * as THREE from 'three';

/**
 * One unbroken path through eight years. Camera position is a function of
 * journey progress along this curve — everything else derives from it.
 *
 * z always decreases, so "forward" is never ambiguous. y rises over the Tata
 * city, rises again into the research branch, and settles for Electrolux.
 */
const CONTROL: [number, number, number][] = [
  [0, 1.7, 26], // hello — the visitor starts here
  [0, 1.7, 12],
  [0, 1.7, -8],

  [4, 1.8, -30], // kiit
  [9, 2.0, -54],
  [8, 2.0, -80],
  [1, 1.9, -104],
  [-5, 1.8, -126],

  [-6, 1.7, -150], // vmware corridor
  [-6, 1.7, -176],
  [-3, 2.4, -200],

  [4, 20, -226], // tata — the path rises and the city opens far below
  [11, 54, -256],
  [8, 72, -288],
  [-3, 76, -320],
  [-11, 72, -350],

  [-24, 84, -378], // the fork — one branch rises away
  [-40, 100, -406],
  [-52, 112, -436],
  [-56, 116, -468], // inside the volume
  [-50, 110, -498],
  [-36, 92, -526],

  [-18, 54, -556], // return, descend
  [-4, 16, -586],

  [3, 2.2, -612], // electrolux
  [6, 2.2, -638],
  [3, 2.3, -662],

  [0, 3.4, -686], // the crest
  [0, 5.2, -710],
  [0, 6.0, -730],
];

export const curve = new THREE.CatmullRomCurve3(
  CONTROL.map((p) => new THREE.Vector3(...p)),
  false,
  'catmullrom',
  0.45,
);

const _p = new THREE.Vector3();
const _t = new THREE.Vector3();
const _up = new THREE.Vector3(0, 1, 0);

export function pointAt(u: number, target = new THREE.Vector3()) {
  return curve.getPointAt(THREE.MathUtils.clamp(u, 0, 1), target);
}

export function tangentAt(u: number, target = new THREE.Vector3()) {
  return curve.getTangentAt(THREE.MathUtils.clamp(u, 0, 1), target).normalize();
}

/** Yaw so an object faces along the path at u. */
export function headingAt(u: number) {
  tangentAt(u, _t);
  return Math.atan2(_t.x, _t.z);
}

/** A point offset sideways from the path — used to place scenery that hugs the walk. */
export function offsetAt(
  u: number,
  side: number,
  up: number,
  ahead = 0,
  target = new THREE.Vector3(),
) {
  pointAt(u, _p);
  tangentAt(u, _t);
  const right = new THREE.Vector3().crossVectors(_t, _up).normalize();
  return target
    .copy(_p)
    .addScaledVector(right, side)
    .addScaledVector(_up, up)
    .addScaledVector(_t, ahead);
}

export const PATH_LENGTH = curve.getLength();
