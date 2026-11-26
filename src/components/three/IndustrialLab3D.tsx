import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import type { IndustrialItem } from '../../data/brochureData';

function MachineFoundationModule({ cutaway }: { cutaway: number }) {
  const pulseRef = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (pulseRef.current) {
      pulseRef.current.position.y = 0.72 + Math.sin(t * 7) * 0.015;
    }
  });

  return (
    <group>
      {/* Sub-base blinding */}
      <mesh position={[0, -0.55 - cutaway * 0.3, 0]}>
        <boxGeometry args={[3.4, 0.25, 2.6]} />
        <meshStandardMaterial color="#334155" roughness={0.85} />
      </mesh>
      {/* Heavy Reinforced Concrete Pedestal */}
      <mesh position={[0, -0.1, 0]}>
        <boxGeometry args={[2.8, 0.65, 2.0]} />
        <meshStandardMaterial color="#64748b" roughness={0.7} />
      </mesh>
      {/* Steel Anchor Bolts */}
      {[-0.95, 0.95].map((x) =>
        [-0.65, 0.65].map((z) => (
          <mesh key={`${x}-${z}`} position={[x, 0.35 + cutaway * 0.2, z]}>
            <cylinderGeometry args={[0.06, 0.06, 0.45, 12]} />
            <meshStandardMaterial color="#f59e0b" metalness={0.75} roughness={0.25} />
          </mesh>
        )),
      )}
      {/* Heavy Industrial Machine Block */}
      <mesh ref={pulseRef} position={[0, 0.72 + cutaway * 0.45, 0]}>
        <boxGeometry args={[2.1, 0.85, 1.4]} />
        <meshStandardMaterial color="#1e293b" metalness={0.65} roughness={0.3} />
      </mesh>
      <mesh position={[0.4, 0.8 + cutaway * 0.45, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.35, 0.35, 1.35, 20]} />
        <meshStandardMaterial color="#fb923c" metalness={0.55} roughness={0.35} />
      </mesh>
    </group>
  );
}

function ShedModule({ cutaway }: { cutaway: number }) {
  return (
    <group>
      <mesh position={[0, -0.45, 0]}>
        <boxGeometry args={[4.2, 0.14, 3.0]} />
        <meshStandardMaterial color="#334155" roughness={0.8} />
      </mesh>
      {[-1.3, 0, 1.3].map((z) => (
        <group key={z} position={[0, 0, z]}>
          <mesh position={[-1.75, 0.45, 0]}>
            <boxGeometry args={[0.12, 1.7, 0.12]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.75} roughness={0.25} />
          </mesh>
          <mesh position={[1.75, 0.45, 0]}>
            <boxGeometry args={[0.12, 1.7, 0.12]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.75} roughness={0.25} />
          </mesh>
          <mesh position={[0, 1.32, 0]}>
            <boxGeometry args={[3.6, 0.1, 0.08]} />
            <meshStandardMaterial color="#f59e0b" metalness={0.6} />
          </mesh>
        </group>
      ))}
      {/* Cladding Roof Panels */}
      <group position={[0, 1.55 + cutaway * 0.65, 0]}>
        <mesh position={[-0.95, 0.18, 0]} rotation={[0, 0, 0.24]}>
          <boxGeometry args={[2.0, 0.06, 2.95]} />
          <meshStandardMaterial color="#475569" metalness={0.7} roughness={0.3} transparent opacity={0.85} />
        </mesh>
        <mesh position={[0.95, 0.18, 0]} rotation={[0, 0, -0.24]}>
          <boxGeometry args={[2.0, 0.06, 2.95]} />
          <meshStandardMaterial color="#475569" metalness={0.7} roughness={0.3} transparent opacity={0.85} />
        </mesh>
      </group>
    </group>
  );
}

