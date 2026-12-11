// Guarda a app (não os dados) para abrir depressa. Os dados vêm sempre do Supabase.
const CACHE = 'portal-studio-v20';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(url.pathname, c)); return r; }).catch(() => caches.match(url.pathname)));
    return;
  }
  if (!url.pathname.startsWith('/studio/assets/')) return;
  e.respondWith(caches.match(req).then(m => m || fetch(req).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(req, c)); } return r; })));
});

// Avisos (push): tarefas novas nos meus projetos
self.addEventListener('push', e => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch { d = { title: 'PØRTAL', body: e.data && e.data.text() }; }
  e.waitUntil(self.registration.showNotification(d.title || 'PØRTAL', { body: d.body || '', tag: d.tag, renotify: !!d.tag, icon: '/studio/icons/icon-192.png', badge: '/studio/icons/icon-192.png', data: { url: d.url || '/studio/tasks/' } }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || '/studio/tasks/';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    const path = url.split('#')[0];
    const c = cs.find(x => new URL(x.url).pathname.startsWith(path));
    if (c) return (c.navigate && url !== path ? c.navigate(url).catch(() => c) : Promise.resolve(c)).then(w => (w || c).focus());
    return self.clients.openWindow(url);
  }));
});
