# KAFA Mini Camp Holiday 2026

Landing page untuk program KAFA Mini Camp Holiday 2026.

## Setup

```bash
npm install
npm run dev
```

## Build untuk Production

```bash
npm run build
```

Output akan ada di folder `dist/`.

## Deploy ke Vercel

1. Push ke GitHub repository
2. Import repo di [vercel.com](https://vercel.com)
3. Vercel otomatis mendeteksi Vite — klik **Deploy**

Tidak perlu konfigurasi tambahan. File `vercel.json` sudah mengatur SPA routing.

## Konfigurasi

- WhatsApp CTA: ubah link `https://wa.me/6285789102020` di `src/pages/Home.tsx`
- Logo: ganti `public/logo-minicamp.png`
- Countdown target: ubah tanggal di `src/components/CountdownTimer.tsx`
