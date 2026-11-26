import { useEffect, useRef, useState } from 'react';

export function CadCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>('');
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouch || reduced) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let curX = mouseX;
    let curY = mouseY;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);

      const target = (e.target as HTMLElement | null)?.closest('[data-cursor]') as HTMLElement | null;
      if (target) {
        setActive(true);
        setLabel(target.dataset.cursor || '');
      } else {
        const clickable = (e.target as HTMLElement | null)?.closest('a, button, [role="button"]');
        setActive(Boolean(clickable));
        setLabel('');
      }
    };

    const onLeave = () => setVisible(false);

    const tick = () => {
      curX += (mouseX - curX) * 0.18;
      curY += (mouseY - curY) * 0.18;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${curX}px, ${curY}px, 0) translate(-50%, -50%)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] hidden md:block" aria-hidden="true">
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 flex items-center justify-center rounded-full border transition-[width,height,background-color,border-color] duration-200 ${
          label
            ? 'h-16 w-16 border-amber-400/90 bg-amber-400/15 backdrop-blur-xs'
            : active
              ? 'h-11 w-11 border-amber-400/80 bg-amber-400/10'
              : 'h-8 w-8 border-amber-300/40'
        }`}
      >
        {label ? (
          <span className="font-mono-tech text-[9px] font-semibold tracking-wider text-amber-200 uppercase">
            {label}
          </span>
        ) : (
          <>
            <span className="absolute -top-1.5 h-1.5 w-px bg-amber-400/70" />
            <span className="absolute -bottom-1.5 h-1.5 w-px bg-amber-400/70" />
            <span className="absolute -left-1.5 h-px w-1.5 bg-amber-400/70" />
            <span className="absolute -right-1.5 h-px w-1.5 bg-amber-400/70" />
          </>
        )}
      </div>
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-amber-400 transition-transform duration-75 ${
          label ? 'scale-0' : 'scale-100'
        }`}
      />
    </div>
  );
}
