# Capstone Prompt Agent - Monorepo Batik AI Generator

> Gunakan dokumen ini sebagai instruksi kerja agent Antigravity. Kerjakan langsung pada workspace/repository yang sedang dibuka. Jangan hanya memberikan tutorial atau contoh kode terpisah.

## 1. Tujuan project

Bangun fondasi aplikasi web untuk **generate desain/motif batik berdasarkan prompt pengguna**. Model AI sudah dilatih menggunakan dataset batik dan **seluruh model, dataset, proses training, serta inference berjalan di layanan cloud**.

Monorepo hanya mengelola aplikasi dan integrasi layanan:

- `apps/web`: frontend **React + TypeScript + Vite**.
- `apps/api`: backend **Bun + ElysiaJS**, menyediakan REST API dan menjadi penghubung aman ke layanan AI cloud serta database cloud.
- `packages/shared`: tipe TypeScript, DTO, schema/konstanta yang memang dipakai bersama.
- `packages/ui`: opsional, komponen React reusable jika memang diperlukan.

### Batas tanggung jawab

**Frontend** bertanggung jawab atas UI, input prompt, pilihan parameter yang memang tersedia di desain, menampilkan status proses, hasil gambar, dan riwayat yang disediakan backend.

**Backend** bertanggung jawab atas REST API aplikasi, validasi request, autentikasi/otorisasi jika diperlukan, aturan bisnis, komunikasi server-to-server dengan API model AI cloud, dan operasi database cloud.

**Layanan AI cloud** bertanggung jawab atas model yang sudah dilatih, dataset/model artifacts, dan proses inference/generasi gambar. Backend hanya mengirim request ke endpoint inference resmi dan menerima hasil/statusnya. Backend tidak melatih model dan tidak menjalankan inference secara lokal.

**Database cloud** menyimpan data aplikasi dan metadata generasi. Jangan menjalankan database lokal sebagai pengganti database cloud. Jangan memilih provider database atau AI secara sepihak jika belum ada konfigurasi/provider yang ditentukan.

Jangan menambahkan model runtime, GPU/CUDA, PyTorch, TensorFlow, training pipeline, dataset batik, vector database, atau agent framework ke repository ini.

## 2. Aturan sebelum mengubah project

1. Periksa workspace terlebih dahulu: `pwd`, daftar file, `package.json`, lockfile, konfigurasi TypeScript, source code, dan konfigurasi Git yang sudah ada.
2. Jangan menghapus atau menimpa pekerjaan pengguna tanpa alasan teknis yang jelas.
3. Jika repository tidak kosong, pertahankan implementasi yang ada dan integrasikan struktur secara bertahap.
4. Gunakan **Bun** sebagai package manager. Satu lockfile `bun.lock` berada di root. Jangan membuat lockfile npm, pnpm, atau Yarn.
5. Periksa `bun --version`, `node --version`, dan `git --version`. Pastikan runtime memenuhi persyaratan versi Vite yang dipakai. Jangan mengubah instalasi sistem diam-diam.
6. Gunakan versi stabil terbaru yang kompatibel saat setup dilakukan. Verifikasi perintah dan konfigurasi melalui dokumentasi resmi:
   - Vite: `https://vite.dev/guide/`
   - React: `https://react.dev/`
   - Bun Workspaces: `https://bun.sh/docs/pm/workspaces`
   - Elysia: `https://elysiajs.com/`
7. Jangan mengarang URL, API key, nama model, schema database, atau format response provider cloud. Baca konfigurasi/dokumentasi yang tersedia. Jika detail provider belum tersedia, siapkan kontrak/interface dan `.env.example`, lalu tandai integrasi yang memerlukan kredensial/endpoint asli.

## 3. Struktur target monorepo

Buat struktur berikut. Sesuaikan bila repository sudah memiliki struktur setara. Jangan membuat folder/package kosong yang tidak memiliki tujuan.

