// Tanpa mode offline: aplikasi hanya jalan kalau ada internet.
// Cache hanya menyimpan halaman peringatan "internet mati" (offline.html).
const VERSI = 'toko-mansur-v2';

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSI).then(c => c.addAll(['./offline.html', './icon-192.png'])));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== VERSI).map(k => caches.delete(k))))  // hapus cache lama (v1)
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  // Hanya saat membuka halaman: kalau internet mati, tampilkan peringatan
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).catch(() => caches.match('./offline.html')));
  }
  // Selain itu (data Google Sheets, dll) langsung ke jaringan
});
