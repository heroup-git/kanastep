/**
 * ============================================================
 * 카나스텝 (KanaStep) v4.0 핵심 동작 코드
 * - 히라가나 / 가타카나(208자) + 입문 필수 기초 단어(100단어) 통합 지원
 * - [화면 1] 문자 차트 & 단어장 목록 (단어·예문 원어민 발음 재생)
 * - [화면 2] 3D 플립 플래시카드 (단어 읽기 힌트 토글, 복습 필터, 셔플)
 * - [화면 3] 4지선다 미니 퀴즈 & 자동 오답 노트
 * ============================================================
 */

// 1. 브라우저 내장 저장소(LocalStorage) 저장 키 이름
const STORAGE_KEY = "kanastep_progress_v1";
const WRONG_STORAGE_KEY = "kanastep_wrong_notes_v1";

// 2. 공통 상태 변수들
let progressMap = loadJsonFromStorage(STORAGE_KEY);
let wrongNotesMap = loadJsonFromStorage(WRONG_STORAGE_KEY);
let currentView = "chart";        // 현재 하단 탭 ("chart", "flashcard", "quiz")
let currentScript = "hiragana";   // 현재 1차 탭 ("hiragana", "katakana", "words")
let currentCategory = "seion";    // 현재 2차 탭 (문자: seion/dakuon/yoon, 단어: greetings/numbers/daily_nouns/people_nature)
let speechRate = 1.0;             // 발음 속도 (1.0: 보통, 0.7: 천천히)

// 각 탭 조합별로 마지막에 선택한 항목 번호 기억
let selectedIndexMap = {
  hiragana_seion: 0,
  hiragana_dakuon: 0,
  hiragana_yoon: 0,
  katakana_seion: 0,
  katakana_dakuon: 0,
  katakana_yoon: 0,
  words_greetings: 0,
  words_numbers: 0,
  words_daily_nouns: 0,
  words_people_nature: 0
};

// [플래시카드용 상태]
let fcDeck = [];
let fcIndex = 0;
let fcIsFlipped = false;
let fcFilterMode = "all";
let fcShowWordReading = true; // 단어 플래시카드 앞면에서 히라가나 읽기 힌트 표시 여부

// [미니 퀴즈용 상태]
let quizQuestionType = "forward"; // "forward"(글자->발음 / 단어->뜻), "reverse"(소리->글자 / 뜻·소리->단어), "mixed"
let quizState = {
  isPlaying: false,
  isWrongMode: false,
  questions: [],
  currentIndex: 0,
  correctCount: 0,
  answered: false,
  sessionMissed: []
};

// 3. HTML 화면 요소 연결
const categoryTabsContainer = document.getElementById("categoryTabs");
const chartView = document.getElementById("chartView");
const flashcardView = document.getElementById("flashcardView");
const quizView = document.getElementById("quizView");

const kanaDetailCard = document.getElementById("kanaDetailCard");
const wordDetailCard = document.getElementById("wordDetailCard");
const kanaChartSection = document.getElementById("kanaChartSection");
const wordListSection = document.getElementById("wordListSection");

const columnHeaders = document.getElementById("columnHeaders");
const kanaGrid = document.getElementById("kanaGrid");
const detailChar = document.getElementById("detailChar");
const detailReading = document.getElementById("detailReading");
const detailTip = document.getElementById("detailTip");
const replayBtn = document.getElementById("replayBtn");

// 단어 상세 카드 요소 연결
const wordDetailReading = document.getElementById("wordDetailReading");
const wordDetailMain = document.getElementById("wordDetailMain");
const wordDetailPron = document.getElementById("wordDetailPron");
const wordDetailMeaning = document.getElementById("wordDetailMeaning");
const wordExampleJp = document.getElementById("wordExampleJp");
const wordExampleKo = document.getElementById("wordExampleKo");
const wordSpeakBtn = document.getElementById("wordSpeakBtn");
const wordExampleSpeakBtn = document.getElementById("wordExampleSpeakBtn");

const progressLabel = document.getElementById("progressLabel");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");
const resetBtn = document.getElementById("resetBtn");
const navChartBtn = document.getElementById("navChartBtn");
const navWrongBadge = document.getElementById("navWrongBadge");

// 플래시카드 요소 연결
const fcToggleReadingBtn = document.getElementById("fcToggleReadingBtn");
const fcEmptyState = document.getElementById("fcEmptyState");
const fcStudyArea = document.getElementById("fcStudyArea");
const fcCounter = document.getElementById("fcCounter");
const fcStatusBadge = document.getElementById("fcStatusBadge");
const flashcardEl = document.getElementById("flashcardEl");
const fcFrontSub = document.getElementById("fcFrontSub");
const fcFrontChar = document.getElementById("fcFrontChar");
const fcFrontSpeakBtn = document.getElementById("fcFrontSpeakBtn");
const fcBackChar = document.getElementById("fcBackChar");
const fcBackReading = document.getElementById("fcBackReading");
const fcBackTip = document.getElementById("fcBackTip");
const fcBackSpeakBtn = document.getElementById("fcBackSpeakBtn");
const fcPrevBtn = document.getElementById("fcPrevBtn");
const fcNextBtn = document.getElementById("fcNextBtn");

// 퀴즈 및 오답 노트 요소 연결
const quizSetupPanel = document.getElementById("quizSetupPanel");
const quizPlayPanel = document.getElementById("quizPlayPanel");
const quizResultPanel = document.getElementById("quizResultPanel");
const quizTargetDesc = document.getElementById("quizTargetDesc");
const qTypeBtn1 = document.getElementById("qTypeBtn1");
const qTypeBtn2 = document.getElementById("qTypeBtn2");
const startNormalQuizBtn = document.getElementById("startNormalQuizBtn");
const startWrongQuizBtn = document.getElementById("startWrongQuizBtn");
const wrongTotalCount = document.getElementById("wrongTotalCount");
const clearWrongNotesBtn = document.getElementById("clearWrongNotesBtn");
const wrongEmptyMsg = document.getElementById("wrongEmptyMsg");
const wrongListGrid = document.getElementById("wrongListGrid");

