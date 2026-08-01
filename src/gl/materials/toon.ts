import * as THREE from 'three';

/**
 * The house material. Banded diffuse, no specular, a strong rim in the era's
 * accent colour, and a noise dissolve at the silhouette so things can arrive
 * and leave as particles rather than fading.
 *
 * Never render the avatar with a stock PBR material — this is the whole look.
 */

const vert = /* glsl */ `
  varying vec3 vNormalW;
  varying vec3 vViewDir;
  varying vec3 vPosL;
  varying float vFres;

  void main() {
    vec3 transformed = position;

    #ifdef USE_INSTANCING
      mat4 im = instanceMatrix;
      vec4 worldPos = modelMatrix * im * vec4(transformed, 1.0);
      vNormalW = normalize(mat3(modelMatrix) * mat3(im) * normal);
    #else
      vec4 worldPos = modelMatrix * vec4(transformed, 1.0);
      vNormalW = normalize(normalMatrix * normal);
      vNormalW = normalize(mat3(modelMatrix) * normal);
    #endif

    vPosL = transformed;
    vViewDir = normalize(cameraPosition - worldPos.xyz);
    vFres = 1.0 - max(dot(vNormalW, vViewDir), 0.0);

    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const frag = /* glsl */ `
  precision highp float;

  uniform vec3  uColor;
  uniform vec3  uRim;
  uniform vec3  uKey;
  uniform vec3  uAmbient;
  uniform vec3  uLightDir;
  uniform float uBands;
  uniform float uRimStrength;
  uniform float uRimPower;
  uniform float uTime;
  uniform float uDissolve;
  uniform float uEmissive;
  uniform float uOpacity;

  varying vec3 vNormalW;
  varying vec3 vViewDir;
  varying vec3 vPosL;
  varying float vFres;

  float hash13(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.yzx + 33.33);
    return fract((p.x + p.y) * p.z);
  }

  void main() {
    vec3 n = normalize(vNormalW);
    float ndl = dot(n, normalize(uLightDir)) * 0.5 + 0.5;

    // quantise into soft bands — the toon step, with a hair of feather so it
    // never aliases into a hard jagged edge
    float b = uBands;
    float q = floor(ndl * b) / b;
    float f = fract(ndl * b);
    q += smoothstep(0.42, 0.58, f) / b;

    vec3 lit = uColor * (uAmbient + uKey * q);

    // rim: the era accent, wrapped around the silhouette
    float rim = pow(clamp(vFres, 0.0, 1.0), uRimPower);
    lit += uRim * rim * uRimStrength;

    lit += uColor * uEmissive;

    // particulate dissolve at the edges
    float grain = hash13(floor(vPosL * 42.0 + uTime * 0.35));
    float edge = smoothstep(0.35, 1.0, vFres);
    float cut = uDissolve * (0.55 + edge * 0.85);
    if (grain < cut) discard;

    gl_FragColor = vec4(lit, uOpacity);
    #include <colorspace_fragment>
  }
`;

export interface ToonOptions {
  color?: THREE.ColorRepresentation;
  rim?: THREE.ColorRepresentation;
  bands?: number;
  rimStrength?: number;
  rimPower?: number;
  emissive?: number;
  opacity?: number;
  transparent?: boolean;
  side?: THREE.Side;
}

export function makeToon(o: ToonOptions = {}) {
  return new THREE.ShaderMaterial({
    vertexShader: vert,
    fragmentShader: frag,
    transparent: o.transparent ?? false,
    side: o.side ?? THREE.FrontSide,
    uniforms: {
      uColor: { value: new THREE.Color(o.color ?? '#cccccc') },
      uRim: { value: new THREE.Color(o.rim ?? '#E8B04B') },
      uKey: { value: new THREE.Color('#ffffff') },
      uAmbient: { value: new THREE.Color('#20242c') },
      uLightDir: { value: new THREE.Vector3(0.4, 0.9, 0.5).normalize() },
      uBands: { value: o.bands ?? 3.0 },
      uRimStrength: { value: o.rimStrength ?? 0.9 },
      uRimPower: { value: o.rimPower ?? 2.6 },
      uTime: { value: 0 },
      uDissolve: { value: 0 },
      uEmissive: { value: o.emissive ?? 0 },
      uOpacity: { value: o.opacity ?? 1 },
    },
  });
}

/** Push the current era's light into a set of toon materials. */
export function gradeToon(
  mats: THREE.ShaderMaterial[],
  opts: { rim: THREE.Color; key: THREE.Color; ambient: THREE.Color; time: number },
) {
  for (const m of mats) {
    m.uniforms.uRim.value.copy(opts.rim);
    m.uniforms.uKey.value.copy(opts.key);
    m.uniforms.uAmbient.value.copy(opts.ambient);
    m.uniforms.uTime.value = opts.time;
  }
}
