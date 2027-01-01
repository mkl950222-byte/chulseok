// 마지막으로 받은 화면을 기기에 남겨 두고 바로 엽니다. 이름과 기록은 여기에 없습니다.
// 파일을 바꾸면 BOX 번호가 바뀌고(build.py), 그때만 새 파일을 한꺼번에 다시 받습니다.
const BOX = 'att-037d03e920', FILES = ['./', 'manifest.webmanifest', 'ns-400.woff2', 'ns-700.woff2', 'cross-192.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(BOX).then(b => b.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('att-') && n !== BOX).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const key = e.request.mode === 'navigate' ? new URL('./', self.registration.scope).href : u.origin + u.pathname;
  e.respondWith(caches.open(BOX).then(async b => await b.match(key) || fetch(key).then(r => { if (r.ok) { const c = r.clone(); e.waitUntil(b.put(key, c)); } return r; })));
});
