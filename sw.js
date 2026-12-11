/* 밀면 맞춤법 — 오프라인 저장(서비스 워커)
   게임 파일을 고친 뒤 다시 올릴 때는 아래 CACHE 이름의 숫자를 하나 올려 주세요. (v1 → v2) */
const CACHE = "milmyeon-winter-v3";
const FILES = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png",
  "./images/boy.webp",
  "./images/girl.webp",
  "./images/judge.webp",
  "./images/buckang.webp",
  "./images/otter.webp",
  "./images/grandma.webp",
  "./images/uncle.webp",
  "./images/kid.webp",
  "./images/gull.webp",
  "./images/boss.webp",
  "./fonts/Jua-Regular.woff2",
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  /* 게임 화면: 인터넷이 되면 새 버전을 받고, 안 되면 저장해 둔 버전으로 실행 */
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req)
        .then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put("./index.html", copy)); return res; })
        .catch(() => caches.match("./index.html"))
    );
    return;
  }
  /* 아이콘 등: 저장해 둔 것을 먼저 사용 */
  e.respondWith(caches.match(req).then(hit => hit || fetch(req)));
});
