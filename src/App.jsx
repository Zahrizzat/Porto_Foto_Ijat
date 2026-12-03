import { useState, useEffect, useCallback, useRef } from 'react';
import { MotionConfig, AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import GraduationGallerySection from './components/GraduationGallerySection';
import PackagesSection from './components/PackagesSection';
import ContactBookingSection from './components/ContactBookingSection';
import { CategoryMarquee, ShutterFlashOverlay } from './components/Decorations';
import { PORTFOLIO_DATA, createWhatsAppLink } from './data/portfolioData';

/**
 * Scroll vertikal halus (ke atas maupun ke bawah) dengan easing kubik mulus
 */
function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export default function App() {
  const [activeSection, setActiveSection] = useState('profil');
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);
  const [shutterFlashKey, setShutterFlashKey] = useState(0);
  const scrollRafRef = useRef(0);

  const triggerShutterFlash = useCallback(() => {
    setShutterFlashKey((prev) => prev + 1);
  }, []);

  const handleNavigate = useCallback((targetId) => {
    const el = document.getElementById(targetId);
    if (!el) return;

    // Jika target adalah salah satu tab utama, langsung sorot tabnya
    if (PORTFOLIO_DATA.navLinks.some((link) => link.id === targetId)) {
      setActiveSection(targetId);
    }

    if (scrollRafRef.current) {
      cancelAnimationFrame(scrollRafRef.current);
      scrollRafRef.current = 0;
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const navOffset = targetId === 'profil' ? 0 : 76;
    const targetY = Math.max(
      0,
      el.getBoundingClientRect().top + window.scrollY - navOffset
    );

    if (prefersReduced) {
      window.scrollTo(0, targetY);
      return;
    }

    const startY = window.scrollY;
    const distance = targetY - startY;
    if (Math.abs(distance) < 2) return;

    const duration = Math.min(820, Math.max(460, Math.abs(distance) * 0.45));
    const startTime = performance.now();

    const animateScroll = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const nextY = startY + distance * easeInOutCubic(progress);
      window.scrollTo(0, nextY);

      if (progress < 1) {
        scrollRafRef.current = requestAnimationFrame(animateScroll);
      } else {
        scrollRafRef.current = 0;
      }
    };

    scrollRafRef.current = requestAnimationFrame(animateScroll);
  }, []);

  const handleSelectForCalendar = useCallback(
    (pkgLabel) => {
      setSelectedPackage(pkgLabel);
      handleNavigate('kontak');
    },
    [handleNavigate]
  );

  // Hentikan animasi scroll otomatis jika user mulai scroll manual di tengah perjalanan
  useEffect(() => {
    const stopAutoScroll = () => {
      if (scrollRafRef.current) {
        cancelAnimationFrame(scrollRafRef.current);
        scrollRafRef.current = 0;
      }
    };
    window.addEventListener('wheel', stopAutoScroll, { passive: true });
    window.addEventListener('touchstart', stopAutoScroll, { passive: true });
    return () => {
      window.removeEventListener('wheel', stopAutoScroll);
      window.removeEventListener('touchstart', stopAutoScroll);
      stopAutoScroll();
    };
  }, []);

  // Scroll-spy presisi berbasis posisi garis baca (akurat untuk bagian tinggi seperti Galeri)
  useEffect(() => {
    const sectionIds = PORTFOLIO_DATA.navLinks.map((link) => link.id);

    const updateActiveFromScroll = () => {
      const probeY = Math.min(window.innerHeight * 0.36, 280);

      // Jika sudah sangat dekat dengan dasar halaman, aktifkan tab terakhir (Kontak)
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        setActiveSection(sectionIds[sectionIds.length - 1]);
        return;
      }

      let current = sectionIds[0];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    updateActiveFromScroll();
    window.addEventListener('scroll', updateActiveFromScroll, { passive: true });
    window.addEventListener('resize', updateActiveFromScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActiveFromScroll);
      window.removeEventListener('resize', updateActiveFromScroll);
    };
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
          <HeroSection onNavigate={handleNavigate} />
          <CategoryMarquee />
          <GraduationGallerySection onShutterSnap={triggerShutterFlash} />
          <PackagesSection onSelectForCalendar={handleSelectForCalendar} />
          <ContactBookingSection
            preselectedPackage={selectedPackage}
            onCopySuccess={setToastMessage}
            onNavigate={handleNavigate}
          />
        </main>

        {/* Tombol Cepat WhatsApp Mengambang */}
        <motion.a
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 18, delay: 0.6 }}
          whileHover={{ y: -3, scale: 1.07 }}
          whileTap={{ scale: 0.94 }}
          href={createWhatsAppLink(
            'Halo Ijat (Analog.Ijat), saya mau tanya jadwal foto wisuda dong!'
          )}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat WhatsApp Analog.Ijat"
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-sage px-4 py-3 font-sans text-xs font-bold text-paper shadow-editorial transition-colors hover:bg-espresso sm:px-5"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline">Chat WA</span>
        </motion.a>

        {/* Notifikasi Salin ("Tersalin") */}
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
