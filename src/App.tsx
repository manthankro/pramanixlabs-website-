import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { NewsletterBar } from './components/NewsletterBar';
import { FramedCarouselSection } from './components/FramedCarouselSection';
import { MeetCoreSection } from './components/MeetCoreSection';
import { EcosystemStatsSection } from './components/EcosystemStatsSection';
import { StickyPillarsSection } from './components/StickyPillarsSection';
import { PlatformMockupSection } from './components/PlatformMockupSection';
import { ProductBentoSection } from './components/ProductBentoSection';
import { PricingSection } from './components/PricingSection';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { FaqSection } from './components/FaqSection';
import { CorridorFooterSection } from './components/CorridorFooterSection';
import { FloatingEdgeWidgets } from './components/FloatingEdgeWidgets';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/motion/CustomCursor';
import { SpectacleFX } from './components/motion/SpectacleFX';
import { KineticRibbon } from './components/motion/KineticRibbon';
import { AdminInboxModal } from './components/AdminInboxModal';
import {
  BookingModal,
  CaseStudyModal,
  EngineDrawer,
  ExposureCheckModal,
  LegalModal,
  ProductModal,
} from './components/Modals';
import { resolveNavbarTheme, type SurfaceTheme } from './utils/logic';
import type { CaseStudy, ProductCardItem } from './data/content';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [navTheme, setNavTheme] = useState<SurfaceTheme>('dark');
  const [edgeTheme, setEdgeTheme] = useState<SurfaceTheme>('dark');
  const [bookingState, setBookingState] = useState<{
    open: boolean;
    mode: 'trial' | 'demo';
    presetPlan?: string;
  }>({ open: false, mode: 'demo' });
  const [exposureOpen, setExposureOpen] = useState(false);
  const [inspectorOpen, setInspectorOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<ProductCardItem | null>(null);
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudy | null>(null);
  const [legalDoc, setLegalDoc] = useState<'terms' | 'privacy' | 'security' | null>(null);
  const [inboxOpen, setInboxOpen] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);
    const rafCb = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(rafCb);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(rafCb);
      lenis.destroy();
    };
  }, []);

  // Dynamically invert top pill navbar and floating edge widgets based on underlying section theme
  useEffect(() => {
    const themedSections = Array.from(document.querySelectorAll<HTMLElement>('[data-nav-theme]'));

    const probeTheme = (y: number): SurfaceTheme => {
      for (const el of themedSections) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= y && rect.bottom >= y) {
          return resolveNavbarTheme(el.dataset.navTheme);
        }
      }
      return 'dark';
    };

    const updateTheme = () => {
      setNavTheme(probeTheme(48));
      setEdgeTheme(probeTheme(Math.round(window.innerHeight * 0.5)));
    };

    updateTheme();
    window.addEventListener('scroll', updateTheme, { passive: true });
    window.addEventListener('resize', updateTheme, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateTheme);
      window.removeEventListener('resize', updateTheme);
    };
  }, []);

  // Sync dynamic canonical URL and og:url to the current origin + pathname
  useEffect(() => {
    const href = `${window.location.origin}${window.location.pathname}`;
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = href;

    let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = href;
  }, []);

  const openTrial = (presetPlan?: string) =>
    setBookingState({ open: true, mode: 'trial', presetPlan });
  const openDemo = (presetPlan?: string) =>
    setBookingState({ open: true, mode: 'demo', presetPlan });

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-obsidian text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-cyan-glow focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-bold focus:text-obsidian"
        >
          Skip to main content
        </a>
        <Preloader />
        <SpectacleFX />
        <CustomCursor />

        <Navbar
          theme={navTheme}
          onOpenBooking={openDemo}
          onOpenTrial={() => openTrial('Pramanix AI Suite')}
          onOpenExposureCheck={() => setExposureOpen(true)}
          onOpenInbox={() => setInboxOpen(true)}
        />

        <FloatingEdgeWidgets
          theme={edgeTheme}
          onOpenLegal={(doc) => setLegalDoc(doc)}
          onOpenSupport={() => openDemo('Pramanix Support')}
        />

        <main id="main-content" tabIndex={-1} className="outline-none">
          <HeroSection
            onOpenTrial={() => openTrial('Pramanix AI Suite')}
            onOpenExposureCheck={() => setExposureOpen(true)}
          />
          <NewsletterBar />
          <FramedCarouselSection />
          <KineticRibbon
            phrases={['AUTONOMOUS AI', 'PROOF-BACKED', 'ZERO NOISE', 'CONTINUOUS']}
            accent="emerald"
          />
          <MeetCoreSection onOpenInspector={() => setInspectorOpen(true)} />
          <EcosystemStatsSection />
          <StickyPillarsSection />
          <PlatformMockupSection />
          <KineticRibbon
            phrases={[
              'KAVACH SCAN',
              'SENTINEL',
              'TRACE',
              'BLACKBOX',
              'SECOND LIFE ID',
              'RELIC',
              'RESTOVRA',
              'PRAMANIX AI',
            ]}
            accent="cyan"
            reverse
          />
          <ProductBentoSection onSelectProduct={(p) => setSelectedProduct(p)} />
          <PricingSection onSelectPlan={(presetPlan) => openDemo(presetPlan)} />
          <CaseStudiesSection onSelectCaseStudy={(study) => setSelectedCaseStudy(study)} />
          <FaqSection />
        </main>

        <CorridorFooterSection
          onOpenTrial={() => openTrial('Pramanix AI Suite')}
          onOpenBooking={openDemo}
          onOpenLegal={(doc) => setLegalDoc(doc)}
          onOpenInbox={() => setInboxOpen(true)}
        />

        <BookingModal
          open={bookingState.open}
          mode={bookingState.mode}
          presetPlan={bookingState.presetPlan}
          onClose={() => setBookingState((prev) => ({ ...prev, open: false }))}
        />
        <ExposureCheckModal
          open={exposureOpen}
          onClose={() => setExposureOpen(false)}
          onStartTrial={() => openTrial('Kavach Scan')}
        />
        <EngineDrawer open={inspectorOpen} onClose={() => setInspectorOpen(false)} />
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onRequestDemo={(preset) => openDemo(preset)}
        />
        <CaseStudyModal
          study={selectedCaseStudy}
          onClose={() => setSelectedCaseStudy(null)}
          onStartTrial={(preset) => openTrial(preset)}
        />
        <LegalModal doc={legalDoc} onClose={() => setLegalDoc(null)} />
        <AdminInboxModal open={inboxOpen} onClose={() => setInboxOpen(false)} />
      </div>
    </MotionConfig>
  );
}
