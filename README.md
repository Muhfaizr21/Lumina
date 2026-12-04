<div align="center">
  <img src="./frontend/public/lumina-logo.png" alt="Lumina Logo" width="84" height="84" />
  <h1>Lumina v5.0</h1>
  <p><strong>Precision Operational Workspace &amp; Enterprise Console System</strong></p>
  <p>
    <img src="https://img.shields.io/badge/React-19.3-111115?style=flat-square&logo=react&logoColor=61DAFB" alt="React 19.3" />
    <img src="https://img.shields.io/badge/TypeScript-7.0-111115?style=flat-square&logo=typescript&logoColor=3178C6" alt="TypeScript 7" />
    <img src="https://img.shields.io/badge/Vite-8.4-111115?style=flat-square&logo=vite&logoColor=646CFF" alt="Vite 8" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-v4-111115?style=flat-square&logo=tailwindcss&logoColor=06B6D4" alt="Tailwind CSS v4" />
    <img src="https://img.shields.io/badge/Accessibility-WCAG_AA-0d1f18?style=flat-square" alt="WCAG AA Verified" />
  </p>
</div>

<p align="center">
  <strong>Lumina</strong> adalah sistem ruang kerja presisi dan konsol operasional enterprise berbasis <strong>React 19</strong>, <strong>TypeScript</strong>, dan <strong>Tailwind CSS v4</strong>.<br />
  Menggabungkan pengalaman <em>product landing</em> arsitektural yang terisolasi dengan <strong>21 modul konsol interaktif</strong> dalam bahasa desain khas <em>True Carbon Obsidian</em> dan <em>Warm Alabaster</em>.
</p>

<p align="center">
  <img src="./docs/screenshots/workspace-dashboard.jpg" alt="Lumina Workspace Core v1 (True Carbon Dark)" width="100%" />
</p>

---

## Visual Showcase

<table>
  <tr>
    <td width="50%" valign="top">
      <strong>Architectural Landing &amp; Quickstart</strong><br />
      <sub>Halaman publik bergaya editorial dengan CSS terisolasi (<code>landing.css</code>) dan peluncur langsung ke seluruh modul.</sub>
      <br /><br />
      <img src="./docs/screenshots/landing-hero.jpg" alt="Lumina Landing Hero" width="100%" />
    </td>
    <td width="50%" valign="top">
      <strong>21-Module Live Preview Catalog</strong><br />
      <sub>Pencarian instan, filter kategori, dan navigasi satu klik menuju setiap rute konsol interaktif.</sub>
      <br /><br />
      <img src="./docs/screenshots/landing-modules.jpg" alt="Lumina 21-Module Catalog" width="100%" />
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong>Telemetry Console (Analytics v2)</strong><br />
      <sub>Kurva throughput Recharts, rasio kanal trafik, serta tabel persentil latensi endpoint (<code>p50 / p95 / Apdex</code>).</sub>
      <br /><br />
      <img src="./docs/screenshots/analytics-telemetry.jpg" alt="Lumina Analytics Telemetry" width="100%" />
    </td>
    <td width="50%" valign="top">
      <strong>Enterprise DataGrid (TanStack v9)</strong><br />
      <sub>Multi-sort, visibilitas kolom, filter cepat, seleksi massal, dan ekspor CSV berstandar RFC 4180.</sub>
      <br /><br />
      <img src="./docs/screenshots/tanstack-datagrid.jpg" alt="Lumina TanStack DataGrid v9" width="100%" />
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong>Physics Sprint Kanban</strong><br />
      <sub>Perpindahan kartu lintas kolom berbasis <code>@dnd-kit</code> dengan dukungan pointer maupun keyboard penuh.</sub>
      <br /><br />
      <img src="./docs/screenshots/kanban-board.jpg" alt="Lumina Kanban Board" width="100%" />
    </td>
    <td width="50%" valign="top">
      <strong>Warm Alabaster Light Mode</strong><br />
      <sub>Dual-theme (Dark, Light, System Auto) dengan rasio kontras WCAG AA terverifikasi di seluruh komponen.</sub>
      <br /><br />
      <img src="./docs/screenshots/workspace-light.jpg" alt="Lumina Light Theme" width="100%" />
    </td>
  </tr>
</table>

---

## Mengapa Lumina?

1. **Bounded Context &amp; CSS Terisolasi Penuh (DDD &amp; SOLID)**
   - Landing page dienkapsulasi di `frontend/src/landing/` dengan stylesheet mandiri `landing.css` (`3.86 kB` gzip), terpisah total dari `index.css` milik konsol workspace.
   - Pemisahan tanggung jawab state melalui 5 provider terfokus (`ThemeContext`, `LayoutContext`, `NavigationContext`, `ToastContext`, `WorkspaceDataContext`).
2. **Kecepatan Muat &amp; Bundel Inti Ringan**
   - **Direct CSR Icon Resolution** (`vite.config.ts`): Plugin pre-transform otomatis mengarahkan impor `@phosphor-icons/react` ke modul CSR individual, menjaga *entry chunk* tetap **~14.6 kB gzip**.
   - **Isolated Vendor Chunks &amp; Idle Prefetching**: Pustaka berat (`recharts`, `@tanstack/react-table`, `@dnd-kit`, `motion`) dimuat terpisah dan dipanaskan saat *browser idle* agar perpindahan antar-modul terasa instan.
