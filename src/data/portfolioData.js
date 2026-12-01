/**
 * Data utama portofolio Analog.Ijat — Zahrizzat Rahimi.
 *
 * Cara edit cepat:
 * - Ganti email di `contact.email` lalu ubah `isEmailPlaceholder: false`.
 * - Tambah atau ganti foto di folder `public/images/`. Jika belum ada, fallback otomatis tampil rapi.
 */

const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export const PORTFOLIO_DATA = {
  brand: {
    studioName: 'Analog.Ijat',
    nickName: 'Ijat',
    photographerName: 'Zahrizzat Rahimi',
    headlineWords: ['Halo,', 'saya', 'Ijat', '—', 'Analog.Ijat'],
    bio: 'Suka motret momen-momen seru—mulai dari wisuda, jalanan, hewan, sampai olahraga. Buat saya, setiap jepretan punya ceritanya sendiri.',
  },

  navLinks: [
    { id: 'profil', label: 'Profil' },
    { id: 'karya', label: 'Karya' },
    { id: 'harga', label: 'Harga' },
    { id: 'kontak', label: 'Kontak' },
  ],

  marqueeItems: ['WISUDA', 'JALANAN', 'HEWAN', 'OLAHRAGA', 'ANALOG.IJAT'],

  documents: {
    pdfPath: asset('portfolio-analog-ijat.pdf'),
    pdfDownloadName: 'PORTO_Zahrizzat_Rahimi_Analog_Ijat.pdf',
    pdfTitle: 'Portofolio PDF Analog.Ijat',
  },

  contact: {
    phoneDisplay: '0812-3124-1450',
    phoneTel: 'tel:081231241450',
    whatsappBaseUrl: 'https://wa.me/6281231241450',
    // Ganti email placeholder di bawah ini dengan email aktif Anda
    email: 'analog.ijat@email.com',
    isEmailPlaceholder: true,
    instagramHandle: '@analog.ijat',
    instagramUrl: 'https://instagram.com/analog.ijat',
    linktreeDisplay: 'linktr.ee/Analog.Ijat',
    linktreeUrl: 'https://linktr.ee/Analog.Ijat',
  },

  // Kartu polaroid interaktif di halaman Profil (klik untuk ganti foto & gaya!)
  heroPolaroids: [
    {
      id: 'ijat-profil',
      src: asset('images/about-portrait.jpg'),
      alt: 'Zahrizzat Rahimi (Ijat) memegang kamera',
      caption: 'Ijat di balik kamera',
      styleLabel: 'Gaya Hangat',
      tone: 'butter',
      filterClass: 'saturate-[1.06] contrast-[1.03]',
      frameClass: 'bg-paper',
      rotate: -2.5,
    },
    {
      id: 'wisuda-seru',
      src: asset('images/wisuda/wisuda-s3-3.jpg'),
      alt: 'Empat sahabat wisuda mengangkat topi toga dengan ceria',
      caption: 'Wisuda seru bareng sahabat!',
      styleLabel: 'Gaya Cerah',
      tone: 'peach',
      filterClass: 'brightness-[1.04] saturate-[1.14]',
      frameClass: 'bg-[#FFFDF4]',
      rotate: 2.2,
    },
    {
      id: 'wisuda-jalan',
      src: asset('images/wisuda/wisuda-s2-2.jpg'),
      alt: 'Wisudawati berjalan santai di koridor kampus',
      caption: 'Jalan santai habis wisuda',
      styleLabel: 'Gaya Film',
      tone: 'sage',
      filterClass: 'sepia-[0.18] contrast-[1.06] saturate-[0.95]',
      frameClass: 'bg-[#FCF8EE]',
      rotate: -1.8,
    },
    {
      id: 'wisuda-keluarga',
      src: asset('images/wisuda/wisuda-s1-3.jpg'),
      alt: 'Foto keluarga wisuda duduk ceria di tangga',
      caption: 'Momen akrab bareng keluarga',
      styleLabel: 'Gaya Klasik B&W',
      tone: 'terracotta',
      filterClass: 'grayscale contrast-[1.12]',
      frameClass: 'bg-[#F8F6F2]',
      rotate: 2.8,
    },
  ],

  categories: [
    { id: 'semua', label: 'Semua', tone: 'butter' },
    { id: 'wisuda', label: 'Wisuda', tone: 'butter' },
    { id: 'jalanan', label: 'Jalanan', tone: 'peach' },
    { id: 'hewan', label: 'Hewan', tone: 'sage' },
    { id: 'olahraga', label: 'Olahraga', tone: 'terracotta' },
  ],

  focusCards: [
    {
      id: 'wisuda',
      title: 'Wisuda',
      desc: 'Potret solo, keluarga, sampai seru-seruan bareng teman.',
      image: asset('images/wisuda/wisuda-s3-3.jpg'),
      tone: 'butter',
    },
    {
      id: 'jalanan',
      title: 'Jalanan',
      desc: 'Momen spontan di sudut kota dan cahaya sore.',
      image: asset('images/focus-jalanan.jpg'),
      tone: 'peach',
    },
    {
      id: 'hewan',
      title: 'Hewan',
      desc: 'Ekspresi unik dan detail lucu para satwa.',
      image: asset('images/focus-hewan.jpg'),
      tone: 'sage',
    },
    {
      id: 'olahraga',
      title: 'Olahraga',
      desc: 'Aksi cepat dan semangat di tengah lapangan.',
      image: asset('images/focus-olahraga.jpg'),
      tone: 'terracotta',
    },
  ],

  galleryItems: [
    {
      id: 'w-1',
      title: 'Angkat Toga Bareng',
      category: 'wisuda',
      categoryLabel: 'Wisuda',
      image: asset('images/wisuda/wisuda-s3-3.jpg'),
      tone: 'butter',
    },
    {
      id: 'w-2',
      title: 'Jalan Santai di Kampus',
      category: 'wisuda',
      categoryLabel: 'Wisuda',
      image: asset('images/wisuda/wisuda-s2-2.jpg'),
      tone: 'peach',
    },
    {
      id: 'w-3',
      title: 'Ceria Bareng Keluarga',
      category: 'wisuda',
      categoryLabel: 'Wisuda',
      image: asset('images/wisuda/wisuda-s1-3.jpg'),
      tone: 'sage',
    },
    {
      id: 'w-4',
      title: 'Rame-Rame di Lapangan',
      category: 'wisuda',
      categoryLabel: 'Wisuda',
      image: asset('images/wisuda/wisuda-s2-4.jpg'),
      tone: 'butter',
    },
    {
      id: 'w-5',
      title: 'Potret Wisuda Klasik',
      category: 'wisuda',
      categoryLabel: 'Wisuda',
      image: asset('images/wisuda/wisuda-s1-1.jpg'),
      tone: 'peach',
    },
    {
      id: 'w-6',
      title: 'Foto Grup di Tangga',
      category: 'wisuda',
      categoryLabel: 'Wisuda',
      image: asset('images/wisuda/wisuda-s3-1.jpg'),
      tone: 'sage',
    },
    {
      id: 'j-1',
      title: 'Sudut Jalan Siang',
      category: 'jalanan',
      categoryLabel: 'Jalanan',
      image: asset('images/focus-jalanan.jpg'),
      tone: 'peach',
    },
    {
      id: 'j-2',
      title: 'Lampu Kota Malam',
      category: 'jalanan',
      categoryLabel: 'Jalanan',
      image: asset('images/gallery-jalanan-1.jpg'),
      tone: 'terracotta',
    },
    {
      id: 'j-3',
      title: 'Kereta Pagi',
      category: 'jalanan',
      categoryLabel: 'Jalanan',
      image: asset('images/gallery-jalanan-2.jpg'),
      tone: 'butter',
    },
    {
      id: 'h-1',
      title: 'Tatapan Burung Hantu',
      category: 'hewan',
      categoryLabel: 'Hewan',
      image: asset('images/focus-hewan.jpg'),
      tone: 'sage',
    },
    {
      id: 'h-2',
      title: 'Bulu Merak Mekar',
      category: 'hewan',
      categoryLabel: 'Hewan',
      image: asset('images/gallery-hewan-2.jpg'),
      tone: 'butter',
    },
    {
      id: 'o-1',
      title: 'Lari di Lintasan',
      category: 'olahraga',
      categoryLabel: 'Olahraga',
      image: asset('images/focus-olahraga.jpg'),
      tone: 'terracotta',
    },
    {
      id: 'o-2',
      title: 'Seru di Garis Finis',
      category: 'olahraga',
      categoryLabel: 'Olahraga',
      image: asset('images/gallery-olahraga-2.jpg'),
      tone: 'peach',
    },
  ],

  pricelist: [
    {
      id: 'pagi',
      name: 'Sesi Pagi Sebelum Wisuda',
      price: '200K',
      badge: 'Ringkas',
      featured: false,
      tone: 'butter',
      points: [
        'Foto solo, keluarga, atau teman sebelum prosesi',
        'Dibantu arahin pose biar tetap santai',
        'File edit warna & resolusi tinggi',
      ],
      waMessage:
        'Halo Ijat (Analog.Ijat), saya mau tanya jadwal paket Wisuda: Sesi Pagi Sebelum Wisuda (200K).',
    },
    {
      id: 'pagi-siang',
      name: 'Pagi - Siang Setelah Wisuda',
      price: '350K',
      badge: 'Favorit',
      featured: true,
      tone: 'peach',
      points: [
        'Dari pagi sampai siang setelah prosesi selesai',
        'Bebas eksplor beberapa spot di kampus',
        'Cocok buat foto solo, keluarga & grup teman',
      ],
      waMessage:
        'Halo Ijat (Analog.Ijat), saya mau tanya jadwal paket Wisuda: Pagi - Siang Setelah Wisuda (350K).',
    },
    {
      id: 'fullday',
      name: 'FullDay',
      price: '500K',
      badge: 'Seharian',
      featured: false,
      tone: 'sage',
      points: [
        'Ikut dokumentasi seharian tanpa buru-buru',
        'Bisa pindah-pindah spot di luar kampus juga',
        'Semua momen formal & candid terekam lengkap',
      ],
      waMessage:
        'Halo Ijat (Analog.Ijat), saya mau tanya jadwal paket Wisuda: FullDay (500K).',
    },
  ],
};

export function createWhatsAppLink(message) {
  return `${PORTFOLIO_DATA.contact.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}
