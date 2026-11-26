import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

function BeaconRig() {
  const ring1 = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock, pointer }) => {
    const t = clock.getElapsedTime();
    if (ring1.current) {
      const s1 = 1 + ((t * 0.65) % 1.4);
      ring1.current.scale.set(s1, s1, 1);
    }
    if (ring2.current) {
      const s2 = 1 + (((t * 0.65 + 0.7) % 1.4));
      ring2.current.scale.set(s2, s2, 1);
    }
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, pointer.x * 0.4, 0.06);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, pointer.y * 0.2, 0.06);
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.3, 0]}>
      <gridHelper args={[10, 20, '#f59e0b', '#334155']} position={[0, -0.5, 0]} />

      {/* Pune Architectural City Blocks */}
      {[
        [-1.8, -1.2, 0.7],
        [-1.2, 1.1, 0.9],
        [1.5, -0.9, 1.1],
        [1.9, 1.2, 0.65],
        [-0.5, -1.7, 0.8],
      ].map(([x, z, h], idx) => (
        <mesh key={idx} position={[x, -0.5 + h / 2, z]}>
          <boxGeometry args={[0.55, h, 0.55]} />
          <meshStandardMaterial color="#1e293b" roughness={0.7} />
        </mesh>
      ))}

      {/* Disha EnCon HQ Pin */}
      <Float speed={2.5} floatIntensity={0.3}>
        <mesh position={[0, 0.85, 0]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.38, 0.95, 6]} />
          <meshStandardMaterial color="#f59e0b" emissive="#d97706" emissiveIntensity={0.4} metalness={0.5} />
        </mesh>
      </Float>

      {/* Expanding Radar Rings */}
      <mesh ref={ring1} position={[0, -0.45, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.85, 0.92, 48]} />
        <meshBasicMaterial color="#f59e0b" transparent opacity={0.65} side={THREE.DoubleSide} />
      </mesh>
      <mesh ref={ring2} position={[0, -0.45, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.85, 0.92, 48]} />
        <meshBasicMaterial color="#fb923c" transparent opacity={0.45} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

export function PuneBeacon3D() {
  return (
    <div
      data-cursor="PUNE HQ"
      className="relative h-[320px] w-full overflow-hidden rounded-3xl border border-amber-400/25 bg-[#0d1216]"
    >
      <Canvas camera={{ position: [3.8, 3.2, 4.4], fov: 40 }} dpr={[1, 1.8]}>
        <ambientLight intensity={0.85} />
        <directionalLight position={[5, 7, 5]} intensity={2.0} />
        <BeaconRig />
        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>
      <div className="pointer-events-none absolute top-3 left-3 rounded-full border border-amber-400/30 bg-black/75 px-3 py-1 font-mono-tech text-[10px] text-amber-300 backdrop-blur">
        HQ BEACON · PIMPRI, PUNE 411018
      </div>
    </div>
  );
}
