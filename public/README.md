# Tempat Menyimpan Foto & Gambar

Simpan semua foto profil dan screenshot project kamu di folder ini (`public/`).

## 1. Simpan Gambar
Contoh nama file yang disarankan:
- `profile.jpg` (atau `.png` / `.webp`) untuk foto profil utama
- `rasagram.jpg` untuk screenshot project RasaGram
- `yolov9.jpg` untuk screenshot project YOLOv9
- `kirana.jpg` untuk screenshot project Kirana Megatara

## 2. Hubungkan ke Website
Setelah menyimpan file gambar di folder `public/`, buka file `src/data/portfolio.js` dan isi properti `photo` / `image` dengan diawali garis miring `/`.

Contoh di `src/data/portfolio.js`:
```js
export const PROFILE = {
  // ...
  photo: "/profile.jpg", // langsung panggil nama filenya dengan /
};

export const PROJECTS = [
  {
    id: "rasagram",
    name: "RasaGram",
    // ...
    image: "/rasagram.jpg",
  },
];
```
