const CACHE_NAME = 'my-bill-v1';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  // 如果你有单独的 CSS 或 JS 文件，也加在这里，例如 './style.css'
];

// 安装时缓存核心文件
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE))
  );
});

// 拦截请求：优先返回缓存，没有再去网络拿
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => {
      return cached || fetch(event.request);
    })
  );
});