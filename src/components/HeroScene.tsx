"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

/* ── Particle sphere ─────────────────────────────────── */
function ParticleSphere() {
  const ref = useRef<THREE.Points>(null);
  const count = 4000;

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 2.2 + (Math.random() - 0.5) * 1.2;
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);

      // Teal to gold gradient based on y position
      const t = (pos[i * 3 + 1] + 3) / 6; // 0–1
      col[i * 3] = t * 0.788 + (1 - t) * 0.0; // R
      col[i * 3 + 1] = t * 0.659 + (1 - t) * 0.831; // G
      col[i * 3 + 2] = t * 0.298 + (1 - t) * 0.706; // B
    }
    return { positions: pos, colors: col };
  }, []);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.rotation.y = t * 0.08;
    ref.current.rotation.x = Math.sin(t * 0.05) * 0.15;
    // Subtle pulse
    const scale = 1 + Math.sin(t * 0.7) * 0.03;
    ref.current.scale.setScalar(scale);
  });

  return (
    <Points ref={ref} positions={positions} colors={colors} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        vertexColors
        size={0.025}
        sizeAttenuation
        depthWrite={false}
        opacity={0.85}
      />
    </Points>
  );
}

/* ── Pulsing wave ring ───────────────────────────────── */
function WaveRing({
  radius,
  delay,
  color,
}: {
  radius: number;
  delay: number;
  color: string;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * 1.2 + delay;
    ref.current.scale.setScalar(1 + Math.sin(t) * 0.04);
    const mat = ref.current.material as THREE.MeshBasicMaterial;
    mat.opacity = 0.12 + Math.abs(Math.sin(t)) * 0.1;
  });
  return (
    <mesh ref={ref} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[radius, 0.006, 16, 120]} />
      <meshBasicMaterial color={color} transparent opacity={0.18} />
    </mesh>
  );
}

/* ── Orbiting dot ────────────────────────────────────── */
function OrbitingDot({ speed, radius, offset }: { speed: number; radius: number; offset: number }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * speed + offset;
    ref.current.position.set(
      Math.cos(t) * radius,
      Math.sin(t * 0.6) * 0.8,
      Math.sin(t) * radius
    );
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.055, 16, 16]} />
      <meshBasicMaterial color="#00d4b4" />
    </mesh>
  );
}

/* ── Mouse parallax camera ───────────────────────────── */
function CameraRig() {
  const { camera } = useThree();
  const mouse = useRef({ x: 0, y: 0 });

  useFrame(() => {
    camera.position.x += (mouse.current.x * 0.4 - camera.position.x) * 0.05;
    camera.position.y += (mouse.current.y * 0.2 - camera.position.y) * 0.05;
    camera.lookAt(0, 0, 0);
  });

  if (typeof window !== "undefined") {
    window.onmousemove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.current.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
  }

  return null;
}

/* ── Scene ───────────────────────────────────────────── */
function Scene() {
  return (
    <>
      <CameraRig />
      <ParticleSphere />
      <WaveRing radius={2.6} delay={0} color="#00d4b4" />
      <WaveRing radius={3.1} delay={Math.PI / 2} color="#c9a84c" />
      <WaveRing radius={3.6} delay={Math.PI} color="#00d4b4" />
      <OrbitingDot speed={0.5} radius={3.3} offset={0} />
      <OrbitingDot speed={0.35} radius={3.7} offset={2} />
      <OrbitingDot speed={0.6} radius={2.9} offset={4} />
    </>
  );
}

/* ── Exported canvas component ───────────────────────── */
export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 55 }}
      style={{ background: "transparent", width: "100%", height: "100%" }}
      gl={{ antialias: true, alpha: true }}
    >
      <Scene />
    </Canvas>
  );
}
