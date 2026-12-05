// Service worker for 玩转中国社媒.
// · Pages, app.js/app.css/data.js and content.json: network first (students get your latest edit
//   when online, and code always matches the page), cached copy when offline or very slow.
// · Images and other files on this site: served from cache straight away AND refreshed in the background
//   (stale-while-revalidate), so changes reach students on the next open without bumping a version.
// · Audio clips (audio-*.bin, fetched by byte range): each clip is cached the first time it plays,
//   so everything a student has listened to also works offline.
// Only change CACHE if you ever need to wipe every student's cache.
const CACHE = 'navcsm-v2';
const AUDIO = 'navcsm-audio-v1';
const DOGS = Array.from({length: 20}, (_, i) => './dog-variants/dog-' + String(i + 1).padStart(2, '0') + '.webp');
const CORE = ['./index.html', './app.css', './app.js', './data.js', './manifest.json',
  './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png',
  ...DOGS, './dog-variants/dog-08-clean.webp'];

self.addEventListener('install', e => {
  // Missing optional files must not block installation, so add them one by one.
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(CORE.map(u => c.add(u).catch(() => null)))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== AUDIO).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

function audioClip(req) {
  const m = /^bytes=(\d+)-(\d+)$/.exec(req.headers.get('Range') || '');
  if (!m) return fetch(req);
  const key = req.url.split(/[?#]/)[0] + '?clip=' + m[1] + '-' + m[2];   // Cache ignores #fragments, so the range goes in the query
  return caches.open(AUDIO).then(cache => cache.match(key).then(hit => {
    const reply = buf => new Response(buf, {status: 206, headers: {
      'Content-Type': 'audio/mpeg', 'Content-Range': 'bytes ' + m[1] + '-' + m[2] + '/*', 'Content-Length': String(buf.byteLength)}});
    if (hit) return hit.arrayBuffer().then(reply);
    return fetch(req).then(res => {
      if (res.status !== 206) return res;   // server ignored the range: hand the full file to the page as is
      return res.arrayBuffer().then(buf => {
        cache.put(key, new Response(buf.slice(0), {headers: {'Content-Type': 'audio/mpeg'}})).catch(() => {});
        return reply(buf);
      });
    });
  }));
}

// Network first with a timeout: on a slow connection fall back to the cached copy after 4 s.
function networkFirst(req, key) {
  const net = fetch(req).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(key, copy)); }
    return res;
  });
  const slow = new Promise(resolve => setTimeout(resolve, 4000)).then(() => caches.match(key)).then(hit => hit || net);
  return Promise.race([net.catch(() => caches.match(key).then(hit => hit || Promise.reject(new Error('offline')))), slow]);
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (/\/audio-[a-z0-9-]+\.bin$/.test(url.pathname)) { e.respondWith(audioClip(req)); return; }
  const isPage = req.mode === 'navigate' || (url.origin === location.origin && url.pathname.endsWith('.html'));
  const isFont = url.hostname.endsWith('fonts.googleapis.com') || url.hostname.endsWith('fonts.gstatic.com');
  if (isPage) {
    e.respondWith(networkFirst(req, './index.html'));
  } else if (url.origin === location.origin && /\.(js|css|json)$/.test(url.pathname)) {
    // app code and weekly content: network first, so they always match the page that loaded them
    e.respondWith(networkFirst(req, url.pathname));
  } else if (url.origin === location.origin || isFont) {
    const key = url.origin === location.origin ? url.pathname : req;   // ignore ?cache-busting for our own files
    e.respondWith(caches.open(CACHE).then(c => c.match(key).then(hit => {
      const fresh = fetch(req).then(res => {
        if (res.ok || res.type === 'opaque') c.put(key, res.clone());
        return res;
      });
      if (hit) { e.waitUntil(fresh.catch(() => null)); return hit; }
      return fresh;
    })));
  }
  // everything else (Xiaohongshu, Padlet, Forms, the voice server) goes straight to the network
});
