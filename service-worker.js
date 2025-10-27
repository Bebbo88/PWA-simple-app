self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open("pwa-cache").then((cache) => {
      return cache.addAll([
        "index.html",
        "style.css",
        "app.js",
        "manifest_and_icons/manifest.json",
        "manifest_and_icons/icon512_maskable.png",
        "manifest_and_icons/icon512_rounded.png",
      ]);
    })
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((file) => {
      if (file) {
        return file;
      } else {
        return fetch(event.request);
      }
    })
  );
});
