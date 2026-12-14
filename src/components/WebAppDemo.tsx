import React, { useState, useEffect } from 'react';
import { Globe, Smartphone, Download, Layers, Compass, ZoomIn, X, ArrowRight } from 'lucide-react';

interface WebAppDemoProps {
  onCtaClick?: () => void;
}

const APP_GIF_URL = 'https://i.imgur.com/1n92OsZ.gif';

const WEB_APP_FEATURES = [
  {
    icon: Globe,
    text: 'Acesse diretamente pelo navegador.',
  },
  {
    icon: Smartphone,
    text: 'Adicione à tela inicial do celular, como um aplicativo.',
  },
  {
    icon: Download,
    text: 'Baixe seus materiais para consultar offline.',
  },
  {
    icon: Layers,
    text: 'Encontre todas as suas compras em um só lugar.',
  },
  {
    icon: Compass,
    text: 'Explore novos materiais complementares.',
  },
];

export const WebAppDemo: React.FC<WebAppDemoProps> = ({ onCtaClick }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsModalOpen(false);
      }
    };

    if (isModalOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isModalOpen]);

  return (
    <section
      id="veja-como-funciona"
      className="bg-[#173A45] px-4 xs:px-5 sm:px-6 py-16 sm:py-24 text-white overflow-hidden scroll-mt-6"
    >
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E5C158]">
            VEJA COMO FUNCIONA
          </span>

          <h2 className="mt-3 mx-auto max-w-3xl font-heading text-2xl sm:text-3xl lg:text-4xl font-bold leading-snug tracking-tight text-white text-balance break-words">
            Toda a sua coleção bíblica organizada{' '}
            <span className="font-migra italic text-[#E5C158]">em um só lugar</span>.
          </h2>

          <p className="mt-3.5 mx-auto max-w-2xl text-[0.95rem] sm:text-base md:text-lg leading-relaxed text-[#D1E0E5] text-balance">
            Acesse sua biblioteca digital pelo celular, consulte os materiais adquiridos, baixe seus PDFs e descubra novos conteúdos para aprofundar seus estudos.
          </p>
        </div>

        {/* Main Content: Smartphone GIF + 4 Compact Benefits + CTA */}
        <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Smartphone Frame adapted strictly to 352x764 ratio */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full max-w-[250px] xs:max-w-[270px] sm:max-w-[290px]">
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                aria-label="Ampliar demonstração do Web App no celular"
                className="group relative block w-full rounded-[2.25rem] bg-[#0B1F27] p-2.5 sm:p-3 border-2 border-[#E5C158]/35 shadow-2xl transition-transform duration-300 hover:scale-[1.015] cursor-pointer focus:outline-hidden focus:ring-2 focus:ring-[#E5C158]"
              >
                {/* Discrete top speaker notch */}
                <div
                  className="mx-auto mb-2 h-1.5 w-14 rounded-full bg-white/15"
                  aria-hidden="true"
                />

                {/* Screen container preserving exact 352/764 vertical aspect ratio */}
                <div className="relative w-full aspect-[352/764] rounded-[1.5rem] overflow-hidden bg-[#0F2833]">
                  <img
                    src={APP_GIF_URL}
                    alt="Demonstração em vídeo da plataforma do Atlas Bíblico Visual no celular"
                    width={352}
                    height={764}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    draggable={false}
                    className="w-full h-full object-contain select-none"
                  />
                </div>
              </button>

              {/* Discrete enlarge trigger below frame */}
              <div className="mt-3 flex justify-center">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D1E0E5]/85 hover:text-[#E5C158] transition-colors cursor-pointer py-1 px-2"
                >
                  <ZoomIn className="h-3.5 w-3.5 text-[#E5C158]" />
                  <span>Ampliar demonstração</span>
                </button>
              </div>
            </div>
          </div>

          {/* 5 Compact Benefits + CTA */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
              {WEB_APP_FEATURES.map(({ icon: Icon, text }, index) => (
                <div
                  key={text}
                  className={`flex items-center gap-3.5 rounded-2xl bg-white/10 border border-white/15 p-4 sm:p-5 text-left backdrop-blur-xs transition-colors hover:bg-white/[0.14] ${
                    index === WEB_APP_FEATURES.length - 1 ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E5C158]/20 text-[#FDE68A] border border-[#E5C158]/30">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-sm sm:text-base font-semibold text-white leading-snug">
                    {text}
                  </span>
                </div>
              ))}
            </div>

            {onCtaClick && (
              <div className="mt-7 sm:mt-8 flex justify-center lg:justify-start">
                <button
                  type="button"
                  onClick={onCtaClick}
                  className="group inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl bg-white px-8 sm:px-10 py-4 text-center text-sm font-bold uppercase tracking-[0.1em] text-[#173B4D] transition-all hover:bg-white/95 shadow-lg cursor-pointer"
                >
                  <span>QUERO ESTUDAR COM O ATLAS</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modal to Enlarge GIF without cropping */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Visualização ampliada do Web App"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="relative flex flex-col items-center max-w-sm w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              aria-label="Fechar ampliação"
              className="self-end mb-2.5 h-9 w-9 rounded-full bg-white/15 hover:bg-rose-500 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="w-full max-w-[330px] rounded-[2.25rem] bg-[#0B1F27] p-3 border-2 border-[#E5C158]/40 shadow-2xl">
              <div className="w-full aspect-[352/764] max-h-[80vh] rounded-[1.5rem] overflow-hidden bg-[#0F2833] flex items-center justify-center">
                <img
                  src={APP_GIF_URL}
                  alt="Demonstração ampliada da plataforma do Atlas Bíblico Visual"
                  width={352}
                  height={764}
                  referrerPolicy="no-referrer"
                  draggable={false}
                  className="w-full h-full object-contain select-none"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
