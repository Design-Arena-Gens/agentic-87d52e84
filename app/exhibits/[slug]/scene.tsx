"use client";

import { Canvas } from '@react-three/fiber';
import { Environment, Float, MeshReflectorMaterial, OrbitControls, Sparkles, Stars, Text } from '@react-three/drei';
import { Suspense } from 'react';
import Teapot from '@/components/Teapot';

export default function ExhibitScene({ slug, title }: { slug: string; title: string }) {
  const variant = slug === 'materials' ? 'glass'
    : slug === 'rendering' ? 'metal'
    : slug === 'splines' ? 'wire'
    : slug === 'infinite-room' ? 'holo'
    : 'classic';

  const color = slug === 'materials' ? '#f472b6'
    : slug === 'rendering' ? '#34d399'
    : slug === 'splines' ? '#a78bfa'
    : slug === 'infinite-room' ? '#22d3ee'
    : '#e2e8f0';

  return (
    <Canvas shadows camera={{ position: [0, 1.8, 8], fov: 55 }}>
      <color attach="background" args={["#030712"]} />
      <fog attach="fog" args={["#030712", 30, 80]} />

      <ambientLight intensity={0.6} />
      <directionalLight position={[6, 8, 6]} intensity={2} castShadow shadow-mapSize={[2048,2048]} />

      <Suspense fallback={null}>
        <Environment preset="city" />
        <Stars radius={120} depth={50} count={9000} factor={4} saturation={0} fade speed={0.6} />
        <Sparkles count={60} size={2} scale={[60, 20, 60]} speed={0.2} opacity={0.25} color={color} />

        {/* Floor */}
        <mesh rotation={[-Math.PI/2, 0, 0]} receiveShadow>
          <circleGeometry args={[9, 96]} />
          {/* @ts-expect-error */}
          <MeshReflectorMaterial blur={[200, 20]} resolution={1024} mixBlur={1} mixStrength={6} roughness={0.8} color="#0f172a" metalness={0.2} />
        </mesh>

        <Float speed={1.2} floatIntensity={1.3}>
          <group position={[0, 1.6, 0]}>
            <Teapot variant={variant as any} scale={2.2} color={color} />
          </group>
        </Float>

        <Text position={[0, 3.3, 0]} color={color} fontSize={0.7} fontWeight={900} anchorX="center" anchorY="bottom">{title}</Text>
      </Suspense>

      <OrbitControls enablePan={false} minDistance={4} maxDistance={20} />
    </Canvas>
  );
}
