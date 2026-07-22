import { PersonDetails, EventDetail, BankAccount, VercelStep } from '../types';
import groomAvatar from '../assets/images/groom_avatar_illustration_1784689770871.jpg';
import brideAvatar from '../assets/images/bride_avatar_illustration_1784689784560.jpg';
import coupleIllustrationAsset from '../assets/images/wedding_couple_illustration_1784689753313.jpg';

export const COUPLE_ILLUSTRATION = coupleIllustrationAsset;

export const GROOM_DATA: PersonDetails = {
  name: 'Pudriyansah',
  fullName: 'PUDRIYANSAH',
  childNumber: 'Putra ke-4',
  fatherName: 'Bapak Dadang',
  motherName: 'Ibu Icoh',
  instagram: '',
  avatar: groomAvatar,
};

export const BRIDE_DATA: PersonDetails = {
  name: 'Siti Alawiyah',
  fullName: 'SITI ALAWIYAH',
  childNumber: 'Putri ke-2',
  fatherName: 'Bapak Asep Badru Aziz',
  motherName: 'Ibu Hobsoh',
  instagram: '',
  avatar: brideAvatar,
};

export const AKAD_DATA: EventDetail = {
  title: 'Akad Nikah',
  dateStr: 'Kamis, 27 Agustus 2026',
  timeStr: 'Pukul 09.00 WIB',
  isoDateTime: '2026-08-27T09:00:00+07:00',
  locationName: 'Kediaman Mempelai Wanita',
  address: 'Kp. Pasir Kolotok RT 03 RW 01, Desa Cikadu, Kecamatan Pelabuhan Ratu',
};

export const RESEPSI_DATA: EventDetail = {
  title: 'Resepsi Pernikahan',
  dateStr: 'Kamis, 27 Agustus 2026',
  timeStr: 'Pukul 11.00 WIB – Selesai',
  isoDateTime: '2026-08-27T11:00:00+07:00',
  locationName: 'Kediaman Mempelai Wanita',
  address: 'Kp. Pasir Kolotok RT 03 RW 01, Desa Cikadu, Kecamatan Pelabuhan Ratu',
};

export const MAPS_URL = 'https://maps.app.goo.gl/XZDUArigQ6N52kQV7';

export const QURAN_VERSE = {
  arabic: 'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ إِنَّ فِي ذَٰلِك لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ',
  translation: 'Dan di antara tanda-tanda kebesaran-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri agar kamu merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang.',
  source: '(QS. Ar-Rum: 21)',
};

export const BANK_ACCOUNTS: BankAccount[] = [
  {
    id: 'bca-pudri',
    bankName: 'Bank BCA',
    accountNumber: '3390770412',
    accountHolder: 'PUDRIYANSAH',
    iconName: 'bank',
  },
  {
    id: 'seabank-siti',
    bankName: 'SeaBank',
    accountNumber: '901567184806',
    accountHolder: 'Siti Alawiyah',
    iconName: 'bank',
  },
];

export const AUDIO_TRACK = 'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=acoustic-wedding-love-romantic-113009.mp3';
export const SONG_TITLE = 'Akad';
export const SONG_ARTIST = 'Payung Teduh';

export const VERCEL_STEPS: VercelStep[] = [
  {
    stepNumber: 1,
    title: 'Persiapan Akun (GitHub & Vercel)',
    summary: 'Buat akun gratis di GitHub dan Vercel',
    details: [
      'Buka https://github.com dan klik "Sign up" jika belum memiliki akun.',
      'Buka https://vercel.com dan klik "Sign Up", pilih opsi "Continue with GitHub" agar akun terhubung secara otomatis.',
      'Aplikasi Vercel sepenuhnya gratis untuk proyek undangan pernikahan pribadi!'
    ]
  },
  {
    stepNumber: 2,
    title: 'Download / Export Kode Proyek',
    summary: 'Dapatkan seluruh kode source code undangan ini ke komputer Anda',
    details: [
      'Pada tampilan Google AI Studio ini, klik menu tiga titik atau "Export" di pojok kanan atas.',
      'Pilih "Download ZIP" atau "Export to GitHub".',
      'Jika memilih ZIP, ekstraklah folder ZIP tersebut di komputer Anda.'
    ]
  },
  {
    stepNumber: 3,
    title: 'Upload / Push Kode ke Repository GitHub Baru',
    summary: 'Masukkan file proyek ke dalam akun GitHub Anda',
    codeSnippet: 'git init\ngit add .\ngit commit -m "Undangan Digital Pudriyansah & Siti Alawiyah"\ngit branch -M main\ngit remote add origin https://github.com/USERNAME/undangan-digital.git\ngit push -u origin main',
    details: [
      'Buka https://github.com/new untuk membuat repository baru.',
      'Beri nama repository, contohnya: `undangan-pudri-siti`. Pilih Public atau Private lalu klik "Create repository".',
      'Jika Anda mengekspor langsung dari AI Studio ke GitHub, langkah ini akan otomatis selesai!',
      'Jika mengunggah manual dari komputer: buka terminal di folder hasil ekstrak ZIP, jalankan perintah git di atas.'
    ]
  },
  {
    stepNumber: 4,
    title: 'Import Repository ke Vercel',
    summary: 'Hubungkan repository GitHub Anda ke Vercel untuk diproses jadi link website',
    details: [
      'Buka Dashboard Vercel Anda di https://vercel.com/dashboard.',
      'Klik tombol "Add New..." di kanan atas -> Pilih "Project".',
      'Di daftar "Import Git Repository", cari nama repository Anda (`undangan-pudri-siti`) lalu klik tombol "Import".'
    ]
  },
  {
    stepNumber: 5,
    title: 'Konfigurasi Project & Deploy!',
    summary: 'Vercel secara otomatis mendeteksi Vite + React',
    details: [
      'Vercel akan otomatis mengenali Framework Preset sebagai "Vite".',
      'Anda tidak perlu mengubah Build Command (`npm run build`) maupun Output Directory (`dist`).',
      'Klik tombol "Deploy".',
      'Tunggu sekitar 30 detik hingga animasi kembang api selesai!'
    ]
  },
  {
    stepNumber: 6,
    title: 'Dapatkan Link Undangan & Custom Domain',
    summary: 'Link website undangan digital Anda telah siap dibagikan!',
    details: [
      'Vercel akan memberikan link gratis seperti `undangan-pudri-siti.vercel.app`.',
      'Anda bisa mengubah nama domain gratis tersebut di menu Settings -> Domains di Vercel.',
      'Jika memiliki domain sendiri (misal `pudrisiti.com`), Anda bisa menghubungkannya dengan mudah di menu Domains tersebut.',
      'Untuk membagikan ke tamu dengan nama tersesuaikan, tambahkan parameter `?to=Nama+Tamu` di akhir link (contoh: `https://undangan-pudri-siti.vercel.app/?to=Bapak+Ahmad+dan+Keluarga`).'
    ]
  }
];
