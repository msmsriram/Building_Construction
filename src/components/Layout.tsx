import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Download, Menu, X } from 'lucide-react';
import { COMPANY } from '../data/brochureData';
import { Magnetic } from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/industrial', label: 'Industrial' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
];

const pageTitles: Record<string, string> = {
  '/': 'Civil Engineering & Construction in Pimpri, Pune',
  '/services': 'Construction & Project Management Services in Pune',
  '/industrial': 'Industrial Construction, Foundations & Pipelines',
  '/projects': 'Construction Project Gallery',
  '/about': 'About Our Civil Engineering Team',
  '/contact': 'Contact Our Pimpri, Pune Office',
};

export function Layout() {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Sync Lenis smooth inertia scroll with GSAP ScrollTrigger
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  // Scroll to top & close mobile menu on route change
  useEffect(() => {
    document.title = (pageTitles[pathname] ?? pageTitles['/']) + ' | Disha EnCon';
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setMobileOpen(false);
    ScrollTrigger.refresh();
  }, [pathname]);

  const isLightPage = pathname === '/about' || pathname === '/services';

  return (
    <div className="relative min-h-screen overflow-x-clip">

      {/* Floating Glassmorphic Navigation Dock */}
      <header className="fixed top-3 right-0 left-0 z-50 mx-auto max-w-7xl px-4 sm:px-6">
        <div
          className={`flex items-center justify-between rounded-2xl border px-4 py-2.5 backdrop-blur-xl transition-colors duration-300 ${
            isLightPage
              ? 'border-slate-900/10 bg-white/80 text-slate-900 shadow-lg shadow-slate-900/5'
              : 'border-white/15 bg-slate-950/75 text-white shadow-2xl shadow-black/40'
          }`}
        >
          <Link to="/" className="flex items-center gap-2.5" aria-label="Disha EnCon Home">
            <img
              src="/media/logo.png"
              alt="Disha EnCon"
              className="h-9 w-9 rounded-lg bg-white/90 object-contain p-1"
            />
            <div className="leading-none">
              <span className="font-display text-lg font-bold tracking-tight">
                <span className="text-[#ef7c01]">Disha EnCon</span>
              </span>
              <span
                className={`block font-mono-tech text-[9px] tracking-widest uppercase ${
                  isLightPage ? 'text-slate-500' : 'text-slate-400'
                }`}
              >
                Civil · Industrial · PMC
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-xl px-3.5 py-2 text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-amber-500 text-slate-950 shadow-sm'
                      : isLightPage
                        ? 'text-slate-700 hover:bg-slate-900/5 hover:text-slate-950'
                        : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-2.5 lg:flex">
            <a
              href={COMPANY.brochureUrl}
              download
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 font-mono-tech text-xs font-medium transition ${
                isLightPage
                  ? 'border-slate-300 text-slate-700 hover:border-amber-500 hover:text-slate-950'
                  : 'border-white/15 text-slate-200 hover:border-amber-400 hover:text-amber-300'
              }`}
            >
              <Download className="h-3.5 w-3.5" />
              Brochure
            </a>

            <Magnetic>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 shadow-md shadow-amber-500/20 transition hover:bg-amber-400"
              >
                Start Project
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Magnetic>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="rounded-xl p-2 lg:hidden"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileOpen && (
          <div className="mt-2 rounded-2xl border border-white/15 bg-slate-950/95 p-4 text-white shadow-2xl backdrop-blur-xl lg:hidden">
            <div className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `rounded-xl px-3 py-2.5 text-sm font-medium ${
                      isActive ? 'bg-amber-500 text-slate-950' : 'bg-white/5 text-slate-200'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
            <div className="mt-3 flex gap-2 border-t border-white/10 pt-3">
              <a
                href={COMPANY.brochureUrl}
                download
                className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/15 py-2.5 text-xs font-medium text-slate-200"
              >
                <Download className="h-3.5 w-3.5" />
                Brochure PDF
              </a>
              <Link
                to="/contact"
                className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-amber-500 py-2.5 text-xs font-semibold text-slate-950"
              >
                Contact Us
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        )}
      </header>

      <main key={pathname} className="animate-page-in">
        <Outlet />
      </main>

      {/* Architectural Multi-Column Footer */}
      <footer className="border-t border-white/10 bg-[#080c0f] text-slate-300">
        <div className="mx-auto max-w-7xl px-6 py-14">
          <div className="grid gap-10 md:grid-cols-4">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3">
                <img
                  src="/media/logo.png"
                  alt="Disha EnCon"
                  className="h-10 w-10 rounded-lg bg-white p-1"
                />
                <div>
                  <p className="font-display text-xl font-bold text-white">
                    <span className="text-[#ef7c01]">Disha EnCon</span>
                  </p>
                  <p className="font-mono-tech text-[10px] tracking-widest text-amber-400/80 uppercase">
                    Engineering Excellence in Construction & Project Management
                  </p>
                </div>
              </div>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
                {COMPANY.subTagline}
              </p>
              <p className="mt-4 font-mono-tech text-xs text-slate-500">{COMPANY.address}</p>
            </div>

            <div>
              <h3 className="font-mono-tech text-xs font-semibold tracking-widest text-amber-400 uppercase">
                Divisions
              </h3>
              <ul className="mt-4 space-y-2 text-sm">
                <li>
                  <Link to="/services" className="hover:text-amber-300">
                    Project & Site Management
                  </Link>
                </li>
                <li>
                  <Link to="/services" className="hover:text-amber-300">
                    Buildings, Villas & Interiors
                  </Link>
                </li>
                <li>
                  <Link to="/industrial" className="hover:text-amber-300">
                    Heavy Foundations & Sheds
                  </Link>
                </li>
                <li>
                  <Link to="/industrial" className="hover:text-amber-300">
                    ETP / STP & Pipeline Works
                  </Link>
                </li>
                <li>
                  <Link to="/projects" className="hover:text-amber-300">
                    Project gallery
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono-tech text-xs font-semibold tracking-widest text-amber-400 uppercase">
                Direct Connect
              </h3>
              <ul className="mt-4 space-y-2 text-sm">
                {COMPANY.phones.map((ph) => (
                  <li key={ph}>
                    <a href={`tel:${ph.replace(/\s+/g, '')}`} className="hover:text-amber-300">
                      {ph}
                    </a>
                  </li>
                ))}
                {COMPANY.emails.map((em) => (
                  <li key={em}>
                    <a href={`mailto:${em}`} className="hover:text-amber-300">
                      {em}
                    </a>
                  </li>
                ))}
                <li className="pt-2">
                  <a
                    href={COMPANY.brochureUrl}
                    download
                    className="inline-flex items-center gap-1.5 text-amber-400 hover:underline"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download Company Brochure
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 font-mono-tech text-xs text-slate-500 sm:flex-row sm:items-center">
            <span>© {new Date().getFullYear()} Disha EnCon · Pimpri, Pune – 411018</span>
            <span>{COMPANY.websiteDisplay}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
