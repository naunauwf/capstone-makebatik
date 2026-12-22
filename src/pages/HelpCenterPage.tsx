import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  ChartLineIcon,
  DownloadIcon,
  SearchIcon,
  SettingsIcon,
  ShirtOutlineIcon,
  WandSparkIcon,
} from '../components/Icons';
import { SECTION_PATHS } from '../data/batikCatalog';

interface HelpTopicItem {
  id: string;
  title: string;
  description: string;
  icon: ReactNode;
  to: string;
}

const HELP_TOPICS: HelpTopicItem[] = [
  {
    id: 'generator',
    title: 'AI Motif Generator',
    description:
      'Masukkan deskripsi atau unggah sketsa, kemudian klik generate untuk membuat motif batik.',
    icon: <WandSparkIcon className="icon-20" />,
    to: SECTION_PATHS.generator,
  },
  {
    id: 'similarity',
    title: 'Similarity Checker',
    description:
      'Unggah motif untuk mengetahui persentase kemiripan dengan motif dalam database.',
    icon: <SearchIcon className="icon-20" />,
    to: SECTION_PATHS.similarity,
  },
  {
    id: 'mockup',
    title: '3D Mockup',
    description:
      'Visualisasikan motif batik pada pakaian 3D yang dapat diputar dan diperbesar.',
    icon: <ShirtOutlineIcon className="icon-20" />,
    to: SECTION_PATHS.mockup,
  },
  {
    id: 'studio',
    title: 'My Studio',
    description:
      'Lihat dan kelola seluruh desain batik yang telah kamu simpan.',
    icon: <ChartLineIcon className="icon-20" />,
    to: SECTION_PATHS.studio,
  },
  {
    id: 'save-download',
    title: 'Simpan & Unduh',
    description:
      'Simpan hasil desain ke My Studio atau unduh ke perangkatmu.',
    icon: <DownloadIcon className="icon-20" />,
    to: SECTION_PATHS.studio,
  },
  {
    id: 'account-settings',
    title: 'Pengaturan Akun',
    description:
      'Kelola informasi pribadi, perbarui profil, dan ubah kata sandi akun Make Batik kamu.',
    icon: <SettingsIcon className="icon-20" />,
    to: SECTION_PATHS.account,
  },
];

export function HelpCenterPage() {
  return (
    <section className="help-grid" aria-label="Panduan penggunaan fitur Make Batik">
      {HELP_TOPICS.map((topic) => (
        <Link key={topic.id} to={topic.to} className="help-card">
          <div className="help-card-icon">{topic.icon}</div>
          <div className="help-card-body">
            <h2 className="help-card-title">{topic.title}</h2>
            <p className="help-card-desc">{topic.description}</p>
          </div>
        </Link>
      ))}
    </section>
  );
}
