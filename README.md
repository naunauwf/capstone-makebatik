# MakeBatik AI - Frontend

Aplikasi web frontend untuk eksplorasi, pembuatan, dan pemeriksaan kemiripan desain motif batik berbasis **React + TypeScript + Vite**.

## Struktur Repository

```text
.
├── apps/
│   └── web/                  # @batik-ai/web - Frontend React + TypeScript + Vite
│       ├── public/
│       └── src/
│           ├── assets/figma/ # Aset visual desain
│           ├── components/   # Komponen ikon & UI
│           ├── data/         # Data katalog dan referensi tampilan
│           ├── layouts/      # Kerangka navigasi sidebar & header
│           ├── pages/        # Halaman aplikasi (Dashboard, Generator, Similarity, Information)
│           └── styles/       # Design tokens & global CSS
├── package.json              # Root scripts
├── tsconfig.base.json        # Konfigurasi strict TypeScript
└── bun.lock                  # Lockfile Bun
```

## Tech Stack

- **React 19** + **TypeScript** + **Vite**
- **React Router** (`react-router-dom`) untuk routing client-side (`/`, `/generator`, `/similarity`, `/information`)
- **@fontsource/poppins** untuk bundling font Poppins secara lokal
- **oxlint** untuk linting TypeScript & React

## Prasyarat & Instalasi

- **Bun** `>= 1.4`
- **Node.js** `>= 20.19` atau `>= 22.12` (dipersyaratkan oleh Vite)

Install dependency dari root repository:

```bash
bun install
```

## Menjalankan Aplikasi Secara Lokal

```bash
bun run dev
```

Aplikasi berjalan secara default di `http://localhost:5173`.

## Script Validasi

```bash
bun run typecheck
bun run lint
bun run build
```