const quizModeBadge = document.getElementById("quizModeBadge");
const quizProgressLabel = document.getElementById("quizProgressLabel");
const quizProgressFill = document.getElementById("quizProgressFill");
const quizPromptType = document.getElementById("quizPromptType");
const quizQuestionSub = document.getElementById("quizQuestionSub");
const quizQuestionMain = document.getElementById("quizQuestionMain");
const quizSpeakBtn = document.getElementById("quizSpeakBtn");
const quizOptionsGrid = document.getElementById("quizOptionsGrid");
const quizFeedbackBox = document.getElementById("quizFeedbackBox");
const quizFeedbackTitle = document.getElementById("quizFeedbackTitle");
const quizFeedbackTip = document.getElementById("quizFeedbackTip");
const quizNextBtn = document.getElementById("quizNextBtn");

const quizResultEmoji = document.getElementById("quizResultEmoji");
const quizResultScore = document.getElementById("quizResultScore");
const quizResultMessage = document.getElementById("quizResultMessage");
const quizSessionMissedBox = document.getElementById("quizSessionMissedBox");
const quizSessionMissedList = document.getElementById("quizSessionMissedList");
const reviewMissedNowBtn = document.getElementById("reviewMissedNowBtn");

/**
 * ============================================================
 * [공통 도우미 함수] 데이터 조회, 저장, 음성 재생, 진도 계산
 * ============================================================
 */

function isWordMode() {
  return currentScript === "words";
}

function getScriptLabel() {
  if (currentScript === "hiragana") return "히라가나";
  if (currentScript === "katakana") return "가타카나";
  return "기초 단어";
}

function getCurrentCategoryData() {
  if (isWordMode()) {
    return WORDS_CATALOG[currentCategory];
  }
  return KANA_CATALOG[currentScript].categories[currentCategory];
}

function getTabKey() {
  return `${currentScript}_${currentCategory}`;
}

function getSelectedItem() {
  const items = getCurrentCategoryData().items;
  const currentIndex = selectedIndexMap[getTabKey()] || 0;
  return items[currentIndex];
}

/**
 * 항목(문자 또는 단어)에서 원어민 음성으로 읽을 일본어 텍스트 추출
 * - 단어의 경우 한자 오독을 막기 위해 히라가나 읽기(reading)를 우선 사용합니다.
 */
function getSpeakableText(item) {
  if (!item) return "";
  return item.reading ? item.reading : item.char;
}

function shuffleArray(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function loadJsonFromStorage(key) {
  const saved = localStorage.getItem(key);
  return saved ? JSON.parse(saved) : {};
}

function saveProgress(itemId, score) {
  progressMap[itemId] = {
    level: isWordMode() ? "v2" : "v1",
    script: currentScript,
    category: currentCategory,
    id: itemId,
    score: score,
    updatedAt: Date.now()
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progressMap));
}

function saveWrongNotes() {
  localStorage.setItem(WRONG_STORAGE_KEY, JSON.stringify(wrongNotesMap));
  updateWrongBadgeUI();
}

function updateWrongBadgeUI() {
  const count = Object.keys(wrongNotesMap).length;
  navWrongBadge.textContent = count;
  navWrongBadge.classList.toggle("hidden", count === 0);
}