```text
.
├── apps/
│   ├── web/                         # React + Vite + TypeScript
│   │   ├── public/
│   │   ├── src/
│   │   │   ├── assets/
│   │   │   │   └── figma/
│   │   │   ├── components/
│   │   │   ├── layouts/
│   │   │   ├── pages/
│   │   │   ├── services/            # REST API client
│   │   │   ├── hooks/
│   │   │   ├── styles/
│   │   │   ├── App.tsx
│   │   │   └── main.tsx
│   │   ├── .env.example
│   │   ├── index.html
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   └── vite.config.ts
│   │
│   └── api/                         # Bun + ElysiaJS REST API
│       ├── src/
│       │   ├── config/              # validasi environment/config
│       │   ├── plugins/             # CORS dan plugin yang dibutuhkan
│       │   ├── routes/
│       │   │   └── v1/
│       │   ├── services/
│       │   │   ├── ai/              # client/adaptor API model AI cloud
│       │   │   └── generations/     # business logic generasi
│       │   ├── repositories/        # akses data/database cloud
│       │   ├── db/                  # koneksi dan schema bila provider diketahui
│       │   ├── app.ts
│       │   └── index.ts
│       ├── .env.example
│       ├── package.json
│       └── tsconfig.json
│
├── packages/
│   ├── shared/
│   │   ├── src/
│   │   │   └── index.ts
│   │   └── package.json
│   └── ui/                          # opsional
│       ├── src/
│       │   └── index.ts
│       └── package.json
├── package.json
├── tsconfig.base.json
├── .gitignore
├── README.md
└── bun.lock
```

Jangan memaksakan folder `db/` atau `repositories/` jika belum ada kebutuhan implementasi, tetapi pertahankan pemisahan akses data dari route agar provider database dapat diganti tanpa mengubah semua endpoint.

## 4. Root Bun Workspace

1. Buat atau sesuaikan `package.json` root dengan:
   - `private: true`.
   - `workspaces: ["apps/*", "packages/*"]`.
   - Nama workspace konsisten, misalnya `@batik-ai/*`.
   - Script root untuk menjalankan frontend/backend, build, lint, dan typecheck.
2. Sediakan script sekurang-kurangnya:
   - `dev:web`: jalankan Vite.
   - `dev:api`: jalankan Elysia dalam watch mode.
   - `build:web`.
   - `typecheck:web`.
   - `typecheck:api`.
   - `lint:web` dan `lint:api` jika linter benar-benar disiapkan.
3. Script `dev` gabungan bersifat opsional. Pastikan berjalan dengan versi Bun yang terpasang; jika tidak, dokumentasikan penggunaan dua terminal.
4. Jalankan `bun install` dari root setelah workspace dikonfigurasi.

## 5. Frontend - React + Vite + TypeScript

1. Jika `apps/web` belum ada, gunakan template resmi React + TypeScript dari create-vite versi stabil terbaru, setara dengan:

   ```bash
   bun create vite apps/web --template react-ts
   ```

2. Nama package: `@batik-ai/web`.
3. Gunakan **Vanilla CSS** sebagai default. Jangan menambahkan Tailwind atau UI framework lain kecuali diminta atau sudah digunakan project.
4. Gunakan struktur yang proporsional:
   - `components/`: komponen UI reusable.
   - `layouts/`: kerangka halaman.
   - `pages/`: halaman aplikasi.
   - `services/`: REST client dan fungsi request.
   - `hooks/`: custom hooks jika dibutuhkan.
   - `styles/`: global CSS dan design tokens.
5. Jangan menambahkan React Router atau state-management library tanpa kebutuhan. Jika desain FigCraft menunjukkan beberapa halaman yang dapat dinavigasi, pilih router yang sesuai.
6. Buat `.env.example` dengan URL API publik, misalnya `VITE_API_BASE_URL=http://localhost:3000/api/v1`. Semua variabel `VITE_*` dapat terekspos ke browser. **Jangan pernah menyimpan API key AI, kredensial database, atau secret backend di frontend.**
7. Gunakan `fetch` bawaan untuk REST client pada awalnya. Tambahkan library lain hanya jika ada alasan nyata.
8. UI mengikuti desain FigCraft yang tersedia. Jangan menambahkan fitur/field yang tidak didukung desain atau kebutuhan project.

## 6. Backend - Bun + ElysiaJS REST API

1. Buat workspace `apps/api` bernama `@batik-ai/api`.
2. Gunakan Bun sebagai runtime dan ElysiaJS sebagai HTTP framework.
3. Gunakan prefix API berversi, misalnya `/api/v1`.
4. Buat health endpoint, misalnya `GET /api/health`, dengan response JSON.
5. Pisahkan tanggung jawab:
   - `app.ts`: instance Elysia, plugin, error handling, dan registrasi route.
   - `index.ts`: entry point server dan port.
   - `routes/`: definisi endpoint, schema request/response, status code.
   - `services/`: business logic dan integrasi eksternal.
   - `repositories/`: operasi data, bukan business logic.
   - `config/`: parsing dan validasi environment.
