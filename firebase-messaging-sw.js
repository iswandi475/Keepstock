/* KEEPSTOCK - FIREBASE MESSAGING FALLBACK WORKER */

importScripts('https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js');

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
  const notification = payload && payload.notification || {};

  return self.registration.showNotification(
    notification.title || 'KEEPSTOCK',
    {
      body: notification.body || 'Ada pemberitahuan baru dari KEEPSTOCK.',
      icon: './icon-192.png',
      badge: './icon-192.png',
      data: (payload && payload.data) || {
        url: 'https://iswandi475.github.io/Keepstock/'
      }
    }
  );
});

self.addEventListener('notificationclick', function(event) {
  event.notification.close();

  const target = (event.notification.data &&
    event.notification.data.url) ||
    'https://iswandi475.github.io/Keepstock/';

  event.waitUntil(
    self.clients.matchAll({
      type: 'window',
      includeUncontrolled: true
    }).then(function(clients) {
      for (const client of clients) {
        if (
          client.url.indexOf('iswandi475.github.io/Keepstock') >= 0 &&
          'focus' in client
        ) {
          return client.focus();
        }
      }

      return self.clients.openWindow(target);
    })
  );
});
