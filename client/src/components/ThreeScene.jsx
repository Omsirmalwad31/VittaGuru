import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls, Sparkles } from '@react-three/drei';
import { useMemo, useRef } from 'react';

function FloatingOrb({ position, color, scale = 1 }) {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.6;
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + position[0]) * 0.12;
    }
  });

  return (
    <Float speed={2.5} rotationIntensity={0.7} floatIntensity={0.7}>
      <mesh ref={meshRef} position={position} scale={scale}>
        <icosahedronGeometry args={[1, 2]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.45} transparent opacity={0.9} />
      </mesh>
    </Float>
  );
}

function Scene() {
  const rings = useMemo(() => [
    { position: [0, 0, 0], color: '#10b981', scale: 1.4 },
    { position: [0.8, -0.5, 0], color: '#14b8a6', scale: 0.9 },
    { position: [-0.8, 0.4, 0], color: '#06b6d4', scale: 0.8 },
  ], []);

  return (
    <>
      <ambientLight intensity={0.8} />
      <pointLight position={[5, 5, 5]} intensity={1.8} color="#34d399" />
      <pointLight position={[-4, -2, -3]} intensity={1.2} color="#22d3ee" />
      <Sparkles count={50} scale={[3, 3, 3]} size={4} speed={0.3} opacity={0.7} color="#ffffff" />

      {rings.map((ring) => (
        <FloatingOrb key={ring.color} position={ring.position} color={ring.color} scale={ring.scale} />
      ))}

      <mesh rotation={[-Math.PI / 2.2, 0, 0]} position={[0, -1.2, 0]}>
        <ringGeometry args={[1.2, 2.1, 64]} />
        <meshBasicMaterial color="#f59e0b" transparent opacity={0.32} />
      </mesh>

      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.8} />
    </>
  );
}

export default function ThreeScene() {
  return (
    <div className="three-scene-card">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <Scene />
      </Canvas>
    </div>
  );
}