6. Validasi semua input di backend menggunakan schema Elysia atau validator yang kompatibel.
7. CORS harus membatasi origin frontend melalui environment. Jangan memakai wildcard origin bersama credential.
8. Gunakan status HTTP yang tepat, response JSON konsisten, timeout untuk layanan eksternal, dan error handling yang tidak membocorkan stack trace atau secret.
9. API key AI dan kredensial database hanya dibaca backend dari environment/secret manager. Jangan commit `.env` asli.
10. Backend **tidak** menyimpan model AI, dataset training, atau kode training/inference lokal.

## 7. Domain aplikasi - generate motif/desain batik

Implementasikan API sesuai kebutuhan inti aplikasi berikut. Nama endpoint boleh disesuaikan, tetapi dokumentasikan kontraknya.

### Endpoint awal yang disarankan

- `GET /api/health`: health check backend.
- `POST /api/v1/generations`: menerima prompt dan parameter generasi yang memang didukung model/desain UI.
- `GET /api/v1/generations/:id`: mengambil status dan hasil satu generasi.
- `GET /api/v1/generations`: mengambil riwayat generasi pengguna yang sedang terautentikasi, jika fitur akun/riwayat memang termasuk scope.

Contoh request konseptual (jangan menganggap field opsional sebagai dukungan model sebelum dikonfirmasi):

```json
{
  "prompt": "Motif batik parang dengan warna biru dan emas",
  "parameters": {}
}
```

Validasi prompt (tipe, panjang maksimum, dan field yang diperbolehkan). Jangan mengasumsikan parameter seperti ukuran, style, seed, negative prompt, atau jumlah gambar didukung; ambil dari kontrak API model cloud.

### Integrasi AI cloud

1. Buat modul integrasi server-side yang terisolasi, misalnya `services/ai/ai-provider.ts` dan `services/ai/ai.service.ts`.
2. Backend mengirim prompt/parameter ke **endpoint inference resmi** model batik yang sudah dilatih melalui HTTPS.
3. Gunakan `fetch` bawaan atau SDK resmi provider hanya jika providernya sudah ditentukan.
4. Buat timeout, penanganan rate limit, validasi response, dan error mapping. Jangan mengembalikan credential atau detail internal provider ke browser.
5. Dukung salah satu pola sesuai API cloud yang benar-benar tersedia:
   - **Sinkron:** request menunggu hasil gambar lalu mengembalikan URL/asset reference.
   - **Asinkron/job-based:** backend membuat generation record, mengirim job ke cloud, menyimpan provider job ID/status, lalu frontend mengambil status melalui endpoint backend sampai selesai.
6. Jangan membuat asumsi bahwa provider mendukung webhook, polling, atau response image tertentu. Ikuti dokumentasi endpoint sebenarnya.
7. Jangan membuat mock seolah-olah generasi AI sungguhan berhasil. Bila endpoint/key belum tersedia, buat interface dan konfigurasi placeholder yang jelas, lalu dokumentasikan bagian yang belum bisa dijalankan.
8. Jangan expose endpoint provider AI langsung ke frontend. Browser hanya berkomunikasi dengan REST API aplikasi.

### Status generasi

Jika model cloud menggunakan proses asinkron, gunakan status internal yang konsisten, misalnya:

- `pending`
- `processing`
- `succeeded`
- `failed`

Sesuaikan dengan status provider dan simpan pesan error yang aman untuk pengguna. Jangan menyimpan stack trace provider ke database sebagai pesan yang ditampilkan ke pengguna.

## 8. Database cloud dan penyimpanan hasil gambar

1. Database aplikasi berada di **cloud**. Backend mengaksesnya melalui koneksi/API resmi menggunakan kredensial server-side.
2. **Jangan menjalankan database lokal** atau menganggap SQLite/PostgreSQL/MongoDB tertentu tanpa keputusan provider.
3. Jika provider database sudah tertera di repository atau environment, gunakan provider dan dokumentasi resminya. Jika belum ditentukan:
   - Siapkan lapisan repository/interface untuk data generasi.
   - Buat daftar environment variable placeholder di `.env.example` tanpa credential nyata.
   - Dokumentasikan bahwa adapter database final menunggu keputusan provider.
   - Jangan mengarang koneksi yang seolah-olah sudah berfungsi.