3. **4 Preset Shell Adaptif &amp; Aksesibilitas WCAG AA**
   - Beralih secara langsung antara mode **3-Pane Workspace**, **Collapsed Mini Rail**, **Top Navigation**, dan **Boxed Container (`1440px`)** lengkap dengan **Command Palette (`⌘K` / `Ctrl+K`)**.

---

## Ekosistem 21 Modul Terintegrasi

| Domain | Modul Tersedia | Kapabilitas Utama |
| :--- | :--- | :--- |
| **Dashboards &amp; Shell** | `Workspace Core v1`, `Telemetry Console v2`, `Commerce & SLA v3`, `Adaptive Shell` | Ringkasan kapasitas 240h, grafik Recharts, kurva SLA, 4 preset tata letak |
| **Components &amp; Data** | `Metric Widgets`, `Data Visualization`, `Design Primitives`, `Forms & Wizard`, `Enterprise Grid` | TanStack Table v9 + CSV export, multi-step wizard, tabs beranimasi pegas, Sonner toast |
| **Operations &amp; Apps** | `Sprint Kanban`, `Release Calendar`, `Unified Inbox`, `Project Ledger`, `Media Vault`, `Identity & Diagnostics` | Drag-and-drop `@dnd-kit`, kalender sprint, split mailbox, layar Auth + `404` / `500` |
| **Enterprise &amp; System** | `Access & RBAC`, `System Preferences`, `Architecture Guide`, `Namespace Tree (L1 - L3)` | Matriks izin 4 peran + generator API key, manajemen sesi &amp; webhook, pohon navigasi rekursif |

---

## Tech Stack

| Kategori | Teknologi | Peran |
| :--- | :--- | :--- |
| **Core UI** | React 19.3 + TypeScript 7 | Komponen deklaratif dengan keamanan tipe ketat |
| **Bundler** | Vite 8.4 (Rolldown) | Pemisahan chunk vendor otomatis &amp; HMR cepat |
| **Styling** | Tailwind CSS v4 | Token tema *True Carbon* &amp; *Warm Alabaster* + CSS Landing terpisah |
| **Motion** | `motion/react` | Animasi transisi halus dengan `<MotionConfig reducedMotion="user">` |
| **Charts** | `recharts` + `react-is` | Area, Line, Bar, Radar, Composed, dan Donut chart responsif |
| **DataGrid** | `@tanstack/react-table` v9 | Headless table dengan *tree-shaken features* &amp; ekspor CSV |
| **Drag &amp; Drop** | `@dnd-kit/core` + `sortable` | Papan Kanban dengan sensor pointer &amp; keyboard |
| **Icons &amp; Toast** | `@phosphor-icons/react` + `sonner` | Ikon CSR ringan &amp; notifikasi bertumpuk |

---

## Struktur Direktori

```text
Lumina/
├── DESIGN.md                        # Spesifikasi arah desain, palet warna, tipografi, & rasio kontras
├── fitur.md                         # Spesifikasi arsitektur modul operasional & enterprise
├── README.md                        # Dokumentasi utama proyek Lumina
├── docs/screenshots/                # Tangkapan layar resolusi tinggi untuk dokumentasi
└── frontend/
    ├── index.html                   # Entry HTML dengan non-blocking font loading
    ├── vite.config.ts               # Konfigurasi Vite 8, CSR icon plugin, & vendor chunking
    └── src/
        ├── landing/                 # Bounded context Landing Page terisolasi (DDD & SOLID)
        │   ├── domain/              # Entitas & kontrak tipe Landing Page
        │   ├── data/                # Katalog 21 modul demo & panduan CLI
        │   ├── application/         # Controller hook (useLandingController)
        │   ├── components/          # Hero, Install CLI, Telemetry, 21-Module Grid, Diff, Footer
        │   └── styles/landing.css   # Stylesheet mandiri (terpisah dari CSS Admin)
        ├── config/                  # Konfigurasi deklaratif rute, sidebar, & Cmd+K (OCP)
        ├── context/                 # Provider state terfokus (SRP)
        ├── components/              # Primitif UI, Recharts, dan 3-Pane Shell
        └── pages/                   # 21 modul halaman yang dimuat secara lazy
```

---

## Cara Menjalankan Proyek

Pastikan **Node.js v20+** dan **npm** sudah terpasang:

```bash
# 1. Clone repositori dan masuk ke direktori frontend
git clone https://github.com/Muhfaizr21/Lumina.git
cd Lumina/frontend

# 2. Instal seluruh dependensi
npm install

# 3. Jalankan server pengembangan (HMR)
npm run dev
```

Perintah untuk verifikasi kualitas kode dan *build* produksi:

```bash
# Pemeriksaan statis (oxlint)
npm run lint

# Type-check TypeScript & build produksi
npm run build

# Pratinjau bundel produksi secara lokal
npm run preview
```

---

## Pintasan Keyboard

| Pintasan | Fungsi |
| :--- | :--- |
| `⌘K` / `Ctrl + K` | Membuka / menutup *Command Palette* global |
| `Escape` | Menutup modal, *Slide-Over Drawer*, atau *Command Palette* |
| `↑` / `↓` + `Enter` | Memilih rute atau *work item* pada *Command Palette* |
| `Space` + `Arrow Keys` | Memindahkan kartu pada *Sprint Kanban* menggunakan keyboard |
