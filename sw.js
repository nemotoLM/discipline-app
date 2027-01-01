// 画面を端末に置き、電波がなくても開けるようにする。新しい版は裏で取り、次に開いたときに使う
const C = 'discipline-v1';
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(['./', 'icon.png'])).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;   // GAS との通信には触らない
  const key = e.request.mode === 'navigate' ? new URL('./', self.registration.scope).href : e.request;
  const net = fetch(e.request.mode === 'navigate' ? key : e.request, { cache: 'no-cache' }).then(r => { if (r.ok) { const c = r.clone(); caches.open(C).then(x => x.put(key, c)); } return r; });
  e.respondWith(caches.match(key).then(hit => { if (hit) { e.waitUntil(net.catch(() => { })); return hit; } return net; }));
});
