import { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Float, Html, OrbitControls, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

export type SectorFocus = 'all' | 'building' | 'industrial' | 'infra';

interface DioramaSceneProps {
  focus: SectorFocus;
  explode: number;
  xray: boolean;
  onSelectFocus: (f: SectorFocus) => void;
}

function TowerBlock({
  explode,
  xray,
  highlighted,
  dimmed,
}: {
  explode: number;
  xray: boolean;
  highlighted: boolean;
  dimmed: boolean;
}) {
  const floors = 7;
  const opacityScale = dimmed ? 0.35 : 1;

  return (
    <group position={[-1.4, 0, 0.25]}>
      {Array.from({ length: floors }).map((_, idx) => {
        const y = idx * (0.46 + explode * 0.24);
        const isExposed = idx >= floors - 2;
        return (
          <group key={idx} position={[0, y, 0]}>
            {/* Floor slab */}
            <mesh castShadow receiveShadow>
              <boxGeometry args={[2.1, 0.08, 1.75]} />
              <meshStandardMaterial
                color={highlighted ? '#fef3c7' : '#e5e0d5'}
                roughness={0.55}
                wireframe={xray}
                transparent={dimmed}
                opacity={opacityScale}
              />
            </mesh>
            {/* Perimeter columns */}
            {idx < floors - 1 &&
              [-0.92, -0.31, 0.31, 0.92].map((cx) =>
                [-0.75, 0.75].map((cz) => (
                  <mesh key={`${cx}-${cz}`} position={[cx, 0.23, cz]} castShadow>
                    <boxGeometry args={[0.08, 0.42, 0.08]} />
                    <meshStandardMaterial
                      color="#d6d3c9"
                      roughness={0.5}
                      wireframe={xray}
                      transparent={dimmed}
                      opacity={opacityScale}
                    />
                  </mesh>
                )),
              )}
            {/* Glass core */}
            {!isExposed && (
              <mesh position={[0, 0.23, 0]}>
                <boxGeometry args={[1.72, 0.38, 1.4]} />
                <meshPhysicalMaterial
                  color={highlighted ? '#38bdf8' : '#1e5b63'}
                  roughness={0.12}
                  metalness={0.1}
                  transmission={0.35}
                  transparent
                  opacity={(xray ? 0.22 : 0.72) * opacityScale}
                  wireframe={xray}
                />
              </mesh>
            )}
          </group>
        );
      })}
      {/* Rooftop core + beacon */}
      <mesh position={[0, floors * (0.46 + explode * 0.24) + 0.12, 0]} castShadow>
        <boxGeometry args={[0.9, 0.24, 0.75]} />
        <meshStandardMaterial color="#f59e0b" roughness={0.35} metalness={0.4} wireframe={xray} />
      </mesh>
    </group>
  );
}

function TowerCrane({ xray }: { xray: boolean }) {
  const jibRef = useRef<THREE.Group>(null);
  const hookRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (jibRef.current) {
      jibRef.current.rotation.y = Math.sin(t * 0.35) * 0.28 - 0.35;
    }
    if (hookRef.current) {
      hookRef.current.position.y = -0.85 + Math.sin(t * 1.1) * 0.14;
    }
  });

  return (
    <group position={[0.45, 0, -1.25]}>
      {/* Vertical Mast */}
      <mesh position={[0, 2.25, 0]} castShadow>
        <boxGeometry args={[0.22, 4.5, 0.22]} />
        <meshStandardMaterial color="#f59e0b" metalness={0.5} roughness={0.35} wireframe={xray} />
      </mesh>
      {/* Mast Collar Rings */}
      {[0.8, 1.8, 2.8, 3.8].map((y) => (
        <mesh key={y} position={[0, y, 0]}>
          <boxGeometry args={[0.3, 0.06, 0.3]} />
          <meshStandardMaterial color="#334155" metalness={0.6} roughness={0.4} />
        </mesh>
      ))}
      {/* Rotating Jib */}
      <group ref={jibRef} position={[0, 4.45, 0]}>
        <mesh position={[-1.05, 0.1, 0]} castShadow>
          <boxGeometry args={[3.4, 0.16, 0.18]} />
          <meshStandardMaterial color="#fbbf24" metalness={0.5} roughness={0.35} wireframe={xray} />
        </mesh>
        {/* Counterweight */}
        <mesh position={[0.85, 0.08, 0]}>
          <boxGeometry args={[0.65, 0.36, 0.34]} />
          <meshStandardMaterial color="#475569" roughness={0.6} />
        </mesh>
        {/* Operator Cabin */}
        <mesh position={[-0.25, -0.15, 0.15]}>
          <boxGeometry args={[0.3, 0.3, 0.28]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.3} />
        </mesh>
        {/* Trolley + Cable + Steel Beam */}
        <group ref={hookRef} position={[-2.1, -0.85, 0]}>
          <mesh position={[0, 0.42, 0]}>
            <cylinderGeometry args={[0.015, 0.015, 0.85, 8]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.8} />
          </mesh>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[0.14, 0.14, 0.14]} />
            <meshStandardMaterial color="#f59e0b" metalness={0.5} />
          </mesh>
          <mesh position={[0, -0.15, 0]}>
            <boxGeometry args={[0.85, 0.08, 0.12]} />
            <meshStandardMaterial color="#ea580c" metalness={0.6} roughness={0.3} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

