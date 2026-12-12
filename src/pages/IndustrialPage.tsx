import { lazy, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Cpu, Factory } from 'lucide-react';
import { INDUSTRIAL_SERVICES } from '../data/brochureData';
import { ScenePreview } from '../components/ScenePreview';

const IndustrialLab3D = lazy(() => import('../components/three/IndustrialLab3D').then(module => ({ default: module.IndustrialLab3D })));

export function IndustrialPage() {
  const [selectedId, setSelectedId] = useState(INDUSTRIAL_SERVICES[0].id);
  const activeItem =
    INDUSTRIAL_SERVICES.find((item) => item.id === selectedId) ?? INDUSTRIAL_SERVICES[0];

  return (
    <div className="min-h-screen bg-[#070a0d] pt-28 pb-24 text-slate-100">
      <div className="mx-auto max-w-7xl px-6">
        {/* Industrial Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 lg:flex-row lg:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 font-mono-tech text-[11px] tracking-widest text-amber-300 uppercase">
              <Factory className="h-3.5 w-3.5" />
              Industrial Engineering Division
            </div>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Heavy Civil, Steel, Pipelines &amp;{' '}
              <span className="text-amber-400">ETP / STP Plants.</span>
            </h1>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-400">
            Interactive 3D engineering lab showcasing Disha EnCon&apos;s six industrial execution
            capabilities—inspect structural bays, pipe racks, clarifiers, and pile foundations.
          </p>
        </div>

        {/* Interactive 6-Module Lab */}
        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
          {/* Left Module Switcher */}
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {INDUSTRIAL_SERVICES.map((item) => {
              const active = item.id === activeItem.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  data-cursor="LOAD 3D"
                  className={`rounded-2xl border p-5 text-left transition-all ${
                    active
                      ? 'border-amber-400 bg-gradient-to-r from-amber-500/15 to-transparent shadow-lg shadow-amber-500/10'
                      : 'border-white/10 bg-white/[0.02] hover:border-white/25'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="font-mono-tech text-[11px] font-semibold"
                      style={{ color: item.accent }}
                    >
                      {item.code}
                    </span>
                    <Cpu className={`h-4 w-4 ${active ? 'text-amber-400' : 'text-slate-600'}`} />
                  </div>
                  <h2 className="mt-1.5 font-display text-lg font-bold text-white">{item.title}</h2>
                  <p className="mt-1 text-xs text-slate-400">{item.subtitle}</p>
                </button>
              );
            })}
          </div>

          {/* Right 3D Stage + Technical Specs */}
          <div className="space-y-6 lg:sticky lg:top-24 lg:col-span-7">
            <ScenePreview height="h-[380px] lg:h-[460px]" photo="/media/project9.webp">
              <IndustrialLab3D item={activeItem} />
            </ScenePreview>

            <div className="rounded-3xl border border-white/10 bg-[#0d1217] p-7">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span
                    className="font-mono-tech text-xs font-semibold"
                    style={{ color: activeItem.accent }}
                  >
                    {activeItem.code} · SPECIFICATION BRIEF
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold text-white">
                    {activeItem.title}
                  </h3>
                </div>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-4 py-2.5 text-xs font-bold text-slate-950 hover:bg-amber-400"
                >
                  Discuss Industrial Scope
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                {activeItem.description}
              </p>

              <div className="mt-6 grid gap-4 border-t border-white/10 pt-5 sm:grid-cols-3">
                {activeItem.specs.map((sp) => (
                  <div key={sp.label} className="rounded-xl border border-white/10 bg-white/[0.02] p-3.5">
                    <p className="font-mono-tech text-[10px] tracking-wider text-slate-400 uppercase">
                      {sp.label}
                    </p>
                    <p className="mt-1 font-display text-sm font-semibold text-amber-200">
                      {sp.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