4. Rancang data minimal yang dibutuhkan untuk generasi, berdasarkan fitur yang benar-benar ada. Kandidat metadata:
   - ID generasi.
   - ID user bila autentikasi/akun digunakan.
   - prompt dan parameter yang dikirim.
   - status generasi.
   - provider job/reference ID bila diperlukan.
   - URL atau storage key hasil gambar.
   - error code/pesan aman bila gagal.
   - `createdAt` dan `updatedAt`.
5. Simpan metadata dan referensi aset di database, bukan binary gambar besar, kecuali provider database memang dirancang untuk itu.
6. Jangan menganggap database otomatis menjadi object storage. Bila hasil gambar perlu disimpan permanen, gunakan object storage cloud yang sesuai; simpan URL/key-nya di database. Jangan memilih layanan object storage tanpa kebutuhan/provider yang ditentukan.
7. Jangan menyimpan API key, token provider, atau credential di record generasi.

## 9. Komunikasi frontend ↔ backend

1. Frontend hanya memanggil REST API aplikasi melalui `VITE_API_BASE_URL`.
2. Buat satu API client/helper di `apps/web/src/services/`; jangan menaruh URL berulang kali di komponen.
3. Frontend tidak boleh mengakses database cloud secara langsung dan tidak boleh memanggil endpoint inference privat secara langsung.
4. Alur utama:
   - Pengguna mengisi prompt dan parameter yang tersedia.
   - Frontend mengirim `POST /generations` ke backend.
   - Backend memvalidasi request, meneruskannya ke AI cloud, dan menyimpan/ memperbarui metadata di database cloud.
   - Backend mengembalikan hasil atau ID/status job sesuai pola provider.
   - Frontend menampilkan status dan hasil dengan endpoint backend.
5. Tangani loading, error, retry yang aman, dan response non-2xx. Jangan mengulang POST generasi secara otomatis tanpa idempotency strategy karena bisa membuat generasi/biaya ganda.
6. Definisikan DTO dan response types yang dipakai bersama pada `packages/shared`. Jangan mengimpor kode server-only ke browser.
7. Jangan mengirim secret melalui response API.

## 10. Shared packages

### `packages/shared`

- Nama package: `@batik-ai/shared`.
- Berisi tipe DTO untuk request/response REST, status generasi, konstanta, dan fungsi murni yang digunakan bersama.
- Jangan menaruh kode yang bergantung pada DOM, React, Bun, Elysia, credential, atau environment server.
- Jangan memaksakan shared package jika sebuah tipe hanya dipakai satu sisi.

### `packages/ui` (opsional)

- Nama package: `@batik-ai/ui`.
- Berisi komponen React reusable bila benar-benar digunakan di beberapa area frontend.
- Deklarasikan `react` dan `react-dom` sebagai `peerDependencies` agar tidak memasang React kedua.
- Backend tidak boleh mengimpor package UI.

## 11. Environment dan keamanan

Buat `.env.example` yang hanya berisi nama variabel dan contoh placeholder non-rahasia. Sesuaikan dengan provider yang sudah diputuskan.

Contoh nama variabel backend (jangan mengisi nilai rahasia):

```env
PORT=3000
WEB_ORIGIN=http://localhost:5173
AI_API_BASE_URL=
AI_API_KEY=
AI_MODEL_ID=
DATABASE_URL=
```

Nama variabel final harus mengikuti provider sebenarnya. Jangan menganggap semua variabel tersebut diperlukan jika provider menggunakan mekanisme berbeda.

Aturan keamanan:

- `.env` harus masuk `.gitignore`.
- Secret AI dan database hanya berada di server/cloud secret manager.
- Validasi ukuran dan tipe input.
- Batasi timeout dan ukuran response eksternal.
- Tangani error dan rate limit provider.
- Terapkan autentikasi, otorisasi, dan rate limiting untuk endpoint generasi bila aplikasi memiliki akun atau endpoint berisiko biaya. Jangan mengarang sistem auth sebelum scope ditentukan.
- Jangan log prompt sensitif, token, API key, atau data credential.

## 12. Integrasi desain FigCraft (jika MCP tersedia)

