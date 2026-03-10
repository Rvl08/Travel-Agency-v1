# 🌿 NusaStay — Domestic Travel & Stay Platform

> *Temukan ritme alam Anda bersama kami.*

NusaStay adalah platform agen wisata domestik modern yang dirancang untuk segmen **backpacker** dan **keluarga**. Website ini menampilkan pengalaman browsing yang imersif dengan estetika *muted & dreamy*, animasi halus, dan interaksi tingkat lanjut — mencerminkan semangat petualangan kepulauan Nusantara dengan sentuhan modern dan minimalis.

---

## ✨ Fitur Utama

| Seksi | Deskripsi |
|---|---|
| **Hero Section** | Full-viewport dengan background imersif dan form pencarian destinasi |
| **About** | Pengenalan brand NusaStay beserta nilai-nilai inti |
| **Destinations** | Kartu destinasi unggulan (Ubud Bali, Pulau Komodo, dll.) |
| **Packages** | Paket wisata dengan detail harga, durasi, dan fasilitas |
| **Testimonials** | Ulasan dari wisatawan yang telah menggunakan layanan NusaStay |
| **Travel Journal** | Artikel & cerita perjalanan untuk inspirasi wisata |
| **Footer** | Navigasi cepat, kontak, dan informasi brand |

### 🎨 Design Highlights
- **Transparent Navbar** yang bertransisi menjadi solid saat scroll melewati Hero
- **Custom Cursor** dengan efek `mix-blend-mode: difference`
- **Smooth Scrolling** premium menggunakan Lenis (terasa halus dan *buttery*)
- **Framer Motion** untuk transisi dan animasi komponen yang fluid
- **GSAP + ScrollTrigger** untuk efek parallax presisi tinggi
- Palet warna *Muted & Earthy*: Sage Mist, Warm Stone, Soft Parchment, Deep Earth

---

## 🛠️ Tech Stack

| Kategori | Teknologi |
|---|---|
| **Framework** | React 19 (Functional Components & Hooks) |
| **Language** | TypeScript |
| **Build Tool** | Vite 7 |
| **Styling** | Tailwind CSS v4 |
| **Motion & Animation** | Framer Motion, GSAP + ScrollTrigger |
| **Smooth Scroll** | Lenis (`@studio-freight/lenis`) |
| **State Management** | Zustand |
| **Icons** | Lucide React |
| **Fonts** | Fraunces (Heading) & Plus Jakarta Sans / Outfit (Body) via `@fontsource` |
| **Utilities** | clsx, tailwind-merge |

---

## 🚀 Panduan Instalasi & Menjalankan Proyek

### Prasyarat

Pastikan Anda telah menginstal perangkat berikut di sistem Anda:

- **Node.js** `>= 18.x` — [Download Node.js](https://nodejs.org/)
- **pnpm** `>= 8.x` *(package manager yang digunakan di proyek ini)*

  Instal pnpm secara global jika belum ada:
  ```bash
  npm install -g pnpm
  ```

### Langkah Instalasi

**1. Clone Repository**
```bash
git clone https://github.com/<your-username>/nusastay.git
cd nusastay
```

**2. Install Dependencies**
```bash
pnpm install
```

**3. Jalankan Development Server**
```bash
pnpm dev
```

Buka browser Anda dan akses **`http://localhost:5173`**

---

## 📦 Scripts yang Tersedia

| Perintah | Fungsi |
|---|---|
| `pnpm dev` | Menjalankan development server dengan Hot Module Replacement (HMR) |
| `pnpm build` | Melakukan type-check TypeScript lalu mem-build untuk produksi (`/dist`) |
| `pnpm preview` | Menjalankan preview server dari hasil build produksi |
| `pnpm lint` | Menjalankan ESLint untuk memeriksa kualitas kode |

---

## 📁 Struktur Proyek

```
nusastay/
├── public/               # Aset statis (favicon, dll.)
├── src/
│   ├── assets/           # Gambar dan media lokal
│   ├── components/       # Semua komponen React
│   │   ├── Navbar.tsx    # Navigasi dengan transparent/solid state
│   │   ├── Hero.tsx      # Seksi utama (full-viewport)
│   │   ├── About.tsx     # Tentang NusaStay
│   │   ├── Destinations.tsx  # Kartu destinasi wisata
│   │   ├── Packages.tsx  # Paket wisata & harga
│   │   ├── Testimonials.tsx  # Ulasan pengguna
│   │   ├── Journal.tsx   # Artikel perjalanan
│   │   └── Footer.tsx    # Footer website
│   ├── App.tsx           # Root component (Lenis smooth scroll, custom cursor)
│   ├── main.tsx          # Entry point React
│   ├── index.css         # Global styles & Tailwind directives
│   └── App.css           # App-level styles
├── index.html            # HTML template
├── vite.config.ts        # Konfigurasi Vite
├── tailwind.config.*     # Konfigurasi Tailwind CSS
├── tsconfig.json         # Konfigurasi TypeScript
└── package.json          # Dependensi & scripts
```

---

## 🎨 Design System

### Color Palette

| Nama | Hex | Kesan |
|---|---|---|
| **Sage Mist** *(Primary)* | `#8DAA9D` | Menenangkan, mewakili hutan & pegunungan |
| **Warm Stone** *(Secondary)* | `#C2B2A3` | Organik, mewakili elemen tanah & pasir |
| **Soft Parchment** *(Background)* | `#FAF9F6` | Bersih, minimalist, lebih hangat dari putih murni |
| **Deep Earth** *(Text/Accent)* | `#3E3B39` | Pengganti hitam untuk kesan *dreamy* |

### Typography
- **Heading:** [Fraunces](https://fonts.google.com/specimen/Fraunces) — Soft Serif, elegan & berkarakter
- **Body:** [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) — Geometric Sans-serif, modern & bersih

---

## 📄 Lisensi

Proyek ini dibuat untuk keperluan pembelajaran dan portofolio. Seluruh konten dan aset bersifat fiktif.
