# Perjalanan Ruh

Visualisasi interaktif web & video vertikal (9:16) tentang perjalanan ruh (`من الله · إلى الله`), dibangun dengan HTML/CSS/SVG statis serta project **Remotion** untuk rendering video MP4.

## Struktur Project

- `index.html` — Halaman web interaktif dark-cosmic (siap deploy langsung ke Vercel) lengkap dengan modal pemutar & tombol unduh video MP4.
- `remotion/out/perjalanan-ruh.mp4` — Hasil render video final (`1080×1920`, 30 fps, `57,8 detik`) dengan audio *639 Hz Serenade Harmony*.
- `remotion/src/` — Source code Remotion (React + TypeScript):
  - `PerjalananRuh.tsx` — Komposisi utama & integrasi audio
  - `components/` — `Starfield.tsx`, `StageScene.tsx`, `StageVisual.tsx`, `IntroOutro.tsx`
  - `transitions/verticalJourney.tsx` — Transisi kustom *Vertical Journey Flow*
  - `data/stages.ts` — Konten 8 tahapan & referensi ayat
- `remotion/public/serenade-639hz-v2.mp3` — Audio latar *639 Hz Serenade Harmony*.

## Deploy ke Vercel

Repository ini siap di-deploy langsung ke Vercel sebagai **Static Site** (tanpa *Build Command*, *Output Directory* `.`).

## Menjalankan / Render Ulang Remotion (Lokal)

```bash
cd remotion
npm install
npm run dev    # buka Remotion Studio
npm run build  # render ulang out/perjalanan-ruh.mp4
```
