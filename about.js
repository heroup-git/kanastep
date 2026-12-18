/**
 * ============================================================
 * 카나스텝 (KanaStep) 제작자 정보 모달(팝업) 제어 스크립트
 * - 모달(Modal): 기존 화면 위에 반투명 배경과 함께 겹쳐서 뜨는 팝업 창
 * - DOM(문서 객체 모델): 자바스크립트가 HTML 화면의 버튼·창을 찾아 조종할 수 있게 연결한 구조
 * ============================================================
 */

// 1. HTML 화면에서 정보 버튼과 팝업(모달) 요소들을 찾아 변수(데이터 상자)에 연결
const infoBtn = document.getElementById("infoBtn");
const aboutModal = document.getElementById("aboutModal");
const closeAboutBtn = document.getElementById("closeAboutBtn");
const aboutConfirmBtn = document.getElementById("aboutConfirmBtn");

/**
 * [함수 1] 정보 팝업 창 열기
 * - 함수(Function): 특정 동작을 묶어 두고 필요할 때마다 호출해 실행하는 코드 묶음
 */
function openAboutModal() {
  if (!aboutModal) return;
  // 숨김용 클래스('hidden')를 제거해 화면에 팝업을 표시
  aboutModal.classList.remove("hidden");
}

/**
 * [함수 2] 정보 팝업 창 닫기
 */
function closeAboutModal() {
  if (!aboutModal) return;
  // 숨김용 클래스('hidden')를 다시 붙여 화면에서 감춤
  aboutModal.classList.add("hidden");
}

// 2. 이벤트 리스너(Event Listener: 사용자가 버튼을 누르는 신호를 기다렸다가 함수를 실행하는 감지기) 연결
if (infoBtn && aboutModal) {
  // 상단 ℹ️ 아이콘 클릭 시 팝업 열기
  infoBtn.addEventListener("click", openAboutModal);

  // 팝업 우측 상단 ✕ 버튼 클릭 시 닫기
  if (closeAboutBtn) {
    closeAboutBtn.addEventListener("click", closeAboutModal);
  }

  // 팝업 하단 '확인' 버튼 클릭 시 닫기
  if (aboutConfirmBtn) {
    aboutConfirmBtn.addEventListener("click", closeAboutModal);
  }

  // 팝업 바깥쪽의 어두운 배경을 눌러도 자연스럽게 닫히도록 처리
  aboutModal.addEventListener("click", (event) => {
    if (event.target === aboutModal) {
      closeAboutModal();
    }
  });

  // PC에서 키보드 ESC 키를 눌렀을 때도 닫히도록 처리
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !aboutModal.classList.contains("hidden")) {
      closeAboutModal();
    }
  });
}