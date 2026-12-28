// Versiyani har yangilanishda oshiring: eski kesh avtomatik o'chadi.
const CACHE_NAME = "libsys-v3";
const APP_ASSETS = [
  "./", "index.html", "hub.html", "ekutubxona.html", "boshqaruv.html", "kitoblar.html", "oquvchilar.html",
  "oqituvchilar.html", "kitob-berish.html", "statistika.html", "sozlamalar.html",
  "assets/css/app-shell.css", "assets/css/auth.css", "assets/css/lib.css", "assets/css/tailwind.css", "assets/css/ekutubxona.css",
  "assets/js/core.js", "assets/js/shell.js", "assets/js/app-shell.js", "assets/js/ekutubxona.js",
  "manifest.webmanifest", "icons/icon.svg", "icons/icon-192.png", "icons/icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      // bitta fayl topilmasa ham o'rnatish to'xtab qolmasin
      .then((cache) => Promise.all(APP_ASSETS.map((url) => cache.add(url).catch(() => null))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (!url.protocol.startsWith("http")) return;

  // Sahifalar va o'z fayllarimiz: avval tarmoq (yangi versiya), tarmoq yo'q bo'lsa kesh
  if (request.mode === "navigate" || url.origin === self.location.origin) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) { const copy = response.clone(); caches.open(CACHE_NAME).then((c) => c.put(request, copy)); }
          return response;
        })
        .catch(() => caches.match(request).then((hit) => hit || (request.mode === "navigate" ? caches.match("index.html") : undefined)))
    );
    return;
  }

  // Tashqi fayllar (shrift, ikonkalar): keshdan, fonda yangilab
  event.respondWith(
    caches.match(request).then((cached) => {
      const net = fetch(request).then((response) => {
        if (response.ok || response.type === "opaque") { const copy = response.clone(); caches.open(CACHE_NAME).then((c) => c.put(request, copy)); }
        return response;
      }).catch(() => cached);
      return cached || net;
    })
  );
});