function PipelineModule() {
  const pulse1 = useRef<THREE.Mesh>(null);
  const pulse2 = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (pulse1.current) pulse1.current.position.x = ((t * 1.4) % 4.0) - 2.0;
    if (pulse2.current) pulse2.current.position.x = (((t * 1.4 + 2.0) % 4.0) - 2.0);
  });

  return (
    <group>
      {/* Concrete Pipe Sleepers */}
      {[-1.5, 0, 1.5].map((x) => (
        <mesh key={x} position={[x, -0.2, 0]}>
          <boxGeometry args={[0.25, 0.7, 2.2]} />
          <meshStandardMaterial color="#475569" roughness={0.8} />
        </mesh>
      ))}
      {/* Parallel Process Pipes */}
      {[-0.65, 0, 0.65].map((z, idx) => (
        <mesh key={z} position={[0, 0.35 + (idx === 1 ? 0.25 : 0), z]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.16, 0.16, 4.2, 20]} />
          <meshStandardMaterial
            color={idx === 1 ? '#38bdf8' : '#cbd5e1'}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
      ))}
      {/* Flow Pulse Rings */}
      <mesh ref={pulse1} position={[0, 0.6, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.21, 0.21, 0.18, 20]} />
        <meshStandardMaterial color="#f59e0b" emissive="#f59e0b" emissiveIntensity={1.2} />
      </mesh>
      <mesh ref={pulse2} position={[0, 0.35, 0.65]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.21, 0.21, 0.18, 20]} />
        <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={1.2} />
      </mesh>
    </group>
  );
}

function EtpStpModule({ cutaway }: { cutaway: number }) {
  const bridgeRef = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (bridgeRef.current) bridgeRef.current.rotation.y = clock.getElapsedTime() * 0.45;
  });

  return (
    <group>
      {/* Clarifier Tank 1 */}
      <group position={[-1.05, 0, 0]}>
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[1.05, 1.05, 0.9, 28, 1, true]} />
          <meshStandardMaterial color="#64748b" side={THREE.DoubleSide} roughness={0.6} />
        </mesh>
        <mesh position={[0, 0.08 + cutaway * 0.2, 0]}>
          <cylinderGeometry args={[0.98, 0.98, 0.55, 28]} />
          <meshPhysicalMaterial color="#06b6d4" transmission={0.45} transparent opacity={0.75} roughness={0.1} />
        </mesh>
        <mesh ref={bridgeRef} position={[0, 0.48 + cutaway * 0.35, 0]}>
          <boxGeometry args={[2.05, 0.08, 0.18]} />
          <meshStandardMaterial color="#f59e0b" metalness={0.6} />
        </mesh>
      </group>
      {/* Aeration Tank 2 */}
      <group position={[1.15, 0, 0]}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[1.8, 0.85, 1.8]} />
          <meshStandardMaterial color="#475569" roughness={0.7} />
        </mesh>
        <mesh position={[0, 0.32 + cutaway * 0.2, 0]}>
          <boxGeometry args={[1.6, 0.3, 1.6]} />
          <meshPhysicalMaterial color="#22d3ee" transmission={0.4} transparent opacity={0.8} roughness={0.1} />
        </mesh>
      </group>
    </group>
  );
}

function PileFoundationModule({ cutaway }: { cutaway: number }) {
  return (
    <group>
      {/* Soil Strata Cutaway */}
      <mesh position={[0, -0.35, 0]}>
        <boxGeometry args={[3.4, 0.45, 2.4]} />
        <meshStandardMaterial color="#78350f" roughness={0.95} transparent opacity={0.55} />
      </mesh>
      <mesh position={[0, -0.95, 0]}>
        <boxGeometry args={[3.4, 0.65, 2.4]} />
        <meshStandardMaterial color="#334155" roughness={0.9} transparent opacity={0.65} />
      </mesh>
      {/* Pile Cap */}
      <mesh position={[0, 0.15 + cutaway * 0.55, 0]}>
        <boxGeometry args={[2.7, 0.36, 1.8]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.6} />
      </mesh>
      {/* 6 Deep Bore Piles */}
      {[-0.9, 0, 0.9].map((x) =>
        [-0.5, 0.5].map((z) => (
          <mesh key={`${x}-${z}`} position={[x, -0.65, z]}>
            <cylinderGeometry args={[0.16, 0.16, 1.8, 16]} />
            <meshStandardMaterial color="#f59e0b" metalness={0.35} roughness={0.45} />
          </mesh>
        )),
      )}
    </group>
  );
}

