# Admin Dashboard — Penjelasan Proyek (Rinci)

Dokumen ini menjelaskan struktur, arsitektur, dan tujuan file pada proyek Admin Dashboard yang berada di folder `admin-dashboard`.

## Ringkasan Proyek

Proyek ini adalah antarmuka administrasi sederhana berbasis React + Vite + Tailwind CSS. Tujuan utamanya adalah menyediakan komponen tata letak (header, sidebar), formulir, dan tabel untuk menampilkan serta mengelola data (blog, kategori, kontak, anggota, proyek, stack).

## Teknologi Utama

- React (JSX)
- Vite (dev server & bundling)
- Tailwind CSS (utility-first styling)
- PostCSS

## Cara Menjalankan (Development)

1. Pasang dependensi:

```bash
npm install
```

2. Jalankan server development:

```bash
npm run dev
```

3. Build untuk produksi:

```bash
npm run build
```

4. Preview hasil build:

```bash
npm run preview
```

> Pastikan Node.js terpasang dan versi yang kompatibel dengan dependensi proyek.

## Struktur Folder (Ringkas)

- `index.html` — entry HTML untuk Vite.
- `package.json` — skrip dan dependensi.
- `vite.config.js` — konfigurasi Vite.
- `tailwind.config.js` — konfigurasi Tailwind.
- `postcss.config.js` — konfigurasi PostCSS.
- `src/` — kode sumber aplikasi.
  - `main.jsx` — bootstrapping React (render root).
  - `App.jsx` — komponen root (jika ada logika routing/global, biasanya di sini).
  - `index.css` — import Tailwind base/utilities dan style global.
  - `dashadmin/AdminDashboard.jsx` — halaman dashboard utama (container untuk layout + komponen tabel).
  - `components/` — komponen UI terpisah:
    - `layout/` — komponen tata letak (Header, Sidebar).
    - `forms/` — komponen form (FormFields.jsx untuk field/form generik).
    - `tables/` — komponen tabel untuk berbagai entitas (BlogTable, CategoriesTable, ContactsTable, MembersTable, ProjectsTable, StackMembersTable, StacksTable).

> Penjelasan file-file berikut menyertakan peran dan alur data umum.

## Penjelasan File & Komponen (Rinci)

### `src/main.jsx`
- Tugas: Mount aplikasi React ke DOM root.
- Biasanya berisi import `index.css`, `App.jsx` atau route provider, dan `ReactDOM.createRoot(...).render(<App />)`.
- Catatan: Jika menggunakan provider (context, router), ini adalah tempatnya.

### `src/App.jsx`
- Tugas: Komponen utama aplikasi.
- Peran: Menyediakan routing atau tata letak global jika proyek dikembangkan lebih jauh.
- Jika tidak ada routing, bisa langsung menampilkan `AdminDashboard`.

### `src/index.css`
- Tugas: Mengimpor direktif Tailwind (`@tailwind base; @tailwind components; @tailwind utilities;`) dan menaruh style global.
- Jika perlu override gaya Tailwind, lakukan di file ini.

### `src/dashadmin/AdminDashboard.jsx`
- Tugas: Halaman dashboard utama.
- Peran rinci:
  - Mengatur tata letak halaman (biasanya menggabungkan `Header` dan `Sidebar`).
  - Menyediakan area konten di mana komponen tabel (mis. `BlogTable`, `ProjectsTable`) dirender.
  - Mengelola state lokal untuk pemilihan menu/halaman yang aktif, atau menerima data via props/context.
- Alur data: Jika ada API, panggil fetch/axios di sini atau di hook terpisah, lalu teruskan data ke komponen tabel.

### `src/components/layout/Header.jsx`
- Tugas: Header atas aplikasi.
- Isi umum: Judul aplikasi, tombol user/logout, search kecil, notifikasi.
- Style: Dibangun dengan utilitas Tailwind untuk responsivitas.

### `src/components/layout/Sidebar.jsx`
- Tugas: Navigasi samping.
- Peran: Menampilkan link menu (Dashboard, Blog, Projects, Members, Stacks, Contacts, dst.).
- Interaksi: Mengendalikan state pilihan aktif dan memberikan callback untuk mengubah tampilan halaman.

### `src/components/forms/FormFields.jsx`
- Tugas: Kumpulan field/form input yang dapat digunakan ulang.
- Isi umum: Input teks, textarea, select, checkbox, validasi dasar.
- Cara pemakaian: Import dan gunakan di formulir entitas untuk konsistensi UI.

### `src/components/tables/*.jsx` (BlogTable, CategoriesTable, ContactsTable, MembersTable, ProjectsTable, StackMembersTable, StacksTable)
- Tugas: Menampilkan data berupa tabel dengan kolom relevan per entitas.
- Fitur yang biasanya ada:
  - Pagination sederhana atau load more
  - Sorting per kolom
  - Tombol aksi (Edit, Delete, View)
  - Checkbox untuk multi-select
- Rekomendasi: Pisahkan logika fetch data ke hook (`useFetch` atau `useData`) agar komponen tabel bersih dan fokus pada rendering.

## Alur Data & State Management

- Saat ini proyek tampak menggunakan state lokal (React state) pada level komponen.
- Untuk skala lebih besar: gunakan Context API atau state manager (Redux / Zustand) agar shared state seperti user session atau global filters mudah diakses.

## Pengembangan & Penyesuaian

- Menambah entitas baru: Buat komponen tabel baru di `components/tables/`, tambahkan rute/menu di `Sidebar.jsx`, dan tambahkan halaman render di `AdminDashboard.jsx`.
- Styling: Ubah `tailwind.config.js` untuk menambahkan theme, colors, atau plugin Tailwind.
- Form validation: Bisa menambahkan library seperti `react-hook-form` + `yup` untuk validasi yang lebih rapi.

## Testing

- Tidak ada setup testing bawaan. Disarankan menambahkan `vitest` atau `Jest` + `React Testing Library` untuk unit/component tests.

## Build & Deployment

- Build menghasilkan folder `dist/` oleh Vite.
- Deployable ke static hosts seperti Netlify, Vercel, atau layanan hosting statis lain.

## Kontribusi

- Ikuti konvensi penamaan komponen di `src/components/`.
- Buat branch feature untuk perubahan besar, dan ajukan pull request dengan deskripsi yang jelas.

## Catatan Tambahan untuk Pengembang

- Jika menambahkan panggilan API, simpan URL dasar di `.env` (misal `VITE_API_BASE_URL`), dan akses via `import.meta.env.VITE_API_BASE_URL`.
- Untuk optimasi performa, gunakan code-splitting dengan dynamic `import()` pada rute/komponen berat.


