/* ============================================================
   KLARWEG · SERVICE WORKER (push reminders only)
   ------------------------------------------------------------
   Registered by kw-growth.js only after a learner pressed
   "Yes, remind me" AND allowed notifications in the browser.
   No caching, no fetch handler: pages load exactly as before.
   Payload (JSON, sent by the push backend):
     { "title": "...", "body": "...", "url": "/dashboard/" }
   ============================================================ */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });

self.addEventListener('push', function (e) {
  var data = {};
  try { data = e.data ? e.data.json() : {}; } catch (err) { data = { body: e.data && e.data.text() }; }
  var url = typeof data.url === 'string' && data.url.charAt(0) === '/' ? data.url : '/dashboard/';
  e.waitUntil(self.registration.showNotification(data.title || 'Time for German', {
    body: data.body || 'A few minutes today keeps your German moving.',
    icon: '/icon-192.png',
    badge: '/favicon-48x48.png',
    tag: 'kw-daily-reminder',
    data: { url: url }
  }));
});

self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var url = (e.notification.data && e.notification.data.url) || '/dashboard/';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
    for (var i = 0; i < list.length; i++) {
      if (new URL(list[i].url).pathname === url && 'focus' in list[i]) return list[i].focus();
    }
    return self.clients.openWindow(url);
  }));
});
