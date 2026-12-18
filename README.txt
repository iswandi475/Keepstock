KEEPSTOCK PWA FULLSCREEN STORE SELECTOR

Sesuai permintaan:
- PWA tetap menggunakan halaman pemilih toko XSBT/XSBS.
- Setelah tombol toko ditekan, aplikasi dibuka di iframe fullscreen dalam PWA.
- Tidak ada tombol overlay "Pilih toko" di atas halaman login/dashboard.
- Tombol kembali Android/browser dapat kembali ke halaman pemilih toko.

URL:
- XSBT: https://script.google.com/macros/s/AKfycbwWjgy0gBgx8SMvXwlWe_aIbDw_WG4PAFmv_Le9WV3MnV6uyktmRD5W3iz97zcQxdhETg/exec
- XSBS: https://script.google.com/macros/s/AKfycbz85dkHb-YdJ-25DobUjDBkmoPymjvHyOEaIgwzyXM-krGgr8hbRoncooK2z4udFCdS/exec

Upload/ganti di root GitHub Pages:
- index.html
- manifest.webmanifest
- sw.js
- README.txt

Jangan hapus ikon atau file pendukung lain (biometric.html, fcm-bridge.html,
firebase-messaging-sw.js, icon-192.png, icon-512.png).

Catatan penting:
Mode iframe fullscreen dipilih untuk mempertahankan pengalaman PWA seperti sebelumnya.
Namun, iframe lintas-domain dapat memengaruhi penyimpanan/cookies atau pengenalan perangkat
pada beberapa browser/perangkat. Setelah deploy, uji status lisensi dan ID perangkat
pada masing-masing toko. Jika muncul "perangkat tidak terdaftar", jangan hapus data;
kembalikan launcher direct-redirect dan periksa mekanisme registrasi di Apps Script.
