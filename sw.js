// 편의점 키우기 서비스 워커(v35): 늘 새 파일을 먼저 받고(올린 버전이 바로 보임), 인터넷이 끊겼을 때만 저장해 둔 파일로 연다.
// 순위·로그인(Firebase)·글꼴 같은 다른 주소는 건드리지 않는다.
const C = 'cvs-v1';
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(C).then(c => c.addAll(['./', 'icon-192.png', 'apple-touch-icon.png'])).catch(() => {}));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  // 주소 뒤 ?값이 달라도 게임 화면은 한 칸에만 저장. 관리자 화면은 제 칸에(게임 칸을 덮지 않게, v38)
  const key = r.mode === 'navigate' && !u.pathname.endsWith('/admin.html') ? './' : r;
  e.respondWith(fetch(r).then(res => {
    if (res.ok) { const cp = res.clone(); caches.open(C).then(c => c.put(key, cp)); }
    return res;
  }).catch(() => caches.match(key, { ignoreSearch: true }).then(m => m || caches.match('./'))));
});
