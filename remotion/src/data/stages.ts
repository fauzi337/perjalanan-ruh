export type VisualId = 's1' | 's1b' | 's2' | 's3' | 's4' | 's5' | 's6' | 's7';

export interface StageData {
  id: VisualId;
  num: string;
  title: string;
  subtitle: string;
  desc: string;
  ayatRef: string;
  theme: {
    bgCenter: string;
    bgEdge: string;
    bgPos: string;
    numColor: string;
    titleColor: string;
    subtitleColor: string;
    ayatBorderColor: string;
    glowColor: string;
  };
}

export const STAGES: StageData[] = [
  {
    id: 's1',
    num: 'I · Asal',
    title: 'Ruh dari urusan Tuhan',
    subtitle: 'QS. Al-Isra: 85',
    desc: 'Sebelum waktu ada, ruh bukan makhluk biasa. Ia berasal dari "urusan Rabb" — sebuah dimensi yang akal manusia tidak mampu sepenuhnya menjangkaunya.',
    ayatRef:
      '"Dan mereka bertanya kepadamu tentang ruh. Katakanlah: ruh itu termasuk urusan Tuhanku, dan tidaklah kalian diberi pengetahuan melainkan sedikit." — Al-Isra: 85',
    theme: {
      bgCenter: '#0d0825',
      bgEdge: '#060414',
      bgPos: '30% 30%',
      numColor: '#6655bb',
      titleColor: '#c4b8f5',
      subtitleColor: '#4d4480',
      ayatBorderColor: '#5544aa',
      glowColor: 'rgba(102, 85, 187, 0.25)',
    },
  },
  {
    id: 's1b',
    num: 'I·b · Tiupan',
    title: 'Ruh ditiupkan ke jasad',
    subtitle: 'QS. Al-Hijr: 29 · As-Sajdah: 9',
    desc: 'Dari "urusan Rabb", ruh itu kemudian ditiupkan — ke Adam saat penciptaan pertama, dan ke setiap manusia saat masih dalam kandungan. Itulah momen ketika sesuatu yang ilahiah menyentuh tanah.',
    ayatRef:
      '"Dan Aku tiupkan ke dalamnya dari ruh-Ku." — Al-Hijr: 29 & Shaad: 72 (Adam) · "Kemudian dibentuk-Nya dan ditiupkan ke dalamnya sebagian dari ruh-Nya." — As-Sajdah: 9 (setiap manusia)',
    theme: {
      bgCenter: '#180810',
      bgEdge: '#0a0408',
      bgPos: '50% 60%',
      numColor: '#8a3050',
      titleColor: '#f0a0c0',
      subtitleColor: '#602038',
      ayatBorderColor: '#7a2848',
      glowColor: 'rgba(192, 80, 112, 0.22)',
    },
  },
  {
    id: 's2',
    num: 'II · Kesaksian',
    title: 'Bersaksi di alam ruh',
    subtitle: "QS. Al-A'raf: 172",
    desc: 'Sebelum turun ke bumi, seluruh ruh keturunan Adam dikumpulkan. Allah bertanya: "Bukankah Aku Tuhanmu?" Semua menjawab: "Betul, kami bersaksi."',
    ayatRef:
      '"Dan ingatlah ketika Tuhanmu mengeluarkan dari sulbi anak cucu Adam keturunan mereka dan Allah mengambil kesaksian terhadap roh mereka…" — Al-A\'raf: 172',
    theme: {
      bgCenter: '#0d1a08',
      bgEdge: '#060f04',
      bgPos: '70% 30%',
      numColor: '#4a7a35',
      titleColor: '#a8d890',
      subtitleColor: '#3a5a28',
      ayatBorderColor: '#3a6025',
      glowColor: 'rgba(90, 154, 64, 0.22)',
    },
  },
  {
    id: 's3',
    num: 'III · Amanah',
    title: 'Memikul yang ditolak semua',
    subtitle: 'QS. Al-Ahzab: 72',
    desc: 'Langit, bumi, gunung-gunung — semuanya menolak karena tahu beratnya. Hanya manusia yang menerimanya. Itulah kehendak bebas.',
    ayatRef:
      '"Sesungguhnya Kami telah menawarkan amanah kepada langit, bumi dan gunung-gunung; tetapi semuanya enggan…lalu amanah itu dipikul oleh manusia." — Al-Ahzab: 72',
    theme: {
      bgCenter: '#1a1008',
      bgEdge: '#0e0804',
      bgPos: '50% 20%',
      numColor: '#8a6020',
      titleColor: '#f0c870',
      subtitleColor: '#60440e',
      ayatBorderColor: '#7a5018',
      glowColor: 'rgba(240, 192, 96, 0.2)',
    },
  },
  {
    id: 's4',
    num: 'IV · Bumi',
    title: 'Khalifah di muka bumi',
    subtitle: 'QS. Al-Baqarah: 30',
    desc: 'Manusia lahir tidak membawa ingatan alam ruh — hanya fitrah. Diberi pilihan: naik ke nafs muthmainnah, atau jatuh ke asfalas safilin. Itulah ujian khalifah.',
    ayatRef:
      '"Sesungguhnya Aku hendak menjadikan seorang khalifah di muka bumi." — Al-Baqarah: 30 · "Sungguh Kami menciptakan manusia dalam bentuk sebaik-baiknya." — At-Tin: 4',
    theme: {
      bgCenter: '#0a1520',
      bgEdge: '#050c14',
      bgPos: '30% 70%',
      numColor: '#2a6888',
      titleColor: '#80c8e8',
      subtitleColor: '#1e4a60',
      ayatBorderColor: '#1e5878',
      glowColor: 'rgba(96, 184, 216, 0.2)',
    },
  },
  {
    id: 's5',
    num: 'V · Ujian',
    title: 'Dua arah jiwa',
    subtitle: 'QS. Yusuf: 53 · Al-Fajr: 27',
    desc: 'Nafs ammarah menarik ke bawah — kemalasan, nafsu, serakah, sombong. Nafs muthmainnah mengangkat ke atas. Di sinilah kehendak bebas bekerja setiap hari.',
    ayatRef:
      '"Wahai jiwa yang tenang, kembalilah kepada Tuhanmu dengan hati yang puas lagi diridhai-Nya." — Al-Fajr: 27–28',
    theme: {
      bgCenter: '#180a20',
      bgEdge: '#0e0514',
      bgPos: '60% 60%',
      numColor: '#7a3888',
      titleColor: '#d898f0',
      subtitleColor: '#582868',
      ayatBorderColor: '#6a2878',
      glowColor: 'rgba(192, 112, 224, 0.22)',
    },
  },
  {
    id: 's6',
    num: 'VI · Misi',
    title: 'Ibadah & memakmurkan bumi',
    subtitle: 'QS. Az-Zariyat: 56 · Hud: 61',
    desc: 'Tujuan bukan hanya ritual — tapi membangun. Ibadah adalah caranya. Kemakmuran bumi adalah buahnya. Khalifah yang baik tidak hidup untuk dirinya sendiri.',
    ayatRef:
      '"Aku tidak menciptakan jin dan manusia melainkan agar mereka beribadah kepada-Ku." — Az-Zariyat: 56 · "Dia menjadikan kamu dari bumi dan menjadikan kamu pemakmurnya." — Hud: 61',
    theme: {
      bgCenter: '#15100a',
      bgEdge: '#0a0804',
      bgPos: '50% 50%',
      numColor: '#885030',
      titleColor: '#f0a860',
      subtitleColor: '#603820',
      ayatBorderColor: '#783818',
      glowColor: 'rgba(240, 168, 96, 0.2)',
    },
  },
  {
    id: 's7',
    num: 'VII · Kembali',
    title: 'Ruh kembali kepada-Nya',
    subtitle: 'QS. Al-Baqarah: 28 · Al-Fajr: 28',
    desc: 'Siklus selesai. Yang dari "urusan Rabb" kembali kepada Rabb. Bukan akhir — tapi kepulangan. Dan di sana, semua kesaksian di alam ruh itu akan dipertanggungjawabkan.',
    ayatRef:
      '"…kemudian kepada-Nyalah kamu dikembalikan." — Al-Baqarah: 28 · "…kembalilah kepada Tuhanmu dengan hati yang puas lagi diridhai-Nya." — Al-Fajr: 28',
    theme: {
      bgCenter: '#0a0d1a',
      bgEdge: '#050810',
      bgPos: '50% 20%',
      numColor: '#3a4888',
      titleColor: '#9098e8',
      subtitleColor: '#2a3060',
      ayatBorderColor: '#2a3878',
      glowColor: 'rgba(136, 152, 232, 0.25)',
    },
  },
];
