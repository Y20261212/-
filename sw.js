// Service Worker：古いキャッシュを使わず、通常の通信で読み込む

self.addEventListener('install', event => {
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    self.clients.claim()
  );
});
