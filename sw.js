// ทำให้แอปเปิดได้แม้ไม่มีอินเทอร์เน็ต: ใช้ไฟล์ใหม่จากเน็ตก่อนเสมอ ถ้าไม่มีเน็ตใช้ไฟล์ที่เก็บไว้
const CACHE = 'wealth-v6', FILES = ['./', './index.html', './manifest.webmanifest', './icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('wealth-') && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET') return;
  const keep = r => { if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(CACHE).then(x => x.put(e.request, c))); } return r; };
  if (u.hostname.endsWith('gstatic.com')) e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(keep)));
  else if (u.origin === location.origin || u.hostname === 'fonts.googleapis.com') e.respondWith(fetch(e.request).then(keep).catch(() => caches.match(e.request, { ignoreSearch: u.origin === location.origin }).then(r => r || (e.request.mode === 'navigate' ? caches.match('./index.html') : Response.error()))));
});
