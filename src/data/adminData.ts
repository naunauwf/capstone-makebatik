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

export type AdminSectionId = 'dashboard' | 'users' | 'motifs';

export const ADMIN_PATHS: Record<AdminSectionId, string> = {
  dashboard: '/admin',
  users: '/admin/users',
  motifs: '/admin/motifs',
};

export type AdminUserStatus = 'active' | 'inactive';

export interface AdminUserItem {
  id: string;
  name: string;
  email: string;
  status: AdminUserStatus;
  joinedDate: string;
}

export interface AdminMotifItem {
  id: string;
  name: string;
  origin: string;
  category: string;
  image: string;
}

export type FeatureUsageRange = '7d' | '30d' | 'all';

export interface FeatureUsageBar {
  id: string;
  label: string;
  value: number;
}

export interface AdminNotificationItem {
  id: string;
  title: string;
  description: string;
  type: 'check' | 'save';
}

export const ADMIN_KPI_STATS = {
  totalUsers: 120,
  totalMotifs: 45,
  aiGenerations: 256,
  similarityChecks: 180,
};

export const FEATURE_USAGE_LABELS: Record<FeatureUsageRange, string> = {
  '7d': '7 Hari Terakhir',
  '30d': '30 Hari Terakhir',
  all: 'Semua Waktu',
};

export const FEATURE_USAGE_BY_RANGE: Record<FeatureUsageRange, FeatureUsageBar[]> = {
  '7d': [
    { id: 'ai-generator', label: 'AI Generator', value: 256 },
    { id: 'similarity-checker', label: 'Similarity Checker', value: 180 },
    { id: 'mockup-3d', label: '3D Mockup', value: 95 },
  ],
  '30d': [
    { id: 'ai-generator', label: 'AI Generator', value: 840 },
    { id: 'similarity-checker', label: 'Similarity Checker', value: 590 },
    { id: 'mockup-3d', label: '3D Mockup', value: 310 },
  ],
  all: [
    { id: 'ai-generator', label: 'AI Generator', value: 2450 },
    { id: 'similarity-checker', label: 'Similarity Checker', value: 1720 },
    { id: 'mockup-3d', label: '3D Mockup', value: 890 },
  ],
};

export const ADMIN_NOTIFICATIONS: AdminNotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Motif berhasil dibuat',
    description: 'Desain baru siap digunakan',
    type: 'check',
  },
  {
    id: 'notif-2',
    title: 'Desain berhasil disimpan',
    description: 'Tersimpan di My Studio',
    type: 'save',
  },
];

export const INITIAL_ADMIN_USERS: AdminUserItem[] = [
  {
    id: 'user-ayu',
    name: 'Ayu',
    email: 'Ayu@gmail.com',
    status: 'active',
    joinedDate: '15 Jan 2026',
  },
  {
    id: 'user-sinta',
    name: 'Sinta',
    email: 'Sinta@gmail.com',
    status: 'active',
    joinedDate: '19 Jan 2026',
  },
  {
    id: 'user-rizky',
    name: 'Rizky',
    email: 'Rizky@gmail.com',
    status: 'inactive',
    joinedDate: '29 Jan 2026',
  },
];

export const MOTIF_CATEGORIES = [
  'Geometris',
  'Awan',
  'Tradisional',
  'Flora',
  'Fauna (Hewan)',
  'Parang',
] as const;

export const INITIAL_ADMIN_MOTIFS: AdminMotifItem[] = [
  {
    id: 'kawung',
    name: 'Kawung',
    origin: 'Yogyakarta',
    category: 'Geometris',
    image: motifKawung,
  },
  {
    id: 'mega-mendung',
    name: 'Mega Mendung',
    origin: 'Cirebon',
    category: 'Awan',
    image: motifMegaMendung,
  },
  {
    id: 'sakar-jagad',
    name: 'Sakar Jagad',
    origin: 'Solo',
    category: 'Tradisional',
    image: motifSakarJagad,
  },
  {
    id: 'parang',
    name: 'Parang',
    origin: 'Yogyakarta',
    category: 'Parang',
    image: motifParang,
  },
  {
    id: 'truntum',
    name: 'Truntum',
    origin: 'Surakarta',
    category: 'Geometris',
    image: motifTruntum,
  },
  {
    id: 'buketan',
    name: 'Buketan',
    origin: 'Pekalongan',
    category: 'Flora',
    image: motifBuketan,
  },
  {
    id: 'sakar-arum',
    name: 'Sakar Arum',
    origin: 'Yogyakarta',
    category: 'Flora',
    image: motifSakarArum,
  },
  {
    id: 'solo',
    name: 'Solo',
    origin: 'Solo',
    category: 'Flora',
    image: motifSolo,
  },
  {
    id: 'bunga-sari',
    name: 'Bunga Sari',
    origin: 'Pekalongan',
    category: 'Flora',
    image: motifBungaSari,
  },
  {
    id: 'parang-modern',
    name: 'Parang Modern',
    origin: 'Yogyakarta',
    category: 'Parang',
    image: motifParangModern,
  },
  {
    id: 'laras-sekar',
    name: 'Laras Sekar',
    origin: 'Solo',
    category: 'Tradisional',
    image: motifLarasSekar,
  },
  {
    id: 'kawung-variasi',
    name: 'Kawung Variasi',
    origin: 'Yogyakarta',
    category: 'Geometris',
    image: motifKawungVariasi,
  },
];
