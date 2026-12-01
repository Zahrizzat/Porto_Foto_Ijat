# Analog.Ijat — Portofolio Fotografi

Website portofolio fotografi **Analog.Ijat (Zahrizzat Rahimi)** yang ringan, responsif, dan animatif menggunakan **React + Vite + Tailwind CSS + Framer Motion**.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Build produksi:

```bash
npm run build
```

## Struktur Utama

- `src/data/portfolioData.js` — Data profil, kategori karya (**Wisuda**, **Jalanan**, **Hewan**, **Olahraga**), harga wisuda, dan kontak.
- `src/components/HeroSection.jsx` — Halaman Profil dengan animasi Framer Motion (*spring text*, *mouse parallax*, polaroid interaktif).
- `src/components/KaryaSection.jsx` — Galeri filter kategori + preview/unduh PDF lokal.
- `src/components/HargaSection.jsx` — Daftar harga paket wisuda (200K / 350K / 500K).
- `src/components/KontakSection.jsx` — Tombol cepat WhatsApp, telepon, email (`mailto:` + salin), Instagram, dan Linktree.
- `public/portfolio-analog-ijat.pdf` — File PDF portofolio lokal.