function speakJapanese(text) {
  if (!("speechSynthesis" in window)) {
    alert("현재 브라우저에서는 음성 재생 기능을 지원하지 않습니다.");
    return;
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "ja-JP";
  utterance.rate = speechRate;
  window.speechSynthesis.speak(utterance);
}

/**
 * 상단 2차 세부 분류 탭 버튼(청음/탁음/요음 또는 인사/숫자/사물/형용사) 동적 생성
 */
function renderCategoryTabs() {
  if (isWordMode()) {
    categoryTabsContainer.classList.add("four-cols");
    const categories = [
      { key: "greetings", label: "인사·표현", count: 25 },
      { key: "numbers", label: "숫자·시간", count: 25 },
      { key: "daily_nouns", label: "음식·사물", count: 25 },
      { key: "people_nature", label: "사람·형용사", count: 25 }
    ];
    categoryTabsContainer.innerHTML = categories
      .map(
        (cat) => `
        <button class="category-tab ${currentCategory === cat.key ? "active" : ""}" data-category="${cat.key}">
          ${cat.label} <span class="tab-count">(${cat.count})</span>
        </button>`
      )
      .join("");
  } else {
    categoryTabsContainer.classList.remove("four-cols");
    const categories = [
      { key: "seion", label: "청음", count: 46 },
      { key: "dakuon", label: "탁음·반탁음", count: 25 },
      { key: "yoon", label: "요음", count: 33 }
    ];
    categoryTabsContainer.innerHTML = categories
      .map(
        (cat) => `
        <button class="category-tab ${currentCategory === cat.key ? "active" : ""}" data-category="${cat.key}">
          ${cat.label} <span class="tab-count">(${cat.count})</span>
        </button>`
      )
      .join("");
  }

  // 새로 만들어진 세부 분류 버튼에 클릭 이벤트 연결
  categoryTabsContainer.querySelectorAll(".category-tab").forEach((btn) => {
    btn.addEventListener("click", () => switchCategory(btn.dataset.category));
  });
}

function updateProgressUI() {
  const categoryObj = getCurrentCategoryData();
  const validItems = categoryObj.items.filter((item) => (isWordMode() ? item.word : item.char !== null));
  const totalCount = validItems.length;
  const masteredCount = validItems.filter((item) => {
    return progressMap[item.id] && progressMap[item.id].score === 2;
  }).length;

  const percent = Math.round((masteredCount / totalCount) * 100);
  const unitText = isWordMode() ? "개" : "자";

  progressLabel.textContent = `${getScriptLabel()} · ${categoryObj.label} 진도`;
  progressText.textContent = `${masteredCount} / ${totalCount}${unitText} (${percent}%)`;
  progressFill.style.width = `${percent}%`;
}

/**
 * ============================================================
 * [화면 1 함수] 문자 차트 & 단어장 목록 렌더링 및 조작
 * ============================================================
 */

function renderFirstTabContent() {
  if (isWordMode()) {
    kanaDetailCard.classList.add("hidden");
    kanaChartSection.classList.add("hidden");
    wordDetailCard.classList.remove("hidden");
    wordListSection.classList.remove("hidden");
    selectWordByIndex(selectedIndexMap[getTabKey()] || 0);
  } else {
    wordDetailCard.classList.add("hidden");
    wordListSection.classList.add("hidden");
    kanaDetailCard.classList.remove("hidden");
    kanaChartSection.classList.remove("hidden");
    selectCharacterByIndex(selectedIndexMap[getTabKey()] || 0);
  }
}

// [1-A] 문자 차트 렌더링
function renderGrid() {
  const categoryData = getCurrentCategoryData();
  const columns = categoryData.columns;
  const items = categoryData.items;
  const colCount = columns.length;
  const currentIndex = selectedIndexMap[getTabKey()] || 0;

  columnHeaders.style.gridTemplateColumns = `repeat(${colCount}, 1fr)`;
  kanaGrid.style.gridTemplateColumns = `repeat(${colCount}, 1fr)`;
  columnHeaders.innerHTML = columns.map((colName) => `<div>${colName}</div>`).join("");

  kanaGrid.innerHTML = "";
  items.forEach((item, index) => {
    if (!item.char) {
      const emptyDiv = document.createElement("div");
      emptyDiv.className = "kana-empty";
      kanaGrid.appendChild(emptyDiv);
      return;
    }

    const cell = document.createElement("button");
    cell.className = "kana-cell";

    const record = progressMap[item.id];
    const score = record ? record.score : 0;
    if (score > 0) cell.classList.add(`status-${score}`);
    if (index === currentIndex) cell.classList.add("selected");

    const charClass = item.char.length > 1 ? "kana-char yoon-text" : "kana-char";
    cell.innerHTML = `
      <span class="${charClass}">${item.char}</span>
      <span class="kana-romaji">${item.romaji}</span>
    `;

    cell.addEventListener("click", () => {
      selectCharacterByIndex(index);
      speakJapanese(item.char);
    });

    kanaGrid.appendChild(cell);
  });
}

function selectCharacterByIndex(index) {
  const items = getCurrentCategoryData().items;
  const item = items[index];
  if (!item || !item.char) return;

  selectedIndexMap[getTabKey()] = index;

  detailChar.textContent = item.char;
  detailChar.classList.toggle("katakana-mode", currentScript === "katakana");
  detailChar.classList.toggle("yoon-size", item.char.length > 1);
  detailReading.textContent = `${item.romaji} (${item.ko})`;
  detailTip.textContent = item.tip;

  syncScoreButtons(item.id);
  renderGrid();
}

// [1-B] 단어장 25개 목록 렌더링
function renderWordList() {
  const items = getCurrentCategoryData().items;
  const currentIndex = selectedIndexMap[getTabKey()] || 0;

  wordListSection.innerHTML = "";
  items.forEach((item, index) => {
    const row = document.createElement("button");
    row.className = "word-row-card";

    const record = progressMap[item.id];
    const score = record ? record.score : 0;
    if (score > 0) row.classList.add(`status-${score}`);
    if (index === currentIndex) row.classList.add("selected");

    row.innerHTML = `
      <div class="word-row-left">
        <span class="word-row-jp">${item.word}</span>
        <span class="word-row-sub">${item.reading} · ${item.ko}</span>
      </div>
      <div class="word-row-right">${item.meaning}</div>
    `;

    row.addEventListener("click", () => {
      selectWordByIndex(index);
      speakJapanese(getSpeakableText(item));
    });

    wordListSection.appendChild(row);
  });
}

function selectWordByIndex(index) {
  const items = getCurrentCategoryData().items;
  const item = items[index];
  if (!item) return;

  selectedIndexMap[getTabKey()] = index;

  wordDetailReading.textContent = item.word !== item.reading ? item.reading : "히라가나/가타카나 표기";
  wordDetailMain.textContent = item.word;
  wordDetailPron.textContent = `${item.romaji} (${item.ko})`;
  wordDetailMeaning.textContent = item.meaning;
  wordExampleJp.textContent = item.example;
  wordExampleKo.textContent = item.exampleKo;

  syncScoreButtons(item.id);
  renderWordList();
}

function syncScoreButtons(itemId) {
  const currentScore = progressMap[itemId] ? progressMap[itemId].score : 0;
  document.querySelectorAll(".score-btn").forEach((btn) => {
    const btnScore = Number(btn.dataset.score);
    btn.classList.toggle("active", btnScore === currentScore);
  });
}

function moveSelectionByStep(step) {
  const items = getCurrentCategoryData().items;
  let nextIndex = (selectedIndexMap[getTabKey()] || 0) + step;

  if (isWordMode()) {
    if (nextIndex >= 0 && nextIndex < items.length) {
      selectWordByIndex(nextIndex);
      speakJapanese(getSpeakableText(items[nextIndex]));
    }
    return;
  }

  while (nextIndex >= 0 && nextIndex < items.length) {
    if (items[nextIndex] && items[nextIndex].char !== null) {
      selectCharacterByIndex(nextIndex);
      speakJapanese(items[nextIndex].char);
      return;
    }
    nextIndex += step;
  }
}

/**
 * ============================================================
 * [화면 2 함수] 3D 플래시카드 덱 구성, 뒤집기, 이동 로직
 * ============================================================
 */

function buildFlashcardDeck(shouldShuffle = false) {
  const rawItems = getCurrentCategoryData().items;
  let validItems = rawItems.filter((item) => (isWordMode() ? Boolean(item.word) : item.char !== null));

  if (fcFilterMode === "review") {
    validItems = validItems.filter((item) => {
      const score = progressMap[item.id] ? progressMap[item.id].score : 0;
      return score < 2;
    });
  }

  fcDeck = shouldShuffle ? shuffleArray(validItems) : [...validItems];
  fcIndex = 0;
  fcIsFlipped = false;

  // 단어 모드일 때만 상단 '읽기 힌트' 토글 버튼 표시
  fcToggleReadingBtn.classList.toggle("hidden", !isWordMode());
  fcToggleReadingBtn.classList.toggle("active-toggle", fcShowWordReading);

  renderFlashcard();
}

function renderFlashcard() {
  if (fcDeck.length === 0) {
    fcEmptyState.classList.remove("hidden");
    fcStudyArea.classList.add("hidden");
    return;
  }

  fcEmptyState.classList.add("hidden");
  fcStudyArea.classList.remove("hidden");

  const card = fcDeck[fcIndex];
  const score = progressMap[card.id] ? progressMap[card.id].score : 0;
  const statusLabels = ["미학습", "헷갈림", "마스터 완료"];

  fcCounter.textContent = `${fcIndex + 1} / ${fcDeck.length}`;
  fcStatusBadge.textContent = statusLabels[score];
  fcStatusBadge.className = `fc-status-badge status-${score}`;

  if (isWordMode()) {
    // 단어 플래시카드 앞면 & 뒷면 채우기
    const hasDifferentReading = card.word !== card.reading;
    fcFrontSub.textContent = card.reading;
    fcFrontSub.classList.toggle("hidden", !(fcShowWordReading && hasDifferentReading));

    fcFrontChar.textContent = card.word;
    fcFrontChar.className = "fc-front-char word-size";

    fcBackChar.textContent = `${card.word} (${card.reading})`;
    fcBackReading.textContent = card.meaning;
    fcBackTip.innerHTML = `<strong>${card.romaji} (${card.ko})</strong><br>${card.example}<br><span style="color:#64748b;font-size:0.8rem;">${card.exampleKo}</span>`;
  } else {
    // 문자 플래시카드 앞면 & 뒷면 채우기
    fcFrontSub.classList.add("hidden");
    fcFrontChar.textContent = card.char;
    fcFrontChar.className = card.char.length > 1 ? "fc-front-char yoon-size" : "fc-front-char";

    fcBackChar.textContent = card.char;
    fcBackReading.textContent = `${card.romaji} (${card.ko})`;
    fcBackTip.textContent = card.tip;
  }

  flashcardEl.classList.toggle("is-flipped", fcIsFlipped);
  fcPrevBtn.disabled = fcIndex === 0;
  fcNextBtn.disabled = fcIndex === fcDeck.length - 1;
}

function flipFlashcard() {
  if (fcDeck.length === 0) return;
  fcIsFlipped = !fcIsFlipped;
  flashcardEl.classList.toggle("is-flipped", fcIsFlipped);

  if (fcIsFlipped) {
    speakJapanese(getSpeakableText(fcDeck[fcIndex]));
  }
}

function evaluateFlashcard(scoreValue) {
  if (fcDeck.length === 0) return;

  const currentCard = fcDeck[fcIndex];
  saveProgress(currentCard.id, scoreValue);
  updateProgressUI();

  if (fcFilterMode === "review" && scoreValue === 2) {
    fcDeck.splice(fcIndex, 1);
    if (fcIndex >= fcDeck.length) {
      fcIndex = Math.max(0, fcDeck.length - 1);
    }
    fcIsFlipped = false;
    renderFlashcard();
    return;
  }

  if (fcIndex < fcDeck.length - 1) {
    fcIndex += 1;
    fcIsFlipped = false;
    renderFlashcard();
  } else {
    renderFlashcard();
    alert("마지막 카드까지 학습을 마쳤습니다! 상단에서 다른 분류를 선택하거나 다시 복습해 보세요.");
  }
}

/**
 * ============================================================
 * [화면 3 함수] 4지선다 미니 퀴즈 & 자동 오답 노트 로직
 * ============================================================
 */

function renderQuizHome() {
  quizState.isPlaying = false;
  quizSetupPanel.classList.remove("hidden");
  quizPlayPanel.classList.add("hidden");
  quizResultPanel.classList.add("hidden");

  // 출제 유형 버튼 텍스트를 문자 모드 / 단어 모드에 맞게 갱신
  if (isWordMode()) {
    qTypeBtn1.textContent = "단어 → 뜻";
    qTypeBtn2.textContent = "뜻·소리 → 단어";
  } else {
    qTypeBtn1.textContent = "글자 → 발음";
    qTypeBtn2.textContent = "소리 → 글자";
  }

  const categoryObj = getCurrentCategoryData();
  const validCount = categoryObj.items.filter((item) => (isWordMode() ? item.word : item.char !== null)).length;
  const unitText = isWordMode() ? "개" : "자";
  quizTargetDesc.innerHTML = `현재 범위: <strong>${getScriptLabel()} · ${categoryObj.label} (${validCount}${unitText})</strong>`;

  const wrongItems = Object.values(wrongNotesMap);
  const wrongCount = wrongItems.length;

  wrongTotalCount.textContent = wrongCount;
  startWrongQuizBtn.textContent = `📕 오답 집중 복습 시작 (${wrongCount}개)`;
  startWrongQuizBtn.disabled = wrongCount === 0;
  clearWrongNotesBtn.classList.toggle("hidden", wrongCount === 0);

  if (wrongCount === 0) {
    wrongEmptyMsg.classList.remove("hidden");
    wrongListGrid.innerHTML = "";
    return;
  }

  wrongEmptyMsg.classList.add("hidden");
  wrongListGrid.innerHTML = "";

  wrongItems
    .sort((a, b) => b.updatedAt - a.updatedAt)
    .forEach((item) => {
      const isWordItem = item.kind === "word" || Boolean(item.word);
      const displayMain = isWordItem ? item.word : item.char;
      const displaySub = isWordItem ? item.meaning : `${item.romaji} (${item.ko})`;

      const card = document.createElement("div");
      card.className = "wrong-item-card";
      card.innerHTML = `
        <div class="wrong-item-left">
          <span class="wrong-item-char">${displayMain}</span>
          <div class="wrong-item-info">
            <span class="wrong-item-reading">${displaySub}</span>
            <span class="wrong-item-meta">${item.scriptLabel} · ${item.wrongCount}회 오답</span>
          </div>
        </div>
        <div class="wrong-item-actions">
          <button class="wrong-mini-btn speak-wrong" title="발음 듣기">🔊</button>
          <button class="wrong-mini-btn remove-wrong" title="오답 노트에서 삭제">삭제</button>
        </div>
      `;

      card.querySelector(".speak-wrong").addEventListener("click", () => {
        speakJapanese(getSpeakableText(item));
      });

      card.querySelector(".remove-wrong").addEventListener("click", () => {
        delete wrongNotesMap[item.id];
        saveWrongNotes();
        renderQuizHome();
      });

      wrongListGrid.appendChild(card);
    });
}

function buildFourChoices(correctItem, candidatePool) {
  const isWordItem = correctItem.kind === "word" || Boolean(correctItem.word);

  const distractors = shuffleArray(candidatePool).filter((item) => {
    const candidateIsWord = item.kind === "word" || Boolean(item.word);
    // 문자 문제는 문자끼리, 단어 문제는 단어끼리 4지선다 보기를 구성
    if (isWordItem !== candidateIsWord) return false;
    if (item.id === correctItem.id) return false;

    if (isWordItem) {
      return item.meaning !== correctItem.meaning && item.word !== correctItem.word;
    } else {
      return item.char !== null && item.romaji !== correctItem.romaji && item.ko !== correctItem.ko;
    }
  });

  const selectedWrongs = distractors.slice(0, 3);
  return shuffleArray([correctItem, ...selectedWrongs]);
}

function startQuiz(isWrongMode = false) {
  const categoryObj = getCurrentCategoryData();
  const currentPool = categoryObj.items.filter((item) => (isWordMode() ? item.word : item.char !== null));

  let targetItems = [];
  if (isWrongMode) {
    targetItems = Object.values(wrongNotesMap);
    if (targetItems.length === 0) {
      alert("복습할 오답이 없습니다!");
      return;
    }
  } else {
    targetItems = shuffleArray(currentPool).slice(0, 10);
  }

  // 전체 후보 풀(오답 보기 생성용)
  const allKanaPool = [
    ...HIRAGANA_SEION,
    ...HIRAGANA_DAKUON,
    ...HIRAGANA_YOON,
    ...KATAKANA_SEION,
    ...KATAKANA_DAKUON,
    ...KATAKANA_YOON
  ].filter((item) => item.char !== null);

  const allWordsPool = [
    ...WORDS_GREETINGS,
    ...WORDS_NUMBERS,
    ...WORDS_DAILY_NOUNS,
    ...WORDS_PEOPLE_NATURE
  ];

  const allPool = isWrongMode
    ? [...allKanaPool, ...allWordsPool]
    : isWordMode()
    ? allWordsPool
    : currentPool;

  const generatedQuestions = shuffleArray(targetItems).map((item) => {
    const mode =
      quizQuestionType === "mixed"
        ? Math.random() < 0.5
          ? "forward"
          : "reverse"
        : quizQuestionType;

    return {
      item: item,
      mode: mode,
      options: buildFourChoices(item, allPool)
    };
  });

  quizState = {
    isPlaying: true,
    isWrongMode: isWrongMode,
    questions: generatedQuestions,
    currentIndex: 0,
    correctCount: 0,
    answered: false,
    sessionMissed: []
  };

  quizSetupPanel.classList.add("hidden");
  quizResultPanel.classList.add("hidden");
  quizPlayPanel.classList.remove("hidden");

  renderQuizQuestion();
}

function renderQuizQuestion() {
  const total = quizState.questions.length;
  const idx = quizState.currentIndex;
  const q = quizState.questions[idx];
  const isWordItem = q.item.kind === "word" || Boolean(q.item.word);
  quizState.answered = false;

  quizModeBadge.textContent = quizState.isWrongMode ? "📕 오답 집중 복습" : "🎯 스피드 퀴즈";
  quizModeBadge.classList.toggle("wrong-mode", quizState.isWrongMode);
  quizProgressLabel.textContent = `문제 ${idx + 1} / ${total}`;
  quizProgressFill.style.width = `${Math.round(((idx + 1) / total) * 100)}%`;

  quizQuestionSub.classList.add("hidden");
  quizQuestionMain.className = "quiz-question-main";

  if (isWordItem) {
    // [단어 퀴즈 문제 표시]
    if (q.mode === "forward") {
      quizPromptType.textContent = "이 일본어 단어의 알맞은 뜻을 고르세요";
      if (q.item.word !== q.item.reading) {
        quizQuestionSub.textContent = q.item.reading;
        quizQuestionSub.classList.remove("hidden");
      }
      quizQuestionMain.textContent = q.item.word;
      quizQuestionMain.classList.add("word-prompt");
    } else {
      quizPromptType.textContent = "뜻과 발음을 보고 알맞은 일본어 단어를 고르세요";
      quizQuestionMain.textContent = `🔊 ${q.item.meaning}`;
      quizQuestionMain.classList.add("sound-prompt");
      speakJapanese(getSpeakableText(q.item));
    }
  } else {
    // [문자 퀴즈 문제 표시]
    if (q.mode === "forward") {
      quizPromptType.textContent = "이 글자의 알맞은 발음을 고르세요";
      quizQuestionMain.textContent = q.item.char;
    } else {
      quizPromptType.textContent = "소리를 듣고 알맞은 글자를 고르세요";
      quizQuestionMain.textContent = `🔊 ${q.item.romaji} (${q.item.ko})`;
      quizQuestionMain.classList.add("sound-prompt");
      speakJapanese(q.item.char);
    }
  }

  quizFeedbackBox.classList.add("hidden");
  quizFeedbackBox.classList.remove("is-correct", "is-wrong");

  quizOptionsGrid.innerHTML = "";
  q.options.forEach((optItem, optIndex) => {
    const btn = document.createElement("button");
    btn.className = "quiz-option-btn";

    if (isWordItem) {
      if (q.mode === "forward") {
        btn.innerHTML = `<kbd>${optIndex + 1}</kbd> <span>${optItem.meaning}</span>`;
      } else {
        btn.innerHTML = `<kbd>${optIndex + 1}</kbd> <span>${optItem.word}</span>`;
      }
    } else {
      if (q.mode === "forward") {
        btn.innerHTML = `<kbd>${optIndex + 1}</kbd> <span>${optItem.romaji} (${optItem.ko})</span>`;
      } else {
        btn.classList.add("char-choice");
        btn.innerHTML = `<kbd>${optIndex + 1}</kbd> <span>${optItem.char}</span>`;
      }
    }

    btn.addEventListener("click", () => handleQuizAnswer(optIndex));
    quizOptionsGrid.appendChild(btn);
  });
}

function handleQuizAnswer(selectedOptIndex) {
  if (!quizState.isPlaying || quizState.answered) return;
  quizState.answered = true;

  const q = quizState.questions[quizState.currentIndex];
  const isWordItem = q.item.kind === "word" || Boolean(q.item.word);
  const selectedItem = q.options[selectedOptIndex];
  const isCorrect = selectedItem.id === q.item.id;

  const optionButtons = quizOptionsGrid.querySelectorAll(".quiz-option-btn");
  optionButtons.forEach((btn, idx) => {
    btn.disabled = true;
    const optItem = q.options[idx];
    if (optItem.id === q.item.id) {
      btn.classList.add("correct");
    } else if (idx === selectedOptIndex && !isCorrect) {
      btn.classList.add("wrong");
    }
  });

  speakJapanese(getSpeakableText(q.item));

  const answerSummary = isWordItem
    ? `${q.item.word} (${q.item.reading}) = ${q.item.meaning}`
    : `${q.item.char} = ${q.item.romaji} · ${q.item.ko}`;

  if (isCorrect) {
    quizState.correctCount += 1;
    quizFeedbackBox.classList.add("is-correct");

    if (quizState.isWrongMode && wrongNotesMap[q.item.id]) {
      delete wrongNotesMap[q.item.id];
      saveWrongNotes();
      quizFeedbackTitle.textContent = "🎉 정답입니다! 오답 노트에서 졸업했습니다!";
    } else {
      quizFeedbackTitle.textContent = `⭕ 정답입니다! (${answerSummary})`;
    }
  } else {
    quizFeedbackBox.classList.add("is-wrong");
    quizFeedbackTitle.textContent = `❌ 아쉽네요! 정답은 '${answerSummary}' 입니다.`;

    if (!quizState.sessionMissed.some((m) => m.id === q.item.id)) {
      quizState.sessionMissed.push(q.item);
    }

    const existingWrong = wrongNotesMap[q.item.id];
    wrongNotesMap[q.item.id] = {
      ...q.item,
      kind: isWordItem ? "word" : "kana",
      scriptLabel: existingWrong ? existingWrong.scriptLabel : getScriptLabel(),
      wrongCount: existingWrong ? existingWrong.wrongCount + 1 : 1,
      updatedAt: Date.now()
    };
    saveWrongNotes();

    if (progressMap[q.item.id] && progressMap[q.item.id].score === 2) {
      saveProgress(q.item.id, 1);
      updateProgressUI();
    }
  }

  quizFeedbackTip.textContent = isWordItem
    ? `예문: ${q.item.example} (${q.item.exampleKo})`
    : q.item.tip;

  const isLastQuestion = quizState.currentIndex === quizState.questions.length - 1;
  quizNextBtn.innerHTML = isLastQuestion
    ? `🏆 최종 결과 보기 <kbd>Space</kbd>`
    : `다음 문제 ▶ <kbd>Space</kbd>`;
  quizFeedbackBox.classList.remove("hidden");
}

function showQuizResult() {
  quizState.isPlaying = false;
  quizPlayPanel.classList.add("hidden");
  quizResultPanel.classList.remove("hidden");

  const total = quizState.questions.length;
  const correct = quizState.correctCount;
  const percent = Math.round((correct / total) * 100);

  quizResultScore.textContent = `${correct} / ${total}문제 정답 (${percent}점)`;

  if (percent === 100) {
    quizResultEmoji.textContent = "🏆";
    quizResultMessage.textContent = "완벽합니다! 모든 문제를 한 번에 맞혔습니다.";
  } else if (percent >= 70) {
    quizResultEmoji.textContent = "👏";
    quizResultMessage.textContent = "훌륭해요! 틀린 항목만 오답 노트로 한 번 더 복습해 보세요.";
  } else {
    quizResultEmoji.textContent = "💪";
    quizResultMessage.textContent = "좋은 시작입니다! 단어장·플래시카드로 익힌 뒤 다시 도전해 보세요.";
  }

  if (quizState.sessionMissed.length > 0) {
    quizSessionMissedBox.classList.remove("hidden");
    reviewMissedNowBtn.classList.remove("hidden");
    quizSessionMissedList.innerHTML = quizState.sessionMissed
      .map((item) => {
        const label = item.word ? `${item.word} (${item.meaning})` : `${item.char} (${item.ko})`;
        return `<span class="missed-chip">${label}</span>`;
      })
      .join("");
  } else {
    quizSessionMissedBox.classList.add("hidden");
    reviewMissedNowBtn.classList.add("hidden");
  }
}

/**
 * ============================================================
 * [공통 화면 전환 함수] 하단 메인 탭 & 상단 모드/분류 탭
 * ============================================================
 */

function switchMainView(targetTab) {
  currentView = targetTab;

  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === targetTab);
  });

  chartView.classList.add("hidden");
  flashcardView.classList.add("hidden");
  quizView.classList.add("hidden");

  if (targetTab === "chart") {
    chartView.classList.remove("hidden");
    renderFirstTabContent();
  } else if (targetTab === "flashcard") {
    flashcardView.classList.remove("hidden");
    buildFlashcardDeck(false);
  } else if (targetTab === "quiz") {
    quizView.classList.remove("hidden");
    renderQuizHome();
  }
}

