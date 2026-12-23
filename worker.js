// Keeps the page itself on the phone, so it opens at once and without a connection.
// The data is not here: that is in the storage of the page.
const NAME = "notes-f7202fea6beb";
const FILES = ["./","./icon.png","./assets/index-CJikKdQ1.js","./assets/index-CTiTl0DL.css","./assets/inter-cyrillic-ext-wght-normal-msQlbvh4.woff2","./assets/inter-cyrillic-wght-normal-2agz58b6.woff2","./assets/inter-greek-ext-wght-normal-B3KD7d9_.woff2","./assets/inter-greek-wght-normal-Cya7PFu9.woff2","./assets/inter-latin-ext-wght-normal-D1UEuuI2.woff2","./assets/inter-latin-wght-normal-B-_oQOMI.woff2","./assets/inter-vietnamese-wght-normal-DhWuCktV.woff2"];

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
