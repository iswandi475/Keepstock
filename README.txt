KEEPSTOCK PWA LAUNCHER — DIRECT REDIRECT FIX

Perubahan utama:
- Menghapus iframe sepenuhnya.
- Tombol XSBT/XSBS memakai tautan langsung (top-level navigation) ke Apps Script.
- Tujuannya menjaga aplikasi berjalan pada origin/konteks browser aslinya agar penyimpanan perangkat dan proses registrasi tidak terisolasi oleh iframe.
- Manifest PWA, ikon, dan Service Worker tetap disertakan.

URL:
- XSBT: https://script.google.com/macros/s/AKfycbwWjgy0gBgx8SMvXwlWe_aIbDw_WG4PAFmv_Le9WV3MnV6uyktmRD5W3iz97zcQxdhETg/exec
- XSBS: https://script.google.com/macros/s/AKfycbz85dkHb-YdJ-25DobUjDBkmoPymjvHyOEaIgwzyXM-krGgr8hbRoncooK2z4udFCdS/exec

Upload/ganti di root GitHub Pages:
- index.html
- manifest.webmanifest
- sw.js
- README.txt

Jangan hapus:
- icon-192.png, icon-512.png
- biometric.html
- fcm-bridge.html
- firebase-messaging-sw.js
- file pendukung lainnya.

PENTING:
- Sesudah deploy, tutup PWA/browser sepenuhnya lalu buka ulang launcher.
- Tes XSBT dan XSBS satu per satu.
- Periksa apakah ID perangkat lama dikenali kembali. Jangan hapus data aplikasi/browser atau reset registrasi perangkat sebelum tes.
- Perbaikan ini menghilangkan iframe, tetapi tidak menjamin status registrasi pulih bila sebelumnya sudah tersimpan sebagai perangkat berbeda atau perlu aktivasi ulang di backend.
- Login, biometric, dan FCM masih perlu diuji langsung di perangkat.
