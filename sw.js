/**
 * ============================================================
 * 카나스텝 (KanaStep) 서비스 워커 (Service Worker) v2.3
 * - 새 확장팩 파일(n5_expansion_pack2.js)을 오프라인 보관 목록에 추가
 * - CACHE_NAME 숫자를 v2-3으로 올려 스마트폰·태블릿이 새 버전을 즉시 받아오도록 처리
 * ============================================================
 */

// 1. 보관함(캐시) 이름 — 파일을 추가·수정할 때마다 버전을 올려주면 옛날 캐시가 자동 정리됨
const CACHE_NAME = "kanastep-cache-v2-3";

// 2. 오프라인 실행을 위해 미리 기기에 저장해 둘 필수 파일 전체 목록
const CORE_FILES = [
  "./",
  "./index.html",
  "./style.css",
  "./data.js",
  "./words_data.js",
  "./n5_data.js",
  "./n5_vocab_extra.js",
  "./n5_expansion_pack2.js",
  "./app.js",
  "./pwa.js",
  "./manifest.json",
  "./icon.svg"
];

/**
 * [1단계: 설치(install)] 서비스 워커 등록 시 필수 파일들을 보관함에 미리 담아둠
 */
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(CORE_FILES);
    })
  );
  self.skipWaiting();
});

/**
 * [2단계: 활성화(activate)] 이전 버전(v2-1, v2-2 등)의 낡은 보관함을 깔끔하게 삭제
 */
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME)
          .map((oldName) => caches.delete(oldName))
      );
    })
  );
  self.clients.claim();
});

/**
 * [3단계: 요청 가로채기(fetch)]
 * - 온라인: 인터넷에서 최신 파일을 받아오며 보관함도 최신본으로 갱신
 * - 오프라인: 보관함에 저장해 둔 파일을 꺼내어 즉시 화면 표시
 */
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    fetch(event.request)
      .then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200) {
          const responseCopy = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseCopy);
          });
        }
        return networkResponse;
      })
      .catch(() => {
        return caches.match(event.request).then((cachedResponse) => {
          return cachedResponse || caches.match("./index.html");
        });
      })
  );
});