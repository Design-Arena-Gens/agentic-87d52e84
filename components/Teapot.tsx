"use client";

import { useMemo } from 'react';
import * as THREE from 'three';
import { MeshDistortMaterial, MeshTransmissionMaterial } from '@react-three/drei';
// @ts-expect-error - three examples export
import { TeapotGeometry } from 'three/examples/jsm/geometries/TeapotGeometry.js';

export type TeapotVariant =
  | 'classic'
  | 'wire'
  | 'metal'
  | 'glass'
  | 'holo';

export default function Teapot({
  variant = 'classic',
  scale = 1,
  color = '#cbd5e1'
}: {
  variant?: TeapotVariant;
  scale?: number;
  color?: string;
}) {
  const geometry = useMemo(() => new TeapotGeometry(1, 12, true, true, true, true, true), []);

  if (variant === 'glass') {
    return (
      <mesh geometry={geometry} scale={scale} castShadow receiveShadow>
        <MeshTransmissionMaterial
          thickness={0.8}
          ior={1.5}
          chromaticAberration={0.03}
          transmission={1}
          anisotropy={0.15}
          roughness={0.1}
          samples={8}
          resolution={512}
          attenuationColor={color}
          attenuationDistance={1.2}
        />
      </mesh>
    );
  }

  if (variant === 'holo') {
    return (
      <mesh geometry={geometry} scale={scale} castShadow receiveShadow>
        <MeshDistortMaterial
          speed={2}
          distort={0.25}
          color={color}
          metalness={0.3}
          roughness={0.2}
          emissive={new THREE.Color(color).multiplyScalar(0.35)}
          emissiveIntensity={1.6}
        />
      </mesh>
    );
  }

  if (variant === 'wire') {
    return (
      <mesh geometry={geometry} scale={scale}>
        <meshStandardMaterial color={color} wireframe />
      </mesh>
    );
  }

  if (variant === 'metal') {
    return (
      <mesh geometry={geometry} scale={scale} castShadow receiveShadow>
        <meshPhysicalMaterial color={color} metalness={1} roughness={0.15} clearcoat={0.6} clearcoatRoughness={0.2} />
      </mesh>
    );
  }

  return (
    <mesh geometry={geometry} scale={scale} castShadow receiveShadow>
      <meshPhysicalMaterial color={color} roughness={0.6} metalness={0.05} />
    </mesh>
  );
}
