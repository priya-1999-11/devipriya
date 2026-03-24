import { useRef, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AntigravityScene from '../components/AntigravityScene';
import FloatingGarment from '../components/FloatingGarment';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const SpinningGarment = ({ image }: { image: string }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const texture = useMemo(() => new THREE.TextureLoader().load(image), [image]);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.5;
    }
  });

  return (
    <mesh ref={meshRef} scale={3.5}>
      <planeGeometry args={[1, 1.4]} />
      <meshStandardMaterial 
        map={texture} 
        transparent 
        side={THREE.DoubleSide}
        roughness={0.2}
        metalness={0.9}
        emissive="#ffffff"
        emissiveIntensity={0.05}
      />
      {/* Neon Glow */}
      <mesh scale={1.02} position={[0, 0, -0.01]}>
        <planeGeometry args={[1, 1.4]} />
        <meshBasicMaterial color="#D4AF37" transparent opacity={0.15} />
      </mesh>
    </mesh>
  );
};

const ProductShowcase = ({ image, name, price, onClose }: any) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-[#050505]/95 backdrop-blur-xl flex flex-col items-center justify-center p-6"
    >
      <div className="absolute inset-0 z-0">
        <AntigravityScene>
          <SpinningGarment image={image} />
          {/* Drifting particles around the garment */}
          {[...Array(20)].map((_, i) => (
             <mesh key={i} position={[(Math.random()-0.5)*10, (Math.random()-0.5)*10, (Math.random()-0.5)*10]}>
                <sphereGeometry args={[0.02, 8, 8]} />
                <meshBasicMaterial color="#D4AF37" />
             </mesh>
          ))}
        </AntigravityScene>
      </div>

      <div className="relative z-10 text-center mt-auto mb-12">
        <h2 className="text-5xl font-serif text-white uppercase mb-4 tracking-widest">{name}</h2>
        <p className="text-brand-gold text-xl tracking-[0.5em] mb-12">{price}</p>
        <button 
          onClick={onClose}
          className="px-12 py-5 border border-white/20 text-white uppercase tracking-[0.4em] text-[10px] hover:bg-white hover:text-black transition-all duration-500"
        >
          Return to Orbit
        </button>
      </div>
    </motion.div>
  );
};

export default ProductShowcase;
