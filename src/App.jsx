import { useState, useEffect, useCallback } from 'react';
import { MotionConfig, AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import KaryaSection from './components/KaryaSection';
import HargaSection from './components/HargaSection';
import KontakSection from './components/KontakSection';
import { CategoryMarquee, ShutterFlashOverlay } from './components/Decorations';
import { PORTFOLIO_DATA, createWhatsAppLink } from './data/portfolioData';

export default function App() {
  const [activeSection, setActiveSection] = useState('profil');
  const [activeCategory, setActiveCategory] = useState('semua');
  const [toastMessage, setToastMessage] = useState(null);
  const [shutterFlashKey, setShutterFlashKey] = useState(0);

  const triggerShutterFlash = useCallback(() => {
    setShutterFlashKey((prev) => prev + 1);
  }, []);

  const handleNavigate = useCallback((sectionId, categoryId) => {
    if (categoryId) {
      setActiveCategory(categoryId);
    }
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }, []);

  useEffect(() => {
    const sectionIds = PORTFOLIO_DATA.navLinks.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -50% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 2500);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-cream text-espresso">
        <ShutterFlashOverlay flashKey={shutterFlashKey} />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-butter focus:px-4 focus:py-2 focus:font-sans focus:text-xs focus:font-bold focus:text-espresso"
        >
          Langsung ke konten utama
        </a>

        <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

        <main id="main-content" className="relative z-10">
          <HeroSection
            onNavigate={handleNavigate}
            onShutterSnap={triggerShutterFlash}
          />
          <CategoryMarquee />
          <KaryaSection
            activeCategory={activeCategory}
            onChangeCategory={setActiveCategory}
            onShutterSnap={triggerShutterFlash}
          />
          <HargaSection />
          <KontakSection onCopySuccess={setToastMessage} />
        </main>

        {/* Bouncy Floating WA Button */}
        <motion.a
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 18, delay: 0.6 }}
          whileHover={{ y: -3, scale: 1.07 }}
          whileTap={{ scale: 0.94 }}
          href={createWhatsAppLink(
            'Halo Ijat (Analog.Ijat), saya mau tanya jadwal foto dong!'
          )}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat WhatsApp Analog.Ijat"
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-sage px-4 py-3 font-sans text-xs font-bold text-paper shadow-editorial transition-colors hover:bg-espresso sm:px-5"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline">Chat WA</span>
        </motion.a>

        {/* Copy Notification Toast ("Tersalin") */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 20, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 360, damping: 24 }}
              className="fixed bottom-20 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2.5 rounded-full border border-espresso/20 bg-butter px-5 py-3 font-sans text-xs font-bold text-espresso shadow-editorial sm:bottom-8 sm:text-sm"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-terracotta" aria-hidden="true" />
              <span className="whitespace-nowrap">{toastMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