function switchScript(targetScript) {
  currentScript = targetScript;

  document.querySelectorAll(".script-tab").forEach((tabBtn) => {
    tabBtn.classList.toggle("active", tabBtn.dataset.script === targetScript);
  });

  // 1차 탭 전환 시 기본 2차 세부 분류 설정
  currentCategory = isWordMode() ? "greetings" : "seion";
  navChartBtn.textContent = isWordMode() ? "단어장 목록" : "문자 차트";

  renderCategoryTabs();
  updateProgressUI();

  if (currentView === "chart") {
    renderFirstTabContent();
  } else if (currentView === "flashcard") {
    buildFlashcardDeck(false);
  } else if (currentView === "quiz") {
    renderQuizHome();
  }
}

function switchCategory(targetCategory) {
  currentCategory = targetCategory;

  categoryTabsContainer.querySelectorAll(".category-tab").forEach((catBtn) => {
    catBtn.classList.toggle("active", catBtn.dataset.category === targetCategory);
  });

  updateProgressUI();
  if (currentView === "chart") {
    renderFirstTabContent();
  } else if (currentView === "flashcard") {
    buildFlashcardDeck(false);
  } else if (currentView === "quiz") {
    renderQuizHome();
  }
}

/**
 * ============================================================
 * [이벤트 연결 1] 마우스 클릭 및 터치 이벤트
 * ============================================================
 */

