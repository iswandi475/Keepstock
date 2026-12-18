KEEPSTOCK PWA LAUNCHER — XSBT & XSBS

File:
- index.html: launcher pemilih toko; setelah memilih, aplikasi dibuka di iframe layar penuh.
- manifest.webmanifest: identitas PWA, mode standalone, dan ikon KeepStock.
- sw.js: registrasi/cache dasar PWA, versi cache dinaikkan ke v2.

Deployment:
- XSBT: https://script.google.com/macros/s/AKfycbwWjgy0gBgx8SMvXwlWe_aIbDw_WG4PAFmv_Le9WV3MnV6uyktmRD5W3iz97zcQxdhETg/exec
- XSBS: https://script.google.com/macros/s/AKfycbz85dkHb-YdJ-25DobUjDBkmoPymjvHyOEaIgwzyXM-krGgr8hbRoncooK2z4udFCdS/exec

PENTING:
1. Upload/ganti index.html, manifest.webmanifest, sw.js, dan README.txt di root repository GitHub Pages.
2. PERTAHANKAN icon-192.png dan icon-512.png yang sudah ada di repository.
3. PERTAHANKAN biometric.html, fcm-bridge.html, firebase-messaging-sw.js, dan file pendukung lainnya.
4. Launcher mendaftarkan sw.js seperti versi PWA pertama. File firebase-messaging-sw.js yang ada di repository tidak dihapus atau ditimpa.
5. Setelah GitHub Pages selesai deploy, buka situs melalui HTTPS. Jika PWA lama masih tersimpan, tutup aplikasi dan refresh/clear cache situs bila perlu.

Catatan batas pengujian:
- Ini mempertahankan pola PWA awal (manifest, standalone, ikon, service worker, iframe full-screen) dan menambahkan pemilihan XSBT/XSBS.
- Belum diuji terhadap login, kamera, mikrofon, notifikasi FCM, atau alur biometric pada perangkat nyata.
- Izin kamera/mikrofon tetap diberikan ke iframe melalui atribut allow.