Jika FigCraft MCP aktif dan desain sudah terbuka:

1. Gunakan `inspect_document` dengan `allPages: true` untuk memeriksa semua halaman dan frame.
2. Gunakan `design_context` untuk membaca hierarki layer, nama elemen, dimensi, layout, typography, warna, component, dan informasi responsive yang tersedia.
3. Jangan hanya mengandalkan screenshot atau potongan CSS. Pahami struktur desain agar implementasi HTML semantik dan komponen React tepat.
4. Gunakan `export_assets` untuk mengekspor aset yang benar-benar digunakan ke `apps/web/src/assets/figma/`.
5. Jangan otomatis menganggap empat frame berarti empat route. Tentukan dari desain apakah frame adalah halaman berbeda, state, variasi, atau breakpoint responsive.
6. Implementasikan UI dengan React. Jangan membuat UI di backend.
7. Jangan menambahkan tombol/fitur yang tidak ada pada desain atau requirement. Untuk tombol generate, hubungkan ke endpoint REST setelah kontrak API dibuat.
8. Jika MCP tidak tersedia, selesaikan setup dasar dan laporkan bahwa implementasi visual membutuhkan akses desain/aset.

## 13. TypeScript, kualitas kode, dan dependency

1. Sediakan `tsconfig.base.json` untuk opsi TypeScript bersama yang memang cocok.
2. Aktifkan strict type checking.
3. Hindari `any`; gunakan tipe spesifik atau `unknown` dengan narrowing.
4. Pastikan alias TypeScript, Vite, dan runtime konsisten.
5. Jangan menambahkan dependency hanya untuk memenuhi struktur contoh.
6. Jangan menambahkan Turborepo/Nx pada tahap awal; Bun Workspaces cukup.
7. Dokumentasikan dependency eksternal dan alasan penggunaannya.

## 14. Validasi wajib

Jalankan dari root repository:

```bash
bun install
bun run dev:web
bun run dev:api
bun run typecheck:web
bun run typecheck:api
bun run build:web
```

Jalankan frontend dan backend di terminal terpisah kecuali script paralel root sudah diverifikasi.

Validasi:

- Frontend berjalan pada URL Vite.
- Backend merespons health endpoint dengan JSON.
- Frontend dapat memanggil health endpoint backend tanpa error CORS.
- Typecheck frontend dan backend berhasil.
- Build frontend berhasil.
- Tidak ada secret di frontend atau repository.
- Database cloud dan AI cloud hanya dinyatakan berfungsi setelah koneksi/API benar-benar diuji dengan konfigurasi valid.
- Jika detail provider cloud belum tersedia, catat dengan jelas bahwa integrasi tersebut belum dapat diuji; jangan membuat klaim berhasil.
- Jika FigCraft tersedia, bandingkan implementasi dengan frame desain yang relevan.

## 15. README

Buat atau perbarui `README.md` yang mencakup:

- Tujuan aplikasi: generate motif/desain batik menggunakan prompt.
- Diagram alur React → Elysia REST API → AI inference cloud dan database cloud.
- Struktur monorepo dan tanggung jawab setiap workspace.
- Prasyarat runtime dan cara `bun install`.
- Cara menjalankan frontend/backend.
- URL lokal frontend, API, dan health endpoint.
- Environment variable yang diperlukan.
- Cara menambahkan endpoint REST dan memanggilnya dari frontend.
- Cara mengonfigurasi endpoint AI cloud dan database cloud setelah provider dipastikan.
- Penjelasan bahwa model, dataset, training, dan inference tidak berjalan di monorepo.
- Status integrasi yang sudah berjalan dan yang masih menunggu endpoint/credential/provider.

## 16. Prinsip akhir

- Frontend: React + TypeScript + Vite.
- Backend: Bun + ElysiaJS, REST API saja.
- AI/model/dataset/training/inference: seluruhnya di cloud.
- Database: cloud, diakses backend.
- Browser tidak pernah menerima secret AI/database.
- Tidak ada model atau database lokal sebagai pengganti layanan cloud.
- Jangan memilih provider AI/database/object storage tanpa dasar dari project atau keputusan pengguna.
- Jangan berpura-pura integrasi cloud sudah berfungsi ketika endpoint, credential, dan skema belum tersedia.
- Utamakan implementasi sederhana, modular, type-safe, dan mudah dikembangkan.
