import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, Float, Environment, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';

const SpaceAesthetic = () => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.02;
    }
  });

  return (
    <group ref={groupRef}>
      <Stars 
        radius={100} 
        depth={50} 
        count={5000} 
        factor={4} 
        saturation={0} 
        fade 
        speed={1} 
      />
      <fog attach="fog" args={['#050505', 10, 50]} />
    </group>
  );
};

const AntigravityScene = ({ children }: { children?: React.ReactNode }) => {
  return (
    <div className="fixed inset-0 z-0 bg-[#050505] overflow-hidden">
      <Canvas shadows dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 0, 10]} fov={50} />
        
        <color attach="background" args={['#050505']} />
        <SpaceAesthetic />
        
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={2} color="#D4AF37" />
        <spotLight 
          position={[-10, 10, 10]} 
          angle={0.15} 
          penumbra={1} 
          intensity={5} 
          castShadow 
          color="#ffffff"
        />

        <group>
          {children}
        </group>

        <Environment preset="night" />
      </Canvas>
    </div>
  );
};

export default AntigravityScene;
