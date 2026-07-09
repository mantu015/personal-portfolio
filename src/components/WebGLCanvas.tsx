'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import { useState, useRef, useEffect } from 'react';
import * as THREE from 'three';

function ParticleSphere() {
  const ref = useRef<THREE.Points>(null);
  
  // Generate random particles distributed on a sphere surface
  const [sphere] = useState(() => {
    const arr = new Float32Array(1500 * 3);
    for (let i = 0; i < 1500; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 2.0 + Math.random() * 1.5; // Radius dispersion
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  });

  useFrame((state, delta) => {
    if (ref.current) {
      // Butter-smooth slow rotation
      ref.current.rotation.x += delta * 0.02;
      ref.current.rotation.y += delta * 0.03;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 6]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#9d4edd"
          size={0.012}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.45}
        />
      </Points>
    </group>
  );
}

function MouseReactiveLight() {
  const lightRef = useRef<THREE.PointLight>(null);
  const targetPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Map cursor coordinates to 3D space
      targetPos.current.x = (e.clientX / window.innerWidth) * 10 - 5;
      targetPos.current.y = -(e.clientY / window.innerHeight) * 10 + 5;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useFrame(() => {
    if (lightRef.current) {
      // Smooth interpolation (lerp) for reactive lights
      lightRef.current.position.x += (targetPos.current.x - lightRef.current.position.x) * 0.08;
      lightRef.current.position.y += (targetPos.current.y - lightRef.current.position.y) * 0.08;
    }
  });

  return (
    <pointLight
      ref={lightRef}
      color="#00d2ff"
      intensity={15}
      distance={15}
      position={[0, 0, 2]}
    />
  );
}

export default function WebGLCanvas() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 -z-10 bg-[#050505] pointer-events-none w-full h-full">
      {/* Dynamic ambient gradients under WebGL */}
      <div className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] rounded-full filter blur-[150px] opacity-25 mix-blend-screen bg-radial from-accent-blue/40 to-transparent"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] rounded-full filter blur-[150px] opacity-25 mix-blend-screen bg-radial from-accent-purple/40 to-transparent"></div>

      <Canvas camera={{ position: [0, 0, 4.5], fov: 60 }}>
        <ambientLight intensity={0.2} />
        <MouseReactiveLight />
        <ParticleSphere />
      </Canvas>
    </div>
  );
}
