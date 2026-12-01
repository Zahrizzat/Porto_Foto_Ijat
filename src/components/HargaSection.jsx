import { motion } from 'framer-motion';
import { Check, MessageCircle, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA, createWhatsAppLink } from '../data/portfolioData';

const HEADER_TONES = {
  butter: 'bg-butter-soft',
  peach: 'bg-peach-soft',
  sage: 'bg-sage-soft',
};

export default function HargaSection() {
  return (
    <section
      id="harga"
      className="relative border-t border-line bg-sand/55 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          className="mb-12 text-center"
        >
          <h2 className="font-display text-3xl font-bold leading-tight text-espresso sm:text-4xl">
            Harga Paket Wisuda
          </h2>
          <p className="mt-2 font-sans text-sm font-medium text-cocoa sm:text-base">
            Simpel dan jelas—tinggal pilih sesi yang pas buat jadwal wisudamu.
          </p>
        </motion.div>

        {/* 3 Clear Price Cards */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
          {PORTFOLIO_DATA.pricelist.map((pkg, idx) => (
            <motion.article
              key={pkg.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -6 }}
              transition={{
                type: 'spring',
                stiffness: 280,
                damping: 20,
                delay: idx * 0.08,
              }}
              className={`relative flex flex-col rounded-3xl border bg-paper shadow-editorial transition-shadow hover:shadow-polaroid ${
                pkg.featured
                  ? 'border-terracotta ring-2 ring-terracotta/25'
                  : 'border-espresso/15'
              }`}
            >
              {pkg.featured && (
                <span className="absolute -top-3.5 right-5 inline-flex items-center gap-1 rounded-full bg-terracotta px-3.5 py-1 font-sans text-xs font-bold text-paper shadow-sm">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{pkg.badge}</span>
                </span>
              )}

              {/* Price Header */}
              <div
                className={`rounded-t-3xl p-6 ${HEADER_TONES[pkg.tone] || HEADER_TONES.butter}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-xl font-bold leading-snug text-espresso">
                    {pkg.name}
                  </h3>
                  {!pkg.featured && (
                    <span className="shrink-0 rounded-full bg-paper px-3 py-0.5 font-sans text-xs font-bold text-cocoa">
                      {pkg.badge}
                    </span>
                  )}
                </div>

                <div className="mt-4 flex items-baseline gap-1.5">
                  <span className="font-display text-4xl font-bold text-espresso sm:text-5xl">
                    {pkg.price}
                  </span>
                  <span className="font-sans text-xs font-bold text-cocoa">IDR</span>
                </div>
              </div>

              {/* Dashed Divider */}
              <div className="relative flex items-center bg-paper">
                <span
                  aria-hidden="true"
                  className="absolute -left-2.5 h-5 w-5 rounded-full border-r border-espresso/15 bg-sand"
                />
                <div className="mx-4 w-full border-t-2 border-dashed border-espresso/15" />
                <span
                  aria-hidden="true"
                  className="absolute -right-2.5 h-5 w-5 rounded-full border-l border-espresso/15 bg-sand"
                />
              </div>

              {/* Concise Points + WA Button */}
              <div className="flex flex-1 flex-col p-6">
                <ul className="flex-1 space-y-3">
                  {pkg.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2.5 font-sans text-sm font-medium leading-relaxed text-espresso/90"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sage-soft text-espresso">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <motion.a
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 18 }}
                  href={createWhatsAppLink(pkg.waMessage)}
                  target="_blank"
                  rel="noreferrer"
                  className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 font-sans text-sm font-bold shadow-sm transition-colors ${
                    pkg.featured
                      ? 'bg-terracotta text-paper hover:bg-espresso'
                      : 'bg-espresso text-paper hover:bg-terracotta'
                  }`}
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Booking {pkg.price} via WA</span>
                </motion.a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
