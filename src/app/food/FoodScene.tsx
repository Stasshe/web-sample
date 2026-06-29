"use client";

import { Float, MeshDistortMaterial } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group } from "three";

import Stage from "@/components/three/Stage";

function Rig() {
  const group = useRef<Group>(null);

  useFrame((state) => {
    if (!group.current) return;
    const px = state.pointer.x * 0.3;
    const py = state.pointer.y * 0.2;
    group.current.rotation.y += (px - group.current.rotation.y) * 0.04;
    group.current.rotation.x += (-py - group.current.rotation.x) * 0.04;
  });

  return (
    <group ref={group}>
      {/* central organic blob — suggests a fresh, food-grade drop */}
      <Float speed={1.3} rotationIntensity={0.5} floatIntensity={0.9}>
        <mesh>
          <sphereGeometry args={[1.5, 96, 96]} />
          <MeshDistortMaterial
            color="#22c55e"
            distort={0.34}
            speed={1.8}
            roughness={0.15}
            metalness={0.1}
          />
        </mesh>
      </Float>

      <Float speed={2.1} rotationIntensity={0.6} floatIntensity={1.6}>
        <mesh position={[2.6, 1.2, -1]}>
          <sphereGeometry args={[0.55, 64, 64]} />
          <MeshDistortMaterial
            color="#84cc16"
            distort={0.4}
            speed={2.4}
            roughness={0.1}
          />
        </mesh>
      </Float>

      <Float speed={1.8} rotationIntensity={0.5} floatIntensity={1.3}>
        <mesh position={[-2.8, -0.9, -0.4]}>
          <sphereGeometry args={[0.7, 64, 64]} />
          <MeshDistortMaterial
            color="#f59e0b"
            distort={0.28}
            speed={1.6}
            roughness={0.2}
          />
        </mesh>
      </Float>

      <Float speed={2.4} rotationIntensity={0.4} floatIntensity={1.1}>
        <mesh position={[2.3, -1.5, 0.5]}>
          <sphereGeometry args={[0.4, 48, 48]} />
          <MeshDistortMaterial color="#10b981" distort={0.5} speed={3} roughness={0.1} />
        </mesh>
      </Float>
    </group>
  );
}

export default function FoodScene({ className = "" }: { className?: string }) {
  return (
    <Stage className={className} camera={{ position: [0, 0, 6], fov: 44 }}>
      <ambientLight intensity={0.8} />
      <directionalLight position={[4, 6, 5]} intensity={2} color="#fffbeb" />
      <pointLight position={[-5, 2, 4]} intensity={80} color="#bef264" />
      <pointLight position={[5, -3, 2]} intensity={60} color="#fcd34d" />
      <Rig />
    </Stage>
  );
}
