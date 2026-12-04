# Portofolio Ardi Pebriyan

Website portofolio pribadi untuk **Ardi Pebriyan** — Junior Web Developer & Tech Content Creator. Dibangun dengan nuansa dark mode elegan, glassmorphism, tipografi tajam, dan animasi interaktif yang tetap ringan.

## ✨ Fitur

- **Navbar** sticky dengan scroll progress, indikator section aktif, dan menu mobile.
- **Hero** dengan sapaan berdasarkan waktu, typewriter role, kartu profil interaktif, serta CTA.
- **About** berisi profil lengkap, timeline pendidikan (SMK, SMP, SD), statistik animasi, dan tech marquee.
- **Music Vibe** — playlist harian bergaya Spotify dengan simulasi pemutar dan equalizer.
- **Portfolio** dengan tab interaktif (Projects, Tech Stack, Certificates, Content/YouTube) + modal detail proyek.
- **Contact** — form tervalidasi, tombol salin email, dan tautan sosial media.
- **Guestbook** — komentar interaktif dengan foto profil, like, dan hapus; tersimpan di `localStorage`.
- **Footer** dengan copyright 2026 dan tombol kembali ke atas.
- Responsif, mendukung keyboard navigation, `prefers-reduced-motion`, dan semantic HTML.

## 🧰 Tech Stack

- [React 19](https://react.dev/)
- [Vite 8](https://vite.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- Ikon & animasi dibuat manual (inline SVG + CSS) agar tanpa dependensi tambahan.

## 🚀 Menjalankan Proyek

Prasyarat: Node.js 20.19+ (disarankan 22/24) dan npm.

```bash
npm install
npm run dev
```

Buka `http://localhost:5173`.

Build produksi:

```bash
npm run build
npm run preview
```

Hasil build ada di folder `dist/`.

## 📁 Struktur

```text
src/
├─ components/
│  ├─ Navbar.jsx
│  ├─ Hero.jsx
│  ├─ About.jsx
│  ├─ MusicVibe.jsx
│  ├─ Portfolio.jsx
│  ├─ ProjectModal.jsx
│  ├─ Contact.jsx
│  ├─ Comments.jsx
│  ├─ Footer.jsx
│  ├─ icons/index.jsx
│  └─ ui/           # Reveal, SectionHeading, Avatar, Button, Toast, BackgroundFX
├─ data/            # Semua konten terpusat di sini
│  ├─ profile.js
│  ├─ projects.js
│  ├─ stack.js
│  ├─ certificates.js
│  ├─ content.js
│  └─ playlist.js
├─ hooks/           # useInView, useActiveSection, useScrollProgress, dll.
├─ lib/             # helper cn, format, dsb.
├─ App.jsx
├─ main.jsx
└─ index.css        # design token, base style, animasi
```

## ✏️ Kustomisasi Konten

Semua data utama ada di `src/data/`:

| File | Isi |
| --- | --- |
| `profile.js` | Nama, title, bio, pendidikan, statistik, sosial media, email |
| `projects.js` | Detail proyek + konten modal |
| `stack.js` | 10 tech stack, kategori, dan level |
| `certificates.js` | Sertifikat |
| `content.js` | Konten YouTube, TikTok, Instagram, GitHub |
| `playlist.js` | Track Music Vibe |

### Yang perlu diganti sebelum publish

1. **Email** — `src/data/profile.js` → `email`. Saat ini memakai alamat placeholder.
2. **GitHub** — `profile.js` dan `content.js` memakai `https://github.com/ardipebriyan` (placeholder). Sesuaikan dengan username asli.
3. **Sertifikat** — isi `certificates.js` dengan sertifikat asli. Data saat ini adalah contoh yang bisa langsung diganti.
4. **Tahun SMP & SD** — sesuaikan `education` di `profile.js` bila berbeda.
5. **Link demo/repo proyek** — isi `links.demo` dan `links.repo` di `projects.js` (saat ini `null`, UI menampilkan status "segera hadir").
6. **Playlist** — ganti judul/artis di `playlist.js`; tautan Spotify di `profile.spotify`.
7. **Foto profil** — saat ini memakai monogram `AP` yang otomatis. Untuk memakai foto, tambahkan `public/avatar.jpg` lalu sesuaikan komponen `Avatar` di `Hero.jsx`, `About.jsx`, dan `Contact.jsx` dengan prop `src="/avatar.jpg"`.

## 📬 Catatan Integrasi

- **Form kontak** menggunakan `mailto:` sehingga tidak memerlukan backend. Untuk form sungguhan, ganti handler `handleSubmit` di `Contact.jsx` dengan API seperti Formspree, Resend, atau endpoint sendiri.
- **Guestbook** hanya tersimpan di `localStorage` browser pengunjung, bukan database bersama. Untuk komentar real-time, hubungkan ke Supabase, Firebase, atau backend pilihanmu.
- **Music Vibe** adalah simulasi visual; tidak ada audio yang diputar. Untuk pemutar nyata, gunakan Spotify Embed/iFrame API atau file audio sendiri.
- **Foto guestbook** dibatasi 600 KB dan dikonversi ke data URL agar ringan. Tetap perhatikan kuota `localStorage` (±5 MB per origin).

## ☁️ Deploy

Cocok untuk Vercel, Netlify, atau static hosting apa pun:

- **Build command:** `npm run build`
- **Output directory:** `dist`

Untuk Vercel, framework preset **Vite** akan mendeteksi konfigurasi ini otomatis.

## ♿ Aksesibilitas

- Skip link ke konten utama.
- Navigasi tab portfolio mendukung `ArrowLeft`, `ArrowRight`, `Home`, `End`.
- Modal proyek: fokus masuk ke dialog, focus trap, tutup dengan `Escape`/backdrop, dan fokus kembali ke pemicu.
- Animasi dinonaktifkan otomatis saat `prefers-reduced-motion: reduce`.

## 📄 Lisensi

Kode dan desain bebas digunakan untuk kebutuhan portofolio pribadi Ardi Pebriyan. Font menggunakan Google Fonts (Space Grotesk, Inter, JetBrains Mono).
