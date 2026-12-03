"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Abstract city of donors on a light map. A hospital at the centre emits a
 * broadcast wave; verified donors inside the 5 km ring light up red and route back.
 */

const CITY_RADIUS = 8;
const PING_RADIUS = 3.5; // visual "5 km"
const CYCLE = 5.2; // seconds per broadcast

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const pointsVertex = /* glsl */ `
  uniform float uTime;
  uniform float uWave;
  uniform float uLit;
  uniform float uPixelRatio;
  uniform float uPing;
  attribute float aRand;
  attribute float aDonor;
  varying float vPulse;
  varying float vDonor;
  varying float vFade;

  void main() {
    vec3 p = position;
    float d = length(p.xz);
    p.y += sin(uTime * 0.6 + aRand * 40.0) * 0.03;

    float pulse = exp(-pow((d - uWave) / 0.3, 2.0));
    float inside = 1.0 - smoothstep(uPing - 0.05, uPing + 0.05, d);
    float passed = smoothstep(d - 0.1, d + 0.5, uWave);
    float lit = aDonor * inside * passed * uLit;

    vPulse = pulse;
    vDonor = lit;
    vFade = 1.0 - smoothstep(${(CITY_RADIUS * 0.6).toFixed(2)}, ${CITY_RADIUS.toFixed(2)}, d);

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float size = 2.2 + aRand * 1.8 + pulse * 3.0 + lit * 6.5;
    gl_PointSize = size * uPixelRatio * (13.0 / -mv.z);
  }
`;

const pointsFragment = /* glsl */ `
  varying float vPulse;
  varying float vDonor;
  varying float vFade;

  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float r = length(c);
    if (r > 0.5) discard;
    float disc = smoothstep(0.5, 0.36, r);

    vec3 slate = vec3(0.58, 0.64, 0.72);
    vec3 red = vec3(0.902, 0.224, 0.275);
    float heat = clamp(vDonor + vPulse * 0.7, 0.0, 1.0);
    vec3 col = mix(slate, red, heat);

    float alpha = disc * (0.38 + vPulse * 0.45 + vDonor * 0.62) * vFade;
    gl_FragColor = vec4(col, alpha);
  }
`;

const linesVertex = /* glsl */ `
  uniform float uWave;
  uniform float uLit;
  attribute float aT;
  attribute float aDist;
  varying float vT;
  varying float vOn;
  void main() {
    vT = aT;
    vOn = smoothstep(aDist, aDist + 0.8, uWave) * uLit;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const linesFragment = /* glsl */ `
  uniform float uTime;
  varying float vT;
  varying float vOn;
  void main() {
    float packet = smoothstep(0.78, 1.0, fract(vT + uTime * 0.55));
    float a = vOn * (0.14 + packet * 0.7) * (0.3 + 0.7 * vT);
    gl_FragColor = vec4(0.902, 0.224, 0.275, a);
  }
