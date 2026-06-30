"use client";

import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Box, Environment } from '@react-three/drei';
import * as THREE from 'three';

function RotatingPCB() {
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame((state, delta) => {
    meshRef.current.rotation.x += delta * 0.2;
    meshRef.current.rotation.y += delta * 0.5;
  });

  return (
    <Box ref={meshRef} args={[4, 0.1, 3]} castShadow receiveShadow>
      <meshStandardMaterial color="#0b4a2a" roughness={0.7} metalness={0.2} />
    </Box>
  );
}

export function HardwareViewer() {
  return (
    <div className="w-full h-full min-h-[300px] rounded-lg overflow-hidden bg-gradient-to-b from-[#18181b] to-[#09090b]">
      <Canvas shadows camera={{ position: [0, 5, 5], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
        <spotLight position={[-10, 10, -5]} intensity={1} color="#3b82f6" />
        
        <RotatingPCB />
        
        <OrbitControls 
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          autoRotate={true}
          autoRotateSpeed={0.5}
        />
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
