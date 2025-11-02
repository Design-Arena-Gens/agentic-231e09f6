"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useMemo, useRef } from "react";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

function Particles({ count = 4000 }) {
  const pointsRef = useRef();
  const positions = useMemo(() => {
    const positionsArray = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const radius = Math.sqrt(Math.random()) * 2.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);
      positionsArray.set([x, y, z], i * 3);
    }
    return positionsArray;
  }, [count]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (pointsRef.current) {
      pointsRef.current.rotation.x = time * 0.03;
      pointsRef.current.rotation.y = time * 0.06;
      pointsRef.current.material.size = 0.015 + Math.sin(time * 0.25) * 0.005;
    }
  });

  return (
    <group rotation={[0, Math.PI / 4, 0]}>
      <Points ref={pointsRef} positions={positions} stride={3}>
        <PointMaterial
          size={0.02}
          transparent
          color="#ffffff"
          opacity={0.28}
          depthWrite={false}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
        />
      </Points>
    </group>
  );
}

function Halo() {
  const meshRef = useRef();
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.z = Math.sin(t * 0.1) * 0.2;
      meshRef.current.material.opacity = 0.2 + Math.sin(t * 0.4) * 0.08;
    }
  });

  return (
    <mesh ref={meshRef}>
      <torusGeometry args={[1.45, 0.22, 32, 128]} />
      <meshBasicMaterial color="#8f8fff" transparent opacity={0.18} />
    </mesh>
  );
}

export default function HeroScene() {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 4], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true }}
      >
        <Suspense fallback={null}>
          <color attach="background" args={["#070707"]} />
          <ambientLight intensity={0.4} />
          <Particles />
          <Halo />
        </Suspense>
      </Canvas>
      <div className="pointer-events-none absolute inset-0 bg-radial-grid opacity-40" />
    </div>
  );
}
