import React from 'react';
import { COMPLEMENTARY_GUIDES } from '../data/content';
import { Sparkles, ArrowRight } from 'lucide-react';

interface ComplementaryGuidesProps {
  onCtaClick?: () => void;
}

export const ComplementaryGuides: React.FC<ComplementaryGuidesProps> = ({ onCtaClick }) => {
  return (
    <section
      id="materiais-complementares"
      className="bg-[#173A45] px-4 xs:px-5 py-14 sm:py-20 text-white scroll-mt-6"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E5C158]">
            CONTEÚDO EXTRA INCLUÍDO
          </span>

          <h2 className="mt-3 mx-auto max-w-3xl font-heading text-2xl font-bold leading-snug tracking-tight sm:text-3xl lg:text-4xl text-white text-balance break-words">
            E você ainda recebe{' '}
            <span className="font-migra italic text-[#E5C158]">4 guias visuais</span>{' '}
            para aprofundar seus estudos.
          </h2>

          <p className="mx-auto mt-3.5 max-w-2xl text-[0.95rem] sm:text-base md:text-lg text-[#D1E0E5] leading-relaxed text-balance">
            Conheça melhor os personagens, períodos históricos e acontecimentos que ajudam a compreender cada passagem.
          </p>
        </div>

        {/* Compact Grid: 2 columns on mobile, 4 columns on desktop */}
        <div className="mt-10 sm:mt-12 grid grid-cols-2 lg:grid-cols-4 gap-3 xs:gap-4 sm:gap-5">
          {COMPLEMENTARY_GUIDES.map((guide, index) => (
            <div
              key={guide.id}
              id={`complementary-${guide.id}`}
              className="overflow-hidden rounded-2xl bg-white border border-[#EAE5DB] shadow-lg flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-[#D8AC4F]/50 text-[#173B4D]"
            >
              {/* Image Container (1586x992 aspect ratio) + "Incluso" badge */}
              <div className="relative w-full aspect-[1586/992] overflow-hidden border-b border-[#EAE5DB] bg-[#FAF8F5]">
                <img
                  src={guide.imageSrc}
                  alt={guide.title}
                  width={1586}
                  height={992}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  draggable={false}
                  onError={(e) => {
                    if (guide.fallbackSrc && e.currentTarget.src !== guide.fallbackSrc) {
                      e.currentTarget.src = guide.fallbackSrc;
                    }
                  }}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                />
                <span className="absolute top-2 right-2 sm:top-2.5 sm:right-2.5 inline-flex items-center rounded-full bg-emerald-600 px-2.5 py-0.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-white shadow-sm">
                  Incluso
                </span>
              </div>

              <div className="p-3 sm:p-4 lg:p-5 flex-1 flex flex-col justify-between bg-white text-left">
                <div>
                  <h3 className="font-heading text-xs xs:text-sm sm:text-base font-bold tracking-tight text-[#173B4D] leading-snug">
                    {guide.title}
                  </h3>
                  <p className="mt-1.5 text-[11px] xs:text-xs sm:text-sm leading-relaxed text-[#5C6E75]">
                    {guide.description}
                  </p>
                </div>

                <div className="mt-3 pt-2.5 border-t border-[#EAE5DB] flex items-center justify-between gap-2">
                  <span className="text-rose-600 font-semibold text-xs sm:text-sm line-through">
                    Valor: {guide.originalPrice || (index % 2 === 0 ? '$4' : '$6')}
                  </span>
                  <span className="font-bold text-emerald-700 text-[10px] sm:text-xs uppercase tracking-wider">
                    Incluso
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Compact Quiz Banner below cards */}
        <div className="mt-7 sm:mt-9 mx-auto max-w-4xl">
          <div className="flex items-center justify-center gap-2.5 rounded-xl bg-white/10 border border-white/20 px-4 sm:px-6 py-3.5 shadow-md text-white backdrop-blur-xs text-center">
            <Sparkles className="h-4 w-4 text-[#E5C158] shrink-0 hidden xs:inline-block" />
            <p className="text-xs sm:text-sm md:text-base font-medium leading-snug">
              <span className="font-bold text-[#FDE68A]">+ QUIZ BÍBLICO VISUAL</span> — Teste seus conhecimentos e revise aquilo que aprendeu durante seus estudos.
            </p>
          </div>
        </div>

        {/* Section CTA */}
        {onCtaClick && (
          <div className="mt-8 sm:mt-10 flex justify-center">
            <button
              type="button"
              onClick={onCtaClick}
              className="group inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl bg-white px-8 sm:px-10 py-4 text-center text-xs sm:text-sm font-bold uppercase tracking-[0.1em] text-[#173B4D] transition-colors hover:bg-white/95 shadow-md cursor-pointer"
            >
              <span>QUERO GARANTIR O ATLAS + BÔNUS</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
