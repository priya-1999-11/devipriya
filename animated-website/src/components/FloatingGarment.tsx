import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Float, Html } from '@react-three/drei';
import * as THREE from 'three';

interface FloatingGarmentProps {
  image: string;
  position: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  name: string;
  price: string;
}

const FloatingGarment = ({ image, position, rotation = [0, 0, 0], scale = 1, name, price }: FloatingGarmentProps) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const texture = useMemo(() => new THREE.TextureLoader().load(image), [image]);
  
  // Random drift and tumble offsets
  const driftOffset = useMemo(() => Math.random() * Math.PI * 2, []);
  const tumbleSpeed = useMemo(() => ({
    x: (Math.random() - 0.5) * 0.2,
    y: (Math.random() - 0.5) * 0.2,
    z: (Math.random() - 0.5) * 0.1
  }), []);

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime();
    
    // Slow drift
    meshRef.current.position.y += Math.sin(time + driftOffset) * 0.002;
    meshRef.current.position.x += Math.cos(time + driftOffset) * 0.001;
    
    // Constant slow tumble
    meshRef.current.rotation.x += tumbleSpeed.x * 0.1;
    meshRef.current.rotation.y += tumbleSpeed.y * 0.1;
    meshRef.current.rotation.z += tumbleSpeed.z * 0.1;

    // Pulse neon glow effect (represented by emissive color in a real shader, 
    // here we just scale the intensity slightly if using physical material)
  });

  return (
    <group position={position} rotation={rotation}>
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
        <mesh ref={meshRef} scale={scale}>
          <planeGeometry args={[1, 1.4]} />
          <meshStandardMaterial 
            map={texture} 
            transparent 
            side={THREE.DoubleSide}
            roughness={0.3}
            metalness={0.8}
          />
          
          {/* Neon Border/Glow effect using a slightly larger plane behind */}
          <mesh position={[0, 0, -0.01]} scale={1.05}>
            <planeGeometry args={[1, 1.4]} />
            <meshBasicMaterial color="#D4AF37" transparent opacity={0.3} />
          </mesh>
        </mesh>
      </Float>

      {/* Label that follows the garment in 3D space */}
      <Html position={[0.6, -0.8, 0]} center distanceFactor={10}>
        <div className="bg-black/80 backdrop-blur-md border border-brand-gold/30 p-3 rounded-none whitespace-nowrap pointer-events-none">
          <p className="text-brand-gold text-[8px] uppercase tracking-[0.3em] mb-1">{name}</p>
          <p className="text-white/40 text-[7px] tracking-[0.2em]">{price}</p>
        </div>
      </Html>
    </group>
  );
};

export default FloatingGarment;
