import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, Float } from '@react-three/drei';
import * as THREE from 'three';
import type { ExpertiseItem } from '../../data/brochureData';

interface ExpertiseHex3DProps {
  items: ExpertiseItem[];
  activeId: string;
  onSelect: (id: string) => void;
}

const HEX_POSITIONS: [number, number, number][] = [
  [-2.35, 1.02, 0],
  [0, 1.02, 0],
  [2.35, 1.02, 0],
  [-3.52, -0.92, 0],
  [-1.18, -0.92, 0],
  [1.18, -0.92, 0],
  [3.52, -0.92, 0],
];

function HexTile({
  item,
  position,
  isActive,
  onSelect,
}: {
  item: ExpertiseItem;
  position: [number, number, number];
  isActive: boolean;
  onSelect: () => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const hexShape = useMemo(() => {
    const shape = new THREE.Shape();
    const r = 0.94;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      if (i === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    }
    shape.closePath();
    return shape;
  }, []);

  useFrame(({ pointer }) => {
    if (!groupRef.current) return;
    const targetZ = isActive ? 0.55 : 0;
    groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, targetZ, 0.12);
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      pointer.x * 0.14,
      0.08,
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      -pointer.y * 0.14,
      0.08,
    );
  });

  return (
    <group
      ref={groupRef}
      position={position}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        onSelect();
      }}
    >
      <Float speed={isActive ? 2.8 : 1.2} floatIntensity={isActive ? 0.16 : 0.05}>
        <mesh>
          <extrudeGeometry
            args={[
              hexShape,
              { depth: 0.24, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.04, bevelSegments: 2 },
            ]}
          />
          <meshStandardMaterial
            color={isActive ? '#f59e0b' : '#182229'}
            emissive={isActive ? '#d97706' : '#000000'}
            emissiveIntensity={isActive ? 0.35 : 0}
            metalness={0.45}
            roughness={0.32}
          />
        </mesh>

        <Html position={[0, 0, 0.34]} center distanceFactor={8.5} className="pointer-events-none select-none">
          <div className="w-24 text-center">
            <div
              className={`font-mono-tech text-[8px] font-semibold tracking-widest ${
                isActive ? 'text-slate-950' : 'text-amber-400'
              }`}
            >
              {item.code}
            </div>
            <div
              className={`mt-0.5 font-display text-[10px] leading-tight font-bold ${
                isActive ? 'text-slate-950' : 'text-white'
              }`}
            >
              {item.title}
            </div>
          </div>
        </Html>
      </Float>
    </group>
  );
}

export function ExpertiseHex3D({ items, activeId, onSelect }: ExpertiseHex3DProps) {
  return (
    <div
      data-cursor="SELECT HEX"
      className="h-[340px] w-full overflow-hidden rounded-3xl border border-amber-400/20 bg-[#0d1419] lg:h-[400px]"
    >
      <Canvas camera={{ position: [0, 0, 7.6], fov: 42 }} dpr={[1, 1.8]}>
        <ambientLight intensity={0.85} />
        <directionalLight position={[5, 6, 8]} intensity={2.2} color="#fff7ed" />
        <pointLight position={[-4, -2, 4]} intensity={1.1} color="#f59e0b" />
        <group position={[0, 0.05, 0]}>
          {items.map((item, index) => (
            <HexTile
              key={item.id}
              item={item}
              position={HEX_POSITIONS[index] ?? [0, 0, 0]}
              isActive={item.id === activeId}
              onSelect={() => onSelect(item.id)}
            />
          ))}
        </group>
      </Canvas>
    </div>
  );
}
