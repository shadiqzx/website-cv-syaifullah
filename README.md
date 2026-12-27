# Website Digital Curriculum Vitae — Syaifullah Asshadiq

Website CV digital interaktif berbasis **Next.js**, **Tailwind CSS**, **Framer Motion**, dan **Three.js**.

## Fitur Utama
- **3D Studio Hero:** Objek 3D WebGL interaktif (Three.js) dengan toggle *Wireframe* dan *Kartu ID Pass* yang bisa diputar 3D.
- **Mode HR Ringkas & Cetak PDF:** Saklar cepat ke tampilan CV satu halaman yang bersih serta siap cetak menjadi PDF.
- **Etalase Karya & Sertifikat:** Filter kategori dan modal detail untuk portofolio maupun sertifikat prestasi.
- **Data Terpusat:** Semua isi CV dikelola dari satu file di `src/data/cvData.ts`.

## Cara Mengisi Data & Gambar
1. Simpan foto profil atau gambar karya/sertifikat di folder `public/images/` (misalnya `public/images/profile.jpg`).
2. Edit file `src/data/cvData.ts` untuk memperbarui deskripsi pengalaman, daftar software (`tools`), karya (`projects`), sertifikat (`certificates`), dan tautan media sosial (`socials`).

## Menjalankan Secara Lokal
```bash
npm install
npm run dev
```
Buka `http://localhost:3000` di browser.

## Deploy ke Vercel
1. Push repositori ini ke GitHub.
2. Masuk ke [vercel.com](https://vercel.com), pilih **Add New Project**, lalu impor repositori GitHub ini.
3. Klik **Deploy** (konfigurasi Next.js terdeteksi otomatis).
