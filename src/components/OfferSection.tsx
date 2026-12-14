import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  ArrowRight,
  Lock,
  MonitorSmartphone,
  ShieldCheck,
} from 'lucide-react';

interface OfferSectionProps {
  onCtaClick?: () => void;
}

const INCLUDED_ITEMS = [
  '4 volumes completos do Atlas Bíblico Visual',
  'Mais de 300 páginas visuais organizadas por temas',
  '4 guias visuais complementares',
  'Quiz Bíblico Visual',
  'Acesso pelo navegador com experiência de aplicativo',
  'Downloads em PDF para consultar offline e imprimir',
  'Acesso imediato após a confirmação do pagamento',
  'Acesso vitalício sem mensalidades',
];

export const OfferSection: React.FC<OfferSectionProps> = ({ onCtaClick }) => {
  const BASE_CHECKOUT_URL = 'https://pay.hotmart.com/R108431623F?checkoutMode=10';
  const [checkoutUrl, setCheckoutUrl] = useState(BASE_CHECKOUT_URL);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.search) {
      try {
        const url = new URL(BASE_CHECKOUT_URL);
        const searchParams = new URLSearchParams(window.location.search);
        searchParams.forEach((value, key) => {
          url.searchParams.set(key, value);
        });
        setCheckoutUrl(url.toString());
      } catch {
        // Fallback to BASE_CHECKOUT_URL
      }
    }
  }, []);

  return (
    <section
      id="oferta"
      className="relative px-4 xs:px-5 sm:px-6 pt-16 sm:pt-20 pb-8 sm:pb-10 bg-white text-[#173B4D] scroll-mt-6 border-t border-[#EAE5DB] overflow-hidden"
    >
      {/* Quadriculado sutil de fundo */}
      <div
        className="absolute inset-0 pointer-events-none text-[#173B4D] opacity-[0.04] z-0"
        aria-hidden="true"
        style={{
          backgroundImage:
            'linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        {/* Identificação superior + Headline + Subheadline */}
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C4932F]">
          COLEÇÃO DIGITAL COMPLETA
        </span>

        <h2 className="mt-3 mx-auto max-w-3xl font-heading text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#173B4D] text-balance break-words">
          Tenha seu Atlas Bíblico{' '}
          <span className="font-migra italic text-[#C4932F]">sempre</span> ao alcance das mãos.
        </h2>

        <p className="mt-3.5 mx-auto max-w-2xl text-[0.95rem] sm:text-base text-[#5C6E75] leading-relaxed text-balance">
          Tudo o que você precisa para visualizar os lugares, acompanhar as jornadas e compreender melhor o contexto das histórias bíblicas.
        </p>

        {/* Card Principal de Oferta */}
        <div className="relative mt-10 sm:mt-12 mx-auto max-w-2xl rounded-3xl bg-white border-2 border-[#EAE5DB] p-5 xs:p-6 sm:p-8 md:p-10 shadow-xl transition-all duration-300 hover:border-[#D8AC4F]/50">
          {/* Badge flutuante no topo do card */}
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#173B4D] px-4 sm:px-5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#FDE68A] shadow-md border border-[#D8AC4F]/40 whitespace-nowrap">
              <Sparkles className="h-3.5 w-3.5 text-[#E5C158]" />
              <span>Acesso Completo + 4 Guias + Quiz</span>
            </span>
          </div>

          {/* Mockup do Produto */}
          <div className="mt-4 mb-6 sm:my-7 w-full flex justify-center">
            <img
              src="/images/offer-bundle.webp"
              alt="Coleção Atlas Bíblico Visual Completo"
              width={1200}
              height={800}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              draggable={false}
              onError={(e) => {
                if (e.currentTarget.src !== 'https://i.imgur.com/punOLdB.png') {
                  e.currentTarget.src = 'https://i.imgur.com/punOLdB.png';
                }
              }}
              className="w-full max-w-lg h-auto object-contain select-none filter drop-shadow-xl transition-transform duration-500 hover:scale-[1.02]"
            />
          </div>

          {/* Lista dos 8 itens inclusos */}
          <div className="my-6 rounded-2xl bg-[#FAF8F5] border border-[#EAE5DB] p-5 sm:p-6 shadow-xs text-left">
            <h3 className="mb-4 font-heading text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-[#C4932F]">
              O QUE ESTÁ INCLUÍDO NO SEU ACESSO:
            </h3>

            <div className="space-y-3">
              {INCLUDED_ITEMS.map((text) => (
                <div key={text} className="flex items-center gap-2.5 sm:gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#173B4D] text-[#E5C158] flex items-center justify-center font-extrabold text-xs shrink-0 select-none shadow-2xs">
                    ✓
                  </div>
                  <span className="text-[#173B4D] font-medium text-xs sm:text-sm leading-snug">
                    {text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Bloco de Preço em Dólar com Ancoragem */}
          <div className="mt-6 sm:mt-8 mb-6 flex flex-col items-center justify-center text-center">
            <div className="flex items-center justify-center gap-2 text-sm sm:text-base">
              <span className="text-[#5C6E75] font-medium">De</span>
              <span className="font-semibold text-rose-500 line-through">$20</span>
              <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-[#C4932F]">
                por apenas
              </span>
            </div>

            <div className="mt-2 flex items-baseline justify-center gap-1 sm:gap-1.5 whitespace-nowrap">
              <span className="text-3xl sm:text-4xl lg:text-5xl font-bold accent-serif text-[#C4932F] self-end mb-2 sm:mb-4">
                $
              </span>
              <span className="text-7xl sm:text-8xl lg:text-9xl font-black tracking-tight leading-none text-[#173B4D]">
                9
              </span>
              <span className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#173B4D] self-end mb-2 sm:mb-4">
                ,90
              </span>
            </div>

            <p className="mt-3 text-xs sm:text-sm font-semibold text-[#5C6E75] tracking-wide">
              Pagamento único. Sem mensalidades.
            </p>
          </div>

          {/* Botão Principal com animação de pulso lento (~3s) */}
          <div className="mt-6 flex flex-col items-center">
            {onCtaClick ? (
              <button
                type="button"
                onClick={onCtaClick}
                className="animate-pulse-soft group relative inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#16A34A] px-6 sm:px-12 py-4 sm:py-5 text-base sm:text-lg font-bold uppercase tracking-[0.08em] text-white transition-all duration-300 hover:bg-[#15803D] cursor-pointer border border-emerald-400/40"
              >
                <span>QUERO ACESSAR MEU ATLAS AGORA</span>
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </button>
            ) : (
              <a
                href={checkoutUrl}
                className="animate-pulse-soft group relative inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#16A34A] px-6 sm:px-12 py-4 sm:py-5 text-base sm:text-lg font-bold uppercase tracking-[0.08em] text-white transition-all duration-300 hover:bg-[#15803D] cursor-pointer border border-emerald-400/40"
              >
                <span>QUERO ACESSAR MEU ATLAS AGORA</span>
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </a>
            )}

            {/* Informações abaixo do botão */}
            <div className="mt-6 space-y-2 text-center">
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs font-semibold text-[#173B4D]">
                <span className="inline-flex items-center gap-1.5">
                  <Lock className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                  <span>Compra segura</span>
                </span>
                <span aria-hidden="true" className="text-[#C4932F]">•</span>
                <span className="inline-flex items-center gap-1.5">
                  <MonitorSmartphone className="h-3.5 w-3.5 text-[#173B4D] shrink-0" />
                  <span>Acesso imediato</span>
                </span>
                <span aria-hidden="true" className="text-[#C4932F]">•</span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#C4932F] shrink-0" />
                  <span>Garantia de 7 dias</span>
                </span>
              </div>

              <p className="text-xs text-[#5C6E75] leading-relaxed">
                Após a confirmação do pagamento, você receberá as instruções de acesso no seu e-mail.
              </p>
              <p className="text-[11px] sm:text-xs font-medium text-[#5C6E75]/90">
                Produto 100% digital. Nenhum material físico será enviado.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
