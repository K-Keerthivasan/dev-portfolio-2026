"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const MAX_RIPPLES = 25;
const RIPPLE_SPEED = 0.3;
const RIPPLE_DECAY = 2.0;

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  varying vec2 vUv;
  uniform float uTime;
  uniform float uLevel;
  uniform float uAspect;
  uniform float uRain;
  uniform float uFlash;
  uniform vec2 uBolt; // x = strike position (0..1), y = shape seed
  uniform vec4 uWhale;   // x = centre (0..1), y = start time, z = direction (+1 / -1)
  uniform vec4 uSplashA; // big splashes: x = position (0..1), y = start time, z = strength
  uniform vec4 uSplashB;
  uniform vec3 uColorFog;
  uniform vec2 uShip;     // x = ship position (0..1), y = bob phase
  
  uniform vec3 uColorDeep;
  uniform vec3 uColorMid;
  uniform vec3 uColorLine;
  uniform vec3 uColorSurface;
  
  uniform vec3 uRipples[${MAX_RIPPLES}];
  uniform float uRippleIntensities[${MAX_RIPPLES}];

  vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }
  float hash(vec2 p) { return fract(1e4 * sin(17.0 * p.x + p.y * 0.1) * (0.1 + abs(sin(p.y * 13.0 + p.x)))); }

  float snoise(vec2 v){
    const vec4 C = vec4(0.211324865405187, 0.366025403784439,
             -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy) );
    vec2 x0 = v -   i + dot(i, C.xx);
    vec2 i1;
    i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod(i, 289.0);
    vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 ))
    + i.x + vec3(0.0, i1.x, 1.0 ));
    vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
    m = m*m ;
    m = m*m ;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
    vec3 g;
    g.x  = a0.x  * x0.x  + h.x  * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  float fbm(vec2 x) {
    float v = 0.0;
    float a = 0.5;
    vec2 shift = vec2(100.0);
    mat2 rot = mat2(cos(0.5), sin(0.5), -sin(0.5), cos(0.50));
    for (int i = 0; i < 4; ++i) {
      v += a * snoise(x);
      x = rot * x * 2.0 + shift;
      a *= 0.5;
    }
    return v;
  }

  float hash1(float n) { return fract(sin(n * 127.1) * 43758.5453); }

  // Rain: thin slanted streaks. The screen is cut into columns; each column
  // carries one drop at its own speed and phase, so the pattern never repeats
  // visibly. "scale" = columns across the screen, "len" = streak length.
  float rainLayer(vec2 uv, float scale, float speed, float len, float seed) {
    vec2 p = vec2(uv.x * uAspect + uv.y * 0.18, uv.y); // slant to the left
    float col = floor(p.x * scale);
    float rnd = hash1(col + seed * 17.0);
    if (rnd < 0.35) return 0.0; // leave gaps between columns
    float x = fract(p.x * scale) - 0.5;
    float head = 1.0 - fract(uTime * speed * (0.7 + rnd * 0.6) + rnd * 13.0);
    float dy = p.y - head;
    float body = smoothstep(len, 0.0, dy) * step(0.0, dy); // tail above the head
    float width = 0.06 + rnd * 0.04;
    return body * smoothstep(width, 0.0, abs(x)) * (0.45 + rnd * 0.55);
  }

  // Lightning: a jagged path from the top of the screen down to the water.
  // Its x wanders with layered noise along y, so every strike looks different.
  float bolt(vec2 uv, float surfaceY) {
    if (uFlash <= 0.001 || uv.y < surfaceY) return 0.0;
    // Straight segments between random kinks give the sharp, stylized zigzag.
    float seg = (1.0 - uv.y) * 9.0;
    float i = floor(seg);
    float k0 = (hash1(i + uBolt.y) - 0.5) * 0.08;
    float k1 = (hash1(i + 1.0 + uBolt.y) - 0.5) * 0.08;
    float fine = (1.0 - uv.y) * 34.0;
    float j = floor(fine);
    float z = mix(hash1(j + uBolt.y * 3.0), hash1(j + 1.0 + uBolt.y * 3.0), fract(fine)) - 0.5;
    float wander = mix(k0, k1, fract(seg)) + z * 0.012;
    float x = (uv.x - uBolt.x - wander) * uAspect;
    float main = smoothstep(0.004, 0.0, abs(x)) + exp(-abs(x) * 60.0) * 0.6;

    // One short branch forking off a third of the way down.
    float forkY = 0.68;
    float branch = 0.0;
    if (uv.y < forkY && uv.y > forkY - 0.2) {
      float d = forkY - uv.y;
      float side = hash1(uBolt.y) > 0.5 ? 1.0 : -1.0;
      float bx = mix(k0, k1, fract(seg)) + side * d * 0.45 + z * 0.01;
      float x2 = (uv.x - uBolt.x - bx) * uAspect;
      branch = (smoothstep(0.003, 0.0, abs(x2)) + exp(-abs(x2) * 80.0) * 0.4) * (1.0 - d / 0.2);
    }
    // Fade the bolt out just above the waterline so it "hits" the surface.
    float reach = smoothstep(surfaceY, surfaceY + 0.03, uv.y);
    return (main + branch * 0.7) * reach;
  }


  mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }

  // Approximate distance to an ellipse: good enough for crisp outlines.
  float sdE(vec2 p, vec2 r) { return (length(p / r) - 1.0) * min(r.x, r.y); }

  // Splashes where the rain lands. The surface is cut into cells; each cell
  // splashes on its own period, throwing three droplets in little arcs and a
  // tiny crown. P is in aspect space (x * aspect, y).
  float rainSplash(vec2 P, float surfY) {
    float cell = 0.035;
    float ci = floor(P.x / cell);
    float acc = 0.0;
    for (int k = -1; k <= 1; k++) {
      float c = ci + float(k);
      float r = hash1(c * 1.7 + 3.1);
      if (r < 0.15) continue;
      float period = 0.55 + r * 1.1;
      float clock = uTime + r * 7.0;
      float t = mod(clock, period);
      if (t > 0.45) continue;
      float round = floor(clock / period);
      float cx = (c + 0.2 + 0.6 * hash1(c * 3.3 + round * 1.7)) * cell;
      float fade = 1.0 - t / 0.45;
      for (int d = 0; d < 3; d++) {
        float h = hash1(c * 9.1 + float(d) * 4.7 + round);
        vec2 pos = vec2(cx + (h - 0.5) * 0.22 * t,
                        surfY + (0.26 + hash1(h * 31.0) * 0.26) * t - 0.95 * t * t);
        acc += smoothstep(0.0048, 0.0014, length(P - pos)) * fade;
      }
      // Crown: a small upper half-ring that opens and fades.
      if (t < 0.16 && P.y > surfY) {
        float ring = abs(length((P - vec2(cx, surfY)) * vec2(1.0, 1.6)) - 0.022 * t / 0.16);
        acc += smoothstep(0.0024, 0.0, ring) * (1.0 - t / 0.16);
      }
    }
    return acc;
  }

  // A big splash (lightning strike or the whale): a thrown-up sheet in a V
  // that collapses, plus sixteen heavier droplets on long arcs.
  float bigSplash(vec2 P, float surfY, vec4 sp) {
    float t = uTime - sp.y;
    if (sp.z <= 0.0 || t < 0.0 || t > 1.5) return 0.0;
    float cx = sp.x * uAspect;
    if (abs(P.x - cx) > 0.7) return 0.0;
    float acc = 0.0;
    for (int d = 0; d < 16; d++) {
      float h = hash1(sp.y * 13.0 + float(d) * 7.3);
      float h2 = hash1(h * 57.0 + float(d));
      vec2 pos = vec2(cx + (h - 0.5) * 0.75 * sp.z * t,
                      surfY + (0.35 + h2 * 0.6) * sp.z * t - 1.1 * t * t);
      float rad = 0.0035 + h2 * 0.0045;
      acc += smoothstep(rad, rad * 0.3, length(P - pos)) * smoothstep(1.5, 0.7, t);
    }
    float life = clamp(t / 0.75, 0.0, 1.0);
    float height = 0.12 * sp.z * sin(3.14159 * life);
    float y = P.y - surfY;
    if (y > 0.0 && y < height) {
      float wall = 0.015 + life * 0.05 * sp.z + y * 0.55;
      float sheet = smoothstep(0.007, 0.0, abs(abs(P.x - cx) - wall));
      acc += sheet * (1.0 - y / height) * (1.0 - life) * 0.9;
    }
    return acc;
  }

  // The whale: a stylised humpback that breaches on an arc and dives back in.
  // Returns (outline, fill). Built from ellipses in the whale's own frame,
  // with the head at +x.
  vec2 whale(vec2 P) {
    float t = (uTime - uWhale.y) / 5.0;
    if (t < 0.0 || t > 1.0) return vec2(0.0);
    float dir = uWhale.z;
    float u = 2.0 * t - 1.0;
    vec2 c = vec2(uWhale.x * uAspect + dir * u * 0.32, uLevel - 0.07 + 0.27 * (1.0 - u * u));
    vec2 tang = normalize(vec2(dir * 0.64, -1.08 * u));
    vec2 q = P - c;
    vec2 p = vec2(dot(q, tang), dot(q, vec2(-tang.y, tang.x) * dir));
    if (length(p) > 0.3) return vec2(0.0);

    float d = sdE(p, vec2(0.11, 0.033));                                  // body
    d = min(d, sdE(p - vec2(-0.1, 0.004), vec2(0.075, 0.015)));            // tail stock
    vec2 tail = p - vec2(-0.175, 0.004);
    d = min(d, sdE(rot(0.75) * (tail - vec2(-0.012, 0.016)), vec2(0.028, 0.007))); // flukes
    d = min(d, sdE(rot(-0.75) * (tail - vec2(-0.012, -0.016)), vec2(0.028, 0.007)));
    d = min(d, sdE(rot(0.55) * (p - vec2(0.02, -0.04)), vec2(0.055, 0.008))); // pectoral fin
    float outline = smoothstep(0.0028, 0.0, abs(d));
    float fill = smoothstep(0.002, -0.002, d);
    // Belly grooves and an eye, as faint drafting detail.
    float grooves = 0.0;
    if (p.y < -0.012 && p.x > -0.04 && p.x < 0.1) {
      grooves = smoothstep(0.0012, 0.0, abs(fract((p.y + 0.012) * 260.0) - 0.5) / 260.0) * fill * 0.5;
    }
    float eye = smoothstep(0.004, 0.002, length(p - vec2(0.072, -0.004)));
    return vec2(max(outline, max(grooves, eye)), fill);
  }

  // A tall ship on the horizon, sailing slowly. It is only a silhouette:
  // invisible in the dark, cut out against the sky when lightning lights it.
  // Returns (outline, fill), in the same units as P.
  vec2 ship(vec2 P, float surfaceY) {
    float bob = sin(uTime * 0.9 + uShip.y) * 0.003;
    // Smaller on narrow (phone) screens so it never fills the width.
    float sc = clamp(uAspect / 1.6, 0.45, 1.0);
    vec2 p = (P - vec2(uShip.x * uAspect, surfaceY + 0.004 + bob)) / sc;
    p.x = -p.x; // bow on the left, sailing left to right reads better
    if (abs(p.x) > 0.16 || p.y < -0.02 || p.y > 0.2) return vec2(0.0);
    float tilt = sin(uTime * 0.7 + uShip.y) * 0.025;
    p = rot(tilt) * p;

    // Hull: a long trapezoid with a raised stern.
    float hullTop = 0.018 + step(0.06, p.x) * 0.008;
    float hullW = 0.11 - (hullTop - p.y) * 0.9;
    float hull = max(max(abs(p.x + 0.005) - hullW, p.y - hullTop), -p.y - 0.002);
    // Bowsprit.
    float sprit = max(abs(p.y - 0.022 - (-p.x - 0.1) * 0.35) - 0.0012, abs(p.x + 0.135) - 0.035);
    float d = min(hull, sprit);
    // Three masts with square sails, tallest in the middle.
    for (int i = 0; i < 3; i++) {
      float fi = float(i);
      float mx = -0.055 + fi * 0.055;
      float h = fi == 1.0 ? 0.17 : 0.135;
      float mast = max(abs(p.x - mx) - 0.0012, max(p.y - h, -p.y + 0.01));
      d = min(d, mast);
      for (int j = 0; j < 3; j++) {
        float fj = float(j);
        float y0 = 0.035 + fj * (h - 0.04) / 3.0;
        float sh = (h - 0.05) / 3.0 * 0.82;
        float sw = 0.03 - fj * 0.006;
        // Billowed sails: wider at the bottom edge.
        float yy = p.y - y0;
        float w = sw + yy * -0.05;
        float sail = max(abs(p.x - mx) - w, abs(yy - sh * 0.5) - sh * 0.5);
        d = min(d, sail);
      }
    }
    // Jib: a triangle from the foremast to the bowsprit.
    vec2 a = vec2(-0.055, 0.12), b = vec2(-0.165, 0.03), c = vec2(-0.06, 0.03);
    vec2 e0 = b - a, e1 = c - b, e2 = a - c;
    vec2 v0 = p - a, v1 = p - b, v2 = p - c;
    float s0 = e0.x * v0.y - e0.y * v0.x, s1 = e1.x * v1.y - e1.y * v1.x, s2 = e2.x * v2.y - e2.y * v2.x;
    if ((s0 > 0.0 && s1 > 0.0 && s2 > 0.0) || (s0 < 0.0 && s1 < 0.0 && s2 < 0.0)) d = min(d, -0.001);

    float outline = smoothstep(0.0025, 0.0, abs(d));
    float fill = smoothstep(0.0015, -0.0015, d);
    return vec2(outline, fill);
  }

  void main() {
    vec2 uv = vUv;
    vec2 P = vec2(uv.x * uAspect, uv.y);

    float waveHeight = fbm(vec2(uv.x * 3.0, uTime * 0.2)) * 0.018;
    float rippleOffset = 0.0;

    for (int i = 0; i < ${MAX_RIPPLES}; i++) {
      vec3 rip = uRipples[i];
      float ripTime = rip.z;
      if (ripTime == 0.0) continue;
      float age = uTime - ripTime;
      if (age < 0.0 || age > 4.0) continue;
      float dist = abs(uv.x - rip.x);
      float radius = age * ${RIPPLE_SPEED.toFixed(1)};
      if (dist < radius + 0.15 && dist > radius - 0.15) {
         float rippleShape = sin((dist - radius) * 20.0) * exp(-age * ${RIPPLE_DECAY.toFixed(1)});
         rippleOffset += rippleShape * uRippleIntensities[i] * 0.02;
      }
    }

    float surfaceY = uLevel + waveHeight + rippleOffset;
    float above = uv.y - surfaceY;

    // Above the water: the surface glow, the rain and any lightning.
    if (above > 0.0) {
      float glow = exp(-above * 45.0) * 0.28;
      float rain = 0.0;
      if (uRain > 0.0) {
        rain += rainLayer(uv, 46.0, 0.9, 0.09, 1.0) * 0.55;
        rain += rainLayer(uv, 28.0, 1.25, 0.14, 2.0) * 0.8;
      }
      float strike = bolt(uv, surfaceY) * uFlash;
      // Sky flash: a faint wash that is brightest at the top of the screen.
      float sky = uFlash * 0.07 * smoothstep(0.0, 1.0, uv.y);
      float r = rain * 0.42 * uRain * (1.0 + uFlash * 1.5);

      // Splashes and spray, only while it is raining.
      float sp = 0.0;
      if (uRain > 0.0) {
        sp = rainSplash(P, surfaceY) + bigSplash(P, surfaceY, uSplashA) + bigSplash(P, surfaceY, uSplashB);
        sp = clamp(sp, 0.0, 1.0) * (1.0 + uFlash);
      }

      // Fog: a drifting mist that hugs the water and thins with height.
      float mist = fbm(vec2(P.x * 1.4 - uTime * 0.06, uv.y * 4.0 + uTime * 0.03)) * 0.5 + 0.5;
      float fog = (mist * 0.8 + 0.2) * (exp(-above * 6.0) * 0.42 + exp(-above * 1.8) * 0.08);
      fog *= 1.0 + uFlash * 1.2;

      float a = glow + r + strike + sky + sp + fog;
      vec3 c = uColorSurface * (glow + sky + r + sp) + vec3(0.85, 0.97, 1.0) * strike + uColorFog * fog;
      vec4 outCol = vec4(c / max(a, 0.0001), clamp(a, 0.0, 1.0));

      // The ship: a silhouette against a halo of lit sky, seen only in a flash.
      float lit = clamp(uFlash * 1.4, 0.0, 1.0);
      if (lit > 0.002) {
        vec2 sh = ship(P, surfaceY);
        vec2 sc = vec2(uShip.x * uAspect, surfaceY + 0.08);
        float halo = exp(-length((P - sc) * vec2(1.0, 1.8)) * 7.0) * 0.45 * lit;
        outCol.rgb = mix(outCol.rgb, uColorFog, halo);
        outCol.a = max(outCol.a, halo);
        outCol.rgb = mix(outCol.rgb, uColorDeep * 0.6, sh.y * lit);
        outCol.a = max(outCol.a, sh.y * lit * 0.95);
        outCol.rgb = mix(outCol.rgb, uColorSurface, sh.x * lit * 0.55);
        outCol.a = max(outCol.a, sh.x * lit * 0.55);
      }

      // The whale sits in front: a dark body that hides the rain, a bright outline.
      vec2 wh = whale(P);
      vec3 body = mix(uColorDeep, uColorMid, 0.7) + uColorLine * uFlash * 0.25;
      outCol.rgb = mix(outCol.rgb, body, wh.y);
      outCol.a = max(outCol.a, wh.y * 0.94);
      outCol.rgb = mix(outCol.rgb, uColorSurface, wh.x);
      outCol.a = max(outCol.a, wh.x);

      if (outCol.a < 0.004) discard;
      gl_FragColor = outCol;
      return;
    }

    float depth = -above;

    // Contour lines: isolines of a slowly drifting noise field, the way a
    // blueprint or a depth chart would draw water.
    float field = fbm(uv * vec2(2.6, 4.2) + vec2(uTime * 0.04, uTime * 0.025)) - depth * 1.6;
    float bands = field * 6.0;
    float band = abs(fract(bands) - 0.5);
    float lineWidth = fwidth(bands) * 1.2;
    // band is 0.5 exactly on a line, so 0.5 - band is the distance to it.
    float contour = smoothstep(lineWidth * 1.5, 0.0, 0.5 - band);

    // Drafting grid inside the water, in screen pixels.
    vec2 gp = mod(gl_FragCoord.xy, 32.0);
    float grid = max(step(gp.x, 1.0), step(gp.y, 1.0));

    float depthFade = clamp(depth * 2.2, 0.0, 1.0);
    vec3 color = mix(uColorMid, uColorDeep, depthFade);
    // Lightning lights up the contour lines under the surface for a moment.
    color += uColorLine * contour * (mix(0.5, 0.18, depthFade) + uFlash * 0.9);
    color += uColorLine * grid * 0.05;

    // Mist lying on the water just under the surface line.
    color = mix(color, uColorFog * 0.7, exp(-depth * 24.0) * 0.18);

    // The whale under water: a darker shape with a dimmer outline that fades with depth.
    vec2 whu = whale(P);
    float under = 1.0 - smoothstep(0.0, 0.18, depth);
    color = mix(color, uColorDeep * 0.6, whu.y * 0.7 * under);
    color += uColorLine * whu.x * 0.7 * under;

    // Crisp surface line.
    float surface = smoothstep(0.004, 0.0, depth);
    color = mix(color, uColorSurface, surface);

    float alpha = max(mix(0.72, 0.94, depthFade), surface);
    gl_FragColor = vec4(color, alpha);
  }
