const CACHE = 'alphalifalouge-v1-0-1-shell';
const CORE = [
  './', './index.html', './styles.css', './app.js', './manifest.webmanifest',
  './assets/garden-morning.webp', './assets/garden-afternoon.webp',
  './assets/garden-evening.webp', './assets/garden-night.webp',
  './assets/garden-foreground.webp', './assets/characters-morning.gif',
  './assets/characters-afternoon.gif', './assets/characters-evening.gif',
  './assets/focus-characters.gif', './assets/icon-192.png', './assets/icon-512.png',
  './assets/01-calendar.png', './assets/02-tasks.png', './assets/03-schedules.png',
  './assets/04-habits.png', './assets/05-money.png', './assets/06-savings.png',
  './assets/07-debt-tracker.png', './assets/08-health.png', './assets/09-goals.png',
  './assets/10-notes.png', './assets/11-journal.png', './assets/12-bible.png'
];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith((async () => {
    const cached = await caches.match(event.request);
    if (cached) return cached;
    try {
      const response = await fetch(event.request);
      if (response.ok && new URL(event.request.url).origin === self.location.origin) {
        const copy = response.clone();
        caches.open(CACHE).then(cache => cache.put(event.request, copy));
      }
      return response;
    } catch (error) {
      return caches.match('./index.html');
    }
  })());
});
