import { type CSSProperties, type ReactNode, useRef } from 'react';

interface TiltSpotlightCardProps {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
  maxTilt?: number;
  onClick?: () => void;
  cursorLabel?: string;
}

export function TiltSpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(245, 158, 11, 0.2)',
  maxTilt = 7,
  onClick,
  cursorLabel,
}: TiltSpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * maxTilt * 2;
    const ry = (px - 0.5) * maxTilt * 2;
    el.style.setProperty('--mx', `${px * 100}%`);
    el.style.setProperty('--my', `${py * 100}%`);
    el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateZ(4px)`;
  };

  const handleLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onClick={onClick}
      data-cursor={cursorLabel}
      style={{ '--spotlight-color': spotlightColor } as CSSProperties}
      className={`spotlight-card ${className}`}
    >
      {children}
    </div>
  );
}
