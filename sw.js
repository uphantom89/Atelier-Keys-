const PREFIX = 'atelier-keys-';
const CACHE = PREFIX + 'v2.2.0-' + self.registration.scope;
const urlFor = p => new URL(p, self.registration.scope).href;
const shell = ['index.html','songs.js','lessons.js','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png'].map(urlFor);
const index = urlFor('index.html');
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(shell.map(url => new Request(url,{cache:'reload'})))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE && k.startsWith(PREFIX) && k.endsWith(self.registration.scope)).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url); u.search = '';
  const key = e.request.mode === 'navigate' && u.href === self.registration.scope ? index : u.href;
  if (!shell.includes(key)) return;
  e.respondWith(caches.open(CACHE).then(async c => (await c.match(key)) || fetch(e.request)));
});
