"use client";

import { useEffect, useMemo, useRef } from "react";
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

  // Bubbles drawn as thin rings, like circles on a technical drawing.
  float ringLayer(vec2 uv, float scale, float speed, float threshold, float offset) {
    vec2 p = uv * scale;
    p.y -= uTime * speed + offset;
    p.x += sin(p.y * 0.5 + uTime) * 0.5;
    vec2 id = floor(p);
    vec2 local = fract(p) - 0.5;
    float rand = hash(id + vec2(offset, 0.0));
    if (rand <= threshold) return 0.0;
    float size = mix(0.06, 0.2, rand);
    float dist = length(local);
    return smoothstep(0.025, 0.0, abs(dist - size));
  }

  void main() {
    vec2 uv = vUv;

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

    // Above the water: only a soft cyan glow hugging the surface line.
    if (above > 0.0) {
      float glow = exp(-above * 45.0) * 0.28;
      if (glow < 0.004) discard;
      gl_FragColor = vec4(uColorSurface, glow);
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

    float rings = 0.0;
    rings += ringLayer(uv, 16.0, 1.2, 0.965, 0.0) * 0.6;
    rings += ringLayer(uv, 9.0, 0.7, 0.975, 12.35);

    float depthFade = clamp(depth * 2.2, 0.0, 1.0);
    vec3 color = mix(uColorMid, uColorDeep, depthFade);
    color += uColorLine * contour * mix(0.5, 0.18, depthFade);
    color += uColorLine * grid * 0.05;
    color = mix(color, uColorSurface, clamp(rings, 0.0, 1.0) * 0.5);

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
    uColorSurface: { value: new THREE.Color("#3ee0ff") },
    uColorLine: { value: new THREE.Color("#5b8cff") },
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
function stepWater(material: THREE.ShaderMaterial | null, time: number | null, target: number, delta: number) {
  const u = material?.uniforms as WaterUniforms | undefined;
  if (!u) return;
  if (time !== null) u.uTime.value = time;
  u.uLevel.value = THREE.MathUtils.lerp(u.uLevel.value, target, delta * 1.5);
}

function WaterScene() {
  const { viewport } = useThree();
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(() => createUniforms(), []);
  const rippleIdx = useRef(0);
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
      const idx = rippleIdx.current;
      u.uRipples.value[idx].set(x, 0, u.uTime.value);
      u.uRippleIntensities.value[idx] = intensity;
      rippleIdx.current = (idx + 1) % MAX_RIPPLES;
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
      targetLevel.current = 0.12 + eased * 0.3;
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    const timeout = window.setTimeout(handleScroll, 100);
    return () => {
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
      reducedMotion.current ? null : state.clock.getElapsedTime(),
      targetLevel.current,
      delta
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

export default function WaterBackground() {
  return (
    <div className="fixed inset-0 z-0 bg-[#05070e]">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }} dpr={[1, 2]}>
        <WaterScene />
      </Canvas>
    </div>
  );
}