// 1) 상단 1차 탭 전환 (히라가나 / 가타카나 / 기초 단어)
document.querySelectorAll(".script-tab").forEach((tabBtn) => {
  tabBtn.addEventListener("click", () => switchScript(tabBtn.dataset.script));
});

// 2) 발음 속도 조절 버튼
document.querySelectorAll(".speed-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".speed-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    speechRate = Number(btn.dataset.rate);

    if (currentView === "chart") {
      const item = getSelectedItem();
      if (item) speakJapanese(getSpeakableText(item));
    } else if (currentView === "flashcard" && fcDeck[fcIndex]) {
      speakJapanese(getSpeakableText(fcDeck[fcIndex]));
    } else if (currentView === "quiz" && quizState.isPlaying) {
      speakJapanese(getSpeakableText(quizState.questions[quizState.currentIndex].item));
    }
  });
});

// 3) [차트 & 단어장 화면] 발음 듣기, 예문 듣기, 숙련도 평가 버튼
replayBtn.addEventListener("click", () => {
  const item = getSelectedItem();
  if (item) speakJapanese(item.char);
});

wordSpeakBtn.addEventListener("click", () => {
  const item = getSelectedItem();
  if (item) speakJapanese(getSpeakableText(item));
});

wordExampleSpeakBtn.addEventListener("click", () => {
  const item = getSelectedItem();
  if (item && item.example) speakJapanese(item.example);
});