function IndustrialBay({
  xray,
  highlighted,
  dimmed,
  explode,
}: {
  xray: boolean;
  highlighted: boolean;
  dimmed: boolean;
  explode: number;
}) {
  const opacityScale = dimmed ? 0.35 : 1;
  return (
    <group position={[1.75, 0, 0.55]}>
      {/* Industrial Shed Frame */}
      {[-0.85, 0, 0.85].map((z) => (
        <group key={z} position={[0, 0, z]}>
          <mesh position={[-0.95, 0.6, 0]} castShadow>
            <boxGeometry args={[0.09, 1.2, 0.09]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.7} roughness={0.3} wireframe={xray} />
          </mesh>
          <mesh position={[0.95, 0.6, 0]} castShadow>
            <boxGeometry args={[0.09, 1.2, 0.09]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.7} roughness={0.3} wireframe={xray} />
          </mesh>
        </group>
      ))}
      {/* Pitched Roof */}
      <group position={[0, 1.25 + explode * 0.45, 0]}>
        <mesh position={[-0.5, 0.18, 0]} rotation={[0, 0, 0.28]} castShadow>
          <boxGeometry args={[1.15, 0.06, 2.05]} />
          <meshStandardMaterial
            color={highlighted ? '#fb923c' : '#475569'}
            metalness={0.65}
            roughness={0.35}
            wireframe={xray}
            transparent={dimmed}
            opacity={opacityScale}
          />
        </mesh>
        <mesh position={[0.5, 0.18, 0]} rotation={[0, 0, -0.28]} castShadow>
          <boxGeometry args={[1.15, 0.06, 2.05]} />
          <meshStandardMaterial
            color={highlighted ? '#fb923c' : '#475569'}
            metalness={0.65}
            roughness={0.35}
            wireframe={xray}
            transparent={dimmed}
            opacity={opacityScale}
          />
        </mesh>
      </group>
      {/* Process Vessels + Pipeline */}
      <group position={[0.25, 0.32, 1.45]}>
        {[-0.45, 0.25].map((vx) => (
          <mesh key={vx} position={[vx, 0.12, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.22, 0.22, 0.55, 20]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.7} roughness={0.25} wireframe={xray} />
          </mesh>
        ))}
        <mesh position={[-0.1, 0.42, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.04, 0.04, 1.4, 12]} />
          <meshStandardMaterial color="#f59e0b" metalness={0.5} roughness={0.3} />
        </mesh>
      </group>
    </group>
  );
}

function InfraHighway({
  xray,
  highlighted,
  dimmed,
}: {
  xray: boolean;
  highlighted: boolean;
  dimmed: boolean;
}) {
  const opacityScale = dimmed ? 0.35 : 1;
  return (
    <group position={[0, 0, 2.2]}>
      {/* Elevated Road Deck */}
      <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
        <boxGeometry args={[6.4, 0.12, 0.92]} />
        <meshStandardMaterial
          color={highlighted ? '#334155' : '#1e293b'}
          roughness={0.85}
          wireframe={xray}
          transparent={dimmed}
          opacity={opacityScale}
        />
      </mesh>
      {/* Amber Road Markings */}
      {[-2.2, -1.1, 0, 1.1, 2.2].map((x) => (
        <mesh key={x} position={[x, 0.52, 0]}>
          <boxGeometry args={[0.55, 0.015, 0.06]} />
          <meshStandardMaterial color="#f59e0b" emissive="#f59e0b" emissiveIntensity={0.4} />
        </mesh>
      ))}
      {/* Bridge Piers */}
      {[-2.0, 0, 2.0].map((x) => (
        <mesh key={x} position={[x, 0.2, 0]} castShadow>
          <boxGeometry args={[0.24, 0.44, 0.58]} />
          <meshStandardMaterial color="#94a3b8" roughness={0.7} wireframe={xray} />
        </mesh>
      ))}
    </group>
  );
}

