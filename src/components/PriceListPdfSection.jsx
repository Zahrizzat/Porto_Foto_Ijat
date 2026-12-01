import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  MessageCircle,
  Sparkles,
  FileText,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  CalendarCheck,
} from 'lucide-react';
import { PORTFOLIO_DATA, createWhatsAppLink } from '../data/portfolioData';
import PortfolioImage from './PortfolioImage';

const CARD_TONES = {
  butter: {
    stub: 'bg-butter-soft',
    checkBg: 'bg-butter text-espresso',
  },
  peach: {
    stub: 'bg-peach-soft',
    checkBg: 'bg-peach-soft text-espresso',
  },
  sage: {
    stub: 'bg-sage-soft',
    checkBg: 'bg-sage-soft text-espresso',
  },
};

export default function PriceListPdfSection({ onSelectPackage }) {
  const [showPdfPreview, setShowPdfPreview] = useState(false);

  return (
    <section
      id="harga"
      className="relative border-t border-line bg-cream px-5 py-20 md:px-10 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div>
            <p className="label-mono text-terracotta">Harga Wisuda</p>
            <h2 className="mt-2 font-display text-3xl font-bold italic leading-[1.15] text-espresso sm:text-4xl md:text-5xl">
              Paket pemotretan wisuda
            </h2>
          </div>
          <p className="max-w-md font-sans text-sm font-medium leading-relaxed text-cocoa sm:text-base">
            Simpel dan jelas—pilih paket yang pas, lalu tentukan tanggalnya di kalender booking
            di bawah.
          </p>
        </motion.div>

        {/* 3 Ticket-Style Graduation Packages */}
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-3 lg:items-stretch">
          {PORTFOLIO_DATA.pricelist.map((pkg, idx) => {
            const theme = CARD_TONES[pkg.tone] || CARD_TONES.butter;
            return (
              <motion.article
                key={pkg.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ y: -6 }}
                transition={{
                  type: 'spring',
                  stiffness: 260,
                  damping: 22,
                  delay: idx * 0.08,
                }}
                className={`relative flex flex-col rounded-2xl border bg-paper shadow-editorial transition-shadow hover:shadow-polaroid ${
                  pkg.featured ? 'border-terracotta ring-2 ring-terracotta/20' : 'border-line'
                }`}
              >
                {pkg.featured && (
                  <span className="absolute -top-3.5 right-5 z-10 inline-flex items-center gap-1.5 rounded-full bg-terracotta px-3.5 py-1 font-sans text-xs font-bold text-paper shadow-sm">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{pkg.badge}</span>
                  </span>
                )}

                {/* Ticket Top Stub */}
                <div className={`rounded-t-2xl ${theme.stub} p-6 pb-5`}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-cocoa">
                      {pkg.code}
                    </span>
                    {!pkg.featured && (
                      <span className="rounded-full bg-paper px-3 py-0.5 font-sans text-xs font-bold text-cocoa">
                        {pkg.badge}
                      </span>
                    )}
                  </div>

                  <div className="mt-4 flex items-center gap-4">
                    <div className="w-16 shrink-0 -rotate-2 overflow-hidden rounded-lg bg-paper p-1 shadow-sm">
                      <PortfolioImage
                        src={pkg.image}
                        alt={pkg.name}
                        label={pkg.price}
                        meta={pkg.price}
                        tone={pkg.tone}
                        compact
                        className="aspect-square rounded"
                      />
                    </div>
                    <div>
                      <span className="block font-sans text-xs font-bold text-cocoa">
                        Paket Wisuda
                      </span>
                      <div className="mt-0.5 flex items-baseline gap-1.5">
                        <span className="font-display text-4xl font-bold leading-none text-espresso sm:text-[2.75rem]">
                          {pkg.price}
                        </span>
                        <span className="font-sans text-xs font-bold text-cocoa">IDR</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Perforated Ticket Divider */}
                <div className="relative flex items-center bg-paper">
                  <span
                    aria-hidden="true"
                    className="absolute -left-2.5 h-5 w-5 rounded-full border-r border-line bg-cream"
                  />
                  <div className="mx-4 w-full border-t-2 border-dashed border-espresso/15" />
                  <span
                    aria-hidden="true"
                    className="absolute -right-2.5 h-5 w-5 rounded-full border-l border-line bg-cream"
                  />
                </div>

                {/* Ticket Body */}
                <div className="flex flex-1 flex-col p-6 pt-5">
                  <h3 className="font-display text-2xl font-bold italic leading-snug text-espresso">
                    {pkg.name}
                  </h3>

                  <ul className="mt-5 flex-1 space-y-2.5">
                    {pkg.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2.5 font-sans text-sm font-medium leading-relaxed text-espresso/90"
                      >
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${theme.checkBg}`}
                        >
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex items-center gap-2">
                    <motion.button
                      type="button"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => onSelectPackage?.(`${pkg.name} (${pkg.price})`)}
                      className={`inline-flex flex-1 items-center justify-center gap-2 rounded-full px-4 py-3 font-sans text-sm font-bold transition-colors ${
                        pkg.featured
                          ? 'bg-terracotta text-paper hover:bg-espresso'
                          : 'bg-espresso text-paper hover:bg-terracotta'
                      }`}
                    >
                      <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                      <span>Pilih Paket</span>
                    </motion.button>

                    <motion.a
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      href={createWhatsAppLink(pkg.waMessage)}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Tanya ${pkg.name} via WhatsApp`}
                      title="Langsung chat WA"
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-espresso/20 bg-sage-soft text-espresso transition hover:bg-sage hover:text-paper"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    </motion.a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Clean Local PDF Preview Strip (No Canva / No External Links) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mt-14 rounded-2xl border border-line bg-paper p-6 shadow-editorial sm:p-8"
        >
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <div className="flex items-start gap-3.5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-butter text-espresso">
                <FileText className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-2xl font-bold italic text-espresso">
                  {PORTFOLIO_DATA.documents.pdfTitle}
                </h3>
                <p className="mt-1 font-sans text-sm font-medium text-cocoa">
                  Bisa langsung dilihat di sini atau diunduh ke HP/laptop.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setShowPdfPreview((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-full bg-espresso px-5 py-2.5 font-sans text-sm font-bold text-paper transition hover:bg-terracotta"
              >
                {showPdfPreview ? (
                  <>
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                    <span>Tutup Preview</span>
                  </>
                ) : (
                  <>
                    <Eye className="h-4 w-4" aria-hidden="true" />
                    <span>Preview PDF</span>
                  </>
                )}
              </motion.button>

              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                href={PORTFOLIO_DATA.documents.pdfPath}
                download={PORTFOLIO_DATA.documents.pdfDownloadName}
                className="inline-flex items-center gap-2 rounded-full border border-espresso/20 bg-butter px-5 py-2.5 font-sans text-sm font-bold text-espresso transition hover:bg-peach-soft"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Unduh PDF</span>
              </motion.a>

              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                href={PORTFOLIO_DATA.documents.pdfPath}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-espresso/20 bg-cream px-4 py-2.5 font-sans text-sm font-bold text-espresso transition hover:bg-sand"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>Buka</span>
              </motion.a>
            </div>
          </div>

          <AnimatePresence>
            {showPdfPreview && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.32 }}
                className="overflow-hidden"
              >
                <div className="mt-6 border-t border-line pt-5">
                  <div className="overflow-hidden rounded-xl border border-line bg-cream">
                    <iframe
                      title="Preview PDF Portofolio Analog.Ijat"
                      src={`${PORTFOLIO_DATA.documents.pdfPath}#view=FitH`}
                      className="h-[460px] w-full sm:h-[600px]"
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
