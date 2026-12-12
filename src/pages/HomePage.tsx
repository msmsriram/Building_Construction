import { lazy, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight, Building2, Compass, Factory, HardHat, Layers, ShieldCheck } from 'lucide-react';
import { COMPANY, PROJECTS, WHY_CHOOSE_PILLARS } from '../data/brochureData';
import { ScenePreview } from '../components/ScenePreview';
import { TiltSpotlightCard } from '../components/TiltSpotlightCard';
import { Magnetic } from '../components/MagneticButton';

const HeroDiorama3D = lazy(() => import('../components/three/HeroDiorama3D').then(module => ({ default: module.HeroDiorama3D })));

gsap.registerPlugin(ScrollTrigger);

export function HomePage() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
      });

      gsap.utils.toArray<HTMLElement>('.reveal-band').forEach((el) => {
        gsap.from(el, {
          y: 36,
          opacity: 0,
          duration: 0.75,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
            once: true,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const sectors = [
    {
      code: '01',
      title: 'Project & Construction Management',
      desc: 'Planning, scheduling, budgeting, vendor coordination, QA/QC, and site safety under single-point governance.',
      to: '/services',
      icon: Compass,
      accent: 'text-amber-400',
    },
    {
      code: '02',
      title: 'Residential, Commercial & Estates',
      desc: 'Multi-storey buildings, row houses, bungalows, farmhouses, waterproofing, and turnkey interior fitouts.',
      to: '/services',
      icon: Building2,
      accent: 'text-emerald-400',
    },
    {
      code: '03',
      title: 'Industrial & Heavy Engineering',
      desc: 'Machine & pile foundations, steel sheds, process pipelines, ETP/STP treatment plants, and industrial utilities.',
      to: '/industrial',
      icon: Factory,
      accent: 'text-sky-400',
    },
  ];

  return (
    <div ref={rootRef} className="bg-[#0b1013] text-[#f5f3ed]">
      {/* HERO: Architectural Command Center */}
      <section className="bg-blueprint-grid relative overflow-hidden pt-28 pb-20 lg:pt-32 lg:pb-24">
        <div className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-amber-500/12 blur-[120px]" />
        <div className="pointer-events-none absolute right-10 bottom-0 h-80 w-80 rounded-full bg-sky-500/10 blur-[110px]" />

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="hero-stagger inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-3.5 py-1.5 font-mono-tech text-[11px] tracking-widest text-amber-300 uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              Pimpri, Pune · Civil & Industrial
            </div>

            <h1 className="hero-stagger mt-6 font-display text-4xl leading-[0.98] font-bold tracking-tight text-white sm:text-5xl xl:text-6xl">
              Engineering{' '}
              <span className="font-editorial text-amber-400 italic font-normal">Excellence</span>{' '}
              from Foundation to Skyline.
            </h1>

            <p className="hero-stagger mt-6 max-w-lg text-base leading-relaxed text-slate-300 sm:text-lg">
              {COMPANY.subTagline}
            </p>

            <div className="hero-stagger mt-8 flex flex-wrap items-center gap-4">
              <Magnetic>
                <Link
                  to="/projects"
                  data-cursor="EXPLORE"
                  className="inline-flex items-center gap-2.5 rounded-2xl bg-amber-500 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-amber-500/25 transition hover:bg-amber-400"
                >
                  Explore our projects
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Magnetic>

              <Link
                to="/industrial"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:border-amber-400/60 hover:bg-white/10"
              >
                Industrial Division
                <ArrowRight className="h-4 w-4 text-amber-400" />
              </Link>
            </div>

            <div className="hero-stagger mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
              <div>
                <p className="font-display text-2xl font-bold text-amber-400">15</p>
                <p className="font-mono-tech text-[10px] tracking-wider text-slate-400 uppercase">
                  Core Services
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-white">7</p>
                <p className="font-mono-tech text-[10px] tracking-wider text-slate-400 uppercase">
                  PMC Disciplines
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-emerald-400">{PROJECTS.length}</p>
                <p className="font-mono-tech text-[10px] tracking-wider text-slate-400 uppercase">
                  Site photos
                </p>
              </div>
            </div>
          </div>

          <div className="hero-stagger lg:col-span-7">
            <ScenePreview height="h-[440px] lg:h-[580px]" photo="/media/project11.webp">
              <HeroDiorama3D />
            </ScenePreview>
          </div>
        </div>
      </section>

      {/* BAND 2: Three Operational Divisions */}
      <section className="reveal-band border-t border-white/10 bg-[#0e1419] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-mono-tech text-xs tracking-widest text-amber-400 uppercase">
                End-to-End Capabilities
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Three Pillars of Execution
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 font-mono-tech text-xs tracking-wider text-amber-300 uppercase hover:text-amber-200"
            >
              Inspect Full Capability Matrix <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {sectors.map((sec) => {
              const Icon = sec.icon;
              return (
                <Link key={sec.code} to={sec.to}>
                  <TiltSpotlightCard
                    cursorLabel="OPEN"
                    className="group h-full rounded-3xl border border-white/10 bg-[#131b21] p-7 hover:border-amber-400/50"
                  >
                    <div className="relative z-10 flex h-full flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="font-mono-tech text-xs text-slate-500">{sec.code}</span>
                          <Icon className={`h-6 w-6 ${sec.accent}`} />
                        </div>
                        <h3 className="mt-6 font-display text-xl font-bold text-white group-hover:text-amber-300">
                          {sec.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-slate-400">{sec.desc}</p>
                      </div>
                      <div className="mt-8 inline-flex items-center gap-2 font-mono-tech text-xs text-amber-400">
                        Explore Division <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </div>
                  </TiltSpotlightCard>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* BAND 3: Why Choose Disha EnCon (Brochure Page 8 - 6 Pillars) */}
      <section className="reveal-band border-t border-white/10 bg-[#0b1013] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <p className="font-mono-tech text-xs tracking-widest text-amber-400 uppercase">
              Why Choose Disha EnCon
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Precision, Safety & Cost-Effective Delivery at Every Milestone
            </h2>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_PILLARS.map((pillar) => (
              <TiltSpotlightCard
                key={pillar.number}
                spotlightColor={`${pillar.color}33`}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm hover:border-white/25"
              >
                <div className="relative z-10">
                  <div className="flex items-center justify-between">
                    <span
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl font-mono-tech text-sm font-bold text-slate-950"
                      style={{ backgroundColor: pillar.color }}
                    >
                      {pillar.number}
                    </span>
                    <ShieldCheck className="h-5 w-5 text-slate-500" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-white">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{pillar.detail}</p>
                </div>
              </TiltSpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* BAND 4: Live Project Photo Marquee */}
      <section className="reveal-band overflow-hidden border-t border-white/10 bg-[#0e1419] py-16">
        <div className="mx-auto mb-8 flex max-w-7xl items-center justify-between px-6">
          <div>
            <p className="font-mono-tech text-xs tracking-widest text-amber-400 uppercase">
              Field Execution
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
              From the construction site
            </h2>
          </div>
          <Link
            to="/projects"
            className="rounded-xl border border-white/15 px-4 py-2 font-mono-tech text-xs text-amber-300 hover:border-amber-400"
          >
            VIEW ALL PHOTOS →
          </Link>
        </div>

        <div className="animate-marquee gap-5 px-4">
          {[...PROJECTS.slice(0, 10), ...PROJECTS.slice(0, 10)].map((proj, idx) => (
            <Link
              key={`${proj.id}-${idx}`}
              to={`/projects?photo=${proj.id}`}
              className="group relative h-56 w-80 shrink-0 overflow-hidden rounded-2xl border border-white/10"
            >
              <img
                src={proj.image}
                alt={proj.title}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
              <div className="absolute right-4 bottom-3 left-4">
                <p className="font-mono-tech text-[10px] text-amber-300 uppercase">{proj.category}</p>
                <p className="font-display text-sm font-semibold text-white">{proj.title}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* BAND 5: Bottom CTA */}
      <section className="border-t border-white/10 bg-gradient-to-r from-amber-500 via-amber-400 to-orange-500 py-16 text-slate-950">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 md:flex-row md:items-center">
          <div>
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold tracking-widest uppercase">
              <HardHat className="h-4 w-4" />
              Ready to Build
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Planning an Industrial Plant, Building or Infrastructure Project?
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-2xl bg-slate-950 px-6 py-3.5 text-sm font-bold text-white shadow-xl transition hover:bg-slate-800"
            >
              <Layers className="h-4 w-4 text-amber-400" />
              Request Consultation
            </Link>
            <a
              href={COMPANY.brochureUrl}
              download
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-950/25 bg-white/40 px-5 py-3.5 text-sm font-bold text-slate-950 backdrop-blur transition hover:bg-white/70"
            >
              Download PDF Brochure
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
