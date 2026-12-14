import React, { useState, useRef, useEffect, useCallback } from 'react';
import { VOLUME_GALLERY_DATA } from '../data/content';
import { VolumeGalleryPage } from '../types';
import { ChevronLeft, ChevronRight, ZoomIn, X, MapPin, Compass, BookOpen, Eye } from 'lucide-react';

interface VolumeGalleryProps {
  onCtaClick?: () => void;
}

export const VolumeGallery: React.FC<VolumeGalleryProps> = ({ onCtaClick }) => {
  // Inicia com "Os Caminhos de Jesus" (vol-3) selecionado por padrão
  const [activeVolumeId, setActiveVolumeId] = useState<'vol-1' | 'vol-2' | 'vol-3' | 'vol-4'>('vol-3');
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [selectedPage, setSelectedPage] = useState<VolumeGalleryPage | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const activeVolume =
    VOLUME_GALLERY_DATA.find((v) => v.id === activeVolumeId) || VOLUME_GALLERY_DATA[2];
  const pages = activeVolume.pages;

  // Reset carousel to index 0 when switching volume tabs
  const handleSelectVolume = (volumeId: 'vol-1' | 'vol-2' | 'vol-3' | 'vol-4') => {
    setActiveVolumeId(volumeId);
    setActiveSlideIndex(0);
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: 'auto' });
    }
  };

  // Update active position indicator on scroll
  const handleTrackScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const cards = Array.from(track.querySelectorAll('[data-gallery-card]')) as HTMLElement[];
    if (cards.length === 0) return;

    const trackLeft = track.scrollLeft;
    let closestIdx = 0;
    let minDist = Infinity;

    cards.forEach((card, idx) => {
      const dist = Math.abs(card.offsetLeft - track.offsetLeft - trackLeft);
      if (dist < minDist) {
        minDist = dist;
        closestIdx = idx;
      }
    });

    setActiveSlideIndex(closestIdx);
  }, []);

  const scrollToSlide = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track) return;
      const clamped = Math.max(0, Math.min(index, pages.length - 1));
      const cards = track.querySelectorAll<HTMLElement>('[data-gallery-card]');
      const targetCard = cards[clamped];
      if (targetCard) {
        track.scrollTo({
          left: targetCard.offsetLeft - track.offsetLeft,
          behavior: 'smooth',
        });
        setActiveSlideIndex(clamped);
      }
    },
    [pages.length]
  );

  // Modal keyboard & scroll lock
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!selectedPage) return;
      if (e.key === 'Escape') {
        setSelectedPage(null);
      } else if (e.key === 'ArrowRight') {
        const idx = pages.findIndex((p) => p.id === selectedPage.id);
        setSelectedPage(pages[(idx + 1) % pages.length]);
      } else if (e.key === 'ArrowLeft') {
        const idx = pages.findIndex((p) => p.id === selectedPage.id);
        setSelectedPage(pages[(idx - 1 + pages.length) % pages.length]);
      }
    },
    [selectedPage, pages]
  );

  useEffect(() => {
    if (selectedPage) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedPage, handleKeyDown]);

  const handleModalPrev = () => {
    if (!selectedPage) return;
    const idx = pages.findIndex((p) => p.id === selectedPage.id);
    setSelectedPage(pages[(idx - 1 + pages.length) % pages.length]);
  };

  const handleModalNext = () => {
    if (!selectedPage) return;
    const idx = pages.findIndex((p) => p.id === selectedPage.id);
    setSelectedPage(pages[(idx + 1) % pages.length]);
  };

  return (
    <section
      id="explore-o-atlas"
      className="relative bg-white px-4 xs:px-5 sm:px-6 py-16 sm:py-24 text-[#173B4D] border-b border-[#EAE5DB] overflow-hidden scroll-mt-6"
    >
      {/* Subtle Graph Paper Texture */}
      <div
        className="absolute inset-0 pointer-events-none text-[#173B4D] opacity-[0.035] z-0"
        aria-hidden="true"
        style={{
          backgroundImage:
            'linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C4932F]">
            EXPLORE O ATLAS POR DENTRO
          </span>

          <h2 className="mt-3 mx-auto max-w-3xl font-heading text-2xl sm:text-3xl lg:text-4xl font-bold leading-snug tracking-tight text-[#173B4D] text-balance break-words">
            Escolha uma história e descubra{' '}
            <span className="font-migra italic text-[#C4932F]">onde tudo aconteceu.</span>
          </h2>

          <p className="mt-3.5 mx-auto max-w-2xl text-[0.95rem] sm:text-base md:text-lg leading-relaxed text-[#5C6E75] text-balance">
            Navegue pelos quatro volumes e amplie os mapas para conhecer os detalhes que você poderá explorar durante seus estudos.
          </p>
        </div>

        {/* 4 Interactive Volume Tabs (2x2 on mobile, horizontal on desktop) */}
        <div
          role="tablist"
          aria-label="Volumes do Atlas Bíblico Visual"
          className="mt-9 sm:mt-11 mx-auto max-w-4xl grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3"
        >
          {VOLUME_GALLERY_DATA.map((vol) => {
            const isActive = vol.id === activeVolumeId;
            return (
              <button
                key={vol.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectVolume(vol.id)}
                className={`flex flex-col items-start justify-center rounded-xl px-3.5 sm:px-4 py-3 text-left transition-all duration-200 border cursor-pointer ${
                  isActive
                    ? 'bg-[#173B4D] text-white border-[#173B4D] shadow-md'
                    : 'bg-[#FAF8F5] text-[#173B4D] border-[#EAE5DB] hover:bg-white hover:border-[#C4932F]/50'
                }`}
              >
                <span
                  className={`text-[11px] font-bold uppercase tracking-wider ${
                    isActive ? 'text-[#E5C158]' : 'text-[#C4932F]'
                  }`}
                >
                  Volume {vol.volumeNumber}
                </span>
                <span className="mt-0.5 font-heading text-xs xs:text-sm sm:text-[0.95rem] font-bold leading-snug">
                  {vol.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Volume Description */}
        <div className="mt-5 mx-auto max-w-2xl text-center">
          <p className="text-sm sm:text-base text-[#5C6E75] leading-relaxed">
            {activeVolume.description}
          </p>
        </div>

        {/* Swipeable Carousel for Selected Volume */}
        <div className="relative mt-8 sm:mt-10">
          {/* Prev Navigation Button */}
          <button
            type="button"
            onClick={() => scrollToSlide(activeSlideIndex - 1)}
            disabled={activeSlideIndex === 0}
            aria-label="Página anterior"
            className="hidden sm:flex absolute -left-3 lg:-left-5 top-1/2 -translate-y-1/2 z-20 h-10 w-10 items-center justify-center rounded-full bg-white text-[#173B4D] border border-[#EAE5DB] shadow-md transition-all hover:scale-105 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5 stroke-[2.5]" />
          </button>

          {/* Next Navigation Button */}
          <button
            type="button"
            onClick={() => scrollToSlide(activeSlideIndex + 1)}
            disabled={activeSlideIndex >= pages.length - 1}
            aria-label="Próxima página"
            className="hidden sm:flex absolute -right-3 lg:-right-5 top-1/2 -translate-y-1/2 z-20 h-10 w-10 items-center justify-center rounded-full bg-white text-[#173B4D] border border-[#EAE5DB] shadow-md transition-all hover:scale-105 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
          >
            <ChevronRight className="h-5 w-5 stroke-[2.5]" />
          </button>

          {/* Horizontal Scroll Track */}
          <div
            ref={trackRef}
            onScroll={handleTrackScroll}
            className="relative flex gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2 px-1"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', WebkitOverflowScrolling: 'touch' }}
          >
            {pages.map((page) => (
              <button
                key={page.id}
                type="button"
                data-gallery-card
                onClick={() => setSelectedPage(page)}
                aria-label={`Ampliar ${page.title}`}
                className="snap-start shrink-0 w-[78%] xs:w-[68%] sm:w-[46%] lg:w-[31%] rounded-2xl bg-[#FAF8F5] border border-[#EAE5DB] p-2.5 sm:p-3 text-left shadow-xs transition-all duration-300 hover:shadow-lg hover:border-[#C4932F]/60 group cursor-pointer focus:outline-hidden focus:ring-2 focus:ring-[#C4932F]"
              >
                <div className="relative aspect-[3/4] w-full rounded-xl bg-white border border-black/5 p-1.5 flex items-center justify-center overflow-hidden">
                  <img
                    src={page.src}
                    alt={page.alt}
                    width={600}
                    height={800}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    draggable={false}
                    onError={(e) => {
                      if (page.fallbackSrc && e.currentTarget.src !== page.fallbackSrc) {
                        e.currentTarget.src = page.fallbackSrc;
                      }
                    }}
                    className="w-full h-full object-contain rounded-lg select-none transition-transform duration-500 group-hover:scale-[1.02]"
                  />

                  <div className="absolute inset-x-2.5 bottom-2.5 bg-[#173B4D]/90 backdrop-blur-xs text-white text-[11px] font-semibold py-1.5 px-2.5 rounded-lg flex items-center justify-center gap-1.5 opacity-95 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200 shadow-md">
                    <ZoomIn className="h-3.5 w-3.5 text-[#E5C158]" />
                    <span>Ampliar e ver contexto</span>
                  </div>
                </div>

                <p className="mt-2.5 px-1 font-heading text-xs sm:text-sm font-bold text-[#173B4D] line-clamp-2 leading-snug">
                  {page.title}
                </p>
              </button>
            ))}
          </div>

          {/* Mobile Arrows + Position Indicators */}
          <div className="mt-5 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => scrollToSlide(activeSlideIndex - 1)}
              disabled={activeSlideIndex === 0}
              aria-label="Página anterior"
              className="sm:hidden flex h-8 w-8 items-center justify-center rounded-full bg-[#FAF8F5] text-[#173B4D] border border-[#EAE5DB] disabled:opacity-35 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-1.5" role="group" aria-label="Indicadores de posição">
              {pages.map((page, idx) => (
                <button
                  key={page.id}
                  type="button"
                  onClick={() => scrollToSlide(idx)}
                  aria-label={`Ir para página ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                    idx === activeSlideIndex
                      ? 'w-6 bg-[#173B4D]'
                      : 'w-2 bg-[#D8D2C6] hover:bg-[#C4932F]'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollToSlide(activeSlideIndex + 1)}
              disabled={activeSlideIndex >= pages.length - 1}
              aria-label="Próxima página"
              className="sm:hidden flex h-8 w-8 items-center justify-center rounded-full bg-[#FAF8F5] text-[#173B4D] border border-[#EAE5DB] disabled:opacity-35 cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Section CTA */}
        {onCtaClick && (
          <div className="mt-10 sm:mt-12 flex justify-center">
            <button
              type="button"
              onClick={onCtaClick}
              className="inline-flex w-full sm:w-auto items-center justify-center rounded-xl bg-[#173B4D] px-8 sm:px-12 py-4 text-center text-sm font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#173B4D]/90 shadow-md cursor-pointer"
            >
              QUERO ACESSAR OS 4 VOLUMES
            </button>
          </div>
        )}
      </div>

      {/* Modal Lightbox with Enlarged Map (no cropping) & Contextual Explanation */}
      {selectedPage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-6 bg-black/85 backdrop-blur-md overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-modal-title"
          onClick={() => setSelectedPage(null)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[92vh] flex flex-col rounded-3xl bg-[#0F2833] border-2 border-white/20 shadow-2xl overflow-hidden my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Bar */}
            <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-white/15 bg-[#173A45]">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E5C158]/20 border border-[#E5C158]/30 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#FDE68A]">
                  <Eye className="h-3.5 w-3.5 text-[#E5C158]" />
                  <span>Vol. {activeVolume.volumeNumber} • {activeVolume.title}</span>
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleModalPrev}
                  aria-label="Página anterior"
                  className="h-8 w-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors border border-white/15 cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleModalNext}
                  aria-label="Próxima página"
                  className="h-8 w-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors border border-white/15 cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedPage(null)}
                  aria-label="Fechar ampliação"
                  className="h-8 w-8 rounded-full bg-white/15 hover:bg-rose-500 text-white flex items-center justify-center transition-all ml-1 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Modal Body */}
            <div className="overflow-y-auto p-4 sm:p-6 space-y-5">
              <div className="relative w-full rounded-2xl bg-white p-2.5 sm:p-4 shadow-xl flex items-center justify-center border border-white/20">
                <img
                  src={selectedPage.src}
                  alt={selectedPage.alt}
                  width={900}
                  height={1200}
                  loading="eager"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  draggable={false}
                  onError={(e) => {
                    if (selectedPage.fallbackSrc && e.currentTarget.src !== selectedPage.fallbackSrc) {
                      e.currentTarget.src = selectedPage.fallbackSrc;
                    }
                  }}
                  className="w-full max-h-[52vh] sm:max-h-[58vh] object-contain rounded-xl select-none"
                />
              </div>

              <div className="rounded-2xl bg-white/10 border border-white/15 p-4 sm:p-6 text-left backdrop-blur-xs space-y-4">
                <h3
                  id="gallery-modal-title"
                  className="font-heading text-lg sm:text-xl md:text-2xl font-bold tracking-tight text-white leading-snug"
                >
                  {selectedPage.title}
                </h3>

                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E5C158]">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>O que você encontra nesta página</span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#D1E0E5]">
                    {selectedPage.contentSummary}
                  </p>
                </div>

                <div className="space-y-1 border-t border-white/10 pt-3">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E5C158]">
                    <Compass className="h-3.5 w-3.5" />
                    <span>Contexto bíblico</span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#D1E0E5]">
                    {selectedPage.biblicalContext}
                  </p>
                </div>

                <div className="space-y-1 border-t border-white/10 pt-3">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E5C158]">
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>Como consultar</span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#D1E0E5]">
                    {selectedPage.howToUse}
                  </p>
                </div>
              </div>

              {onCtaClick && (
                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
                  <span className="text-xs text-[#D1E0E5]/80 text-center sm:text-left">
                    Página integrante da coleção completa com +300 páginas visuais.
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedPage(null);
                      onCtaClick();
                    }}
                    className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl bg-[#16A34A] hover:bg-[#15803D] px-6 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-white transition-all shadow-lg cursor-pointer whitespace-nowrap"
                  >
                    QUERO ACESSAR OS 4 VOLUMES
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
