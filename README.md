# MakeBatik AI - Frontend

Frontend/Tampilan pada aplikasi web untuk pembuatan/generate motif batik, pemeriksaan kemiripan (similarity) desain motif batik, serta panel admin untuk pengelolaan pengguna dan database motif.

## Struktur Repository

```text
.
├── public/
├── src/
│   ├── assets/figma/   # Aset visual desain
│   ├── components/     # Komponen ikon & UI
│   ├── data/           # Data katalog user & admin
│   ├── layouts/        # Kerangka navigasi user & admin shell
│   ├── pages/          # Halaman user & admin (pages/admin/)
│   ├── schemas/        # Schema validasi form (Zod)
│   ├── styles/         # Design tokens, global CSS, & admin CSS
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── vite.config.ts
├── tsconfig.json
├── tsconfig.base.json
├── tsconfig.app.json
├── tsconfig.node.json
├── .oxlintrc.json
├── package.json
└── bun.lock
```

## Tech Stack

- **React 19** + **TypeScript** + **Vite**
- **React Router** (`react-router-dom`) untuk routing client-side:
  - Publik: `/` (Landing), `/login`, `/register`
  - User: `/dashboard`, `/generator`, `/similarity`, `/mockup`, `/studio`, `/account`, `/settings` (Ubah Kata Sandi), `/help` (Help Center)
  - Admin: `/admin`, `/admin/users`, `/admin/motifs`
- **oxlint** untuk linting TypeScript & React
- **Zod** untuk validasi form berbasis schema (saat ini digunakan di `LoginPage` dan `RegisterPage`)
- **Poppins** (`@fontsource/poppins`) sebagai font utama di seluruh halaman

## Prasyarat & Instalasi

- **Bun** `>= 1.4`
- **Node.js** `>= 20.19` atau `>= 22.12` (dipersyaratkan oleh Vite)

Install dependency:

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
