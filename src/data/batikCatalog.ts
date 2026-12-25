import genResult1 from '../assets/figma/gen-result-1.webp';
import genResult2 from '../assets/figma/gen-result-2.webp';
import genResult3 from '../assets/figma/gen-result-3.webp';
import genResult4 from '../assets/figma/gen-result-4.webp';
import mockupShirt3d from '../assets/figma/mockup-shirt-3d.webp';
import motifBuketan from '../assets/figma/motif-buketan.webp';
import motifBungaSari from '../assets/figma/motif-bunga-sari.webp';
import motifKawung from '../assets/figma/motif-kawung.webp';
import motifKawungVariasi from '../assets/figma/motif-kawung-variasi.webp';
import motifLarasSekar from '../assets/figma/motif-laras-sekar.webp';
import motifMegaMendung from '../assets/figma/motif-mega-mendung.webp';
import motifParang from '../assets/figma/motif-parang.webp';
import motifParangModern from '../assets/figma/motif-parang-modern.webp';
import motifSakarArum from '../assets/figma/motif-sakar-arum.webp';
import motifSakarJagad from '../assets/figma/motif-sakar-jagad.webp';
import motifSolo from '../assets/figma/motif-solo.webp';
import motifTruntum from '../assets/figma/motif-truntum.webp';
import simMatch1 from '../assets/figma/sim-match-1.webp';
import simMatch2 from '../assets/figma/sim-match-2.webp';
import simMatch3 from '../assets/figma/sim-match-3.webp';
import simUploadedSample from '../assets/figma/sim-uploaded-sample.webp';
import sketchSample from '../assets/figma/sketch-sample.webp';

export type NavSectionId =
  | 'dashboard'
  | 'generator'
  | 'similarity'
  | 'mockup'
  | 'studio'
  | 'account'
  | 'settings'
  | 'help';

export const PUBLIC_PATHS = {
  landing: '/',
  login: '/login',
  register: '/register',
} as const;

export const SECTION_PATHS: Record<NavSectionId, string> = {
  dashboard: '/dashboard',
  generator: '/generator',
  similarity: '/similarity',
  mockup: '/mockup',
  studio: '/studio',
  account: '/account',
  settings: '/settings',
  help: '/help',
};

export interface RecentProjectItem {
  id: string;
  title: string;
  updatedLabel: string;
  image: string;
}

export interface GeneratedSampleItem {
  id: string;
  title: string;
  image: string;
}

export interface SimilarityMatchItem {
  id: string;
  title: string;
  origin: string;
  similarityPercent: number;
  image: string;
}

export interface MotifCollectionItem {
  id: string;
  title: string;
  origin: string;
  category: string;
  dateLabel: string;
  image: string;
  defaultFavorite: boolean;
}

export const RECENT_PROJECTS: RecentProjectItem[] = [
  {
    id: 'bunga-sari',
    title: 'Motif Bunga Sari',
    updatedLabel: '2 jam lalu',
    image: motifBungaSari,
  },
  {
    id: 'parang-modern',
    title: 'Parang Modern',
    updatedLabel: 'Kemarin',
    image: motifParangModern,
  },
  {
    id: 'laras-sekar',
    title: 'Laras Sekar',
    updatedLabel: '3 hari lalu',
    image: motifLarasSekar,
  },
  {
    id: 'kawung-variasi',
    title: 'Kawung Variasi',
    updatedLabel: '5 hari lalu',
    image: motifKawungVariasi,
  },
];

export const GENERATOR_SAMPLE_RESULTS: GeneratedSampleItem[] = [
  {
    id: 'gen-1',
    title: 'Motif Batik Bunga Emas di Biru Navy',
    image: genResult1,
  },
  {
    id: 'gen-2',
    title: 'Pola Batik Bunga Elegan Bernuansa Navy',
    image: genResult2,
  },
  {
    id: 'gen-3',
    title: 'Pola Batik Bunga Ornamental Navy',
    image: genResult3,
  },
  {
    id: 'gen-4',
    title: 'Pola Batik Bunga dan Gelombang Parang',
    image: genResult4,
  },
];

export const GENERATOR_STYLES = ['Tradisional'] as const;

export const GENERATOR_THEMES = ['Flora (Tumbuhan)'] as const;

export const GENERATOR_COMPLEXITIES = ['Sederhana', 'Sedang', 'Detail'] as const;

export const GENERATOR_PALETTE = [
  { id: 'navy', hex: '#14213D' },
  { id: 'gold', hex: '#D19C50' },
  { id: 'cream', hex: '#F1DDBF' },
  { id: 'sogan', hex: '#91602E' },
  { id: 'mahogany', hex: '#895126' },
] as const;

export const SIMILARITY_DEFAULT_PREVIEW = {
  fileName: 'Motif_ayu.png',
  sizeLabel: '1,2 MB',
  image: simUploadedSample,
};

export const SIMILARITY_SAMPLE_MATCHES: SimilarityMatchItem[] = [
  {
    id: 'sakar-arum',
    title: 'Motif Sakar Arum',
    origin: 'Yogyakarta',
    similarityPercent: 72,
    image: simMatch1,
  },
  {
    id: 'kenangan',
    title: 'Motif Kenangan',
    origin: 'Solo',
    similarityPercent: 68,
    image: simMatch2,
  },
  {
    id: 'solo-luhur',
    title: 'Motif Solo Luhur',
    origin: 'Pekalongan',
    similarityPercent: 61,
    image: simMatch3,
  },
];

export const MOTIF_COLLECTION_ITEMS: MotifCollectionItem[] = [
  {
    id: 'sakar-arum',
    title: 'Motif Sakar Arum',
    origin: 'Yogyakarta',
    category: 'Flora',
    dateLabel: '10 Desember 2026',
    image: motifSakarArum,
    defaultFavorite: true,
  },
  {
    id: 'kawung',
    title: 'Motif Kawung',
    origin: 'Yogyakarta',
    category: 'Geometris',
    dateLabel: '2 Desember 2026',
    image: motifKawung,
    defaultFavorite: true,
  },
  {
    id: 'parang',
    title: 'Motif  Parang',
    origin: 'Yogyakarta',
    category: 'Parang',
    dateLabel: '20 Oktober 2026',
    image: motifParang,
    defaultFavorite: false,
  },
  {
    id: 'solo',
    title: 'Motif Solo',
    origin: 'Solo',
    category: 'Flora',
    dateLabel: '5 Oktober 2026',
    image: motifSolo,
    defaultFavorite: false,
  },
  {
    id: 'mega-mendung',
    title: 'Motif Mega Mendung',
    origin: 'Cirebon',
    category: 'Awan',
    dateLabel: '8 Agustus 2026',
    image: motifMegaMendung,
    defaultFavorite: true,
  },
  {
    id: 'truntum',
    title: 'Motif Truntum',
    origin: 'Surakarta',
    category: 'Geometris',
    dateLabel: '13 Agustus 2026',
    image: motifTruntum,
    defaultFavorite: true,
  },
  {
    id: 'buketan',
    title: 'Motif Buketan',
    origin: 'Pekalongan',
    category: 'Flora',
    dateLabel: '13 Juli 2026',
    image: motifBuketan,
    defaultFavorite: true,
  },
  {
    id: 'sakar-jagad',
    title: 'Motif Sakar Jagad',
    origin: 'surakarta',
    category: 'Geometris',
    dateLabel: '5 Juli 2026',
    image: motifSakarJagad,
    defaultFavorite: false,
  },
];

export { mockupShirt3d, sketchSample };
