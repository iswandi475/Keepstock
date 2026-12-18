KEEPSTOCK PWA FULLSCREEN — FINAL STORE SELECTOR

Perilaku:
1. PWA dibuka dan menampilkan pemilih XSBT / XSBS.
2. Setelah salah satu toko ditekan, pemilih disembunyikan.
3. Aplikasi toko ditampilkan di iframe yang memenuhi seluruh viewport PWA.
4. Tidak ada tombol "Pilih toko" atau tombol overlay di atas halaman login/dashboard.
5. Tombol Back Android/browser mengembalikan ke pemilih toko.

URL:
- XSBT: https://script.google.com/macros/s/AKfycbwWjgy0gBgx8SMvXwlWe_aIbDw_WG4PAFmv_Le9WV3MnV6uyktmRD5W3iz97zcQxdhETg/exec
- XSBS: https://script.google.com/macros/s/AKfycbz85dkHb-YdJ-25DobUjDBkmoPymjvHyOEaIgwzyXM-krGgr8hbRoncooK2z4udFCdS/exec

Ganti di root GitHub Pages:
- index.html
- manifest.webmanifest
- sw.js
- README.txt

Pertahankan file yang sudah ada:
- icon-192.png
- icon-512.png
- biometric.html
- fcm-bridge.html
- firebase-messaging-sw.js
- file pendukung lain.

PENTING:
- Ini mengembalikan mode iframe fullscreen yang diminta, tanpa tombol overlay.
- Iframe lintas-domain dapat memengaruhi cookies/storage atau pengenalan perangkat di sebagian browser.
- Karena sebelumnya pernah muncul status perangkat tidak terdaftar pada mode iframe, uji login, DEVICE ID, lisensi, dan biometric pada XSBT serta XSBS setelah deploy.
- Jangan menghapus data browser/perangkat atau mengubah backend sebelum hasil tes jelas.
- Paket ini belum diuji pada perangkat fisik.
