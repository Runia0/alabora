// Alabora: bir kez açıldıktan sonra botlarla internetsiz de oynanır.
const C = 'alabora-v3', V = 'siva siva_n tas tas_n tugla tugla_n kiremit kiremit_n ahsap ahsap_n kaya kaya_n demir boya doseme doseme_n sarmasik h_iskele h_degirmen h_tersane'.split(' ').map(n => 'varlik/' + n + '.webp'), CORE = ['./', 'varlik/paket.bin', 'varlik/ses.bin', 'varlik/yazi.woff2', 'varlik/yazi-ext.woff2', ...V, 'vendor/three.module.min.js', 'vendor/peerjs.min.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'topluluk/gunun.json'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => /^(imbat|alabora)-/.test(n) && n !== C).map(n => caches.delete(n)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET') return; const font = /fonts\.(googleapis|gstatic)\.com$/.test(u.hostname); if (u.origin !== location.origin && !font) return;
  const save = q => { if (q.ok || q.type === 'opaque') { const k = q.clone(); caches.open(C).then(c => c.put(r.mode === 'navigate' ? './' : r, k)); } return q; };
  // Sayfa: önce ağ (güncel sürüm), olmazsa önbellek. Diğerleri: önce önbellek.
  if (r.mode === 'navigate') e.respondWith(fetch(r).then(save).catch(() => caches.match('./')));
  else if (/\/topluluk\/(haritalar|rekorlar)\.json$/.test(u.pathname)) e.respondWith(fetch(r).then(save).catch(() => caches.match(r).then(m => m || new Response('null', { headers: { 'content-type': 'application/json' } }))));
  else e.respondWith(caches.match(r).then(m => m || fetch(r).then(save)));
});
