import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshTransmissionMaterial, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

interface VisionPrismProps {
  activeValueIndex: number;
}

function PrismCluster({ activeValueIndex }: VisionPrismProps) {
  const outerRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame(({ pointer, clock }) => {
    const t = clock.getElapsedTime();
    const targetRotY = activeValueIndex * ((Math.PI * 2) / 5) + pointer.x * 0.45;
    const targetRotX = pointer.y * 0.25;

    if (outerRef.current) {
      outerRef.current.rotation.y = THREE.MathUtils.lerp(outerRef.current.rotation.y, targetRotY, 0.06);
      outerRef.current.rotation.x = THREE.MathUtils.lerp(outerRef.current.rotation.x, targetRotX, 0.06);
    }
    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.5;
      coreRef.current.rotation.z = t * 0.25;
    }
  });

  return (
    <group ref={outerRef}>
      <Float speed={1.8} rotationIntensity={0.2} floatIntensity={0.45}>
        {/* Outer Architectural Glass Monolith */}
        <mesh>
          <octahedronGeometry args={[1.65, 0]} />
          <MeshTransmissionMaterial
            backside
            samples={4}
            thickness={0.9}
            chromaticAberration={0.04}
            anisotropy={0.2}
            distortion={0.12}
            roughness={0.08}
            color="#fff7e6"
          />
        </mesh>

        {/* Inner Golden Engineering Core */}
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[0.72, 0]} />
          <meshStandardMaterial color="#f59e0b" metalness={0.82} roughness={0.2} />
        </mesh>
      </Float>

      {/* 5 Orbiting Core Value Nodes */}
      {[0, 1, 2, 3, 4].map((idx) => {
        const angle = (idx / 5) * Math.PI * 2;
        const isActive = idx === activeValueIndex;
        return (
          <mesh
            key={idx}
            position={[Math.cos(angle) * 2.4, Math.sin(idx * 1.3) * 0.35, Math.sin(angle) * 2.4]}
            scale={isActive ? 1.45 : 0.85}
          >
            <boxGeometry args={[0.24, 0.24, 0.24]} />
            <meshStandardMaterial
              color={isActive ? '#ea580c' : '#334155'}
              metalness={0.5}
              roughness={0.3}
            />
          </mesh>
        );
      })}

      {/* Architectural Wireframe Ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.4, 0.014, 12, 64]} />
        <meshStandardMaterial color="#d97706" metalness={0.6} roughness={0.3} />
      </mesh>
    </group>
  );
}

export function VisionPrism3D({ activeValueIndex }: VisionPrismProps) {
  return (
    <div
      data-cursor="ROTATE"
      className="h-[340px] w-full overflow-hidden rounded-3xl border border-stone-300 bg-gradient-to-br from-amber-50 via-stone-100 to-amber-100/60 shadow-inner lg:h-[420px]"
    >
      <Canvas camera={{ position: [0, 0.6, 5.4], fov: 42 }} dpr={[1, 1.8]}>
        <ambientLight intensity={1.1} />
        <directionalLight position={[4, 6, 5]} intensity={2.2} color="#fffbeb" />
        <directionalLight position={[-4, -3, -2]} intensity={0.9} color="#f59e0b" />
        <PrismCluster activeValueIndex={activeValueIndex} />
        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>
    </div>
  );
}
