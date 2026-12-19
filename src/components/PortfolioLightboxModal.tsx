import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, SlidersHorizontal, X } from 'lucide-react';
import {
  CuratedHighlightItem,
  QuoteServiceType,
  StudioModalId,
  buildContextWhatsAppUrl,
  mapHighlightToQuoteStyle,
} from '../utils/brandLogic';
import { ResilientImage } from './ResilientImage';
import { WhatsAppGlyph } from './BrandGlyphs';

interface PortfolioLightboxModalProps {
  items: CuratedHighlightItem[];
  activeIndex: number;
  onSelectIndex: (index: number) => void;
  onClose: () => void;
  onOpenGuide: (id: StudioModalId) => void;
  onOpenQuoteWithItem: (service: QuoteServiceType, styleLabel?: string) => void;
}

export function PortfolioLightboxModal({
  items,
  activeIndex,
  onSelectIndex,
  onClose,
  onOpenGuide,
  onOpenQuoteWithItem,
}: PortfolioLightboxModalProps) {
  const item = items[activeIndex] ?? items[0];
  const stateRef = useRef({ activeIndex, length: items.length, onClose, onSelectIndex });
  stateRef.current = { activeIndex, length: items.length, onClose, onSelectIndex };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const current = stateRef.current;
      if (e.key === 'Escape') current.onClose();
      if (current.length <= 1) return;
      if (e.key === 'ArrowRight') {
        current.onSelectIndex((current.activeIndex + 1) % current.length);
      }
      if (e.key === 'ArrowLeft') {
        current.onSelectIndex((current.activeIndex - 1 + current.length) % current.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  if (!item) return null;

  const inferQuoteService = (): QuoteServiceType => {
    if (item.guideModalTarget === 'coberturas') return 'cobertura';
    if (item.categoryTag.toLowerCase().includes('fechamento')) return 'fechamento';
    return 'tattoo';
  };

  return (
    <motion.div
      data-testid="portfolio-lightbox-modal"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center atelier-scrim p-3 sm:p-5"
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="lightbox-item-title"
        initial={{ opacity: 0, transform: 'translateY(10px) scale(0.96)' }}
        animate={{ opacity: 1, transform: 'translateY(0px) scale(1)' }}
        exit={{ opacity: 0, transform: 'translateY(8px) scale(0.96)' }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[420px] atelier-sheet rounded-[20px] overflow-hidden flex flex-col max-h-[92vh]"
      >
        <div className="px-4 py-3 border-b border-white/[0.08] flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-[12px] text-[#C6BDB5] min-w-0">
            <span className="font-semibold text-[#F2C18D] tabular-nums-metric shrink-0">
              {activeIndex + 1}/{items.length}
            </span>
            <span className="text-white/25">·</span>
            <span className="truncate">{item.categoryTag}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar ampliação"
            className="w-8 h-8 rounded-full bg-white/[0.06] text-[#C6BDB5] hover:text-white flex items-center justify-center tactile-press"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="relative bg-[#090808] flex items-center justify-center overflow-hidden">
          <div className="w-full aspect-[3/4] max-h-[54vh] relative overflow-hidden">
            <ResilientImage
              src={item.imageSrc}
              alt={item.title}
              style={{ objectPosition: item.imageObjectPosition ?? '50% 38%' }}
              className="w-full h-full object-cover"
            />
          </div>

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => onSelectIndex((activeIndex - 1 + items.length) % items.length)}
                aria-label="Trabalho anterior"
                className="absolute left-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/68 border border-white/15 text-white flex items-center justify-center tactile-press"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => onSelectIndex((activeIndex + 1) % items.length)}
                aria-label="Próximo trabalho"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/68 border border-white/15 text-white flex items-center justify-center tactile-press"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        <div className="p-4 space-y-3">
          <div>
            <h2 id="lightbox-item-title" className="text-[16px] font-bold text-[#F6F2EC] leading-snug">
              {item.title}
            </h2>
            <p className="text-[12.5px] text-[#C6BDB5] mt-0.5 leading-relaxed">{item.subtitle}</p>
          </div>

          <div className="space-y-2">
            <a
              href={buildContextWhatsAppUrl(item)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full rounded-[12px] py-3 px-4 font-semibold text-[13.5px] text-white bg-[#128C7E] hover:bg-[#0F776B] flex items-center justify-center gap-2 tactile-press"
            >
              <WhatsAppGlyph className="w-4 h-4 shrink-0" />
              <span>Orçar esse estilo no WhatsApp</span>
            </a>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  const nextService = inferQuoteService();
                  const mappedStyle = mapHighlightToQuoteStyle(item);
                  onClose();
                  onOpenQuoteWithItem(nextService, mappedStyle);
                }}
                className="rounded-[11px] py-2.5 px-3 bg-[#1E1B1A] border border-white/10 text-[12px] font-medium text-[#F6F2EC] flex items-center justify-center gap-1.5 tactile-press"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#E0A88C]" />
                <span>Informar medidas</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  const targetGuide = item.guideModalTarget;
                  onClose();
                  onOpenGuide(targetGuide);
                }}
                className="rounded-[11px] py-2.5 px-3 bg-[#1E1B1A] border border-white/10 text-[12px] font-medium text-[#C6BDB5] hover:text-white flex items-center justify-center gap-1.5 tactile-press"
              >
                <span>Ver guia do estilo</span>
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
