/**
 * ============================================================
 * KanaStep 서비스 워커 (Service Worker) v2.12
 * - N5 어휘 완성 추가팩(n5_vocab_pack4.js) 오프라인 등록
 * - CACHE_NAME을 v2-12로 올려 기기가 최신 버전을 즉시 받아오도록 처리
 * ============================================================
 */

// 보관함(캐시) 이름 — 버전 글자를 바꾸면 기기가 옛날 파일을 비우고 새 파일을 받아옴
const CACHE_NAME = "kanastep-cache-v2-12";

// 오프라인 실행을 위해 미리 기기에 저장해 둘 필수 파일 전체 목록 (총 22개)
const CORE_FILES = [
  "./",
  "./index.html",
  "./style.css",
  "./data.js",
  "./words_data.js",
  "./n5_data.js",
  "./n5_vocab_extra.js",
  "./n5_expansion_pack2.js",
  "./n5_vocab_pack3.js",
  "./n5_vocab_pack4.js",
  "./n5_kanji_data.js",
  "./n5_conj_data.js",
  "./n5_grammar_pack2.js",
  "./n5_star_data.js",
  "./n5_reading_data.js",
  "./n5_listening_data.js",
  "./app.js",
  "./mock_analytics.js",
  "./about.js",
  "./pwa.js",
  "./manifest.json",
  "./icon.svg"
];

// [1단계: 설치] 필수 파일들을 오프라인 보관함에 미리 저장
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_FILES))
  );
  self.skipWaiting();
});

// [2단계: 활성화] 이전 버전의 낡은 캐시 보관함 자동 삭제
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

// [3단계: 요청 처리] 온라인이면 최신 파일 반영, 오프라인이면 보관함에서 즉시 열기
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
