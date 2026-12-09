'use client';

import React, { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import * as THREE from 'three';

// ─── Types ──────────────────────────────────────────────────────────────────
interface HeroSceneProps {
  introProgress: number; // 0 -> 1 over 3.5s
  scrollProgress: number; // 0 -> 1 as user scrolls through hero
  mouseX: number; // -1..1
  mouseY: number; // -1..1
}

// ─── Colours ────────────────────────────────────────────────────────────────
const CLR = {
  concrete: new THREE.Color('#C8C0B8'),
  glass:    new THREE.Color('#8BAABB'),
  timber:   new THREE.Color('#A0713A'),
  terracotta: new THREE.Color('#B8654F'),
  warmLight: new THREE.Color('#FFD280'),
  groundGray: new THREE.Color('#3A3530'),
};

// ─── Wireframe overlay material (blueprint phase) ───────────────────────────
function useBlueprintMat(opacity: number) {
  return useMemo(() => {
    const mat = new THREE.LineBasicMaterial({
      color: '#C8D8E8',
      transparent: true,
      opacity,
    });
    return mat;
  }, [opacity]);
}

// ─── Floor slab component ────────────────────────────────────────────────────
function Floor({
  y,
  width,
  depth,
  thickness,
  introProgress,
  floorIndex,
  totalFloors,
  scrollSeparation,
}: {
  y: number;
  width: number;
  depth: number;
  thickness: number;
  introProgress: number;
  floorIndex: number;
  totalFloors: number;
  scrollSeparation: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const edgesRef = useRef<THREE.LineSegments>(null);
  const groupRef = useRef<THREE.Group>(null);

  // Each floor rises with a staggered delay
  const floorDelay = floorIndex / totalFloors;
  const floorProgress = Math.max(0, Math.min(1, (introProgress - floorDelay * 0.6) / 0.4));
  const riseY = (1 - floorProgress) * -3;
  const materialAlpha = floorProgress;
  // Blueprint fades out as materials fade in
  const wireAlpha = Math.max(0, 1 - introProgress * 2.5);

  const geo = useMemo(() => new THREE.BoxGeometry(width, thickness, depth), [width, thickness, depth]);
  const edgesGeo = useMemo(() => new THREE.EdgesGeometry(geo), [geo]);

  useEffect(() => {
    return () => {
      geo.dispose();
      edgesGeo.dispose();
    };
  }, [geo, edgesGeo]);

  const finalY = y + riseY + scrollSeparation * floorIndex * 0.4;

  return (
    <group ref={groupRef} position={[0, finalY, 0]}>
      {/* Solid slab */}
      <mesh ref={meshRef}>
        <primitive object={geo} />
        <meshStandardMaterial
          color={CLR.concrete}
          roughness={0.85}
          metalness={0.05}
          transparent
          opacity={materialAlpha}
        />
      </mesh>
      {/* Wireframe edges (blueprint phase) */}
      {wireAlpha > 0.01 && (
        <lineSegments ref={edgesRef}>
          <primitive object={edgesGeo} />
          <lineBasicMaterial color="#9EC4D8" transparent opacity={wireAlpha} />
        </lineSegments>
      )}
    </group>
  );
}

// ─── Glass facade panel ───────────────────────────────────────────────────────
function GlassPanel({
  position,
  width,
  height,
  introProgress,
  delay = 0,
}: {
  position: [number, number, number];
  width: number;
  height: number;
  introProgress: number;
  delay?: number;
}) {
  const fadeIn = Math.max(0, Math.min(1, (introProgress - 0.5 - delay) / 0.5));
  const geo = useMemo(() => new THREE.PlaneGeometry(width, height), [width, height]);

  useEffect(() => { return () => geo.dispose(); }, [geo]);

  if (fadeIn < 0.01) return null;
  return (
    <mesh position={position} rotation={[0, 0, 0]}>
      <primitive object={geo} />
      <meshPhysicalMaterial
        color={CLR.glass}
        transparent
        opacity={0.35 * fadeIn}
        roughness={0.05}
        metalness={0.1}
        transmission={0.6}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

// ─── Timber fin ───────────────────────────────────────────────────────────────
function TimberFin({
  x,
  y,
  z,
  height,
  introProgress,
  delay = 0,
}: {
  x: number;
  y: number;
  z: number;
  height: number;
  introProgress: number;
  delay?: number;
}) {
  const fadeIn = Math.max(0, Math.min(1, (introProgress - 0.55 - delay) / 0.45));
  const geo = useMemo(() => new THREE.BoxGeometry(0.12, height, 0.35), [height]);
  useEffect(() => { return () => geo.dispose(); }, [geo]);

  if (fadeIn < 0.01) return null;
  return (
    <mesh position={[x, y, z]}>
      <primitive object={geo} />
      <meshStandardMaterial color={CLR.timber} roughness={0.75} metalness={0} transparent opacity={fadeIn} />
    </mesh>
  );
}

// ─── Window light ─────────────────────────────────────────────────────────────
function WindowLight({
  position,
  introProgress,
  delay = 0,
}: {
  position: [number, number, number];
  introProgress: number;
  delay?: number;
}) {
  const fadeIn = Math.max(0, Math.min(1, (introProgress - 0.7 - delay) / 0.3));
  if (fadeIn < 0.01) return null;
  return (
    <pointLight
      position={position}
      color={CLR.warmLight}
      intensity={0.8 * fadeIn}
      distance={3}
      decay={2}
    />
  );
}

// ─── Floating particle ────────────────────────────────────────────────────────
function Particles() {
  const count = 60;
  const meshRef = useRef<THREE.Points>(null);

  const [positions, velocities] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 16;
      pos[i * 3 + 1] = Math.random() * 10;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10;
      vel[i * 3]     = (Math.random() - 0.5) * 0.002;
      vel[i * 3 + 1] = 0.003 + Math.random() * 0.003;
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.002;
    }
    return [pos, vel];
  }, []);

  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(positions.slice(), 3));
    return g;
  }, [positions]);

  useEffect(() => { return () => geo.dispose(); }, [geo]);

  useFrame(() => {
    if (!meshRef.current) return;
    const attr = meshRef.current.geometry.attributes.position;
    const arr = attr.array as Float32Array;
    for (let i = 0; i < count; i++) {
      arr[i * 3]     += velocities[i * 3];
      arr[i * 3 + 1] += velocities[i * 3 + 1];
      arr[i * 3 + 2] += velocities[i * 3 + 2];
      // Reset when particle drifts too high
      if (arr[i * 3 + 1] > 12) {
        arr[i * 3 + 1] = 0;
        arr[i * 3]     = (Math.random() - 0.5) * 16;
        arr[i * 3 + 2] = (Math.random() - 0.5) * 10;
      }
    }
    attr.needsUpdate = true;
  });

  return (
    <points ref={meshRef} geometry={geo}>
      <pointsMaterial color="#DFC9BC" size={0.04} transparent opacity={0.5} sizeAttenuation />
    </points>
  );
}

