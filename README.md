# MakeBatik AI - Monorepo Batik AI Generator

Fondasi aplikasi web untuk **generate desain/motif batik berdasarkan prompt pengguna**. Seluruh model AI, dataset, proses training, inference, dan penyimpanan data berjalan di **layanan cloud**; monorepo ini hanya mengelola antarmuka web, REST API aplikasi, dan integrasi server-to-server ke layanan cloud.

## Arsitektur & Alur Sistem

```text
+-----------------------+        REST API (HTTP/JSON)        +------------------------+
|  apps/web             |  ------------------------------->  |  apps/api              |
|  React + Vite + TS    |  <-------------------------------  |  Bun + ElysiaJS        |
|  (Browser Client)     |   VITE_API_BASE_URL + CORS         |  (Server-side API)     |
+-----------------------+                                    +-----------+------------+
                                                                         |
                                                +------------------------+------------------------+
                                                |                                                 |
                                                v                                                 v
                                  +---------------------------+                     +---------------------------+
                                  |   Layanan AI Cloud        |                     |   Database Cloud          |
                                  |   (Model Terlatih &       |                     |   (Metadata Generasi &    |
                                  |    Inference HTTPS)       |                     |    Data Aplikasi)         |
                                  +---------------------------+                     +---------------------------+
```

> **Catatan Arsitektur:** Model AI, dataset batik, training pipeline, dan inference **tidak** berjalan maupun disimpan di dalam monorepo ini. Backend berkomunikasi ke endpoint inference cloud resmi melalui HTTPS menggunakan kredensial server-side.

## Struktur Monorepo

```text
.
├── apps/
│   ├── web/                  # @batik-ai/web - Frontend React + TypeScript + Vite
│   └── api/                  # @batik-ai/api - Backend REST API Bun + ElysiaJS
├── packages/
│   └── shared/               # @batik-ai/shared - DTO, status, dan konstanta bersama
├── package.json              # Root Bun Workspaces scripts
├── tsconfig.base.json        # Konfigurasi strict TypeScript bersama
└── bun.lock                  # Lockfile tunggal Bun di root
```

### Tanggung Jawab Workspace

- **`apps/web` (`@batik-ai/web`)**: UI form prompt, status koneksi API, pemicu request generasi ke backend, polling status jika asinkron, dan penampilan hasil gambar. Tidak pernah menyimpan secret AI atau kredensial database.
- **`apps/api` (`@batik-ai/api`)**: Menyediakan REST API berversi (`/api/v1`), health endpoint (`GET /api/health`), validasi input, pembatasan CORS, penanganan error aman, adaptor layanan AI cloud, dan lapisan repository database cloud.
- **`packages/shared` (`@batik-ai/shared`)**: Tipe DTO request/response REST, status generasi (`pending`, `processing`, `succeeded`, `failed`), dan batasan panjang prompt yang dipakai bersama oleh frontend dan backend.

## Dependency Eksternal

- **`react`, `react-dom`, `vite`, `@vitejs/plugin-react`**: UI library dan bundler frontend modern.
- **`oxlint`**: Linter cepat yang digunakan secara konsisten untuk `apps/web` dan `apps/api`.
- **`elysia`, `@elysiajs/cors`**: Framework HTTP type-safe untuk Bun beserta plugin CORS resmi.
- **`typescript`, `@types/bun`, `@types/react`, `@types/react-dom`, `@types/node`**: Type checking ketat di seluruh workspace.

## Prasyarat & Instalasi

- **Bun** `>= 1.4`
- **Node.js** `>= 20.19` atau `>= 22.12` (dipersyaratkan oleh Vite)

Install seluruh dependency workspace dari root repository:

```bash
bun install
```

## Menjalankan Aplikasi Secara Lokal

Salin file `.env.example` menjadi `.env` pada masing-masing app bila perlu menyesuaikan nilai default:

```bash
cp apps/web/.env.example apps/web/.env
cp apps/api/.env.example apps/api/.env
```

Jalankan backend dan frontend di dua terminal terpisah dari root:

```bash
# Terminal 1 - Backend ElysiaJS
bun run dev:api

# Terminal 2 - Frontend Vite
bun run dev:web
```

