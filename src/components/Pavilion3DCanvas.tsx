'use client';

import React, { useRef, useState, useCallback } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

function PavilionMesh({ mouseX, mouseY }: { mouseX: number; mouseY: number }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      -0.55 + Math.sin(t * 0.25) * 0.22 + mouseX * 0.22,
      0.05
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      0.16 + mouseY * 0.07,
      0.05
    );
  });

  return (
    <group ref={groupRef} position={[0, -0.35, 0]}>
      {/* Warm Dark Plinth */}
      <mesh position={[0, -0.95, 0]} receiveShadow>
        <boxGeometry args={[5.8, 0.22, 4.4]} />
        <meshStandardMaterial color="#2D221B" roughness={0.7} metalness={0.1} />
      </mesh>

      {/* Reflective Water Court Strip */}
      <mesh position={[0, -0.82, 1.45]}>
        <boxGeometry args={[5.2, 0.04, 1.1]} />
        <meshPhysicalMaterial color="#1F323C" roughness={0.05} metalness={0.7} clearcoat={1} />
      </mesh>

      {/* Ground Floor Limestone Slab + Warm Lit Interior Core */}
      <mesh position={[0, -0.1, -0.2]}>
        <boxGeometry args={[4.4, 1.45, 2.5]} />
        <meshStandardMaterial color="#FFE2B3" emissive="#FFAE52" emissiveIntensity={0.65} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.65, 0.1]}>
        <boxGeometry args={[5.4, 0.16, 3.2]} />
        <meshStandardMaterial color="#E6DDD3" roughness={0.65} />
      </mesh>

      {/* Second Floor Cantilever Volume */}
      <mesh position={[-0.35, 1.38, -0.1]}>
        <boxGeometry args={[3.9, 1.25, 2.3]} />
        <meshStandardMaterial color="#FFD699" emissive="#F59E42" emissiveIntensity={0.5} roughness={0.4} />
      </mesh>

      {/* Cantilevered Roof Canopy with Warm Timber Soffit */}
      <mesh position={[-0.15, 2.08, 0.15]}>
        <boxGeometry args={[5.2, 0.14, 3.1]} />
        <meshStandardMaterial color="#ECE4DC" roughness={0.55} />
      </mesh>
      <mesh position={[-0.15, 1.99, 0.15]}>
        <boxGeometry args={[5.05, 0.05, 2.95]} />
        <meshStandardMaterial color="#9E6234" roughness={0.65} />
      </mesh>

      {/* Vertical Limestone / Terracotta Facade Louvers */}
      {[-2.1, -1.65, -1.2, 1.35, 1.75, 2.15].map((x) => (
        <mesh key={x} position={[x, 0.68, 1.38]}>
          <boxGeometry args={[0.1, 2.75, 0.24]} />
          <meshStandardMaterial color="#B8654F" roughness={0.5} metalness={0.15} />
        </mesh>
      ))}

      {/* Glass Curtain Wall Panels */}
      <mesh position={[0.1, 0.65, 1.2]}>
        <boxGeometry args={[4.1, 2.6, 0.04]} />
        <meshPhysicalMaterial
          color="#D8E6ED"
          transparent
          opacity={0.28}
          roughness={0.08}
          metalness={0.1}
          transmission={0.5}
        />
      </mesh>
    </group>
  );
}

export default function Pavilion3DCanvas() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMouse({
      x: ((e.clientX - rect.left) / rect.width) * 2 - 1,
      y: -(((e.clientY - rect.top) / rect.height) * 2 - 1),
    });
  }, []);

  return (
    <div
      onMouseMove={handleMouseMove}
      className="relative w-full h-full"
      style={{
        background: 'radial-gradient(circle at 60% 45%, #4A2919 0%, #1E130D 58%, #130C08 100%)',
      }}
    >
      <Canvas camera={{ position: [4.6, 2.3, 7.6], fov: 38 }} dpr={[1, 2]}>
        <ambientLight intensity={0.65} color="#FFEAD5" />
        <directionalLight position={[6, 8, 5]} intensity={2.2} color="#FFD7A8" />
        <pointLight position={[0, 0.5, 2.5]} intensity={2.5} color="#FF9E44" distance={9} />
        <Environment preset="sunset" />
        <PavilionMesh mouseX={mouse.x} mouseY={mouse.y} />
        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>
    </div>
  );
}

