# Analog.Ijat — Portofolio Foto Wisuda (Zahrizzat Rahimi)

Website portofolio fotografi wisuda **Analog.Ijat — Zahrizzat Rahimi** menggunakan **React + Vite + Tailwind CSS + Framer Motion** dengan tema terang hangat, animasi interaktif, dan navigasi *smooth vertical scroll*.

- **Website Live:** https://zahrizzat.github.io/Porto_Foto_Ijat/
- **Repository GitHub:** https://github.com/Zahrizzat/Porto_Foto_Ijat

## Fitur Utama

1. **Profil Full Layar & Animatif** (`src/components/HeroSection.jsx`)
   - Kolase 3 foto profil Zahrizzat Rahimi dalam 1 bingkai rapi dengan caption `Analog.Ijat — Zahrizzat Rahimi`.
   - Efek *drag-select / copy* sekali jalan pada tulisan `Analog.Ijat` serta animasi topi toga & elemen dekoratif yang merespons gerakan kursor.
2. **Galeri Momen Wisuda** (`src/components/GraduationGallerySection.jsx`)
   - 3 jalur galeri yang bergerak otomatis terus-menerus sekaligus tetap interaktif (bisa digeser & diklik untuk Lightbox): **Wisuda Keluarga**, **Foto Bersama Teman Wisuda**, dan **Momen Wisuda Lainnya**.
   - Dilengkapi area **Preview & Unduh PDF** portofolio lokal (`public/portfolio-analog-ijat.pdf`).
3. **Showcase Paket Wisuda Full Layar + Booking Custom** (`src/components/PackagesSection.jsx`)
   - Paket **Sesi Pagi Sebelum Wisuda (200K)**, **Pagi - Siang Setelah Wisuda (350K)**, dan **FullDay (500K)** dengan tampilan *layered depth* penuh layar, tombol **Prev / Next**, dan 3 variasi transisi Framer Motion yang luwes.
   - Tersedia bagian khusus **Booking Custom** untuk jadwal atau konsep di luar paket standar.
4. **Kalender Booking & Kontak Langsung** (`src/components/ContactBookingSection.jsx`)
   - Kalender pilih tanggal (semua hari tersedia untuk booking) yang langsung menyiapkan pesan WhatsApp otomatis.
   - Akses langsung WhatsApp & Telepon (`0812-3124-1450` + tombol salin), Email (`mailto:` + tombol salin), dan Instagram (`@analog.ijat`).

## Menjalankan Proyek Secara Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:5173` di browser (atau tekan **Run → Run Without Debugging / `Ctrl + F5`** di editor).

Untuk build produksi:

```bash
npm run build
```

## Kustomisasi Cepat

- **Ganti Email:** buka `src/data/portfolioData.js`, ubah `contact.email` lalu set `contact.isEmailPlaceholder: false`.
- **Tambah / Ganti Foto Wisuda:** simpan gambar di `public/images/wisuda/` lalu perbarui daftar di `src/data/portfolioData.js`.
- **Ganti PDF Portofolio:** ganti file `public/portfolio-analog-ijat.pdf` dengan versi terbaru.