### URL Lokal Default

- **Frontend (Vite):** `http://localhost:5173`
- **Backend REST API Base:** `http://localhost:3000/api/v1`
- **Backend Health Endpoint:** `http://localhost:3000/api/health`

## Script Validasi

```bash
bun run typecheck:shared
bun run typecheck:web
bun run typecheck:api
bun run lint:web
bun run lint:api
bun run build:web
```

## Environment Variables

### `apps/web/.env.example`

| Variabel | Default / Contoh | Keterangan |
| --- | --- | --- |
| `VITE_API_BASE_URL` | `http://localhost:3000/api/v1` | Base URL REST API backend yang diakses browser. Jangan taruh secret di variabel `VITE_*`. |

### `apps/api/.env.example`

| Variabel | Default / Contoh | Keterangan |
| --- | --- | --- |
| `PORT` | `3000` | Port HTTP server ElysiaJS. |
| `WEB_ORIGIN` | `http://localhost:5173` | Origin frontend yang diizinkan oleh CORS (dapat dipisah koma). |
| `AI_API_BASE_URL` | _(kosong)_ | Base URL endpoint inference AI cloud resmi. |
| `AI_API_KEY` | _(kosong)_ | API key/token server-side untuk layanan AI cloud. |
| `AI_MODEL_ID` | _(kosong)_ | Identifier model batik yang sudah dilatih di cloud (jika dibutuhkan provider). |
| `AI_REQUEST_TIMEOUT_MS` | `30000` | Timeout request HTTP ke AI cloud (ms). |
| `DATABASE_URL` | _(kosong)_ | Connection string / endpoint database cloud. |

## Cara Menambah Endpoint REST & Memanggilnya dari Frontend

1. Definisikan tipe request/response DTO bersama di `packages/shared/src/index.ts`.
2. Tambahkan validasi input, service, dan route baru pada `apps/api/src/routes/v1/`, lalu daftarkan pada `apps/api/src/app.ts`.
3. Tambahkan fungsi request pada `apps/web/src/services/apiClient.ts` menggunakan `API_BASE_URL` agar seluruh pemanggilan API terpusat.

## Konfigurasi AI Cloud & Database Cloud

Saat provider resmi sudah diputuskan:

1. **AI Cloud:** Implementasikan adapter `AiProvider` di `apps/api/src/services/ai/` menggunakan `fetch` (atau SDK resmi provider) dengan timeout, validasi response, dan error mapping sesuai kontrak API endpoint inference sebenarnya. Daftarkan adapter tersebut di `apps/api/src/app.ts` menggantikan `UnconfiguredAiProvider`.
2. **Database Cloud:** Implementasikan interface `GenerationRepository` di `apps/api/src/repositories/` sesuai SDK/driver resmi database cloud pilihan (dan simpan URL/key gambar di object storage cloud jika hasil gambar bersifat permanen). Daftarkan repository tersebut di `apps/api/src/app.ts` menggantikan `UnconfiguredCloudDatabaseRepository`.
3. Isi kredensial nyata pada `apps/api/.env` atau secret manager deployment (jangan pernah commit `.env`).

## Status Integrasi Saat Ini

- **Sudah berjalan:**
  - Struktur monorepo Bun Workspaces (`apps/web`, `apps/api`, `packages/shared`).
  - Frontend React + TypeScript + Vite terhubung ke `GET /api/health` dan siap memanggil `/api/v1/generations`.
  - Backend ElysiaJS dengan validasi schema, pembatasan CORS via `WEB_ORIGIN`, dan error handling aman.
- **Menunggu keputusan & kredensial provider:**
  - **Layanan AI Cloud:** Endpoint inference, API key, dan kontrak parameter/response model belum ditentukan (saat ini menggunakan `UnconfiguredAiProvider` yang mengembalikan HTTP `503`).
  - **Database Cloud:** Provider database cloud, kredensial `DATABASE_URL`, dan skema tabel/koleksi belum ditentukan (saat ini menggunakan `UnconfiguredCloudDatabaseRepository` yang mengembalikan HTTP `503`).
