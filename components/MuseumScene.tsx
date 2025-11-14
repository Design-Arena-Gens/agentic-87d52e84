"use client";

import { Canvas } from '@react-three/fiber';
import { Environment, OrbitControls, Stars, Sparkles, Float, Text, MeshReflectorMaterial, CameraControls, Html } from '@react-three/drei';
import { Suspense, useRef } from 'react';
import { Color, Vector3 } from 'three';
import Teapot from './Teapot';
import Link from 'next/link';

function Room({ position = [0,0,0] as [number, number, number], title, color = '#60a5fa', children }: { position?: [number, number, number], title: string, color?: string, children: React.ReactNode }) {
  return (
    <group position={position}>
      {/* Floor */}
      <mesh rotation={[-Math.PI/2, 0, 0]} receiveShadow>
        <circleGeometry args={[6, 64]} />
        {/* @ts-expect-error - JSX intrinsic material type */}
        <MeshReflectorMaterial blur={[200, 20]} resolution={1024} mixBlur={1} mixStrength={5} roughness={0.8} color="#0f172a" metalness={0.2} />
      </mesh>
      {/* Title */}
      <Float rotationIntensity={0.2} floatIntensity={1.2} speed={2}>
        <Text position={[0, 3.2, 0]} color={color} fontSize={0.6} fontWeight={800} anchorX="center" anchorY="bottom">
          {title}
        </Text>
      </Float>
      {children}
    </group>
  );
}

function Portal({ to, label, position, color }: { to: string, label: string, position: [number, number, number], color: string }) {
  return (
    <group position={position}>
      <Float speed={2} floatIntensity={1.2}>
        <mesh castShadow>
          <torusGeometry args={[0.8, 0.08, 16, 64]} />
          <meshStandardMaterial color={color} emissive={new Color(color).multiplyScalar(0.4)} emissiveIntensity={1.2} />
        </mesh>
        <Html center>
          <Link className="btn" href={to}>{label}</Link>
        </Html>
      </Float>
    </group>
  );
}

export default function MuseumScene() {
  const controls = useRef<any>(null);
  const go = (v: Vector3) => {
    controls.current?.setLookAt(v.x, v.y + 1.2, v.z + 6, v.x, v.y + 1.2, v.z, true);
  };

  return (
    <Canvas shadows camera={{ position: [0, 2, 12], fov: 55 }}>
      <color attach="background" args={["#030712"]} />
      <fog attach="fog" args={["#030712", 30, 80]} />

      <ambientLight intensity={0.6} />
      <directionalLight position={[6, 8, 6]} intensity={2} castShadow shadow-mapSize={[2048,2048]} />

      <Suspense fallback={null}>
        <Environment preset="city" />
        <Stars radius={120} depth={50} count={12000} factor={4} saturation={0} fade speed={0.6} />
        <Sparkles count={80} size={2} scale={[100, 20, 100]} speed={0.2} opacity={0.3} color="#60a5fa" />

        {/* Central Plaza */}
        <group position={[0,0,0]}>
          <Room title="Central Plaza" color="#60a5fa">
            <Float speed={1.2} floatIntensity={1.5}>
              <group position={[0, 1.4, 0]}>
                <Teapot variant="metal" scale={1.7} color="#60a5fa" />
              </group>
            </Float>
            <group position={[0, 0.05, 0]}>
              <mesh rotation={[-Math.PI/2, 0, 0]} receiveShadow>
                <ringGeometry args={[2.2, 2.25, 64]} />
                <meshStandardMaterial color="#334155" emissive="#0ea5e9" emissiveIntensity={0.3} />
              </mesh>
            </group>
            {/* Portals around plaza */}
            <Portal to="/exhibits/origins" label="Origins" position={[ -5, 0.6, -2 ]} color="#60a5fa" />
            <Portal to="/exhibits/splines" label="Splines" position={[  5, 0.6, -2 ]} color="#a78bfa" />
            <Portal to="/exhibits/rendering" label="Rendering" position={[ -5, 0.6,  2 ]} color="#34d399" />
            <Portal to="/exhibits/materials" label="Materials" position={[  5, 0.6,  2 ]} color="#f472b6" />
            <Portal to="/exhibits/pop-culture" label="Pop Culture" position={[  0, 0.6, -5 ]} color="#f59e0b" />
            <Portal to="/exhibits/infinite-room" label="Infinite Room" position={[  0, 0.6,  5 ]} color="#22d3ee" />
          </Room>
        </group>

        {/* Satellite Rooms visible in distance */}
        <Room position={[-16,0,-4]} title="Wireframe Study" color="#a78bfa">
          <Float>
            <group position={[0, 1.2, 0]}> 
              <Teapot variant="wire" scale={2.2} color="#a78bfa" />
            </group>
          </Float>
        </Room>

        <Room position={[16,0,-4]} title="Glass Optics" color="#f472b6">
          <Float>
            <group position={[0, 1.2, 0]}> 
              <Teapot variant="glass" scale={1.9} color="#f472b6" />
            </group>
          </Float>
        </Room>

        <Room position={[-16,0,4]} title="Hologram Lab" color="#34d399">
          <Float>
            <group position={[0, 1.2, 0]}> 
              <Teapot variant="holo" scale={2.0} color="#34d399" />
            </group>
          </Float>
        </Room>

        <Room position={[16,0,4]} title="Classic Ceramic" color="#e2e8f0">
          <Float>
            <group position={[0, 1.2, 0]}> 
              <Teapot variant="classic" scale={2.0} color="#e2e8f0" />
            </group>
          </Float>
        </Room>
      </Suspense>

      <CameraControls ref={controls} smoothTime={0.5} dollyToCursor={true} minDistance={4} maxDistance={45} />
      <OrbitControls enabled={false} />
    </Canvas>
  );
}
