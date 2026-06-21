import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Environment, Float, MeshTransmissionMaterial, Sparkles } from '@react-three/drei';
import FullScreenDistortion from './FullScreenDistortion';

export default function Scene() {
  const orbRef = useRef();
  
  useFrame((state) => {
    if (orbRef.current) {
      orbRef.current.rotation.x = state.clock.elapsedTime * 0.2;
      orbRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });

  return (
    <FullScreenDistortion>
      <color attach="background" args={['#1a0524']} />
      <fog attach="fog" args={['#2c0b3b', 5, 20]} />
      
      <ambientLight intensity={1.5} />
      <directionalLight position={[10, 10, 5]} intensity={3} color="#ff00ff" />
      <directionalLight position={[-10, -10, -5]} intensity={3} color="#00ffff" />
      
      {/* Central Morphing Orb */}
      <Float speed={2} rotationIntensity={1} floatIntensity={2}>
        <mesh ref={orbRef} position={[0, 0, 0]}>
          <icosahedronGeometry args={[1.5, 3]} />
          <MeshTransmissionMaterial 
            backside
            samples={4}
            thickness={1.5}
            chromaticAberration={1.5}
            anisotropy={0.5}
            distortion={1}
            distortionScale={0.5}
            temporalDistortion={0.2}
            color="#ff44ff"
            resolution={512}
          />
        </mesh>
      </Float>

      {/* Floating Particles */}
      <Sparkles count={300} scale={15} size={6} speed={0.4} color="#ff00ff" opacity={0.4} />
      <Sparkles count={300} scale={15} size={6} speed={0.4} color="#00ffff" opacity={0.4} />
      
      {/* Abstract Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -3, 0]}>
        <planeGeometry args={[50, 50, 64, 64]} />
        <meshStandardMaterial 
          color="#3a0a4c" 
          wireframe={true}
          transparent
          opacity={0.15}
        />
      </mesh>

      <Environment preset="city" />
    </FullScreenDistortion>
  );
}
