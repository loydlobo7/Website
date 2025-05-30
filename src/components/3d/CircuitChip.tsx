import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshTransmissionMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { useSpring, animated } from '@react-spring/three';

interface CircuitChipProps {
  position: [number, number, number];
}

const CircuitChip: React.FC<CircuitChipProps> = ({ position }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const innerMeshRef = useRef<THREE.Mesh>(null);
  
  // Animate the chip on hover
  const [spring, api] = useSpring(() => ({
    scale: 1,
    rotation: [0, 0, 0],
    config: { mass: 2, tension: 400, friction: 40 }
  }));
  
  // Create pulse effect
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.003;
      const pulseFactor = Math.sin(state.clock.elapsedTime * 2) * 0.05 + 1;
      meshRef.current.scale.set(pulseFactor, pulseFactor, pulseFactor);
    }
    
    if (innerMeshRef.current) {
      innerMeshRef.current.rotation.y -= 0.005;
      innerMeshRef.current.rotation.z += 0.001;
    }
  });

  return (
    <group position={position}>
      {/* Main chip */}
      <animated.mesh 
        ref={meshRef}
        {...spring}
        onPointerOver={() => api.start({ scale: 1.2 })}
        onPointerOut={() => api.start({ scale: 1 })}
      >
        <boxGeometry args={[3, 3, 0.5]} />
        <MeshTransmissionMaterial 
          backside={false}
          samples={4}
          thickness={0.5}
          chromaticAberration={0.5}
          anisotropy={0.3}
          distortion={0.5}
          distortionScale={0.3}
          temporalDistortion={0.1}
          iridescence={1}
          iridescenceIOR={1}
          iridescenceThicknessRange={[0, 1400]}
          color="#00FFFF"
          transparent
          opacity={0.8}
        />
        
        {/* Circuit paths on the chip */}
        <mesh position={[0, 0, 0.26]}>
          <boxGeometry args={[2.8, 0.1, 0.05]} />
          <meshStandardMaterial color="#00FFFF" emissive="#00FFFF" emissiveIntensity={2} />
        </mesh>
        
        <mesh position={[0, 0, 0.26]} rotation={[0, 0, Math.PI / 2]}>
          <boxGeometry args={[2.8, 0.1, 0.05]} />
          <meshStandardMaterial color="#00FFFF" emissive="#00FFFF" emissiveIntensity={2} />
        </mesh>
        
        {/* Small components on the chip */}
        {[
          [-1, -1, 0.3],
          [1, -1, 0.3],
          [-1, 1, 0.3],
          [1, 1, 0.3],
          [0, 0, 0.3],
        ].map((pos, i) => (
          <mesh key={i} position={pos as [number, number, number]}>
            <boxGeometry args={[0.4, 0.4, 0.1]} />
            <meshStandardMaterial 
              color={i % 2 === 0 ? "#FF00FF" : "#00FFFF"} 
              emissive={i % 2 === 0 ? "#FF00FF" : "#00FFFF"}
              emissiveIntensity={2}
            />
          </mesh>
        ))}
      </animated.mesh>
      
      {/* Inner glowing core */}
      <mesh ref={innerMeshRef} position={[0, 0, 0]}>
        <sphereGeometry args={[0.8, 32, 32]} />
        <meshBasicMaterial color="#9900FF" transparent opacity={0.6} />
      </mesh>
      
      {/* Outer glow */}
      <mesh>
        <sphereGeometry args={[4, 32, 32]} />
        <meshBasicMaterial 
          color="#00FFFF" 
          transparent 
          opacity={0.1} 
          side={THREE.BackSide} 
        />
      </mesh>
    </group>
  );
};

export default CircuitChip;