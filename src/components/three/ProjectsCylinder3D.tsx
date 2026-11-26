import { Suspense, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';
import type { ProjectItem } from '../../data/brochureData';

function ProjectCardMesh({
  project,
  index,
  total,
  isHovered,
  onHover,
  onSelect,
}: {
  project: ProjectItem;
  index: number;
  total: number;
  isHovered: boolean;
  onHover: (project: ProjectItem | null) => void;
  onSelect: (p: ProjectItem) => void;
}) {
  const texture = useTexture(project.image);
  const angle = (index / total) * Math.PI * 2;
  const radius = Math.max(3.6, total * 0.44);
  const x = Math.sin(angle) * radius;
  const z = Math.cos(angle) * radius;

  return (
    <group
      position={[x, Math.sin(index * 0.9) * 0.18, z]}
      rotation={[0, angle, 0]}
      scale={isHovered ? 1.09 : 1}
      onPointerOver={(e) => {
        e.stopPropagation();
        onHover(project);
      }}
      onPointerOut={(e) => {
        e.stopPropagation();
        onHover(null);
      }}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(project);
      }}
    >
      <mesh>
        <planeGeometry args={[1.65, 1.1]} />
        <meshBasicMaterial map={texture} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0, -0.02]}>
        <planeGeometry args={[1.74, 1.19]} />
        <meshBasicMaterial color={isHovered ? '#fbbf24' : '#334155'} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

function CylinderCarousel({
  projects,
  hoveredId,
  onHover,
  onSelect,
}: {
  projects: ProjectItem[];
  hoveredId: number | null;
  onHover: (p: ProjectItem | null) => void;
  onSelect: (p: ProjectItem) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const visible = projects.slice(0, 12);

  useFrame(({ pointer }, delta) => {
    if (!groupRef.current) return;
    const speed = hoveredId ? 0.03 : 0.14 + pointer.x * 0.45;
    groupRef.current.rotation.y += delta * speed;
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      -pointer.y * 0.3,
      0.06,
    );
  });

  return (
    <group ref={groupRef}>
      {visible.map((p, i) => (
        <ProjectCardMesh
          key={p.id}
          project={p}
          index={i}
          total={visible.length}
          isHovered={p.id === hoveredId}
          onHover={onHover}
          onSelect={onSelect}
        />
      ))}
    </group>
  );
}

export function ProjectsCylinder3D({
  projects,
  onSelect,
}: {
  projects: ProjectItem[];
  onSelect: (p: ProjectItem) => void;
}) {
  const [hovered, setHovered] = useState<ProjectItem | null>(null);

  return (
    <div
      data-cursor="PAN & CLICK"
      className="relative h-[460px] w-full overflow-hidden rounded-3xl border border-amber-400/25 bg-gradient-to-b from-[#0f1519] to-[#080b0d]"
    >
      <Canvas camera={{ position: [0, 0.45, 8.6], fov: 44 }} dpr={[1, 1.6]}>
        <ambientLight intensity={1.15} />
        <Suspense fallback={null}>
          <CylinderCarousel
            projects={projects}
            hoveredId={hovered?.id ?? null}
            onHover={setHovered}
            onSelect={onSelect}
          />
        </Suspense>
      </Canvas>
      <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full border border-white/15 bg-slate-950/85 px-5 py-2 font-mono-tech text-[11px] whitespace-nowrap text-amber-200 backdrop-blur">
        {hovered
          ? `#${String(hovered.id).padStart(2, '0')} · ${hovered.title} (${hovered.category}) — CLICK TO INSPECT`
          : 'MOVE CURSOR LEFT / RIGHT TO STEER 3D GALLERY · HOVER & CLICK ANY PANEL'}
      </div>
    </div>
  );
}