`;

/** Uniforms are created once per material; all later writes go through the material ref. */
function createUniforms() {
  return {
    uTime: { value: 0 },
    uLevel: { value: 0.3 },
    uAspect: { value: 1 },
    uRain: { value: 1 },
    uFlash: { value: 0 },
    uBolt: { value: new THREE.Vector2(0.5, 0) },
    uWhale: { value: new THREE.Vector4(0.5, -100, 1, 0) },
    uShip: { value: new THREE.Vector2(0.3, Math.random() * 6.28) },
    uSplashA: { value: new THREE.Vector4(0.5, -100, 0, 0) },
    uSplashB: { value: new THREE.Vector4(0.5, -100, 0, 0) },
    uColorFog: { value: new THREE.Color("#7fb2bd") },
    // Teal family, the same as --accent / --accent-2 in system.css.
    uColorSurface: { value: new THREE.Color("#3ee0ff") },
    uColorLine: { value: new THREE.Color("#1fb8c9") },
    uColorMid: { value: new THREE.Color("#0b1a36") },
    uColorDeep: { value: new THREE.Color("#050a16") },
    uRipples: { value: Array.from({ length: MAX_RIPPLES }, () => new THREE.Vector3(0, 0, 0)) },
    uRippleIntensities: { value: new Float32Array(MAX_RIPPLES).fill(0) },
  };
}

type WaterUniforms = ReturnType<typeof createUniforms>;

/**
 * Per-frame uniform update. GOTCHA: it lives outside the component because the
 * React Compiler forbids mutating values a hook has seen, and three.js uniforms
 * are mutated every frame by design.
 */
function stepWater(
  material: THREE.ShaderMaterial | null,
  time: number | null,
  target: number,
  delta: number,
  aspect: number,
  storm: Storm
) {
  const u = material?.uniforms as WaterUniforms | undefined;
  if (!u) return;
  u.uAspect.value = aspect;
  u.uLevel.value = THREE.MathUtils.lerp(u.uLevel.value, target, Math.min(1, delta * 1.5));
  if (time === null) {
    // Reduced motion: no rain, no lightning, the water holds still.
    u.uRain.value = 0;
    u.uFlash.value = 0;
    u.uWhale.value.y = -100;
    return;
  }
  u.uTime.value = time;

  // Thunder: every 8 to 16 s a strike flashes twice (bright, dim, bright) then fades.
  if (time >= storm.next) {
    storm.start = time;
    storm.next = time + 8 + Math.random() * 8;
    storm.strength = 1;
    u.uBolt.value.set(0.12 + Math.random() * 0.76, Math.random() * 100);
    moveShip(u);
  }
  // A nav click asks for a small strike over the link: one soft flicker at
  // under half the brightness, and it pushes the next big strike back a bit.
  if (storm.request !== null) {
    storm.start = time;
    storm.strength = 0.42;
    storm.next = Math.max(storm.next, time + 5);
    u.uBolt.value.set(storm.request, Math.random() * 100);
    storm.request = null;
    moveShip(u);
  }
  const age = time - storm.start;
  const full =
    age < 0 ? 0 : age < 0.08 ? 1 : age < 0.16 ? 0.25 : age < 0.26 ? 0.85 : Math.max(0, 0.85 * Math.exp(-(age - 0.26) * 5));
  const soft = age < 0 ? 0 : age < 0.06 ? 1 : age < 0.11 ? 0.35 : Math.max(0, 0.8 * Math.exp(-(age - 0.11) * 7));
  u.uFlash.value = (storm.strength < 1 ? soft : full) * storm.strength;

  // Between flashes the ship drifts slowly along the horizon.
  u.uShip.value.x = Math.min(0.94, u.uShip.value.x + delta * 0.004);

  // The whale breaches every 30 to 45 s, splashing in and out of the water.
  if (time >= storm.whaleNext) {
    storm.whaleStart = time;
    storm.whaleNext = time + 30 + Math.random() * 15;
    storm.whaleHits = 0;
    const dir = Math.random() > 0.5 ? 1 : -1;
    u.uWhale.value.set(0.25 + Math.random() * 0.5, time, dir, 0);
  }
  // It crosses the surface at 6.7% and 93.3% of its 5 s arc.
  const whaleAge = time - storm.whaleStart;
  const crossings = [0.333, 4.667];
  if (storm.whaleHits < 2 && whaleAge >= crossings[storm.whaleHits]) {
    const uArc = storm.whaleHits === 0 ? -0.866 : 0.866;
    const x = u.uWhale.value.x + (u.uWhale.value.z * uArc * 0.32) / Math.max(aspect, 0.1);
    splash(u, storm, x, time, 1);
    storm.whaleHits += 1;
  }

  // Rain drops landing on the surface: small random ripples.
  if (time - storm.lastDrop > 0.12) {
    storm.lastDrop = time;
    const idx = storm.dropIdx;
    u.uRipples.value[idx].set(Math.random(), 0, time);
    u.uRippleIntensities.value[idx] = 0.12 + Math.random() * 0.12;
    storm.dropIdx = (idx + 1) % MAX_RIPPLES;
  }
  // A strike hits the water hard where it lands.
  if (age >= 0 && age < delta * 1.5) splash(u, storm, u.uBolt.value.x, time, 0.7 * storm.strength);
}

/**
 * Every strike shows the ship somewhere new: anywhere from one edge of the
 * horizon to the other, never too close to where it was last seen.
 */
function moveShip(u: WaterUniforms) {
  const last = u.uShip.value.x;
  let x = 0.06 + Math.random() * 0.88;
  if (Math.abs(x - last) < 0.25) x = x > 0.5 ? x - 0.4 : x + 0.4;
  u.uShip.value.set(x, Math.random() * 6.28);
}

/** A big splash plus a strong ripple at x (0..1); two splash slots take turns. */
function splash(u: WaterUniforms, storm: Storm, x: number, time: number, strength: number) {
  const slot = storm.splashSlot === 0 ? u.uSplashA : u.uSplashB;
  slot.value.set(x, time, strength, 0);
  storm.splashSlot = 1 - storm.splashSlot;
  const idx = storm.dropIdx;
  u.uRipples.value[idx].set(x, 0, time);
  u.uRippleIntensities.value[idx] = strength;
  storm.dropIdx = (idx + 1) % MAX_RIPPLES;
}

type Storm = {
  start: number;
  next: number;
  lastDrop: number;
  dropIdx: number;
  whaleStart: number;
  whaleNext: number;
  whaleHits: number;
  splashSlot: number;
  /** 1 for the timed strikes, smaller for the soft ones from nav clicks. */
  strength: number;
  /** x (0..1) of a strike asked for by a nav click, picked up next frame. */
  request: number | null;
};

function WaterScene({ still }: { still: boolean }) {
  const { viewport, size } = useThree();
  // First strike a few seconds after load; see stepWater for the schedule.
  // The whale first shows up about 9 s in.
  const storm = useRef<Storm>({
    start: -10,
    next: 4,
    lastDrop: 0,
    dropIdx: 0,
    whaleStart: -100,
    whaleNext: 9,
    whaleHits: 2,
    splashSlot: 0,
    strength: 1,
    request: null,
  });
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(() => createUniforms(), []);
  const lastMouse = useRef({ x: 0, y: 0 });
  const lastTime = useRef(0);
  const targetLevel = useRef(0.3);
  const reducedMotion = useRef(false);

  useEffect(() => {
    const live = () => materialRef.current?.uniforms as WaterUniforms | undefined;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotion.current = media.matches;

    const triggerRipple = (x: number, intensity: number) => {
      const u = live();
      if (!u) return;
      const idx = storm.current.dropIdx;
      u.uRipples.value[idx].set(x, 0, u.uTime.value);
      u.uRippleIntensities.value[idx] = intensity;
      storm.current.dropIdx = (idx + 1) % MAX_RIPPLES;
    };

    const handlePointerMove = (event: PointerEvent) => {
      const u = live();
      if (!u || reducedMotion.current) return;
      const x = event.clientX / window.innerWidth;
      const y = 1 - event.clientY / window.innerHeight;
      const now = u.uTime.value;

      if (Math.abs(y - u.uLevel.value) < 0.15) {
        if (Math.abs(x - lastMouse.current.x) > 0.02 || now - lastTime.current > 0.1) {
          triggerRipple(x, 0.4);
          lastMouse.current = { x, y };
          lastTime.current = now;
        }
      }
    };

    // The water rises as you scroll, but stays in the lower part of the
    // screen so it never sits behind text at full strength.
    const handleScroll = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight || 1;
      const progress = window.scrollY / height;
      const eased = Math.pow(Math.min(1, Math.max(0, progress)), 1.4);
      targetLevel.current = 0.12 + eased * 0.2;
    };

    // Nav links dispatch "kk:thunder" with the click's x (0..1).
    const handleThunder = (event: Event) => {
      if (reducedMotion.current) return;
      const x = (event as CustomEvent<{ x?: number }>).detail?.x;
      storm.current.request = typeof x === "number" ? Math.min(0.95, Math.max(0.05, x)) : 0.5;
    };

    window.addEventListener("kk:thunder", handleThunder);
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    const timeout = window.setTimeout(handleScroll, 100);
    return () => {
      window.removeEventListener("kk:thunder", handleThunder);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      window.clearTimeout(timeout);
    };
  }, []);

  useFrame((state, delta) => {
    // Reduced motion: the water holds still apart from following the scroll.
    stepWater(
      materialRef.current,
      still || reducedMotion.current ? null : state.clock.getElapsedTime(),
      targetLevel.current,
      delta,
      size.width / Math.max(1, size.height),
      storm.current
    );
  });

  return (
    <mesh>
      <planeGeometry args={[viewport.width, viewport.height, 1, 1]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
      />
    </mesh>
  );
}

/**
 * Quality steps, best first. The shader runs once per pixel, so its cost falls
 * with the square of `dpr`: 0.5 draws a ninth of the pixels of 1.5.
 */
const QUALITY = [
  { dpr: 1.5, fps: 60 },
  { dpr: 1, fps: 60 },
  { dpr: 0.75, fps: 30 },
  { dpr: 0.5, fps: 30 },
  { dpr: 0.5, fps: 0 }, // Still: one frame, then nothing more to draw.
] as const;
const STILL = QUALITY.length - 1;
const QUALITY_KEY = "kk:water-quality";

/** Start where this device settled earlier in the visit, else guess from its specs. */
function initialQuality() {
  try {
    const saved = Number(sessionStorage.getItem(QUALITY_KEY) ?? NaN);
    if (Number.isInteger(saved) && saved >= 0 && saved <= STILL) return saved;
  } catch {
    // Storage can be blocked; guessing is fine.
  }
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
  const cores = navigator.hardwareConcurrency ?? 8;
  return memory <= 4 || cores <= 4 ? 2 : 0;
}

/**
 * Asks for frames at the chosen rate and watches how long they really take.
 * When the device can't keep up, `onSlow` drops one quality step.
 * It only ever steps down, so the picture never flickers between levels.
 */
function FrameGovernor({ fps, onSlow }: { fps: number; onSlow: () => void }) {
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    if (fps === 0) {
      invalidate();
      return;
    }
    // Phones in battery saver cap the page at 30 fps, which is not "slow":
    // the 30 fps steps therefore allow longer gaps than the 60 fps ones.
    const slowGap = fps >= 60 ? 24 : 38;
    const minGap = 1000 / fps - 3;
    let raf = 0;
    let last = performance.now();
    let drawn = 0;
    // The first moments after a change include loading and shader compiling.
    let windowStart = last + 700;
    let frames = 0;
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      // A long gap means the tab was hidden: start measuring again.
      if (now - last > 1500) {
        windowStart = now;
        frames = 0;
      }
      last = now;
      if (now - drawn >= minGap) {
        drawn = now;
        invalidate();
      }
      if (now < windowStart) return;
      frames += 1;
      const elapsed = now - windowStart;
      if (elapsed < 1200) return;
      if (elapsed / frames > slowGap) onSlow();
      windowStart = now;
      frames = 0;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [fps, invalidate, onSlow]);

  return null;
}

export default function WaterBackground() {
  // Rendered in the browser only (see WaterBackdrop), so reading the device here is safe.
  const [level, setLevel] = useState(initialQuality);
  const stepDown = useCallback(() => setLevel((current) => Math.min(STILL, current + 1)), []);

  useEffect(() => {
    try {
      sessionStorage.setItem(QUALITY_KEY, String(level));
    } catch {
      // Not saved: the next page load measures again.
    }
  }, [level]);

  const { dpr, fps } = QUALITY[level];
  return (
    <div className="absolute inset-0" data-water={level}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={level < 2 ? [1, dpr] : dpr}
        frameloop="demand"
        gl={{ antialias: false }}
      >
        <WaterScene still={fps === 0} />
        <FrameGovernor fps={fps} onSlow={stepDown} />
      </Canvas>
    </div>
  );
}
