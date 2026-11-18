import React from 'react';
import { BookOpen, Printer, Zap } from 'lucide-react';

const HIGHLIGHTS = [
  {
    icon: BookOpen,
    label: 'Baseado na Bíblia',
  },
  {
    icon: Printer,
    label: 'Pronto para imprimir em A4',
  },
  {
    icon: Zap,
    label: 'Acesso vitalício e imediato',
  },
];

export const HighlightsStrip: React.FC = () => {
  return (
    <div className="w-full bg-[#8C4827] border-y border-[#E5C158]/25 text-white py-3.5 sm:py-4 px-4">
      <div className="mx-auto max-w-5xl flex flex-wrap md:flex-nowrap items-center justify-center gap-x-6 gap-y-2.5 sm:gap-x-10 lg:gap-x-14">
        {HIGHLIGHTS.map(({ icon: Icon, label }) => (
          <div
            key={label}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-wide whitespace-nowrap"
          >
            <Icon className="h-4 w-4 sm:h-[18px] sm:w-[18px] text-[#FDE68A] shrink-0" />
            <span>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
