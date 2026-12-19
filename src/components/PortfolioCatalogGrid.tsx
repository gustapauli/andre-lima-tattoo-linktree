import { useEffect, useState } from 'react';
import { CuratedHighlightItem } from '../utils/brandLogic';
import { ResilientImage } from './ResilientImage';

interface PortfolioCatalogGridProps {
  items: CuratedHighlightItem[];
  activeFilterLabel: string;
  onSelectIndex: (index: number) => void;
}

const DESKTOP_INITIAL_COUNT = 16;
const LOAD_STEP = 16;

export function PortfolioCatalogGrid({
  items,
  activeFilterLabel,
  onSelectIndex,
}: PortfolioCatalogGridProps) {
  const [visibleCount, setVisibleCount] = useState<number>(DESKTOP_INITIAL_COUNT);

  // Reset pagination when filter changes so switching styles stays snappy
  useEffect(() => {
    setVisibleCount(DESKTOP_INITIAL_COUNT);
  }, [activeFilterLabel]);

  const shownItems = items.slice(0, visibleCount);
  const remaining = Math.max(0, items.length - shownItems.length);

  return (
    <div
      className="hidden lg:block mt-6"
      data-testid="portfolio-catalog-section"
    >
      <div className="flex items-baseline justify-between gap-3 mb-3.5">
        <div>
          <h3 className="font-display text-[17px] font-bold text-[#F6F2EC]">
            Catálogo de Trabalhos
          </h3>
          <p className="text-[12px] text-[#968C83] mt-0.5 tabular-nums-metric">
            Exibindo {shownItems.length} de {items.length} tatuagens em {activeFilterLabel}
          </p>
        </div>
        <span className="text-[11.5px] text-[#A99F96]">
          Clique em qualquer obra para ampliar e orçar
        </span>
      </div>

      <div className="space-y-4">
        <div
          data-testid="portfolio-catalog-grid"
          className="grid grid-cols-3 xl:grid-cols-4 gap-3.5"
        >
          {shownItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              data-testid={`catalog-card-${item.id}`}
              onClick={() => onSelectIndex(idx)}
              className="group atelier-card hover-tile tactile-press rounded-[13px] overflow-hidden text-left flex flex-col"
            >
              <div className="relative w-full aspect-[3/4] overflow-hidden bg-[#121010]">
                <ResilientImage
                  src={item.imageSrc}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: item.imageObjectPosition ?? '50% 36%' }}
                  className="w-full h-full object-cover hover-zoom-img"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-14 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  style={{
                    background:
                      'linear-gradient(180deg, transparent 0%, rgba(17,16,16,0.72) 100%)',
                  }}
                />
              </div>
              <div className="px-2.5 py-2">
                <p className="text-[12px] font-semibold text-[#F6F2EC] leading-tight truncate">
                  {item.shortTitle}
                </p>
                <p className="text-[10.5px] text-[#968C83] leading-tight mt-0.5 truncate">
                  {item.categoryTag}
                </p>
              </div>
            </button>
          ))}
        </div>

        {remaining > 0 && (
          <div className="flex justify-center">
            <button
              type="button"
              data-testid="catalog-load-more"
              onClick={() => setVisibleCount((prev) => prev + LOAD_STEP)}
              className="rounded-full px-5 py-2.5 atelier-card hover-tile tactile-press text-[12.5px] font-semibold text-[#F2C18D] hover:border-[#EA6A20]/45 tabular-nums-metric"
            >
              Mostrar mais ({remaining} restantes)
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
