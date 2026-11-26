import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import type { ServiceItem } from '../../data/brochureData';

function MorphGeometry({ mode }: { mode: ServiceItem['modelType'] }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock, pointer }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      t * 0.28 + pointer.x * 0.45,
      0.06,
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      pointer.y * 0.2,
      0.06,
    );
  });

  return (
    <group ref={groupRef} position={[0, -0.35, 0]}>
      <gridHelper args={[7, 14, '#f59e0b', '#cbd5e1']} position={[0, -0.45, 0]} />

      {(mode === 'management' || mode === 'budget') && (
        <group>
          {/* Gantt / Cost Matrix Stepping Bars */}
          {[-1.2, -0.6, 0, 0.6, 1.2].map((x, idx) => (
            <mesh key={x} position={[x, idx * 0.22, (idx % 2) * 0.35 - 0.15]}>
              <boxGeometry args={[0.42, 0.5 + idx * 0.36, 0.42]} />
              <meshStandardMaterial
                color={idx === 4 ? '#f59e0b' : mode === 'budget' ? '#0f766e' : '#1e293b'}
                roughness={0.35}
                metalness={0.3}
              />
            </mesh>
          ))}
          <mesh position={[0, 1.45, 0]}>
            <boxGeometry args={[3.1, 0.08, 0.12]} />
            <meshStandardMaterial color="#ea580c" metalness={0.5} />
          </mesh>
        </group>
      )}

      {mode === 'tower' && (
        <group>
          {[0, 1, 2, 3, 4].map((f) => (
            <group key={f} position={[0, f * 0.44 - 0.15, 0]}>
              <mesh>
                <boxGeometry args={[1.9, 0.08, 1.6]} />
                <meshStandardMaterial color="#e2e8f0" roughness={0.5} />
              </mesh>
              <mesh position={[0, 0.22, 0]}>
                <boxGeometry args={[1.65, 0.36, 1.35]} />
                <meshPhysicalMaterial color="#0ea5e9" transmission={0.4} transparent opacity={0.72} roughness={0.1} />
              </mesh>
            </group>
          ))}
        </group>
      )}

      {(mode === 'rowhouse' || mode === 'farmhouse') && (
        <group>
          {(mode === 'rowhouse' ? [-1.05, 0, 1.05] : [0]).map((x) => (
            <group key={x} position={[x, 0, 0]}>
              <mesh position={[0, 0.2, 0]}>
                <boxGeometry args={[mode === 'farmhouse' ? 2.2 : 0.9, 0.85, 1.4]} />
                <meshStandardMaterial color="#f8fafc" roughness={0.5} />
              </mesh>
              <mesh position={[0, 0.82, 0]} rotation={[0, Math.PI / 4, 0]}>
                <coneGeometry args={[mode === 'farmhouse' ? 1.75 : 0.78, 0.55, 4]} />
                <meshStandardMaterial color="#d97706" roughness={0.45} />
              </mesh>
            </group>
          ))}
          {mode === 'farmhouse' && (
            <mesh position={[0, -0.35, 1.35]}>
              <boxGeometry args={[2.0, 0.08, 0.9]} />
              <meshStandardMaterial color="#06b6d4" roughness={0.1} metalness={0.2} />
            </mesh>
          )}
        </group>
      )}

      {mode === 'road' && (
        <group>
          <mesh position={[0, 0.45, 0]}>
            <boxGeometry args={[3.8, 0.14, 1.25]} />
            <meshStandardMaterial color="#1e293b" roughness={0.85} />
          </mesh>
          {[-1.2, 0, 1.2].map((x) => (
            <mesh key={x} position={[x, 0.54, 0]}>
              <boxGeometry args={[0.6, 0.02, 0.08]} />
              <meshStandardMaterial color="#f59e0b" />
            </mesh>
          ))}
          {[-1.3, 1.3].map((x) => (
            <mesh key={x} position={[x, 0, 0]}>
              <cylinderGeometry args={[0.24, 0.28, 0.85, 16]} />
              <meshStandardMaterial color="#94a3b8" roughness={0.7} />
            </mesh>
          ))}
        </group>
      )}

      {mode === 'waterproof' && (
        <group>
          {/* Multi-layer Cutaway Slab */}
          <mesh position={[0, -0.1, 0]}>
            <boxGeometry args={[2.5, 0.28, 1.9]} />
            <meshStandardMaterial color="#64748b" roughness={0.8} />
          </mesh>
          <mesh position={[0, 0.18, 0]}>
            <boxGeometry args={[2.52, 0.12, 1.92]} />
            <meshStandardMaterial color="#0284c7" roughness={0.2} metalness={0.25} />
          </mesh>
          <mesh position={[0, 0.42, 0]}>
            <boxGeometry args={[2.48, 0.14, 1.88]} />
            <meshStandardMaterial color="#f59e0b" roughness={0.35} />
          </mesh>
          <mesh position={[0, 0.68, 0]}>
            <boxGeometry args={[2.44, 0.14, 1.84]} />
            <meshStandardMaterial color="#e2e8f0" roughness={0.45} />
          </mesh>
        </group>
      )}

      {mode === 'interior' && (
        <group>
          <mesh position={[0, -0.25, 0]}>
            <boxGeometry args={[2.6, 0.1, 2.1]} />
            <meshStandardMaterial color="#92400e" roughness={0.45} />
          </mesh>
          <mesh position={[0, 0.45, -1.0]}>
            <boxGeometry args={[2.6, 1.3, 0.1]} />
            <meshStandardMaterial color="#f5f5f4" roughness={0.6} />
          </mesh>
          <mesh position={[-1.25, 0.45, 0]}>
            <boxGeometry args={[0.1, 1.3, 2.1]} />
            <meshStandardMaterial color="#e7e5e4" roughness={0.6} />
          </mesh>
          <mesh position={[0.1, 0.1, 0.15]}>
            <boxGeometry args={[1.1, 0.45, 0.65]} />
            <meshStandardMaterial color="#f59e0b" roughness={0.5} />
          </mesh>
          <mesh position={[0, 1.05, 0]}>
            <boxGeometry args={[1.6, 0.08, 1.2]} />
            <meshStandardMaterial color="#fde68a" emissive="#f59e0b" emissiveIntensity={0.45} />
          </mesh>
        </group>
      )}
    </group>
  );
}

export function ServiceMorph3D({ activeService }: { activeService: ServiceItem }) {
  return (
    <div
      data-cursor="INSPECT 3D"
      className="relative h-[320px] w-full overflow-hidden rounded-2xl border border-slate-300/80 bg-gradient-to-br from-slate-100 via-white to-amber-50/70 shadow-lg"
    >
      <Canvas camera={{ position: [3.2, 2.5, 4.1], fov: 40 }} dpr={[1, 1.8]}>
        <ambientLight intensity={0.9} />
        <directionalLight position={[5, 7, 5]} intensity={2.0} />
        <Environment preset="studio" />
        <MorphGeometry mode={activeService.modelType} />
        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>
      <div className="pointer-events-none absolute bottom-3 left-3 rounded-lg bg-slate-900/85 px-3 py-1.5 font-mono-tech text-[10px] tracking-wider text-amber-300 backdrop-blur">
        3D SCHEMATIC · {activeService.code}
      </div>
    </div>
  );
}
