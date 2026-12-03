// Service worker : met l'application en cache pour qu'elle fonctionne hors connexion,
// et affiche les notifications de l'agenda.
const VERSION = 'v16';
const CACHE = `app-${VERSION}`;
const SHELL = [
  './',
  'index.html',
  'manifest.webmanifest',
  'css/styles.css',
  'js/app.js',
  'js/config.js',
  'js/store.js',
  'js/ui.js',
  'js/learn.js',
  'js/agenda.js',
  'js/notify.js',
  'js/cloud.js',
  'js/daily.js',
  'js/sound.js',
  'js/assembly.js',
  'content/kits.js',
  'content/atelier.js',
  'img/fond-accueil.webp',
  'js/tool-moteurs.js',
  'content/moteurs.js',
  'content/svg-meca.js',
  'content/index.js',
  'content/belgique.js',
  'content/auto.js',
  'content/auto-cours1.js',
  'content/auto-cours2.js',
  'content/moto.js',
  'content/geo.js',
  'content/pays.js',
  'content/eco.js',
  'content/adab.js',
  'content/info.js',
  'content/reseau.js',
  'content/cyber.js',
  'content/cyber-plus.js',
  'content/svg-cyber.js',
  'js/tool-cyber.js',
  'js/sim-defense.js',
  'content/cyberdef.js',
  'content/svg-def.js',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/apple-touch-icon.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Réseau d'abord (pour recevoir les nouvelles leçons), cache en secours hors connexion.
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    // « no-cache » : le navigateur revalide chaque fichier auprès du serveur (nouvelles leçons visibles tout de suite).
    fetch(e.request.url, { cache: 'no-cache' })
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});

// Préparé pour les notifications push envoyées par le serveur (Supabase, étape suivante).
self.addEventListener('push', (e) => {
  const data = e.data ? e.data.json() : {};
  e.waitUntil(self.registration.showNotification(data.title || 'Rappel', {
    body: data.body || '',
    icon: 'icons/icon-192.png',
    badge: 'icons/icon-192.png',
    data: { url: data.url || './#/agenda' },
  }));
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || './#/agenda';
  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
      for (const c of list) { if ('focus' in c) { c.navigate(url); return c.focus(); } }
      return self.clients.openWindow(url);
    })
  );
});
