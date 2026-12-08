# Tempat Menyimpan Foto & Gambar

Simpan semua foto profil dan screenshot project kamu di folder ini (`public/`).

## 1. Simpan Gambar
Contoh nama file yang disarankan:
- `profile.jpeg` (atau `.png` / `.webp`) untuk foto profil utama
- `rasagram.jpg` untuk screenshot project RasaGram
- `yolov9.jpg` untuk screenshot project YOLOv9
- `kirana.jpg` untuk screenshot project Kirana Megatara

## 2. Hubungkan ke Website
Setelah menyimpan file gambar di folder `public/`, buka file `src/data/portfolio.js` dan isi properti `photo` / `image` dengan nama filenya, diawali `${import.meta.env.BASE_URL}` (pakai backtick, bukan tanda kutip).

Jangan pakai garis miring di depan seperti `"/profile.jpeg"`: website ini dipublish di `https://wery-wer.github.io/portfolio/`, jadi path yang diawali `/` akan mencari gambar di luar folder `/portfolio/` dan gambarnya tidak muncul.

Contoh di `src/data/portfolio.js`:
```js
export const PROFILE = {
  // ...
  photo: `${import.meta.env.BASE_URL}profile.jpeg`,
};

export const PROJECTS = [
  {
    id: "rasagram",
    name: "RasaGram",
    // ...
    image: `${import.meta.env.BASE_URL}rasagram.png`,
  },
];
```
