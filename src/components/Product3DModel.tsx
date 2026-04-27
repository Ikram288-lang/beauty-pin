'use client';

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import * as THREE from 'three';
import type { Product } from '@/types/products';

const ProductShape = ({ product }: { product: Product }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.5;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
    }
  });

  const geometry = React.useMemo(() => {
    switch (product.img) {
      case 'ring':
        return <torusGeometry args={[0.6, 0.2, 16, 32]} />;
      case 'lip':
        return <capsuleGeometry args={[0.4, 0.8, 8, 16]} />;
      case 'pendant':
        return <octahedronGeometry args={[0.7, 0]} />;
      case 'serum':
        return <cylinderGeometry args={[0.3, 0.4, 1.2, 16]} />;
      case 'hoops':
        return <torusGeometry args={[0.5, 0.15, 12, 32]} />;
      case 'blush':
        return <sphereGeometry args={[0.6, 32, 32]} />;
      default:
        return <boxGeometry args={[1, 1, 1]} />;
    }
  }, [product.img]);

  return (
    <mesh ref={meshRef} castShadow receiveShadow>
      {geometry}
      <meshStandardMaterial 
        color={product.color} 
        metalness={product.cat === 'jewellery' ? 0.8 : 0.3}
        roughness={product.cat === 'jewellery' ? 0.2 : 0.6}
        envMapIntensity={1}
      />
    </mesh>
  );
};

const Product3DModel = ({ product, className = '' }: { product: Product; className?: string }) => {
  return (
    <div className={`w-full h-full ${className}`}>
      <Canvas
        shadows
        camera={{ position: [0, 0, 3], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={1} castShadow />
        <pointLight position={[-3, 2, 4]} intensity={0.5} color="#fff5e6" />
        <Environment preset="studio" />
        
        <ProductShape product={product} />
        
        <OrbitControls 
          enableZoom={false} 
          enablePan={false}
          autoRotate={false}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI * 0.75}
        />
      </Canvas>
    </div>
  );
};

export { Product3DModel };

