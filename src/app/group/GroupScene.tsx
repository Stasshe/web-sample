"use client";

import { PointMaterial } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import type { Group, Points as PointsType } from "three";

import Stage from "@/components/three/Stage";

function spherePoints(count: number, radius: number) {
  const arr = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    // fibonacci sphere for an even, engineered distribution
    const t = i / count;
    const phi = Math.acos(1 - 2 * t);
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;
    const r = radius * (0.85 + Math.random() * 0.15);
    arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    arr[i * 3 + 2] = r * Math.cos(phi);
  }
  return arr;
}

function Rig() {
  const group = useRef<Group>(null);
  const points = useRef<PointsType>(null);
  const positions = useMemo(() => spherePoints(1400, 2.1), []);

  useFrame((state, delta) => {
    if (points.current) {
      points.current.rotation.y += delta * 0.12;
    }
    if (group.current) {
      const px = state.pointer.x * 0.4;
      const py = state.pointer.y * 0.3;
      group.current.rotation.y += (px - group.current.rotation.y) * 0.035;
      group.current.rotation.x += (-py - group.current.rotation.x) * 0.035;
    }
  });

  return (
    <group ref={group}>
      <points ref={points}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <PointMaterial
          transparent
          color="#2563eb"
          size={0.045}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      <mesh>
        <icosahedronGeometry args={[1.4, 1]} />
        <meshBasicMaterial color="#1d4ed8" wireframe transparent opacity={0.25} />
      </mesh>

      <mesh>
        <icosahedronGeometry args={[0.8, 0]} />
        <meshStandardMaterial color="#0f172a" metalness={0.6} roughness={0.3} />
      </mesh>
    </group>
  );
}

export default function GroupScene({ className = "" }: { className?: string }) {
  return (
    <Stage className={className} camera={{ position: [0, 0, 6], fov: 45 }}>
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 5, 6]} intensity={1.6} />
      <pointLight position={[-5, 3, 4]} intensity={70} color="#38bdf8" />
      <pointLight position={[5, -3, 2]} intensity={50} color="#818cf8" />
      <Rig />
    </Stage>
  );
}
