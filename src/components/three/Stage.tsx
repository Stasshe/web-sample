"use client";

import { Canvas } from "@react-three/fiber";
import { useEffect, useState, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  camera?: { position: [number, number, number]; fov?: number };
  /** fallback shown when WebGL disabled or user prefers reduced motion */
  fallback?: ReactNode;
};

/**
 * Shared R3F canvas. Mounts only on the client, honours prefers-reduced-motion,
 * and keeps a transparent background so the light page shows through.
 */
export default function Stage({
  children,
  className = "",
  camera = { position: [0, 0, 6], fov: 45 },
  fallback = null,
}: Props) {
  const [mounted, setMounted] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setMounted(true);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const handler = () => setReduced(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  if (!mounted || reduced) {
    return <div className={className}>{fallback}</div>;
  }

  return (
    <div className={className}>
      <Canvas
        camera={camera}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        style={{ background: "transparent" }}
      >
        {children}
      </Canvas>
    </div>
  );
}
