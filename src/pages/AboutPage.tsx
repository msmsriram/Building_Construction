import { lazy, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Compass, Eye, Quote, Target } from 'lucide-react';
import { COMPANY, CORE_VALUES } from '../data/brochureData';
import { ScenePreview } from '../components/ScenePreview';
import { TiltSpotlightCard } from '../components/TiltSpotlightCard';

const VisionPrism3D = lazy(() => import('../components/three/VisionPrism3D').then(module => ({ default: module.VisionPrism3D })));

export function AboutPage() {
  const [activeValueIdx, setActiveValueIdx] = useState(0);

  return (
    <div className="min-h-screen bg-[#f6f3ec] pt-28 text-slate-900">
      {/* Editorial Header */}
      <section className="mx-auto max-w-7xl px-6 pb-16">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-600/30 bg-amber-500/10 px-3.5 py-1 font-mono-tech text-[11px] font-semibold tracking-widest text-amber-800 uppercase">
              About Disha EnCon
            </div>
            <h1 className="mt-5 font-display text-4xl leading-[1.02] font-bold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Technical Expertise Meets{' '}
              <span className="font-editorial text-amber-700 italic font-normal">
                Practical Execution.
              </span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-slate-700">{COMPANY.aboutLead}</p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">{COMPANY.aboutBody}</p>
          </div>

          <div className="lg:col-span-5">
            <ScenePreview height="h-[340px] lg:h-[420px]" photo="/media/project12.webp">
              <VisionPrism3D activeValueIndex={activeValueIdx} />
            </ScenePreview>
            <p className="mt-3 text-center font-mono-tech text-[11px] text-slate-500">
              INTERACTIVE REFRACTIVE PRISM · CLICK ANY CORE VALUE BELOW TO ROTATE FACET
            </p>
          </div>
        </div>
      </section>

      {/* Vision & Mission Dual Cards */}
      <section className="border-y border-stone-300 bg-white/70 py-16">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 md:grid-cols-2">
          <TiltSpotlightCard
            spotlightColor="rgba(245, 158, 11, 0.22)"
            className="rounded-3xl border border-amber-500/40 bg-gradient-to-br from-amber-50 to-white p-8 shadow-sm"
          >
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-3.5 py-1 font-mono-tech text-xs font-bold text-slate-950">
                <Eye className="h-3.5 w-3.5" />
                OUR VISION
              </div>
              <p className="mt-6 font-display text-2xl leading-snug font-semibold text-slate-900">
                “{COMPANY.vision}”
              </p>
            </div>
          </TiltSpotlightCard>

          <TiltSpotlightCard
            spotlightColor="rgba(234, 88, 12, 0.2)"
            className="rounded-3xl border border-orange-500/35 bg-gradient-to-br from-orange-50 to-white p-8 shadow-sm"
          >
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-3.5 py-1 font-mono-tech text-xs font-bold text-white">
                <Target className="h-3.5 w-3.5" />
                OUR MISSION
              </div>
              <p className="mt-6 font-display text-2xl leading-snug font-semibold text-slate-900">
                “{COMPANY.mission}”
              </p>
            </div>
          </TiltSpotlightCard>
        </div>
      </section>

      {/* 5 Core Values Interactive Selector */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-tech text-xs font-semibold tracking-widest text-amber-700 uppercase">
              Core Principles
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-slate-950 sm:text-4xl">
              Five Core Values Driving Every Site
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 font-mono-tech text-xs text-slate-500">
            <Compass className="h-4 w-4 text-amber-600" />
            Click a card to orient the 3D Prism above
          </div>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {CORE_VALUES.map((val, idx) => {
            const active = idx === activeValueIdx;
            return (
              <button
                key={val.id}
                type="button"
                onClick={() => setActiveValueIdx(idx)}
                data-cursor="ALIGN 3D"
                className={`group rounded-2xl border p-5 text-left transition-all ${
                  active
                    ? 'border-amber-600 bg-slate-950 text-white shadow-xl shadow-amber-900/15'
                    : 'border-stone-300 bg-white text-slate-900 hover:border-amber-500'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`font-mono-tech text-[10px] font-semibold uppercase ${
                      active ? 'text-amber-400' : 'text-amber-700'
                    }`}
                  >
                    0{idx + 1} · {val.metric}
                  </span>
                  <CheckCircle2 className={`h-4 w-4 ${active ? 'text-amber-400' : 'text-stone-400'}`} />
                </div>
                <h3 className="mt-4 font-display text-base font-bold">{val.title}</h3>
                <p className={`mt-2 text-xs leading-relaxed ${active ? 'text-slate-300' : 'text-slate-600'}`}>
                  {val.detail}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Director's Message Editorial Spread */}
      <section className="bg-slate-950 py-20 text-white">
        <div className="mx-auto max-w-5xl px-6">
          <div className="relative rounded-3xl border border-amber-400/25 bg-gradient-to-br from-[#172126] to-[#0d1317] p-8 sm:p-12">
            <Quote className="h-12 w-12 text-amber-400/50" />
            <p className="mt-2 font-mono-tech text-xs tracking-widest text-amber-400 uppercase">
              Director&apos;s Message
            </p>
            <blockquote className="mt-6 font-editorial text-2xl leading-relaxed text-amber-50/95 sm:text-3xl">
              “{COMPANY.directorMessage}”
            </blockquote>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
              <div>
                <p className="font-display text-lg font-bold text-white">Leadership · Disha EnCon</p>
                <p className="font-mono-tech text-xs text-slate-400">
                  Civil Engineering & Project Management · Pimpri, Pune
                </p>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-bold text-slate-950 hover:bg-amber-400"
              >
                Explore Expertise & Services
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
