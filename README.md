<p align="left">
  <img src="./frontend/public/lumina-logo.png" alt="Lumina Logo" width="72" height="72" />
</p>

# Lumina v5.0 | Workspace & Enterprise Admin Template

**Lumina** adalah sistem ruang kerja presisi (*Precision Operational Workspace*) dan konsol enterprise berbasis **React 19**, **TypeScript 7**, serta **Tailwind CSS v4** dengan bahasa desain khas **True Carbon Obsidian** & **Warm Alabaster**.

Dirancang dengan prinsip **Clean Code**, **SOLID**, aksesibilitas **WCAG AA**, serta optimasi bundling **Vite 8 (Rolldown)** sehingga ukuran bundel inti tetap ringan (`~23 kB` gzip) dan perpindahan halaman terasa instan.

---

## Fitur Utama

### 1. Linear-Inspired Landing Page & Live Demo Launcher
- **Bounded Context Terisolasi (`src/landing/`)**: Landing page arsitektural yang memuat panduan instalasi cepat, spesifikasi SOLID/DDD, changelog, serta peluncur **Live Preview** interaktif ke seluruh **21 modul ekosistem Lumina**.
- **Stylesheet Mandiri (`src/landing/styles/landing.css`)**: CSS Landing Page dipisah sepenuhnya dari `src/index.css` milik Admin Template dan di-compile menjadi berkas chunk CSS tersendiri (`LandingPage-*.css`, `3.75 kB` gzip).

### 2. Shell & Navigasi Arsitektural
- **3-Pane Workspace Shell**: Compact Icon Rail (`54px`), Collapsible Multi-Level Sidebar (`236px`), dan Contextual Right Inspector (`308px` dengan *smart auto-docking*).
- **4 Layout Presets**: *Workspace 3-Pane*, *Collapsed Sidebar*, *Top Navigation*, dan *Boxed Container* (`1440px`), disertai opsi *Fixed Navbar* & *Fixed Footer* yang tersimpan di `localStorage`.
- **Command Palette (`⌘K` / `Ctrl+K`)**: Pencarian cepat ke seluruh halaman, modul operasional, maupun *work item* menggunakan navigasi keyboard penuh (`ArrowUp`, `ArrowDown`, `Enter`, `Escape`).
- **Dual Theme (WCAG AA Verified)**: Mode **Dark (True Carbon)**, **Light (Warm Alabaster)**, dan **System Auto** dengan rasio kontras terverifikasi (`5.29:1` hingga `17.17:1`).
- **Mobile-First Drawer (`< 768px`)**: Responsif penuh tanpa *horizontal overflow* dengan *tap target* ramah sentuhan.

### 3. Ekosistem 21 Modul Operasional & Enterprise
- **Dashboards**:
  - **Workspace v1**: Ringkasan sprint, kartu metrik *micro-grid*, *Workload* ring, *Cycle Capacity* dengan *leader-lines* & *diagonal hatch*, *Team Performance*, *Recent Activity*, dan *Slide-Over Work Item Inspector*.
  - **Analytics & Telemetry v2**: Filter rentang waktu (`24h | 7d | 30d | 90d`), sparkline mulus, grafik kurva `monotone`, donut proporsional, serta tabel persentil latensi endpoint (`p50 / p95 / Apdex`).
  - **Operations & Commerce v3**: Grafik gabungan (`ComposedChart` bar + kurva SLA) dan tabel pengiriman.
- **Components**:
  - **Widgets**: Info Box, Collapsible & Dismissible Card, serta *Direct Chat* interaktif.
  - **Charts**: Area, Grouped Bar, Radar, Padded Donut (`recharts`), dan Hatched Capacity Bars.
  - **UI Elements**: Varian tombol taktil, semantic alerts, modal dialog, *SegmentedTabs* beranimasi pegas, slider, timeline, dan ribbon.
  - **Forms & Wizard**: Validasi form *real-time*, *Tag Builder*, switch aksesibel, dan *Multi-Step Form Wizard*.
  - **Tables & Enterprise DataGrid**: Ditenagai `@tanstack/react-table` v9 dengan multi-sort, filter status, visibilitas kolom, *multi-row selection* + *floating bulk-action bar*, dan ekspor CSV (RFC 4180).
- **Examples & Apps**:
  - **Kanban Board**: *Drag-and-drop* berbasis fisika (`@dnd-kit/core` & `@dnd-kit/sortable`) menggunakan mouse/trackpad maupun keyboard, lengkap dengan `DragOverlay`.
  - **Calendar**: Perencana bulanan interaktif dan penjadwalan agenda harian.
  - **Mailbox**: Alur *Inbox*, baca pesan, dan *Compose*.
  - **Projects & Statement Pages**: Pelacakan progres modul, *deliverable checklist*, dan ringkasan invoice.
  - **Gallery**: Galeri komponen dengan filter kategori dan modal *lightbox*.
  - **Auth, Lockscreen & Diagnostic Views**: *Split-View Enterprise Sign In / Register / Password Reset* (SSO GitHub & Passkey, *Show/Hide Password*), *Session Lockscreen*, serta halaman diagnostik `404` & `500` dengan *Trace ID*.
- **Enterprise & Multi-Level**:
  - **Users, RBAC & API Keys**: Matriks hak akses 4 peran (*Owner, Admin, Editor, Viewer*), direktori operator, serta generator/pencabutan API Key (`lum_live_...`).
  - **System Settings**: Pengaturan identitas aplikasi, manajemen sesi perangkat aktif, kebijakan 2FA, dan pengujian *Outbound Webhook*.
  - **Multi-Level Namespace Explorer (L1, L2, L3)**: Eksplorasi hierarki 3 tingkat rekursif lengkap dengan pewarisan kebijakan (*cascading policy inheritance*).
  - **System Documentation**: Dokumentasi arsitektur SOLID, *click-to-copy* CSS token swatches, dan referensi shortcut keyboard.