`;

function Network({ count, still }: { count: number; still: boolean }) {
  const group = useRef<THREE.Group>(null);
  const waveRing = useRef<THREE.Mesh>(null);
  const centerGlow = useRef<THREE.Mesh>(null);
  const pointsMat = useRef<THREE.ShaderMaterial>(null);
  const gl = useThree((st) => st.gl);

  const { points, lines } = useMemo(() => {
    const rand = seeded(11);
    const pos = new Float32Array(count * 3);
    const aRand = new Float32Array(count);
    const aDonor = new Float32Array(count);
    const donors: [number, number][] = [];

    for (let i = 0; i < count; i++) {
      const r = Math.pow(rand(), 0.7) * CITY_RADIUS;
      const a = rand() * Math.PI * 2;
      const road = Math.sin(a * 5 + r * 0.6) * 0.18;
      const x = Math.cos(a + road) * r;
      const z = Math.sin(a + road) * r;
      pos.set([x, 0, z], i * 3);
      aRand[i] = rand();
      const isDonor = r > 0.45 && rand() < 0.09 ? 1 : 0;
      aDonor[i] = isDonor;
      if (isDonor && r < PING_RADIUS && donors.length < 40) donors.push([x, z]);
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    pGeo.setAttribute("aRand", new THREE.BufferAttribute(aRand, 1));
    pGeo.setAttribute("aDonor", new THREE.BufferAttribute(aDonor, 1));

    const SEG = 24;
    const lPos: number[] = [];
    const lT: number[] = [];
    const lDist: number[] = [];
    for (const [x, z] of donors) {
      const dist = Math.hypot(x, z);
      for (let s = 0; s < SEG; s++) {
        for (const k of [s, s + 1]) {
          const t = k / SEG;
          lPos.push(x * t, Math.sin(t * Math.PI) * dist * 0.14, z * t);
          lT.push(t);
          lDist.push(dist);
        }
      }
    }
    const lGeo = new THREE.BufferGeometry();
    lGeo.setAttribute("position", new THREE.Float32BufferAttribute(lPos, 3));
    lGeo.setAttribute("aT", new THREE.Float32BufferAttribute(lT, 1));
    lGeo.setAttribute("aDist", new THREE.Float32BufferAttribute(lDist, 1));

    return { points: pGeo, lines: lGeo };
  }, [count]);

  // One uniforms object, handed to both materials through their constructor args.
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uWave: { value: still ? PING_RADIUS + 1 : 0 },
      uLit: { value: 1 },
      uPing: { value: PING_RADIUS },
      uPixelRatio: { value: Math.min(gl.getPixelRatio(), 2) },
    }),
    [gl, still],
  );

  useFrame((state, delta) => {
    const u = pointsMat.current?.uniforms;
    if (!u) return;
    const t = state.clock.elapsedTime;
    u.uTime.value = t;

    if (!still) {
      const phase = (t % CYCLE) / CYCLE;
      const travel = Math.min(phase / 0.62, 1);
      u.uWave.value = (1 - Math.pow(1 - travel, 2.4)) * (CITY_RADIUS + 1);
      u.uLit.value = 1 - THREE.MathUtils.smoothstep(phase, 0.86, 1);

      if (waveRing.current) {
        const w = Math.max(u.uWave.value, 0.001);
        waveRing.current.scale.setScalar(w);
        (waveRing.current.material as THREE.MeshBasicMaterial).opacity =
          0.55 * (1 - travel) * (1 - THREE.MathUtils.smoothstep(w, PING_RADIUS, CITY_RADIUS));
      }
      if (centerGlow.current) {
        centerGlow.current.scale.setScalar(1 + Math.exp(-phase * CYCLE * 4) * 0.9);
      }
    }

    if (group.current) {
      const g = group.current;
      g.rotation.y += delta * (still ? 0 : 0.04);
      g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, state.pointer.y * 0.05, 0.04);
      g.rotation.z = THREE.MathUtils.lerp(g.rotation.z, -state.pointer.x * 0.04, 0.04);
    }
  });

  const [pointsParams, linesParams] = useMemo(() => {
    const base = { uniforms, transparent: true, depthWrite: false };
    return [
      { ...base, vertexShader: pointsVertex, fragmentShader: pointsFragment },
      { ...base, vertexShader: linesVertex, fragmentShader: linesFragment },
    ];
  }, [uniforms]);

  return (
    <group ref={group}>
      <mesh rotation-x={-Math.PI / 2} position-y={-0.03}>
        <circleGeometry args={[PING_RADIUS, 96]} />
        <meshBasicMaterial color="#E63946" transparent opacity={0.05} depthWrite={false} />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position-y={-0.02}>
        <ringGeometry args={[PING_RADIUS - 0.014, PING_RADIUS + 0.014, 160]} />
        <meshBasicMaterial color="#E63946" transparent opacity={0.6} depthWrite={false} />
      </mesh>

      <points geometry={points}>
        <shaderMaterial ref={pointsMat} args={[pointsParams]} />
      </points>
      <lineSegments geometry={lines}>
        <shaderMaterial args={[linesParams]} />
      </lineSegments>

      <mesh ref={waveRing} rotation-x={-Math.PI / 2}>
        <ringGeometry args={[0.982, 1, 160]} />
        <meshBasicMaterial color="#E63946" transparent opacity={0} depthWrite={false} />
      </mesh>

      {/* hospital */}
      <mesh ref={centerGlow} rotation-x={-Math.PI / 2} position-y={0.01}>
        <circleGeometry args={[0.34, 48]} />
        <meshBasicMaterial color="#E63946" transparent opacity={0.22} depthWrite={false} />
      </mesh>
      <mesh position-y={0.06}>
        <sphereGeometry args={[0.12, 24, 24]} />
        <meshBasicMaterial color="#0B0D12" />
      </mesh>
    </group>
  );
}

function Rig() {
  useFrame(({ camera, size }) => {
    const portrait = size.width < size.height * 0.9;
    const target = portrait ? 15 : 12.5;
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, target, 0.08);
    camera.position.y = portrait ? 11 : 8.5;
    camera.lookAt(0, -0.4, 0);
  });
  return null;
}

export default function NetworkScene({
  still = false,
  paused = false,
}: {
  still?: boolean;
  paused?: boolean;
}) {
  const count = typeof window !== "undefined" && window.innerWidth < 768 ? 2000 : 3600;

  return (
    <Canvas
      camera={{ position: [0, 8.5, 12.5], fov: 34 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      frameloop={still || paused ? "demand" : "always"}
      aria-hidden
    >
      <Rig />
      <Network count={count} still={still} />
    </Canvas>
  );
}
