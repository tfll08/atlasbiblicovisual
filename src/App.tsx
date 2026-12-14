import React, { useState, useEffect, lazy, Suspense } from 'react';
import { TopBanner } from './components/TopBanner';
import { Hero } from './components/Hero';
import { WebAppDemo } from './components/WebAppDemo';
import { VolumeGallery } from './components/VolumeGallery';
import { BenefitsSection } from './components/BenefitsSection';
import { ComplementaryGuides } from './components/ComplementaryGuides';
import { Testimonials } from './components/Testimonials';
import { OfferSection } from './components/OfferSection';
import { Warranty } from './components/Warranty';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';

const LegalModal = lazy(() =>
  import('./components/LegalModal').then((module) => ({ default: module.LegalModal }))
);

export default function App() {
  const [legalModalType, setLegalModalType] = useState<'terms' | 'privacy' | 'contact' | null>(null);

  // Anti-drag and context menu protection specifically for images & videos
  useEffect(() => {
    const handleContextMenu = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target?.tagName === 'IMG' ||
        target?.closest('img') ||
        target?.tagName === 'VIDEO' ||
        target?.closest('video')
      ) {
        e.preventDefault();
        return false;
      }
    };

    const handleDragStart = (e: DragEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target?.tagName === 'IMG' ||
        target?.closest('img') ||
        target?.tagName === 'VIDEO' ||
        target?.closest('video')
      ) {
        e.preventDefault();
        return false;
      }
    };

    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('dragstart', handleDragStart);

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('dragstart', handleDragStart);
    };
  }, []);

  // Scroll to "Oferta" - robustly optimized for mobile, tablets and desktop
  const handleScrollToOffer = () => {
    const offerElement = document.getElementById('oferta');
    if (!offerElement) return;

    const performScroll = (behavior: ScrollBehavior = 'smooth') => {
      const topBanner = document.getElementById('top-announcement-banner');
      const bannerHeight = topBanner ? topBanner.offsetHeight : 0;
      const rect = offerElement.getBoundingClientRect();
      const currentScrollY = window.pageYOffset || document.documentElement.scrollTop;
      const targetY = currentScrollY + rect.top - bannerHeight - 12;

      window.scrollTo({
        top: Math.max(0, targetY),
        behavior,
      });
    };

    performScroll('smooth');

    const checkpoints = [350, 700, 1100];
    checkpoints.forEach((delay, idx) => {
      setTimeout(() => {
        const topBanner = document.getElementById('top-announcement-banner');
        const bannerHeight = topBanner ? topBanner.offsetHeight : 0;
        const rect = offerElement.getBoundingClientRect();
        const expectedTop = bannerHeight + 12;
        if (Math.abs(rect.top - expectedTop) > 40) {
          performScroll(idx === checkpoints.length - 1 ? 'auto' : 'smooth');
        }
      }, delay);
    });
  };

  return (
    <div className="min-h-screen bg-white text-[#173B4D] font-sans flex flex-col">
      {/* 1. Faixa Superior */}
      <TopBanner />

      <main className="flex-1 w-full">
        {/* 1. Hero */}
        <Hero onCtaClick={handleScrollToOffer} />

        {/* 2. Demonstração do Web App ("Veja como funciona") */}
        <WebAppDemo onCtaClick={handleScrollToOffer} />

        {/* 3. Galeria Interativa por Volume ("Explore o Atlas por dentro") */}
        <VolumeGallery onCtaClick={handleScrollToOffer} />

        {/* 4. Benefícios ("Mais clareza para seus estudos") */}
        <BenefitsSection onCtaClick={handleScrollToOffer} />

        {/* 5. Bônus ("Conteúdo extra incluído") */}
        <ComplementaryGuides onCtaClick={handleScrollToOffer} />

        {/* 6. Depoimentos ("Depoimentos reais") - Sem botão CTA */}
        <Testimonials />

        {/* 7. Oferta ("Coleção digital completa") */}
        <OfferSection />

        {/* 8. Garantia ("Experimente o Atlas por 7 dias com tranquilidade") */}
        <Warranty />

        {/* 9. FAQ Unificado (7 perguntas) - Rola suavemente até a oferta */}
        <FaqSection onCtaClick={handleScrollToOffer} />
      </main>

      {/* 10. Rodapé */}
      <Footer onOpenLegal={(type) => setLegalModalType(type)} />

      {/* Interactive Modals (Lazy Loaded) */}
      <Suspense fallback={null}>
        {legalModalType && (
          <LegalModal
            type={legalModalType}
            onClose={() => setLegalModalType(null)}
          />
        )}
      </Suspense>
    </div>
  );
}
