import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Phone,
  MessageCircle,
  Copy,
  Check,
  Mail,
  Instagram,
  Link2,
  ExternalLink,
  ArrowUp,
} from 'lucide-react';
import { PORTFOLIO_DATA, createWhatsAppLink } from '../data/portfolioData';

export default function KontakSection({ onCopySuccess }) {
  const [copiedKey, setCopiedKey] = useState(null);

  const handleCopy = async (key, text, label) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const temp = document.createElement('textarea');
        temp.value = text;
        temp.setAttribute('readonly', '');
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      setCopiedKey(key);
      onCopySuccess?.(`${label} tersalin: ${text}`);
      setTimeout(() => {
        setCopiedKey((curr) => (curr === key ? null : curr));
      }, 2400);
    } catch {
      onCopySuccess?.(`Salin manual: ${text}`);
    }
  };

  return (
    <section
      id="kontak"
      className="relative border-t border-line bg-cream pb-12 pt-16 sm:pb-16 sm:pt-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          className="mb-10 text-center"
        >
          <h2 className="font-display text-3xl font-bold leading-tight text-espresso sm:text-4xl">
            Yuk Ngobrol atau Booking!
          </h2>
          <p className="mt-2 font-sans text-sm font-medium text-cocoa sm:text-base">
            Mau tanya jadwal wisuda atau ajak motret bareng? Langsung klik aja di bawah.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {/* WhatsApp & Telepon */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="rounded-3xl border border-espresso/15 bg-sage-soft/75 p-6 shadow-editorial"
          >
            <span className="font-sans text-xs font-bold uppercase tracking-wider text-cocoa">
              WhatsApp &amp; Telepon
            </span>
            <p className="mt-1.5 font-display text-2xl font-bold text-espresso">
              {PORTFOLIO_DATA.contact.phoneDisplay}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              <motion.a
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
                href={createWhatsAppLink(
                  'Halo Ijat (Analog.Ijat), saya mau tanya jadwal foto dong!'
                )}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-terracotta px-4 py-2.5 font-sans text-xs font-bold text-paper shadow-sm transition hover:bg-espresso"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>WhatsApp</span>
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
                href={PORTFOLIO_DATA.contact.phoneTel}
                className="inline-flex items-center gap-1.5 rounded-full border border-espresso/20 bg-paper px-4 py-2.5 font-sans text-xs font-bold text-espresso transition hover:bg-butter"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Telepon</span>
              </motion.a>

              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
                onClick={() =>
                  handleCopy('phone', PORTFOLIO_DATA.contact.phoneDisplay, 'Nomor')
                }
                className={`inline-flex items-center gap-1.5 rounded-full border border-espresso/20 px-4 py-2.5 font-sans text-xs font-bold transition ${
                  copiedKey === 'phone'
                    ? 'bg-sage text-paper'
                    : 'bg-butter text-espresso hover:bg-peach-soft'
                }`}
              >
                {copiedKey === 'phone' ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Salin</span>
                  </>
                )}
              </motion.button>
            </div>
          </motion.div>

          {/* Email */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="rounded-3xl border border-espresso/15 bg-butter-soft/80 p-6 shadow-editorial"
          >
            <div className="flex items-center gap-2">
              <span className="font-sans text-xs font-bold uppercase tracking-wider text-cocoa">
                Email
              </span>
              {PORTFOLIO_DATA.contact.isEmailPlaceholder && (
                <span className="rounded-full bg-paper px-2.5 py-0.5 font-sans text-[11px] font-semibold text-cocoa">
                  Placeholder
                </span>
              )}
            </div>

            <a
              href={`mailto:${PORTFOLIO_DATA.contact.email}?subject=Halo%20Analog.Ijat`}
              className="mt-1.5 block break-all font-display text-xl font-bold text-espresso underline-offset-4 transition hover:text-terracotta hover:underline"
            >
              {PORTFOLIO_DATA.contact.email}
            </a>

            <div className="mt-5 flex flex-wrap gap-2">
              <motion.a
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
                href={`mailto:${PORTFOLIO_DATA.contact.email}?subject=Halo%20Analog.Ijat`}
                className="inline-flex items-center gap-1.5 rounded-full border border-espresso/20 bg-paper px-4 py-2.5 font-sans text-xs font-bold text-espresso transition hover:bg-peach-soft"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Kirim Email</span>
              </motion.a>

              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
                onClick={() =>
                  handleCopy('email', PORTFOLIO_DATA.contact.email, 'Email')
                }
                className={`inline-flex items-center gap-1.5 rounded-full border border-espresso/20 px-4 py-2.5 font-sans text-xs font-bold transition ${
                  copiedKey === 'email'
                    ? 'bg-sage text-paper'
                    : 'bg-butter text-espresso hover:bg-peach-soft'
                }`}
              >
                {copiedKey === 'email' ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Salin Email</span>
                  </>
                )}
              </motion.button>
            </div>
          </motion.div>

          {/* Instagram & Linktree */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="rounded-3xl border border-espresso/15 bg-peach-soft/75 p-6 shadow-editorial"
          >
            <span className="font-sans text-xs font-bold uppercase tracking-wider text-cocoa">
              Sosial Media &amp; Link
            </span>
            <p className="mt-1.5 font-display text-2xl font-bold text-espresso">
              {PORTFOLIO_DATA.contact.instagramHandle}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              <motion.a
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
                href={PORTFOLIO_DATA.contact.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-espresso px-4 py-2.5 font-sans text-xs font-bold text-paper transition hover:bg-terracotta"
              >
                <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Instagram</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
                href={PORTFOLIO_DATA.contact.linktreeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-espresso/20 bg-paper px-4 py-2.5 font-sans text-xs font-bold text-espresso transition hover:bg-butter"
              >
                <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Linktree</span>
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Clean Minimal Footer */}
        <footer className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-line pt-7 font-sans text-xs font-semibold text-cocoa sm:flex-row">
          <p>
            © {new Date().getFullYear()} {PORTFOLIO_DATA.brand.studioName} —{' '}
            {PORTFOLIO_DATA.brand.photographerName}
          </p>
          <a
            href="#profil"
            className="inline-flex items-center gap-1.5 rounded-full border border-espresso/20 bg-paper px-4 py-1.5 font-bold text-espresso transition hover:bg-butter"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Ke Atas</span>
          </a>
        </footer>
      </div>
    </section>
  );
}
