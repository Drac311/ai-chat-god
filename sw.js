// Chat IA: funciona sin conexión (la interfaz) y se puede instalar como app.
// También añade las cabeceras de aislamiento (COOP/COEP) para que los modelos de este dispositivo usen varios hilos.
const CACHE = 'chat-ia-v4';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './fonts/LlamaSans.woff2', './fonts/LlamaMono.woff2'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && /^chat-ia-v\d/.test(k)).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
const coi = res => {
  if (!res || res.status === 0 || res.type === 'opaque') return res;
  const h = new Headers(res.headers);
  h.set('Cross-Origin-Opener-Policy', 'same-origin');
  h.set('Cross-Origin-Embedder-Policy', 'credentialless');
  return new Response(res.body, { status: res.status, statusText: res.statusText, headers: h });
};
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET') return;
  if (u.origin === location.origin) { // la app: primero la red (para tener siempre la última versión), si no hay, la copia guardada
    e.respondWith(fetch(r).then(res => { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); return coi(res); })
      .catch(() => caches.match(r).then(m => coi(m || undefined) || caches.match('./index.html').then(coi))));
  } else if (u.hostname === 'cdnjs.cloudflare.com' || (u.hostname === 'cdn.jsdelivr.net' && /\/(@wllama\/|onnxruntime-web@|lamejs@)/.test(u.pathname))) { // librerías: la copia guardada
    e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); } return res; })));
  } // lo demás (tu IA, los modelos de Hugging Face) va siempre directo; el modelo de imágenes se guarda aparte, en «chat-ia-imagen»
});
