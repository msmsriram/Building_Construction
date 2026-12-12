import { Link, useSearchParams } from 'react-router-dom';
import { lazy, Suspense, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Grid, Layers, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/brochureData';
import { TiltSpotlightCard } from '../components/TiltSpotlightCard';

const ProjectsCylinder3D = lazy(() => import('../components/three/ProjectsCylinder3D').then(module => ({ default: module.ProjectsCylinder3D })));

const CATEGORIES = [
  'All',
  'Residential & Villas',
  'Industrial & Steel',
  'Foundations & Piling',
  'Roads & Waterproofing',
] as const;

export function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [viewMode, setViewMode] = useState<'grid' | '3d'>('grid');
  const [params, setParams] = useSearchParams();
  const selectedProject = PROJECTS.find(project => project.id === Number(params.get('photo')));
  function setSelectedProject(project: ProjectItem | null) {
    setParams(project ? { photo: String(project.id) } : {}, { replace: true, preventScrollReset: true });
  }

  const filtered =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  useEffect(() => {
    if (!selectedProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
      if (e.key === 'ArrowRight') {
        const idx = filtered.findIndex((p) => p.id === selectedProject.id);
        setSelectedProject(filtered[(idx + 1) % filtered.length]);
      }
      if (e.key === 'ArrowLeft') {
        const idx = filtered.findIndex((p) => p.id === selectedProject.id);
        setSelectedProject(filtered[(idx - 1 + filtered.length) % filtered.length]);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedProject, filtered]);

  return (
    <div className="min-h-screen bg-[#0c1115] pt-28 pb-24 text-white">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-tech text-xs tracking-widest text-amber-400 uppercase">
              Disha EnCon · {PROJECTS.length} site photographs
            </p>
            <h1 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl">
              Project <span className="text-amber-400">gallery</span>
            </h1>
          </div>

          {/* Grid vs 3D Cylinder Toggle */}
          <div className="inline-flex w-fit rounded-2xl border border-white/15 bg-white/5 p-1">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                viewMode === 'grid'
                  ? 'bg-amber-500 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Grid className="h-3.5 w-3.5" />
              Grid
            </button>
            <button
              type="button"
              onClick={() => setViewMode('3d')}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                viewMode === '3d'
                  ? 'bg-amber-500 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              3D gallery
            </button>
          </div>
        </div>

        {/* Category Filters */}
        <div className="mt-8 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const count =
              cat === 'All' ? PROJECTS.length : PROJECTS.filter((p) => p.category === cat).length;
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full border px-4 py-2 font-mono-tech text-xs transition ${
                  active
                    ? 'border-amber-400 bg-amber-400 font-bold text-slate-950'
                    : 'border-white/15 bg-white/[0.03] text-slate-300 hover:border-amber-400/50'
                }`}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>

        {/* Gallery Body */}
        <div className="mt-10">
          {viewMode === '3d' ? (
            <Suspense fallback={<p>Loading 3D gallery…</p>}>
              <ProjectsCylinder3D projects={filtered} onSelect={setSelectedProject} />
            </Suspense>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((project) => (
                <TiltSpotlightCard
                  key={project.id}
                  cursorLabel="INSPECT"
                  onClick={() => setSelectedProject(project)}
                  className="group cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-[#131a20]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                    <span className="absolute top-3 left-3 rounded-full border border-white/15 bg-black/65 px-2.5 py-1 font-mono-tech text-[10px] text-amber-300 backdrop-blur">
                      #{String(project.id).padStart(2, '0')} · {project.category}
                    </span>
                  </div>
                  <div className="relative z-10 p-5">
                    <h2 className="font-display text-lg font-bold text-white group-hover:text-amber-300">
                      {project.title}
                    </h2>
                    <p className="mt-1 text-xs text-slate-400">
                      {project.caption}
                    </p>
                  </div>
                </TiltSpotlightCard>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/15 bg-[#12191e] shadow-2xl"
            data-lenis-prevent
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              autoFocus
              aria-label="Close modal"
              className="absolute top-4 right-4 z-10 rounded-full bg-black/70 p-2 text-white hover:bg-amber-500 hover:text-slate-950"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative aspect-[16/10] w-full bg-black">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="h-full w-full object-contain"
              />
              <button
                type="button"
                aria-label="Previous project"
                onClick={() => {
                  const idx = filtered.findIndex((p) => p.id === selectedProject.id);
                  setSelectedProject(filtered[(idx - 1 + filtered.length) % filtered.length]);
                }}
                className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full bg-black/70 p-2.5 text-white hover:bg-amber-500 hover:text-slate-950"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Next project"
                onClick={() => {
                  const idx = filtered.findIndex((p) => p.id === selectedProject.id);
                  setSelectedProject(filtered[(idx + 1) % filtered.length]);
                }}
                className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full bg-black/70 p-2.5 text-white hover:bg-amber-500 hover:text-slate-950"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center">
              <div>
                <p className="font-mono-tech text-xs text-amber-400 uppercase">
                  {selectedProject.category}
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-white">
                  {selectedProject.title}
                </h3>
                <p className="mt-1 text-sm text-slate-400">{selectedProject.caption}</p>
              </div>
              <Link
                to="/contact"
                state={{ project: selectedProject }}
                className="shrink-0 rounded-xl bg-amber-400 px-4 py-3 text-sm font-bold text-slate-950"
              >
                Discuss similar work →
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
