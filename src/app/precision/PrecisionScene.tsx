"use client";

import { Float } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group, Mesh } from "three";

import Stage from "@/components/three/Stage";

function steel(roughness = 0.22) {
  return { metalness: 1, roughness, color: "#9fb3c8" } as const;
}

function Rig() {
  const group = useRef<Group>(null);
  const knot = useRef<Mesh>(null);

  useFrame((state, delta) => {
    if (knot.current) {
      knot.current.rotation.x += delta * 0.18;
      knot.current.rotation.y += delta * 0.26;
    }
    if (group.current) {
      // gentle pointer parallax
      const px = state.pointer.x * 0.35;
      const py = state.pointer.y * 0.25;
      group.current.rotation.y += (px - group.current.rotation.y) * 0.04;
      group.current.rotation.x += (-py - group.current.rotation.x) * 0.04;
    }
  });

  return (
    <group ref={group}>
      <Float speed={1.4} rotationIntensity={0.4} floatIntensity={0.8}>
        <mesh ref={knot} castShadow>
          <torusKnotGeometry args={[1.15, 0.36, 220, 32]} />
          <meshStandardMaterial {...steel(0.18)} />
        </mesh>
      </Float>

      <Float speed={2} rotationIntensity={1} floatIntensity={1.4}>
        <mesh position={[2.6, 1.3, -1.2]}>
          <icosahedronGeometry args={[0.5, 0]} />
          <meshStandardMaterial metalness={0.9} roughness={0.15} color="#2563eb" />
        </mesh>
      </Float>

      <Float speed={1.7} rotationIntensity={0.8} floatIntensity={1.2}>
        <mesh position={[-2.7, -1.1, -0.6]}>
          <dodecahedronGeometry args={[0.62, 0]} />
          <meshStandardMaterial {...steel(0.3)} />
        </mesh>
      </Float>

      <Float speed={2.2} rotationIntensity={0.6} floatIntensity={1}>
        <mesh position={[2.2, -1.6, 0.4]}>
          <octahedronGeometry args={[0.42, 0]} />
          <meshStandardMaterial metalness={1} roughness={0.1} color="#06b6d4" />
        </mesh>
      </Float>
    </group>
  );
}

export default function PrecisionScene({ className = "" }: { className?: string }) {
  return (
    <Stage className={className} camera={{ position: [0, 0, 6.4], fov: 42 }}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 6, 4]} intensity={2.2} color="#ffffff" />
      <pointLight position={[-6, -2, 3]} intensity={120} color="#22d3ee" />
      <pointLight position={[6, 3, -4]} intensity={90} color="#f59e0b" />
      <pointLight position={[0, -5, 5]} intensity={60} color="#3b82f6" />
      <Rig />
    </Stage>
  );
}