// ─── Ground plane with grid ───────────────────────────────────────────────────
function Ground({ introProgress }: { introProgress: number }) {
  const fadeIn = Math.max(0, Math.min(1, introProgress * 3));
  const geo = useMemo(() => new THREE.PlaneGeometry(40, 30, 20, 15), []);
  useEffect(() => { return () => geo.dispose(); }, [geo]);

  return (
    <group position={[0, -0.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <mesh geometry={geo}>
        <meshStandardMaterial color="#1E1A16" roughness={1} transparent opacity={0.9 * fadeIn} />
      </mesh>
      {/* Grid */}
      {fadeIn > 0.05 && (
        <gridHelper
          args={[40, 20, '#3A3530', '#2E2820']}
          position={[0, 0.01, 0]}
        />
      )}
    </group>
  );
}

// ─── Camera controller (auto-orbit + mouse parallax + scroll pull-back) ──────
function CameraController({
  mouseX,
  mouseY,
  scrollProgress,
  introProgress,
}: {
  mouseX: number;
  mouseY: number;
  scrollProgress: number;
  introProgress: number;
}) {
  const { camera } = useThree();
  const timeRef = useRef(0);
  const targetPos = useRef(new THREE.Vector3(6, 3, 10));
  const targetLook = useRef(new THREE.Vector3(0, 2, 0));
  const currentPos = useRef(new THREE.Vector3(6, 3, 10));

  useFrame((_, delta) => {
    timeRef.current += delta;

    // Auto-orbit: ±8 degrees over ~30s cycle
    const orbitAngle = Math.sin(timeRef.current * 0.05) * 0.14;
    // Mouse parallax: ±3 degrees
    const mx = mouseX * 0.06;
    const my = mouseY * 0.04;
    // Scroll: pull camera back and up for explode view
    const scrollPull = scrollProgress * 6;
    const scrollUp   = scrollProgress * 2;

    targetPos.current.set(
      (6 + scrollPull * 0.3) * Math.cos(orbitAngle + mx),
      3 + scrollUp + my * 2,
      (10 + scrollPull) * Math.cos(orbitAngle * 0.3)
    );

    // Lerp camera position
    currentPos.current.lerp(targetPos.current, 0.04);
    camera.position.copy(currentPos.current);
    camera.lookAt(targetLook.current);
  });

  return null;
}

// ─── Blueprint grid (faint background lines during intro) ────────────────────
function BlueprintGrid({ introProgress }: { introProgress: number }) {
  const alpha = Math.max(0, 1 - introProgress * 2);
  if (alpha < 0.01) return null;
  return (
    <gridHelper
      args={[30, 30, '#4A6878', '#2A3A48']}
      position={[0, -0.49, 0]}
      rotation={[0, 0, 0]}
    />
  );
}

// ─── Main building assembly ────────────────────────────────────────────────────
function Building({
  introProgress,
  scrollProgress,
  mouseX,
  mouseY,
}: HeroSceneProps) {
  const FLOORS = 5;
  const FLOOR_H = 0.22;
  const FLOOR_GAP = 2.8;
  const W = 5;
  const D = 4;

  // Cantilevered balcony
  const balconyFadeIn = Math.max(0, Math.min(1, (introProgress - 0.65) / 0.35));

  return (
    <group>
      <CameraController
        mouseX={mouseX}
        mouseY={mouseY}
        scrollProgress={scrollProgress}
        introProgress={introProgress}
      />

      <BlueprintGrid introProgress={introProgress} />
      <Ground introProgress={introProgress} />
      <Particles />

      {/* Floors */}
      {Array.from({ length: FLOORS }, (_, i) => (
        <Floor
          key={i}
          y={i * FLOOR_GAP * 0.8}
          width={W}
          depth={D}
          thickness={FLOOR_H}
          introProgress={introProgress}
          floorIndex={i}
          totalFloors={FLOORS}
          scrollSeparation={scrollProgress}
        />
      ))}

      {/* Glass facade – front face */}
      {Array.from({ length: FLOORS }, (_, i) => (
        <GlassPanel
          key={`glass-front-${i}`}
          position={[0, i * FLOOR_GAP * 0.8 + FLOOR_GAP * 0.4 - 0.05, D / 2 + 0.01]}
          width={W - 0.5}
          height={FLOOR_GAP * 0.75}
          introProgress={introProgress}
          delay={i * 0.04}
        />
      ))}

      {/* Timber fins – right side */}
      {Array.from({ length: 7 }, (_, i) => (
        <TimberFin
          key={`fin-${i}`}
          x={W / 2 + 0.2}
          y={(FLOORS * FLOOR_GAP * 0.8) / 2 - 0.5}
          z={-D / 2 + 0.5 + i * 0.5}
          height={FLOORS * FLOOR_GAP * 0.8}
          introProgress={introProgress}
          delay={i * 0.03}
        />
      ))}

      {/* Cantilevered balcony on floor 3 */}
      {balconyFadeIn > 0.01 && (
        <mesh position={[W / 2 + 0.8, 2 * FLOOR_GAP * 0.8, 0]}>
          <boxGeometry args={[1.6, FLOOR_H, D * 0.6]} />
          <meshStandardMaterial color={CLR.concrete} roughness={0.9} transparent opacity={balconyFadeIn} />
        </mesh>
      )}

      {/* Rooftop pergola */}
      {balconyFadeIn > 0.3 && (
        <group position={[0, (FLOORS - 0.5) * FLOOR_GAP * 0.8 + 0.5, 0]}>
          {Array.from({ length: 5 }, (_, i) => (
            <mesh key={i} position={[-W / 2 + 0.6 + i * 1.0, 0.4, 0]}>
              <boxGeometry args={[0.1, 0.8, D * 0.9]} />
              <meshStandardMaterial color={CLR.timber} roughness={0.75} transparent opacity={balconyFadeIn} />
            </mesh>
          ))}
        </group>
      )}

      {/* Interior warm lights (window glow) */}
      {Array.from({ length: FLOORS }, (_, i) => (
        <WindowLight
          key={`wl-${i}`}
          position={[0, i * FLOOR_GAP * 0.8 + 1, D / 2 - 0.5]}
          introProgress={introProgress}
          delay={i * 0.05}
        />
      ))}

      {/* Scene lights */}
      <ambientLight intensity={0.3} color="#E8D5C0" />
      <directionalLight
        position={[8, 12, 6]}
        intensity={1.2}
        color="#FFF5E8"
        castShadow
        shadow-mapSize={[512, 512]}
        shadow-camera-near={0.5}
        shadow-camera-far={50}
      />
      <directionalLight position={[-4, 4, -6]} intensity={0.35} color="#C8D8E8" />
      {/* Terracotta accent light */}
      <pointLight position={[-5, 0, 5]} color={CLR.terracotta} intensity={0.4} distance={12} />

      {/* Subtle fog */}
      <fog attach="fog" args={['#1A1410', 18, 40]} />
    </group>
  );
}

// ─── Exported canvas wrapper ───────────────────────────────────────────────────
export default function BuildingCanvas({
  introProgress,
  scrollProgress,
  mouseX,
  mouseY,
}: HeroSceneProps) {
  return (
    <Canvas
      camera={{ position: [6, 3, 10], fov: 52 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true }}
      shadows={{ type: THREE.PCFShadowMap }}
      style={{ width: '100%', height: '100%' }}
    >
      <Building
        introProgress={introProgress}
        scrollProgress={scrollProgress}
        mouseX={mouseX}
        mouseY={mouseY}
      />
    </Canvas>
  );
}
