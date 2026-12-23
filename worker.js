// Keeps the page itself on the phone, so it opens at once and without a connection.
// The data is not here: that is in the storage of the page.
const NAME = "notes-b00f3f97a21d";
const FILES = ["./","./icon.png","./assets/index-C73OV04O.js","./assets/index-DNX2mwPp.css"];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches
      .open(NAME)
      .then((cache) => cache.addAll(FILES.map((file) => new Request(file, { cache: "reload" }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((names) => Promise.all(names.filter((name) => name !== NAME).map((name) => caches.delete(name))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  e.respondWith(caches.match(e.request.mode === "navigate" ? "./" : e.request).then((found) => found ?? fetch(e.request)));
});