---

## Tech Stack & Optimasi Performa

| Kategori | Teknologi | Peran |
| :--- | :--- | :--- |
| **Core UI** | React 19 + TypeScript 7 | Komponen deklaratif dengan keamanan tipe penuh |
| **Bundler** | Vite 8 (Rolldown) | Code-splitting vendor otomatis & HMR instan |
| **Styling** | Tailwind CSS v4 | CSS custom properties (*True Carbon* & *Warm Alabaster*) |
| **Motion** | `motion/react` | Spring physics (`layoutId`), transisi halaman, & `<MotionConfig reducedMotion="user">` |
| **Charts** | `recharts` + `react-is` | Grafik responsif dengan custom floating tooltip |
| **DataGrid** | `@tanstack/react-table` v9 | Headless enterprise table dengan *tree-shaken features* |
| **Drag & Drop** | `@dnd-kit/core` + `sortable` | Kanban drag-and-drop berbasis pointer & keyboard |
| **Notifications** | `sonner` | Stacked toast notifications |
| **Icons** | `@phosphor-icons/react` | Ikon `duotone`, `fill`, & `regular` via *Direct CSR Subpath Plugin* |

### Mengapa Loading Cepat?
1. **Direct CSR Icon Resolution** (`vite.config.ts`): Pre-transform otomatis memetakan import `@phosphor-icons/react` langsung ke modul ikon CSR individual sehingga dev server maupun bundel produksi tidak pernah memuat 3.000+ file ikon yang tidak terpakai.
2. **Isolated Vendor Chunks**: Pustaka berat (`recharts`, `@tanstack/react-table`, `@dnd-kit`, `motion`) dipisah ke dalam chunk vendor tersendiri agar *entry bundle* tetap sangat kecil (`~23 kB` gzip).
3. **Idle Route Prefetching**: Modul halaman sekunder dipanaskan pada saat *browser idle* (`requestIdleCallback`) sehingga klik antar-menu terasa `0ms` tanpa jeda spinner.
4. **Non-Blocking Font Loading**: Google Fonts (`Geist`, `Plus Jakarta Sans`, `Geist Mono`) dimuat secara asinkron tanpa menahan *First Contentful Paint*.

---

## Struktur Folder (Clean Code & SOLID)

```text
adminV5/
├── DESIGN.md                        # Spesifikasi arah desain, palet, tipografi, & rasio kontras
├── fitur.md                         # Spesifikasi arsitektur modul operasional & enterprise
├── README.md                        # Dokumentasi utama proyek Lumina
└── frontend/
    ├── index.html                   # Entry HTML dengan non-blocking font loading
    ├── vite.config.ts               # Konfigurasi Vite 8, CSR icon plugin, & vendor chunking
    └── src/
        ├── types/                   # Kontrak tipe domain (ISP)
        ├── config/                  # Konfigurasi deklaratif menu, rute, & command palette (OCP)
        ├── data/                    # Sample dataset terisolasi
        ├── context/                 # Provider state terfokus: Theme, Layout, Nav, Toast, Workspace (SRP)
        ├── hooks/                   # Custom hooks reusable (localStorage, shortcut, async state)
        ├── utils/                   # Pure utilities (cn class merger, RFC 4180 CSV exporter)
        ├── landing/                 # Bounded context Landing Page terisolasi (DDD & SOLID)
        │   ├── domain/              # Entitas & kontrak tipe Landing Page
        │   ├── data/                # Katalog modul demo, panduan CLI, & metrik terukur
        │   ├── application/         # Controller hook (useLandingController)
        │   ├── components/          # Hero 3D, Interactive Preview, Install Guide, Bento, Catalog
        │   └── styles/landing.css   # Stylesheet mandiri (terpisah dari CSS Admin Template)
        ├── components/
        │   ├── ui/                  # Komponen dasar aksesibel (Button, Card, SegmentedTabs, SlideOver, Modal)
        │   ├── charts/              # Komponen visualisasi Recharts & Hatched Capacity
        │   └── layout/              # Shell aplikasi (AppShell, IconRail, Sidebar, TopNavbar, InspectorPanel)
        └── pages/                   # Modul halaman terpisah yang dimuat secara lazy
```

---

## Cara Menjalankan Proyek

Pastikan **Node.js v20+** dan **npm** sudah terpasang:

```bash
# 1. Masuk ke direktori frontend
cd frontend

# 2. Instal seluruh dependensi
npm install

# 3. Jalankan server pengembangan (HMR)
npm run dev
```

Perintah tambahan untuk produksi dan kualitas kode:

```bash
# Type-check TypeScript & build produksi
npm run build

# Jalankan static linter (oxlint)
npm run lint

# Pratinjau hasil build produksi secara lokal
npm run preview
```

---

## Pintasan Keyboard

| Pintasan | Fungsi |
| :--- | :--- |
| `⌘K` / `Ctrl + K` | Membuka / menutup *Command Palette* global |
| `Escape` | Menutup modal, *Slide-Over Drawer*, atau *Command Palette* |
| `↑` / `↓` + `Enter` | Memilih dan membuka rute atau *work item* pada *Command Palette* |
| `Space` + `Arrow Keys` | Memindahkan kartu pada *Kanban Board* menggunakan keyboard |