function InfraPlantModule() {
  return (
    <group>
      <mesh position={[0, -0.4, 0]}>
        <boxGeometry args={[4.4, 0.15, 3.2]} />
        <meshStandardMaterial color="#1e293b" roughness={0.85} />
      </mesh>
      <mesh position={[-1.1, 0.25, -0.5]}>
        <boxGeometry args={[1.6, 1.15, 1.4]} />
        <meshStandardMaterial color="#64748b" metalness={0.5} roughness={0.4} />
      </mesh>
      <mesh position={[1.15, 0.1, -0.6]}>
        <cylinderGeometry args={[0.55, 0.55, 0.9, 20]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.7} roughness={0.25} />
      </mesh>
      <mesh position={[0, -0.28, 0.85]}>
        <boxGeometry args={[4.2, 0.08, 0.75]} />
        <meshStandardMaterial color="#0f172a" roughness={0.9} />
      </mesh>
      <mesh position={[0, -0.23, 0.85]}>
        <boxGeometry args={[3.6, 0.02, 0.06]} />
        <meshStandardMaterial color="#f59e0b" emissive="#f59e0b" emissiveIntensity={0.4} />
      </mesh>
    </group>
  );
}

function LabScene({ mode, cutaway }: { mode: IndustrialItem['modelMode']; cutaway: number }) {
  const rigRef = useRef<THREE.Group>(null);
  useFrame(({ pointer }) => {
    if (!rigRef.current) return;
    rigRef.current.rotation.y = THREE.MathUtils.lerp(
      rigRef.current.rotation.y,
      pointer.x * 0.35 - 0.35,
      0.06,
    );
  });

  return (
    <>
      <ambientLight intensity={0.65} />
      <directionalLight position={[6, 8, 6]} intensity={2.2} color="#fff7ed" />
      <pointLight position={[-4, 3, -3]} intensity={1.3} color="#f59e0b" />
      <pointLight position={[4, 2, 4]} intensity={1.0} color="#38bdf8" />
      <Environment preset="warehouse" />
      <group ref={rigRef} position={[0, 0.1, 0]}>
        <gridHelper args={[9, 18, '#f59e0b', '#1e293b']} position={[0, -1.25, 0]} />
        {mode === 'machine' && <MachineFoundationModule cutaway={cutaway} />}
        {mode === 'shed' && <ShedModule cutaway={cutaway} />}
        {mode === 'pipeline' && <PipelineModule />}
        {mode === 'etp' && <EtpStpModule cutaway={cutaway} />}
        {mode === 'pile' && <PileFoundationModule cutaway={cutaway} />}
        {mode === 'infra' && <InfraPlantModule />}
      </group>
      <OrbitControls enableZoom={false} enablePan={false} />
    </>
  );
}

export function IndustrialLab3D({ item }: { item: IndustrialItem }) {
  const [cutaway, setCutaway] = useState(0);

  return (
    <div
      data-cursor="ORBIT LAB"
      className="relative h-[380px] w-full overflow-hidden rounded-3xl border border-amber-500/25 bg-[#090d10] shadow-2xl lg:h-[460px]"
    >
      <Canvas camera={{ position: [4.2, 2.8, 4.8], fov: 42 }} dpr={[1, 1.8]}>
        <LabScene mode={item.modelMode} cutaway={cutaway} />
      </Canvas>

      <div className="pointer-events-none absolute top-4 left-4 flex items-center gap-2 rounded-full border border-white/10 bg-black/70 px-3 py-1 font-mono-tech text-[10px] tracking-wider text-amber-300 backdrop-blur">
        <span className="h-2 w-2 rounded-full bg-amber-400" />
        {item.code} · {item.title.toUpperCase()}
      </div>

      <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-black/75 px-4 py-2.5 backdrop-blur-md">
        <span className="font-mono-tech text-[11px] text-slate-300">
          INSPECTION EXPLODE / CUTAWAY
        </span>
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={cutaway}
          onChange={(e) => setCutaway(parseFloat(e.target.value))}
          className="w-32 accent-amber-400"
          aria-label="Inspect industrial assembly cutaway"
        />
      </div>
    </div>
  );
}
