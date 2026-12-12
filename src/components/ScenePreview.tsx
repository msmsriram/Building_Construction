import { Suspense, useEffect, useRef, useState, type ReactNode } from 'react';

export function ScenePreview({ children, height, photo }: {
  children: ReactNode;
  height: string;
  photo: string;
}) {
  const host = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);


  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {

      if (entry.isIntersecting && !matchMedia('(max-width: 767px), (prefers-reduced-motion: reduce)').matches) {
        setEnabled(true);
        observer.disconnect();
      }
    }, { rootMargin: '160px' });
    observer.observe(host.current!);
    return () => observer.disconnect();
  }, []);

  const preview = (
    <div className="relative h-full overflow-hidden rounded-3xl bg-slate-900">
      <img src={photo} alt="" className="h-full w-full object-cover opacity-80" />
      <button type="button" disabled={enabled} onClick={() => setEnabled(true)}
        className="absolute bottom-5 left-5 rounded-xl bg-amber-400 px-5 py-3 font-bold text-slate-950">
        {enabled ? 'Loading 3D view…' : 'Explore in 3D'}
      </button>
    </div>
  );
  return (
    <div ref={host} className={height}>
      {enabled ? <Suspense fallback={preview}>{children}</Suspense> : preview}
    </div>
  );
}
