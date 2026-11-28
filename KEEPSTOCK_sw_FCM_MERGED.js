/* KEEPSTOCK PWA + FIREBASE CLOUD MESSAGING SERVICE WORKER
   Single worker for the /Keepstock/ scope.
   Existing offline cache behavior is preserved; FCM background handling is additive.
*/
importScripts('https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js');

const CACHE="keepstock-pwa-v2";

self.addEventListener("install",e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png"])));
  self.skipWaiting();
});
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{
  if(e.request.method==="GET"){
    e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)));
  }
});

firebase.initializeApp({
  apiKey: 'AIzaSyD6zg0qXv7AD0aL9QvjCWlwm5KXj5dDYqc',
  authDomain: 'keepstock-notification.firebaseapp.com',
  projectId: 'keepstock-notification',
  storageBucket: 'keepstock-notification.firebasestorage.app',
  messagingSenderId: '63682229463',
  appId: '1:63682229463:web:e9d9204d6a239b86cdac92'
});

const messaging = firebase.messaging();
messaging.onBackgroundMessage(function(payload) {
  const n = payload && payload.notification || {};
  const title = n.title || 'KEEPSTOCK';
  const options = {
    body: n.body || 'Ada pemberitahuan baru dari KEEPSTOCK.',
    icon: './icon-192.png',
    badge: './icon-192.png',
    data: (payload && payload.data) || { url: 'https://iswandi475.github.io/Keepstock/' }
  };
  return self.registration.showNotification(title, options);
});

self.addEventListener('notificationclick', function(event) {
  event.notification.close();
  const target = event.notification && event.notification.data && event.notification.data.url || 'https://iswandi475.github.io/Keepstock/';
  event.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function(list) {
    for (const client of list) {
      if (client.url.indexOf('iswandi475.github.io/Keepstock') >= 0 && 'focus' in client) return client.focus();
    }
    return self.clients.openWindow(target);
  }));
});
