# Kala

**Jadwalkan fokus, selesaikan karya penting.**

Aplikasi ruang fokus dan jadwal harian dengan tampilan modern, minimalis, dan efek *glassmorphism* dalam Bahasa Indonesia.

[![Demo Live](https://img.shields.io/badge/demo-kala--igoy2.vercel.app-2563eb?style=flat-square&logo=vercel&logoColor=white)](https://kala-igoy2.vercel.app)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](./index.html)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](./style.css)
[![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?style=flat-square&logo=javascript&logoColor=000)](./script.js)
[![Vite](https://img.shields.io/badge/Vite-8.x-646CFF?style=flat-square&logo=vite&logoColor=white)](./vite.config.ts)

<!-- Screenshot: tambahkan gambar tampilan aplikasi di sini nanti -->
<!--
![Tampilan Desktop Kala](path/ke-screenshot-desktop.png)
![Tampilan Mobile Kala](path/ke-screenshot-mobile.png)
-->

## Tentang Proyek

**Kala** adalah landing page produk untuk aplikasi perencanaan harian, blok kerja mendalam (*deep work*), dan catatan rapat dalam satu kanvas bersih. Proyek ini dirancang ringan, responsif dari layar mobile 320px hingga desktop lebar, dan ramah aksesibilitas. Seluruh antarmuka aktif saat ini dibangun dengan HTML, CSS, dan JavaScript vanilla yang dibundel/disajikan melalui Vite — tanpa ketergantungan gambar eksternal yang rawan rusak.

## Fitur Utama

- **Navbar responsif & menu mobile**: navigasi satu baris dengan perubahan gaya saat di-scroll, tombol CTA, dan drawer menu mobile yang bisa ditutup dengan tombol `Escape` atau klik di luar area menu.
- **Mode Terang & Gelap (anti-flash)**: mengikuti preferensi sistem (`prefers-color-scheme`), menyimpan pilihan pengguna ke `localStorage` (`kala-theme`), dan menerapkan tema secara sinkron lewat script kecil di `<head>` agar tidak berkedip saat halaman dimuat.
- **Glassmorphism & ambient orb**: latar orb gradient blur yang melayang menggunakan animasi `transform` saja, lengkap dengan fallback warna solid bagi browser tanpa dukungan `backdrop-filter`.
- **Animasi ringan & parallax berlapis**: efek parallax berbasis `requestAnimationFrame` + `{ passive: true }` (dikurangi/dimatikan di perangkat kecil atau sentuh), scroll reveal dengan `IntersectionObserver`, counter angka berformat Indonesia (`14.200+`, `38%`, `4,9/5`), serta dukungan penuh untuk `prefers-reduced-motion`.
- **Pratinjau & showcase interaktif**:
  - Tab interaktif di kartu *Hero* (**Jadwal**, **Fokus** dengan demo timer berjalan, dan **Catatan**).
  - Tab interaktif di bagian *Showcase* (**Tampilan Mingguan** berbasis SVG, **Mode Fokus Penuh**, dan **Ringkasan Tim**).
- **Struktur landing page lengkap**: Hero, logo klien & metrik, 6 kartu fitur bergaya bento, timeline 3 langkah *Cara Kerja*, showcase produk, testimoni, harga 3 paket dengan toggle **Bulanan / Tahunan (Hemat 20%)**, FAQ accordion semantik (`<details>`/`<summary>`), CTA penutup, dan footer.
- **Formulir & modal uji coba aksesibel**: validasi email sisi klien di formulir CTA penutup dan modal pendaftaran (`role="dialog"`, `aria-modal="true"`) dengan umpan balik `aria-live="polite"` tanpa `window.alert`.
- **SEO & aksesibilitas**: meta tag SEO/Open Graph, favicon SVG inline, *skip link* ke konten utama, atribut ARIA (`aria-pressed`, `aria-expanded`, `aria-selected`), dan fokus keyboard yang jelas.

## Tech Stack

### Digunakan aktif pada halaman Kala
- **HTML5 semantik** (`index.html`) + ikon SVG inline
- **CSS3 modular** (`style.css`) dengan CSS Custom Properties, Grid/Flexbox, dan design token
- **JavaScript Vanilla (ES)** (`script.js`) tanpa library animasi eksternal
- **Google Fonts**: `Bricolage Grotesque` & `Plus Jakarta Sans` (`display=swap`)
- **Vite 8** (`vite.config.ts`) untuk dev server dan build produksi ke folder `dist/`

### Tersedia di template `package.json` (belum dipakai di UI aktif)
Repositori ini berbasis template Vite sehingga `package.json` juga menyertakan `react`, `react-dom`, `tailwindcss`, `@tailwindcss/vite`, `@vitejs/plugin-react`, `typescript`, `lucide-react`, `express`, `dotenv`, `tsx`, dan `@google/genai`. Folder `src/` (`App.tsx`, `main.tsx`, `index.css`) saat ini masih berupa placeholder bawaan dan tidak dimuat oleh `index.html`.

## Demo Live

Coba langsung tampilan Kala di:

**[https://kala-igoy2.vercel.app](https://kala-igoy2.vercel.app)**

## Cara Menjalankan di Lokal

Proyek ini memakai **npm** (`package-lock.json` tersedia dan terverifikasi untuk build Vercel). Jika Anda lebih suka **bun**, file `bun.lock` juga tersedia di root.

1. **Clone repositori**
   ```bash
   git clone <url-repositori-anda>
   cd <nama-folder-repo>
   ```

2. **Install dependency**
   ```bash
   npm install
   ```
   *(Alternatif dengan Bun: `bun install`)*

3. **Siapkan file environment (opsional)**
   ```bash
   cp .env.example .env
   ```
   Landing page saat ini bersifat statis sisi klien, jadi halaman tetap berjalan penuh tanpa mengisi nilai API key di `.env`.

4. **Jalankan server pengembangan**
   ```bash
   npm run dev
   ```
   Buka `http://localhost:3000` di browser.

5. **Perintah lain yang tersedia**
   ```bash
   npm run build    # Build produksi ke folder dist/
   npm run preview  # Pratinjau hasil build secara lokal
   npm run lint     # Pengecekan tipe TypeScript (tsc --noEmit)
   npm run clean    # Menghapus folder dist dan server.js jika ada
   ```

## Environment Variables

Berdasarkan file `.env.example`, terdapat dua variabel environment bawaan template:

| Variabel | Keterangan | Status saat ini |
| --- | --- | --- |
| `GEMINI_API_KEY` | Kunci API untuk panggilan Gemini AI (pada lingkungan AI Studio disuntikkan otomatis melalui panel *Secrets*). | Opsional — belum dipanggil oleh landing page aktif. |
| `APP_URL` | URL tempat aplikasi di-host (untuk tautan *self-referential*, callback OAuth, atau endpoint API). | Opsional — belum dipakai oleh landing page aktif. |

Jangan pernah memasukkan nilai API key asli ke dalam repo atau file `README.md`. Simpan selalu di file `.env` lokal (sudah diabaikan oleh `.gitignore`) atau di pengaturan *Environment Variables* platform deploy Anda.

## Struktur Folder

```text
.
├── index.html          # Halaman utama Kala (11 section, meta SEO/OG, script anti-flash tema)
├── style.css           # Stylesheet utama (design token, mode terang/gelap, glassmorphism, responsif)
├── script.js           # Logika interaksi (tema, parallax, reveal, counter, tab, harga, form & modal)
├── vite.config.ts      # Konfigurasi Vite + hook salin script.js & src/assets ke dist/ saat build
├── package.json        # Daftar script dan dependency proyek
├── package-lock.json   # Lockfile npm untuk instalasi konsisten (termasuk di Vercel)
├── bun.lock            # Lockfile Bun bawaan template
├── tsconfig.json       # Konfigurasi TypeScript
├── metadata.json       # Metadata nama dan deskripsi proyek
├── .env.example        # Contoh variabel environment (tanpa nilai rahasia)
├── .gitignore          # Daftar file/folder yang diabaikan Git
└── src/                # Placeholder bawaan template React/Tailwind (belum dimuat di index.html)
    ├── App.tsx
    ├── index.css
    └── main.tsx
```

## Deploy ke Vercel

1. Push repositori ini ke GitHub, GitLab, atau Bitbucket (pastikan `package-lock.json` ikut ter-commit).
2. Buka dashboard [Vercel](https://vercel.com), klik **Add New → Project**, lalu impor repositori ini.
3. Gunakan pengaturan build berikut:
   - **Framework Preset**: `Vite`
   - **Install Command**: `npm install` (default)
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Klik **Deploy**. Plugin di `vite.config.ts` otomatis menyalin `script.js` ke dalam `dist/` bersama `index.html` dan CSS hasil bundel di `dist/assets/`.

> **Catatan:** Karena `index.html`, `style.css`, dan `script.js` di root berdiri sendiri tanpa framework, ketiga file tersebut juga dapat di-host langsung sebagai situs statis murni (misalnya lewat GitHub Pages) jika tidak membutuhkan pipeline Vite.

## Lisensi & Kredit

- **Kredit**: Dibuat sebagai proyek antarmuka **Kala** (*Ruang Fokus & Jadwal Harian*). Tipografi menggunakan **Bricolage Grotesque** dan **Plus Jakarta Sans** dari Google Fonts; seluruh ikon dan ilustrasi jadwal dibuat menggunakan SVG inline.
- **Lisensi**: File boilerplate di `src/App.tsx` mencantumkan header `SPDX-License-Identifier: Apache-2.0`. Belum terdapat file `LICENSE` terpisah di root repositori — silakan tambahkan file `LICENSE` sesuai lisensi yang Anda pilih untuk distribusi publik.
