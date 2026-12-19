import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { REELS_SHOWCASE, ReelVideoItem, buildWhatsAppUrl } from '../utils/brandLogic';
import { WhatsAppGlyph } from './BrandGlyphs';

interface CinemaReelModalProps {
  reel: ReelVideoItem;
  onSelectReel: (reel: ReelVideoItem) => void;
  onClose: () => void;
}

export function CinemaReelModal({
  reel,
  onSelectReel,
  onClose,
}: CinemaReelModalProps) {
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const currentIndex = REELS_SHOWCASE.findIndex((r) => r.id === reel.id);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseRef.current();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('keydown', handleKey);
    };
  }, []);

  const handleStep = (delta: number) => {
    const idx = currentIndex >= 0 ? currentIndex : 0;
    const nextIdx = (idx + delta + REELS_SHOWCASE.length) % REELS_SHOWCASE.length;
    onSelectReel(REELS_SHOWCASE[nextIdx]);
  };

  return (
    <motion.div
      data-testid="reel-video-modal"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center atelier-scrim p-3 sm:p-4"
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="reel-modal-title"
        initial={{ opacity: 0, transform: 'translateY(10px) scale(0.96)' }}
        animate={{ opacity: 1, transform: 'translateY(0px) scale(1)' }}
        exit={{ opacity: 0, transform: 'translateY(8px) scale(0.96)' }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[400px] atelier-sheet rounded-[20px] overflow-hidden flex flex-col max-h-[92vh]"
      >
        <div className="px-4 py-3 flex items-center justify-between gap-2 border-b border-white/[0.08]">
          <div className="min-w-0">
            <p className="text-[11.5px] font-medium text-[#E0A88C]">{reel.category}</p>
            <h2 id="reel-modal-title" className="text-[14.5px] font-bold text-[#F6F2EC] truncate">
              {reel.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar vídeo"
            className="w-8 h-8 rounded-full bg-white/[0.08] text-[#C6BDB5] hover:text-white flex items-center justify-center shrink-0 tactile-press"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="relative bg-black flex items-center justify-center">
          <video
            key={reel.videoSrc}
            src={reel.videoSrc}
            poster={reel.thumbnailSrc}
            controls
            autoPlay
            playsInline
            preload="metadata"
            className="w-full max-h-[55vh] bg-black object-contain"
          />
        </div>

        <div className="p-4 space-y-3">
          <p className="text-[12.5px] text-[#C6BDB5] leading-relaxed">{reel.captionSummary}</p>

          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => handleStep(-1)}
              className="px-3 py-2 rounded-[10px] bg-[#1E1B1A] border border-white/10 text-[12px] font-medium text-[#C6BDB5] hover:text-white flex items-center gap-1 tactile-press"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Anterior</span>
            </button>
            <span className="text-[12px] text-[#968C83] tabular-nums-metric">
              {(currentIndex >= 0 ? currentIndex : 0) + 1} / {REELS_SHOWCASE.length}
            </span>
            <button
              type="button"
              onClick={() => handleStep(1)}
              className="px-3 py-2 rounded-[10px] bg-[#1E1B1A] border border-white/10 text-[12px] font-medium text-[#C6BDB5] hover:text-white flex items-center gap-1 tactile-press"
            >
              <span>Próximo</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <a
            href={buildWhatsAppUrl(reel.whatsappPrompt)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full rounded-[12px] py-3 px-4 bg-[#128C7E] hover:bg-[#0F776B] text-white font-semibold text-[13.5px] flex items-center justify-center gap-2 tactile-press"
          >
            <WhatsAppGlyph className="w-4 h-4 shrink-0" />
            <span>Orçar estilo desse vídeo</span>
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}
