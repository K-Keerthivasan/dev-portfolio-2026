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
  uniform vec3 uColorLight;
  uniform vec3 uColorFoam;
  uniform vec3 uColorBubble;
  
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

  float bubbleLayer(vec2 uv, float scale, float speed, float threshold, float offset) {
    vec2 p = uv * scale;
    p.y -= uTime * speed + offset;
    p.x += sin(p.y * 0.5 + uTime) * 0.5;
    vec2 id = floor(p);
    vec2 local = fract(p) - 0.5;
    float rand = hash(id + vec2(offset, 0.0));
    float val = 0.0;
    if (rand > threshold) {
        float size = mix(0.05, 0.18, rand);
        float dist = length(local);
        val = smoothstep(size, size - 0.03, dist);
    }
    return val;
  }

  void main() {
    vec2 uv = vUv;
    
    float waveHeight = fbm(vec2(uv.x * 3.0, uTime * 0.2)) * 0.02;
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
    if (uv.y > surfaceY) discard;

    float depth = surfaceY - uv.y;

    float bubbles = 0.0;
    bubbles += bubbleLayer(uv, 18.0, 1.5, 0.96, 0.0) * 0.5;
    bubbles += bubbleLayer(uv, 12.0, 1.0, 0.97, 12.35);
    bubbles += bubbleLayer(uv, 6.0, 0.6, 0.98, 45.1) * 1.5;

    float waterNoise = fbm(uv * 6.0 + vec2(uTime * 0.1, uTime * 0.05));
    float brightness = waterNoise - (depth * 2.5);

    vec3 color = uColorDeep;

    if (depth < 0.01) {
        color = uColorFoam;
    } else if (brightness > 0.3) {
        color = uColorLight;
    } else if (brightness > -0.2) {
        color = uColorMid;
    } else {
        color = uColorDeep;
    }

    if (depth >= 0.01) {
        vec3 bubbleCol = mix(uColorMid, uColorBubble, 0.8);
        color = mix(color, bubbleCol, clamp(bubbles, 0.0, 1.0));
        color += vec3(0.2) * smoothstep(0.5, 1.0, bubbles);
    }

    gl_FragColor = vec4(color, 1.0);
  }
`;

function WaterScene() {
  const { viewport } = useThree();
  const planeRef = useRef<THREE.Mesh>(null);
  const ripplePositions = useMemo(
    () => Array.from({ length: MAX_RIPPLES }, () => new THREE.Vector3(0, 0, 0)),
    []
  );
  const rippleIntensities = useMemo(() => new Float32Array(MAX_RIPPLES).fill(0), []);
  const rippleIdx = useRef(0);
  const lastMouse = useRef({ x: 0, y: 0 });
  const lastTime = useRef(0);
  const targetLevel = useRef(0.65);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uLevel: { value: 0.65 },
      uColorFoam: { value: new THREE.Color("#f1f6ff") },
      uColorBubble: { value: new THREE.Color("#b9d7ff") },
      uColorLight: { value: new THREE.Color("#4f8cff") },
      uColorMid: { value: new THREE.Color("#203a66") },
      uColorDeep: { value: new THREE.Color("#0b1426") },
      uRipples: { value: ripplePositions },
      uRippleIntensities: { value: rippleIntensities },
    }),
    [ripplePositions, rippleIntensities]
  );

  const triggerRipple = (x: number, intensity: number) => {
    const idx = rippleIdx.current;
    ripplePositions[idx].set(x, 0, uniforms.uTime.value);
    rippleIntensities[idx] = intensity;
    rippleIdx.current = (rippleIdx.current + 1) % MAX_RIPPLES;
  };

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      const x = event.clientX / window.innerWidth;
      const y = 1 - event.clientY / window.innerHeight;
      const now = uniforms.uTime.value;

      if (Math.abs(y - uniforms.uLevel.value) < 0.15) {
        if (Math.abs(x - lastMouse.current.x) > 0.02 || now - lastTime.current > 0.1) {
          triggerRipple(x, 0.4);
          lastMouse.current = { x, y };
          lastTime.current = now;
        }
      }
    };
    
    const handleScroll = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight || 1;
      const progress = window.scrollY / height;
      const eased = Math.pow(Math.min(1, Math.max(0, progress)), 1.6);
      targetLevel.current = 0.2 + eased * 0.6;
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    const timeout = window.setTimeout(handleScroll, 100);
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [uniforms]);

  useFrame((state, delta) => {
    uniforms.uTime.value = state.clock.getElapsedTime();
    uniforms.uLevel.value = THREE.MathUtils.lerp(uniforms.uLevel.value, targetLevel.current, delta * 1.5);
  });

  return (
    <mesh ref={planeRef}>
      <planeGeometry args={[viewport.width, viewport.height, 1, 1]} />
      <shaderMaterial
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