document.querySelectorAll(".score-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = getSelectedItem();
    if (!item) return;

    saveProgress(item.id, Number(btn.dataset.score));
    updateProgressUI();
    renderFirstTabContent();
  });
});

// 4) [플래시카드 화면] 카드 뒤집기, 소리 듣기, 읽기 힌트 토글, 필터, 셔플, 평가
flashcardEl.addEventListener("click", () => flipFlashcard());

fcFrontSpeakBtn.addEventListener("click", (event) => {
  event.stopPropagation();
  if (fcDeck[fcIndex]) speakJapanese(getSpeakableText(fcDeck[fcIndex]));
});

fcBackSpeakBtn.addEventListener("click", (event) => {
  event.stopPropagation();
  const card = fcDeck[fcIndex];
  if (!card) return;
  // 단어 카드 뒷면에서는 예문까지 함께 읽어주어 학습 효율 극대화
  if (isWordMode() && card.example) {
    speakJapanese(`${card.reading}。 ${card.example}`);
  } else {
    speakJapanese(getSpeakableText(card));
  }
});

fcToggleReadingBtn.addEventListener("click", () => {
  fcShowWordReading = !fcShowWordReading;
  fcToggleReadingBtn.classList.toggle("active-toggle", fcShowWordReading);
  renderFlashcard();
});