function SceneContent({ focus, explode, xray, onSelectFocus }: DioramaSceneProps) {
  const rigRef = useRef<THREE.Group>(null);
  const groundMat = useMemo(() => new THREE.Color('#131b20'), []);

  useFrame(({ pointer }) => {
    if (rigRef.current) {
      rigRef.current.rotation.y = THREE.MathUtils.lerp(
        rigRef.current.rotation.y,
        pointer.x * 0.24 - 0.35,
        0.05,
      );
      rigRef.current.rotation.x = THREE.MathUtils.lerp(
        rigRef.current.rotation.x,
        -pointer.y * 0.08 + 0.05,
        0.05,
      );
    }
  });

  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight
        position={[7, 11, 8]}
        intensity={2.4}
        color="#fff6e0"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <pointLight position={[-5, 4, -4]} intensity={1.4} color="#f59e0b" />
      <pointLight position={[4, 3, 5]} intensity={1.1} color="#38bdf8" />
      <Environment preset="city" />

      <group ref={rigRef} position={[0, -1.05, 0]}>
        {/* Architectural Base Plinth */}
        <mesh position={[0, -0.1, 0.3]} receiveShadow>
          <boxGeometry args={[7.2, 0.2, 5.4]} />
          <meshStandardMaterial color={groundMat} roughness={0.85} metalness={0.15} />
        </mesh>
        <gridHelper args={[14, 28, '#f59e0b', '#1e293b']} position={[0, 0.01, 0.3]} />

        <TowerBlock
          explode={explode}
          xray={xray}
          highlighted={focus === 'building'}
          dimmed={focus !== 'all' && focus !== 'building'}
        />
        <TowerCrane xray={xray} />
        <IndustrialBay
          xray={xray}
          explode={explode}
          highlighted={focus === 'industrial'}
          dimmed={focus !== 'all' && focus !== 'industrial'}
        />
        <InfraHighway
          xray={xray}
          highlighted={focus === 'infra'}
          dimmed={focus !== 'all' && focus !== 'infra'}
        />

        {/* Interactive 3D Hotspot Pins */}
        <Float speed={2} floatIntensity={0.16}>
          <Html position={[-1.4, 3.05 + explode * 0.9, 0.25]} center distanceFactor={8.5}>
            <button
              type="button"
              onClick={() => onSelectFocus(focus === 'building' ? 'all' : 'building')}
              className={`rounded-full border px-3 py-1 font-mono-tech text-[10px] font-semibold tracking-wider whitespace-nowrap transition-all ${
                focus === 'building'
                  ? 'border-amber-300 bg-amber-400 text-slate-950 shadow-lg shadow-amber-500/30'
                  : 'border-white/25 bg-slate-950/80 text-amber-200 backdrop-blur-md hover:border-amber-400'
              }`}
            >
              01 · BUILDINGS & PMC
            </button>
          </Html>
        </Float>

        <Float speed={2.2} floatIntensity={0.2}>
          <Html position={[1.85, 2.0 + explode * 0.45, 0.55]} center distanceFactor={9}>
            <button
              type="button"
              onClick={() => onSelectFocus(focus === 'industrial' ? 'all' : 'industrial')}
              className={`rounded-full border px-3 py-1 font-mono-tech text-[10px] font-semibold tracking-wider whitespace-nowrap transition-all ${
                focus === 'industrial'
                  ? 'border-amber-300 bg-amber-400 text-slate-950 shadow-lg shadow-amber-500/30'
                  : 'border-white/25 bg-slate-950/80 text-sky-200 backdrop-blur-md hover:border-sky-400'
              }`}
            >
              02 · INDUSTRIAL & ETP
            </button>
          </Html>
        </Float>

        <Float speed={1.8} floatIntensity={0.18}>
          <Html position={[0, 1.05, 2.35]} center distanceFactor={9}>
            <button
              type="button"
              onClick={() => onSelectFocus(focus === 'infra' ? 'all' : 'infra')}
              className={`rounded-full border px-3 py-1 font-mono-tech text-[10px] font-semibold tracking-wider whitespace-nowrap transition-all ${
                focus === 'infra'
                  ? 'border-amber-300 bg-amber-400 text-slate-950 shadow-lg shadow-amber-500/30'
                  : 'border-white/25 bg-slate-950/80 text-emerald-200 backdrop-blur-md hover:border-emerald-400'
              }`}
            >
              03 · ROADS & INFRA
            </button>
          </Html>
        </Float>

        <Sparkles count={45} scale={[8, 5, 6]} size={2} speed={0.4} color="#fbbf24" opacity={0.55} />
      </group>

      <ContactShadows position={[0, -0.85, 0.3]} opacity={0.45} scale={12} blur={2.4} far={6} />
      <OrbitControls enableZoom={false} enablePan={false} maxPolarAngle={Math.PI / 2.1} minPolarAngle={0.4} />
    </>
  );
}

