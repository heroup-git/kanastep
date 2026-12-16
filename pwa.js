/**
 * ============================================================
 * 카나스텝 (KanaStep) PWA 안전 등록 스크립트
 * - 로컬 폴더 더블클릭(file://) 환경에서는 서비스 워커를 건너뛰어 에러 방지
 * - 웹 배포 주소(https://) 또는 로컬 개발 서버(localhost)에서만 서비스 워커 작동
 * ============================================================
 */

(function registerKanaStepPWA() {
  // 1. 현재 주소창의 통신 방식(protocol)과 도메인(hostname) 확인
  const isHttps = window.location.protocol === "https:";
  const isLocalServer =
    window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1";

  // 2. 보안 웹 주소나 로컬 서버가 아니면(예: index.html 더블클릭 file://) 조용히 종료
  if (!isHttps && !isLocalServer) {
    console.log("[카나스텝] 로컬 파일 모드(file://)로 실행 중입니다. PWA 오프라인 기능은 웹 배포 후 자동 활성화됩니다.");
    return;
  }

  // 3. 브라우저가 서비스 워커(Service Worker) 기능을 지원하는지 확인 후 등록
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker
        .register("./sw.js")
        .then((registration) => {
          console.log("[카나스텝] PWA 오프라인 모드 준비 완료:", registration.scope);
        })
        .catch((error) => {
          console.warn("[카나스텝] PWA 등록 중 문제가 발생했습니다:", error);
        });
    });
  }
})();