document.querySelectorAll(".fc-filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".fc-filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    fcFilterMode = btn.dataset.filter;
    buildFlashcardDeck(false);
  });
});

document.getElementById("fcShuffleBtn").addEventListener("click", () => buildFlashcardDeck(true));
document.getElementById("fcShowAllBtn").addEventListener("click", () => {
  document.getElementById("fcFilterAll").click();
});

fcPrevBtn.addEventListener("click", () => {
  if (fcIndex > 0) {
    fcIndex -= 1;
    fcIsFlipped = false;
    renderFlashcard();
  }
});

fcNextBtn.addEventListener("click", () => {
  if (fcIndex < fcDeck.length - 1) {
    fcIndex += 1;
    fcIsFlipped = false;
    renderFlashcard();
  }
});

document.querySelectorAll(".fc-score-btn").forEach((btn) => {
  btn.addEventListener("click", () => evaluateFlashcard(Number(btn.dataset.score)));
});

// 5) [퀴즈 & 오답 노트 화면] 이벤트 연결
document.querySelectorAll(".quiz-type-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".quiz-type-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    quizQuestionType = btn.dataset.qtype;
  });
});

startNormalQuizBtn.addEventListener("click", () => startQuiz(false));
startWrongQuizBtn.addEventListener("click", () => startQuiz(true));

