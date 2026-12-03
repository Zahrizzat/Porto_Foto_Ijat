import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import {
  Camera,
  Menu,
  X,
  MessageCircle,
  User,
  Images,
  Sparkles,
  CalendarHeart,
} from 'lucide-react';
import { PORTFOLIO_DATA, createWhatsAppLink } from '../data/portfolioData';

const TAB_ICONS = {
  profil: User,
  galeri: Images,
  paket: Sparkles,
  kontak: CalendarHeart,
};

export default function Navbar({ activeSection, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleClick = (id) => {
    setMobileOpen(false);
    if (onNavigate) {
      onNavigate(id);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-espresso/15 bg-cream/95 text-espresso shadow-sm backdrop-blur-md">
      <motion.div
        style={{ scaleX }}
        aria-hidden="true"
        className="fixed left-0 right-0 top-0 z-50 h-[3px] origin-left bg-terracotta"
      />

      <nav
        aria-label="Navigasi utama"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6"
      >
        {/* Brand */}
        <a
          href="#profil"
          onClick={(e) => {
            e.preventDefault();
            handleClick('profil');
          }}
          className="group flex items-center gap-2.5"
        >
          <motion.span
            whileHover={{ rotate: -14, scale: 1.1 }}
            transition={{ type: 'spring', stiffness: 360, damping: 16 }}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-espresso/20 bg-butter text-espresso shadow-sm"
          >
            <Camera className="h-4 w-4" aria-hidden="true" />
          </motion.span>
          <span className="font-display text-lg font-bold text-espresso">
            {PORTFOLIO_DATA.brand.studioName}
          </span>
        </a>

        {/* 4 Tab Tegas dengan Ikon Animatif */}
        <div className="hidden items-center gap-1.5 md:flex">
          {PORTFOLIO_DATA.navLinks.map((link) => {
            const isActive = activeSection === link.id;
            const Icon = TAB_ICONS[link.id] || Sparkles;
            return (
              <motion.a
                key={link.id}
                href={`#${link.id}`}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                onClick={(e) => {
                  e.preventDefault();
                  handleClick(link.id);
                }}
                className={`relative inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-sans text-sm transition-colors ${
                  isActive
                    ? 'font-bold text-espresso'
                    : 'font-semibold text-cocoa hover:bg-sand hover:text-espresso'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-tab-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 26 }}
                    className="absolute inset-0 -z-10 rounded-full border border-espresso/20 bg-butter shadow-sm"
                  />
                )}
                <motion.span
                  animate={isActive ? { rotate: [0, -14, 10, 0], scale: [1, 1.2, 1] } : undefined}
                  transition={{ duration: 0.55 }}
                >
                  <Icon
                    className={`h-3.5 w-3.5 ${isActive ? 'text-terracotta' : 'text-cocoa/80'}`}
                    aria-hidden="true"
                  />
                </motion.span>
                <span>{link.label}</span>
              </motion.a>
            );
          })}
        </div>

        {/* Quick WA CTA */}
        <div className="hidden md:block">
          <motion.a
            whileHover={{ y: -2, scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 380, damping: 18 }}
            href={createWhatsAppLink(
              'Halo Ijat (Analog.Ijat), saya mau tanya jadwal foto wisuda dong!'
            )}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-terracotta px-4 py-2 font-sans text-xs font-bold text-paper shadow-sm transition-colors hover:bg-espresso"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Chat WA</span>
          </motion.a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-espresso/20 bg-paper text-espresso transition hover:bg-butter md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-line bg-cream md:hidden"
          >
            <div className="flex flex-col gap-1.5 px-4 py-4">
              {PORTFOLIO_DATA.navLinks.map((link) => {
                const isActive = activeSection === link.id;
                const Icon = TAB_ICONS[link.id] || Sparkles;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleClick(link.id);
                    }}
                    className={`flex items-center gap-2.5 rounded-xl px-4 py-2.5 font-sans text-sm transition ${
                      isActive
                        ? 'bg-butter font-bold text-espresso'
                        : 'font-semibold text-cocoa hover:bg-sand hover:text-espresso'
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 ${isActive ? 'text-terracotta' : 'text-cocoa'}`}
                      aria-hidden="true"
                    />
                    <span>{link.label}</span>
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
