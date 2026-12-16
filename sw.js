/**
 * ============================================================
 * 카나스텝 (KanaStep) 서비스 워커 (Service Worker)
 * - 서비스 워커: 브라우저 뒤쪽에서 몰래 돌아가며 파일을 임시 보관(캐시)해 주는 도우미
 * - 네트워크 우선(Network-First) 전략:
 *   1) 인터넷이 연결되어 있으면 최신 파일을 받아와 화면에 띄우고 보관함도 갱신
 *   2) 지하철·비행기 모드 등 오프라인이면 보관함에 저장해 둔 파일로 즉시 실행
 * ============================================================
 */

// 1. 보관함(캐시) 이름 — 나중에 v3.0 등으로 크게 업그레이드할 때 숫자만 올려주면 옛날 캐시가 자동 정리됨
const CACHE_NAME = "kanastep-cache-v2-1";

// 2. 오프라인 실행을 위해 미리 스마트폰에 저장해 둘 필수 파일 목록 (GitHub Pages 하위 폴더 호환을 위해 ./ 사용)
const CORE_FILES = [
  "./",
  "./index.html",
  "./style.css",
  "./data.js",
  "./words_data.js",
  "./n5_data.js",
  "./n5_vocab_extra.js",
  "./app.js",
  "./pwa.js",
  "./manifest.json",
  "./icon.svg"
];

/**
 * [1단계: 설치(install)] 서비스 워커가 처음 등록될 때 필수 파일들을 보관함에 미리 담아둠
 */
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(CORE_FILES);
    })
  );
  // 대기하지 않고 새 서비스 워커가 즉시 활성화되도록 설정
  self.skipWaiting();
});

/**
 * [2단계: 활성화(activate)] 이전 버전의 낡은 보관함(캐시)이 남아 있으면 깔끔하게 삭제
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
  // 열려 있는 모든 탭이 새 서비스 워커의 관리를 바로 받도록 연결
  self.clients.claim();
});

/**
 * [3단계: 요청 가로채기(fetch)] 브라우저가 파일을 요청할 때마다 실행
 * - 온라인: 인터넷에서 최신 파일을 받아오고, 성공하면 보관함(캐시)에 최신본 복사 저장
 * - 오프라인: 인터넷 연결이 실패하면 보관함에 저장해 둔 파일을 대신 꺼내어 보여줌
 */
self.addEventListener("fetch", (event) => {
  // GET 요청(파일 읽기 요청)만 처리
  if (event.request.method !== "GET") return;

  event.respondWith(
    fetch(event.request)
      .then((networkResponse) => {
        // 정상적으로 받아온 파일이면 보관함에도 복사본을 업데이트해 둠
        if (networkResponse && networkResponse.status === 200) {
          const responseCopy = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseCopy);
          });
        }
        return networkResponse;
      })
      .catch(() => {
        // 인터넷이 끊긴 경우 보관함에서 일치하는 파일을 찾아 반환
        return caches.match(event.request).then((cachedResponse) => {
          return cachedResponse || caches.match("./index.html");
        });
      })
  );
});