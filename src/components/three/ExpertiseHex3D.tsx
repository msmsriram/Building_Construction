import type { ExpertiseItem } from '../../data/brochureData';

interface ExpertiseHex3DProps {
  items: ExpertiseItem[];
  activeId: string;
  onSelect: (id: string) => void;
}

export function ExpertiseHex3D({ items, activeId, onSelect }: ExpertiseHex3DProps) {
  return (
    <div className="expertise-grid">
      {items.map(item => (
        <button
          key={item.id}
          type="button"
          aria-pressed={item.id === activeId}
          onClick={() => onSelect(item.id)}
          onPointerEnter={event => {
            if (event.pointerType === 'mouse') onSelect(item.id);
          }}
        >
          <span className="font-mono-tech">{item.code}</span>
          {item.title}
        </button>
      ))}
    </div>
  );
}
