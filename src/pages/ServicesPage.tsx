import { lazy, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, X } from 'lucide-react';
import { CIVIL_SERVICES, EXPERTISE_HEXAGONS } from '../data/brochureData';
import { ExpertiseHex3D } from '../components/three/ExpertiseHex3D';
import { ScenePreview } from '../components/ScenePreview';

const ServiceMorph3D = lazy(() => import('../components/three/ServiceMorph3D').then(module => ({ default: module.ServiceMorph3D })));

export function ServicesPage() {
  const details = useRef<HTMLDialogElement>(null);
  const [activeHexId, setActiveHexId] = useState(EXPERTISE_HEXAGONS[0].id);
  const [activeServiceId, setActiveServiceId] = useState(CIVIL_SERVICES[0].id);
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'management' | 'residential' | 'infrastructure'>('all');

  const activeHex = EXPERTISE_HEXAGONS.find((h) => h.id === activeHexId) ?? EXPERTISE_HEXAGONS[0];
  const filteredServices =
    categoryFilter === 'all'
      ? CIVIL_SERVICES
      : CIVIL_SERVICES.filter((s) => s.category === categoryFilter);
  const activeService =
    CIVIL_SERVICES.find((s) => s.id === activeServiceId) ?? filteredServices[0] ?? CIVIL_SERVICES[0];

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900">
      {/* SECTION 1: 7-Hexagon 3D Expertise Matrix (Brochure Page 3) */}
      <section className="border-b border-slate-200 bg-[#0d1419] pt-28 pb-16 text-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-mono-tech text-xs tracking-widest text-amber-400 uppercase">
                Our Expertise · 7 Core Disciplines
              </p>
              <h1 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl">
                How we manage construction
              </h1>
            </div>
            <p className="max-w-md text-sm text-slate-400">
              Select a discipline to see the work involved and what our team delivers.
            </p>
          </div>

          <div className="mt-10 grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <ExpertiseHex3D
                items={EXPERTISE_HEXAGONS}
                activeId={activeHexId}
                onSelect={setActiveHexId}
              />
            </div>

            <div className="rounded-3xl border border-amber-400/25 bg-white/[0.04] p-7 backdrop-blur lg:col-span-4">
              <span className="font-mono-tech text-xs font-semibold text-amber-400">
                {activeHex.code}
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-white">{activeHex.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">{activeHex.summary}</p>

              <div className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                <p className="font-mono-tech text-[10px] tracking-widest text-slate-400 uppercase">
                  Key Deliverables
                </p>
                {activeHex.deliverables.map((item) => (
                  <div key={item} className="flex items-center gap-2.5 text-sm text-amber-100">
                    <Check className="h-4 w-4 text-amber-400" />
                    {item}
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {EXPERTISE_HEXAGONS.map((h) => (
                  <button
                    key={h.id}
                    type="button"
                    onClick={() => setActiveHexId(h.id)}
                    className={`rounded-lg px-2.5 py-1 font-mono-tech text-[10px] transition ${
                      h.id === activeHexId
                        ? 'bg-amber-500 font-bold text-slate-950'
                        : 'bg-white/10 text-slate-300 hover:bg-white/20'
                    }`}
                  >
                    {h.code}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Blueprint Studio — Sticky 3D Morph + 9 Civil/Management/Residential Services */}
      <section className="bg-blueprint-grid-light py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono-tech text-xs font-semibold tracking-widest text-amber-700 uppercase">
                Civil, Residential & Management Services
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-slate-950 sm:text-4xl">
                Construction services
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {(
                [
                  ['all', 'All (9)'],
                  ['management', 'Management'],
                  ['residential', 'Buildings & Interiors'],
                  ['infrastructure', 'Roads & Waterproofing'],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setCategoryFilter(key);
                    const first =
                      key === 'all'
                        ? CIVIL_SERVICES[0]
                        : CIVIL_SERVICES.find((s) => s.category === key);
                    if (first) setActiveServiceId(first.id);
                  }}
                  className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                    categoryFilter === key
                      ? 'bg-slate-950 text-amber-400 shadow'
                      : 'border border-slate-300 bg-white text-slate-700 hover:border-amber-500'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-12 grid items-start gap-10 lg:grid-cols-12">
            {/* Left Service Selector Stack */}
            <div className="space-y-4 lg:col-span-6">
              {filteredServices.map((srv) => {
                const isSelected = srv.id === activeService.id;
                return (
                  <button
                    key={srv.id}
                    type="button"
                    aria-haspopup="dialog"
                    onClick={() => {
                      setActiveServiceId(srv.id);
                      details.current?.showModal();
                    }}
                    onMouseEnter={() => setActiveServiceId(srv.id)}
                    className={`w-full rounded-2xl border p-6 text-left transition-all ${
                      isSelected
                        ? 'border-amber-500 bg-white shadow-xl shadow-amber-900/10'
                        : 'border-slate-200 bg-white/80 hover:border-slate-400'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-xs font-semibold text-amber-700">
                        {srv.code} · {srv.category.toUpperCase()}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-700">
                        View details <ArrowRight size={15} />
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-xl font-bold text-slate-950">
                      {srv.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{srv.description}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {srv.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg bg-slate-100 px-2.5 py-1 font-mono-tech text-[11px] text-slate-700"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Sticky 3D Morph + Site Photo */}
            <div className="space-y-6 lg:sticky lg:top-24 lg:col-span-6">
              <ScenePreview height="h-[320px]" photo="/media/service3.webp">
              <ServiceMorph3D activeService={activeService} />
            </ScenePreview>

              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md">
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={activeService.image}
                    alt={activeService.title}
                    className="h-full w-full object-cover transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                  <div className="absolute right-4 bottom-3 left-4 flex items-end justify-between text-white">
                    <div>
                      <p className="font-mono-tech text-[10px] text-amber-300 uppercase">
                        Active Discipline
                      </p>
                      <p className="font-display text-lg font-bold">{activeService.title}</p>
                    </div>
                    <Link
                      to="/industrial"
                      className="inline-flex items-center gap-1 rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-bold text-slate-950"
                    >
                      Industrial Scope <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <dialog
        ref={details}
        data-lenis-prevent
        aria-labelledby="service-title"
        className="fixed inset-0 m-auto max-h-[88dvh] w-[92%] max-w-lg overflow-y-auto rounded-3xl bg-white text-slate-900 shadow-2xl"
      >
        <img src={activeService.image} alt="" className="h-44 w-full object-cover" />
        <button
          type="button"
          aria-label="Close service details"
          className="absolute top-4 right-4 rounded-full bg-white p-3 shadow"
          onClick={() => details.current?.close()}
        >
          <X size={20} />
        </button>
        <div className="p-6">
          <h2 id="service-title" className="font-display text-2xl font-bold">{activeService.title}</h2>
          <p className="mt-3 text-sm leading-relaxed">{activeService.description}</p>
          <ul className="my-5 space-y-2">
            {activeService.highlights.map(item => (
              <li key={item} className="flex gap-2 text-sm"><Check className="text-amber-600" size={18} />{item}</li>
            ))}
          </ul>
          <Link to="/contact" state={{ service: activeService.title, category: activeService.category }}
            className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-4 py-3 font-bold">
            Discuss this service <ArrowRight size={16} />
          </Link>
        </div>
      </dialog>
    </div>
  );
}
