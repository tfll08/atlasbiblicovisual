import React from 'react';
import { MapPin, Compass, Clock, BookOpenCheck, Smartphone, ArrowRight } from 'lucide-react';

interface BenefitsSectionProps {
  onCtaClick?: () => void;
}

const BENEFITS = [
  {
    icon: MapPin,
    title: 'Localize os lugares',
    description: 'Visualize cidades, regiões, rios e montanhas enquanto lê cada passagem.',
  },
  {
    icon: Compass,
    title: 'Conecte os acontecimentos',
    description: 'Entenda a distância, a direção e a ordem histórica entre os relatos.',
  },
  {
    icon: Clock,
    title: 'Estude no seu próprio ritmo',
    description: 'Consulte os temas quando precisar, sem precisar seguir uma ordem rígida.',
  },
  {
    icon: BookOpenCheck,
    title: 'Prepare aulas e mensagens',
    description: 'Tenha um apoio visual prático para estudar, ensinar e compartilhar a Palavra.',
  },
  {
    icon: Smartphone,
    title: 'Leve seus estudos com você',
    description: 'Consulte pelo celular, tablet, computador ou imprima as páginas que preferir.',
  },
];

export const BenefitsSection: React.FC<BenefitsSectionProps> = ({ onCtaClick }) => {
  return (
    <section
      id="beneficios"
      className="bg-[#FAF8F5] px-4 xs:px-5 sm:px-6 py-14 sm:py-20 text-[#173B4D] border-b border-[#EAE5DB] scroll-mt-6"
    >
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C4932F]">
            MAIS CLAREZA PARA SEUS ESTUDOS
          </span>

          <h2 className="mt-3 mx-auto max-w-3xl font-heading text-2xl sm:text-3xl lg:text-4xl font-bold leading-snug tracking-tight text-[#173B4D] text-balance break-words">
            Já se perdeu entre tantos nomes, lugares e acontecimentos da{' '}
            <span className="font-migra italic text-[#C4932F]">Bíblia</span>?
          </h2>

          <p className="mt-3.5 mx-auto max-w-2xl text-[0.95rem] sm:text-base md:text-lg leading-relaxed text-[#5C6E75] text-balance">
            Com o Atlas Bíblico Visual, você tem uma referência para consultar sempre que surgir uma dúvida durante a leitura.
          </p>
        </div>

        {/* 5 Compact Items with Icons */}
        <div className="mt-10 sm:mt-12 flex flex-wrap justify-center gap-4 sm:gap-5">
          {BENEFITS.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.85rem)] flex items-start gap-3.5 rounded-2xl bg-white border border-[#EAE5DB] p-4 sm:p-5 shadow-xs transition-all duration-200 hover:border-[#C4932F]/50 hover:shadow-md"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#173B4D] text-[#E5C158] shadow-2xs">
                <Icon className="h-5 w-5" />
              </div>
              <div className="text-left">
                <h3 className="font-heading text-sm sm:text-base font-bold text-[#173B4D] leading-snug">
                  {title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#5C6E75]">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        {onCtaClick && (
          <div className="mt-10 sm:mt-12 flex justify-center">
            <button
              type="button"
              onClick={onCtaClick}
              className="group inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl bg-[#173B4D] px-8 sm:px-10 py-4 text-center text-xs sm:text-sm font-bold uppercase tracking-[0.1em] text-white transition-all hover:bg-[#173B4D]/90 shadow-md cursor-pointer"
            >
              <span>QUERO ACESSAR O ATLAS COMPLETO</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