clearWrongNotesBtn.addEventListener("click", () => {
  if (confirm("오답 노트에 저장된 모든 항목을 비울까요?")) {
    wrongNotesMap = {};
    saveWrongNotes();
    renderQuizHome();
  }
});

quizSpeakBtn.addEventListener("click", () => {
  if (quizState.isPlaying) {
    speakJapanese(getSpeakableText(quizState.questions[quizState.currentIndex].item));
  }
});

quizNextBtn.addEventListener("click", () => {
  if (!quizState.isPlaying) return;
  if (quizState.currentIndex < quizState.questions.length - 1) {
    quizState.currentIndex += 1;
    renderQuizQuestion();
  } else {
    showQuizResult();
  }
});

document.getElementById("quitQuizBtn").addEventListener("click", () => {
  if (confirm("진행 중인 퀴즈를 그만두고 퀴즈 홈으로 돌아갈까요?")) {
    renderQuizHome();
  }
});

document.getElementById("retryQuizBtn").addEventListener("click", () => {
  startQuiz(quizState.isWrongMode);
});

reviewMissedNowBtn.addEventListener("click", () => {
  startQuiz(true);
});

document.getElementById("backToQuizHomeBtn").addEventListener("click", () => {
  renderQuizHome();
});

// 6) 전체 학습 기록 초기화 버튼
resetBtn.addEventListener("click", () => {
  const isConfirmed = confirm("저장된 모든 문자·단어 학습 진도와 오답 노트를 초기화할까요?");
  if (isConfirmed) {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(WRONG_STORAGE_KEY);
    progressMap = {};
    wrongNotesMap = {};
    updateProgressUI();
    updateWrongBadgeUI();

    if (currentView === "chart") {
      renderFirstTabContent();
    } else if (currentView === "flashcard") {
      buildFlashcardDeck(false);
    } else {
      renderQuizHome();
    }
  }
});

// 7) 하단 고정 탭 메뉴 클릭
document.querySelectorAll(".nav-item").forEach((navBtn) => {
  navBtn.addEventListener("click", () => {
    switchMainView(navBtn.dataset.tab);
  });
});

/**
 * ============================================================
 * [이벤트 연결 2] PC 키보드 단축키 리스너
 * ============================================================
 */
document.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();

  // 공통 속도 전환 (S)
  if (key === "s") {
    const nextBtn = speechRate === 1.0
      ? document.getElementById("speedSlow")
      : document.getElementById("speedNormal");
    nextBtn.click();
    return;
  }

  // 퀴즈 진행 중이 아닐 때 1차 탭(H: 히라가나, K: 가타카나, V: 기초 단어) 전환
  if (!(currentView === "quiz" && quizState.isPlaying)) {
    if (key === "h") { switchScript("hiragana"); return; }
    if (key === "k") { switchScript("katakana"); return; }
    if (key === "v") { switchScript("words"); return; }
  }

  // [A] '문자 차트 & 단어장 목록' 화면 단축키
  if (currentView === "chart") {
    const colCount = isWordMode() ? 1 : getCurrentCategoryData().columns.length;

    if (event.key === "ArrowLeft" && !isWordMode()) { event.preventDefault(); moveSelectionByStep(-1); }
    else if (event.key === "ArrowRight" && !isWordMode()) { event.preventDefault(); moveSelectionByStep(1); }
    else if (event.key === "ArrowUp") { event.preventDefault(); moveSelectionByStep(-colCount); }
    else if (event.key === "ArrowDown") { event.preventDefault(); moveSelectionByStep(colCount); }
    else if (event.code === "Space") {
      event.preventDefault();
      const item = getSelectedItem();
      if (item) speakJapanese(getSpeakableText(item));
    } else if (key === "r") {
      const item = getSelectedItem();
      if (!item) return;
      if (isWordMode() && item.example) {
        speakJapanese(item.example);
      } else {
        speakJapanese(getSpeakableText(item));
      }
    } else if (key === "1" || key === "2" || key === "3") {
      const item = getSelectedItem();
      if (!item) return;
      saveProgress(item.id, Number(key) - 1);
      updateProgressUI();
      renderFirstTabContent();
    }
  }

  // [B] '플래시카드' 화면 단축키
  else if (currentView === "flashcard") {
    if (event.code === "Space" || event.key === "Enter") {
      event.preventDefault();
      flipFlashcard();
    } else if (key === "r") {
      if (fcDeck[fcIndex]) speakJapanese(getSpeakableText(fcDeck[fcIndex]));
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      fcPrevBtn.click();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      fcNextBtn.click();
    } else if (key === "1" || key === "2" || key === "3") {
      evaluateFlashcard(Number(key) - 1);
    }
  }

  // [C] '미니 퀴즈' 풀이 중 단축키
  else if (currentView === "quiz" && quizState.isPlaying) {
    if (key === "r") {
      speakJapanese(getSpeakableText(quizState.questions[quizState.currentIndex].item));
    } else if (!quizState.answered && ["1", "2", "3", "4"].includes(key)) {
      handleQuizAnswer(Number(key) - 1);
    } else if (quizState.answered && (event.code === "Space" || event.key === "Enter")) {
      event.preventDefault();
      quizNextBtn.click();
    }
  }
});

/**
 * [앱 시작] 페이지 로드 시 초기 화면 렌더링
 */
renderCategoryTabs();
renderFirstTabContent();
updateProgressUI();
updateWrongBadgeUI();