export function HeroDiorama3D() {
  const [focus, setFocus] = useState<SectorFocus>('all');
  const [explode, setExplode] = useState(0);
  const [xray, setXray] = useState(false);

  const focusMeta: Record<SectorFocus, { title: string; detail: string }> = {
    all: {
      title: 'Integrated Engineering Ecosystem',
      detail: 'Move cursor to tilt · Drag to orbit · Click any 3D marker to isolate a division.',
    },
    building: {
      title: 'Buildings, Row Houses & Project Management',
      detail: 'End-to-end civil construction, bungalow estates, interior fitouts & structural QA/QC.',
    },
    industrial: {
      title: 'Industrial Sheds, Pipelines, ETP/STP & Piling',
      detail: 'Heavy machine foundations, steel portal bays, process piping & treatment plants.',
    },
    infra: {
      title: 'Roads, Bridges & Utility Corridors',
      detail: 'Engineered road networks, drainage, and heavy-duty site infrastructure.',
    },
  };

  return (
    <div
      data-cursor="3D ORBIT"
      className="relative h-[440px] w-full overflow-hidden rounded-3xl border border-amber-400/20 bg-gradient-to-br from-[#12191e] via-[#0e1418] to-[#1a1610] shadow-2xl shadow-black/60 lg:h-[580px]"
    >
      <Canvas shadows camera={{ position: [6.2, 4.6, 7.5], fov: 40 }} dpr={[1, 1.8]}>
        <SceneContent focus={focus} explode={explode} xray={xray} onSelectFocus={setFocus} />
      </Canvas>

      {/* Top HUD bar */}
      <div className="pointer-events-none absolute top-4 right-4 left-4 flex items-center justify-between">
        <div className="pointer-events-auto flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/75 px-3 py-1.5 backdrop-blur-md">
          <span className="h-2 w-2 animate-pulse rounded-full bg-amber-400" />
          <span className="font-mono-tech text-[11px] tracking-wider text-amber-200 uppercase">
            Live CAD Diorama · Drag to Orbit
          </span>
        </div>

        <button
          type="button"
          onClick={() => setXray((v) => !v)}
          className={`pointer-events-auto rounded-full border px-3.5 py-1.5 font-mono-tech text-[11px] font-medium tracking-wider transition ${
            xray
              ? 'border-amber-400 bg-amber-400 text-slate-950'
              : 'border-white/15 bg-slate-950/75 text-slate-200 hover:border-amber-400/60'
          }`}
        >
          {xray ? 'CAD WIREFRAME: ON' : 'CAD WIREFRAME'}
        </button>
      </div>

      {/* Bottom Interactive Control Dock */}
      <div className="absolute right-4 bottom-4 left-4 flex flex-col gap-3 rounded-2xl border border-white/12 bg-slate-950/80 p-4 backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <p className="font-display text-sm font-semibold text-amber-300">{focusMeta[focus].title}</p>
          <p className="truncate text-xs text-slate-300">{focusMeta[focus].detail}</p>
        </div>

        <div className="flex shrink-0 items-center gap-3">
          <label className="flex items-center gap-2 font-mono-tech text-[11px] text-slate-300">
            <span>EXPLODE</span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={explode}
              onChange={(e) => setExplode(parseFloat(e.target.value))}
              className="w-24 accent-amber-400"
              aria-label="Explode 3D building layers"
            />
          </label>
          {focus !== 'all' && (
            <button
              type="button"
              onClick={() => setFocus('all')}
              className="rounded-lg border border-amber-400/40 px-2.5 py-1 font-mono-tech text-[10px] text-amber-300 hover:bg-amber-400/15"
            >
              RESET
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
