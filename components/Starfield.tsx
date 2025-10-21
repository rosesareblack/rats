import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three-fiber';
import * as THREE from 'three';

const StarPoints = ({ count, color, size, speedFactor }) => {
  const ref = useRef();
  
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 40 + Math.random() * 40;
      const theta = Math.random() * 2 * Math.PI;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    return pos;
  }, [count]);
  
  useFrame((state, delta) => {
    if (ref.current) {
        ref.current.rotation.x -= delta / (10 * speedFactor);
        ref.current.rotation.y -= delta / (15 * speedFactor);

        const { pointer } = state;
        ref.current.rotation.y += pointer.x * 0.005 / speedFactor;
        ref.current.rotation.x += pointer.y * 0.005 / speedFactor;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={size}
        color={color}
        sizeAttenuation={true}
        depthWrite={false}
        transparent={true}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

const Starfield = () => {
  return (
    <div style={{ position: 'absolute', width: '100%', height: '100%', top: 0, left: 0, zIndex: 0 }}>
      <Canvas camera={{ position: [0, 0, 1], fov: 75 }}>
        <color attach="background" args={['#131314']} />
        <fog attach="fog" args={['#131314', 20, 100]} />
        <StarPoints count={3000} color="#ffffff" size={0.07} speedFactor={1} />
        <StarPoints count={2000} color="#a1a1aa" size={0.05} speedFactor={2} />
        <StarPoints count={1000} color="#404040" size={0.03} speedFactor={4} />
      </Canvas>
    </div>
  );
};

export default Starfield;