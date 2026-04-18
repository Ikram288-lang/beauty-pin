import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { TorusKnotGeometry, CylinderGeometry, DodecahedronGeometry, TorusGeometry, BoxGeometry, SphereGeometry } from 'three';
import { OrbitControls, MeshDistortMaterial } from '@react-three/drei';
import { Product } from '@/types/products';
import * as THREE from 'three';

interface Product3DModelProps {
  shape: Product['img'];
  color: string;
}

const Product3DModel: React.FC<Product3DModelProps> = ({ shape, color }) => {
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.2;
  });

  const getGeometry = () => {
    switch (shape) {
      case 'ring':
      return <primitive object={new TorusKnotGeometry(1, 0.4, 100, 16)} />;
      case 'lip':
        return <primitive object={new CylinderGeometry(0.3, 0.3, 1.5, 32)} />;
      case 'pendant':
        return <primitive object={new DodecahedronGeometry(1)} />;
      case 'serum':
        return <primitive object={new CylinderGeometry(0.4, 0.4, 2, 32)} />;
      case 'hoops':
        return <primitive object={new TorusGeometry(0.8, 0.2, 16, 100)} />;
      case 'blush':
        return <boxGeometry args={[1.2, 0.6, 0.8]} />;
      default:
        return <sphereGeometry args={[1, 32, 32]} />;
    }
  };

  return (
    <mesh ref={meshRef}>
      {getGeometry()}
      <meshStandardMaterial color={color} />
    </mesh>
  );
};

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="product-card border border-lumiere-card/10 rounded-2xl overflow-hidden cursor-pointer hover:border-lumiere-text/50 bg-lumiere-card transition-all relative">
      <div className="product-img w-full aspect-square relative overflow-hidden bg-lumiere-bg flex items-center justify-center">
        {product.badge && (
          <div className={`product-badge badge-${product.badge} absolute top-2 left-2 text-xs font-semibold px-2 py-1 rounded-full z-10 ${
            product.badge === 'new' 
              ? 'bg-badge-new text-white' 
              : 'bg-badge-sale text-red-600'
          }`}>
            {product.badge === 'new' ? 'New' : 'Sale'}
          </div>
        )}
        <div className="wishlist-btn absolute top-2 right-2 w-6 h-6 bg-white border border-gray-200 rounded-full flex items-center justify-center cursor-pointer z-10">
          <svg className="w-3 h-3 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 16 16">
            <path d="M8 13s-5-3.5-5-7a3 3 0 016 0 3 3 0 0 06 0c0 3.5-5 7-5 7z"/>
          </svg>
        </div>
        <div className="w-full h-full">
          <Canvas className="w-full h-full" camera={{ position: [0, 0, 5], fov: 45 }}>
            <ambientLight intensity={0.6} />
            <pointLight position={[10, 10, 10]} />
            <Product3DModel shape={product.img} color={product.color} />
            <OrbitControls enablePan={false} enableZoom={false} enableRotate={true} minPolarAngle={Math.PI / 3} maxPolarAngle={Math.PI / 2.5} />
          </Canvas>
        </div>
      </div>
      <div className="p-2.5">
        <div className="product-name text-sm font-medium text-lumiere-text line-clamp-1 mb-0.5">{product.name}</div>
        <div className="product-sub text-xs text-lumiere-faint mb-2">{product.sub}</div>
        <div className="product-foot flex items-center justify-between">
          <div>
            <div className="flex items-baseline">
              {product.sale ? (
                <>
                  <span className="text-lg font-medium text-lumiere-text">${product.sale}</span>
                  <span className="text-xs text-lumiere-faint ml-1 line-through">${product.price}</span>
                </>
              ) : (
                <span className="text-lg font-medium text-lumiere-text">${product.price}</span>
              )}
            </div>
            <div className="stars flex gap-0.5 mt-0.5">
              {Array.from({length: 5}, (_, i) => (
                <span key={i} className={`text-xs ${i < product.rating ? 'text-amber-500' : 'text-gray-300'}`}>
                  {i < product.rating ? '★' : '☆'}
                </span>
              ))}
            </div>
          </div>
          <div className="add-btn w-6.5 h-6.5 rounded-lg border border-gray-200 flex items-center justify-center cursor-pointer hover:bg-lumiere-bg text-gray-500 transition-colors text-xl font-light">
            +
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

