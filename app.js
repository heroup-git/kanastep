/**
 * ============================================================
 * KanaStep v2.12 핵심 동작 코드 (N5 어휘 800 완성)
 * - [2단계 완성] 동사·형용사 활용 규칙표(5종) 및 변환 드릴(45종) 탭 신설
 * - [2단계 완성] JLPT N5 핵심 문법 30개 -> 60개 확충 (n5_grammar_pack2.js 자동 병합)
 * - [2단계 완성] 실전 별표(★) 문장 배열 30문항 탭 & 問題3 4지선다 퀴즈 추가
 * - [유지] 어휘 800개(pack4 자동 병합·중복 제외), 기초 한자 100자, 후리가나 ON/OFF(F), 홈 대시보드,
 *   D-Day, Streak, SRS 간격 반복, 오답 노트, 백업·복원, 청음(46자) 인덱스 수정
 * ============================================================
 */

// 0. 기존 N5 어휘 + 확장팩(v2.1 + v2.3 + v2.8 + v2.12 pack4)을 합쳐 최대 800개로 병합
if (typeof N5_VOCAB_EXTRA !== "undefined" && typeof N5_CATALOG !== "undefined") {
  N5_CATALOG.n5_vocab.items = [...N5_VOCAB_DATA, ...N5_VOCAB_EXTRA];
}

// 1. 브라우저 내장 저장소(LocalStorage: 브라우저 안의 영구 수첩) 키 이름
//    ※ 기존 학습 기록 보호를 위해 아래 3개 키 이름은 절대 바꾸지 않습니다.
const STORAGE_KEY = "kanastep_progress_v1";
const WRONG_STORAGE_KEY = "kanastep_wrong_notes_v1";
const STATS_STORAGE_KEY = "kanastep_stats_v2";

// 학습 설정 및 통계 초기 기본값 (showFurigana: 후리가나 읽기 표시 여부)
const DEFAULT_STUDY_STATS = {
  streakDays: 0,
  lastStudyDate: null,
  todayCount: 0,
  dailyGoal: 20,
  examDate: "2027-07-04",
  examLabel: "2027년 1회차 JLPT N5 (예상)",
  showFurigana: true,
  darkMode: false
};

// 어휘 테마 태그(영어 키) -> 화면용 한글 배지 이름 사전(객체)
const THEME_LABELS = {
  number: "숫자·조수사",
  time: "날짜·시간",
  demo: "지시어·의문사",
  family: "가족·호칭",
  katakana: "외래어",
  daily: "일상 명사",
  verb: "필수 동사",
  adj: "형용사·반의어",
  conn: "부사·접속사"
};

// 2. 앱의 현재 상태를 기억하는 변수(데이터를 담는 상자)들
let progressMap = loadJsonFromStorage(STORAGE_KEY, {});
let wrongNotesMap = loadJsonFromStorage(WRONG_STORAGE_KEY, {});
let studyStats = loadJsonFromStorage(STATS_STORAGE_KEY, DEFAULT_STUDY_STATS);

let currentLevel = "v2";          // 최상위 레벨 ("v1": 입문, "v2": JLPT N5)
let currentView = "home";         // 하단 탭 ("home", "chart", "flashcard", "quiz")
let currentScript = "n5_vocab";   // 1차 탭 (v2: n5_vocab / n5_kanji / n5_conj / n5_grammar / n5_builder / n5_star)
let currentCategory = "all";      // 2차 세부 분류 탭
let speechRate = 1.0;             // 발음 속도 (1.0: 보통, 0.7: 천천히)
let selectedIndexMap = {};        // 탭별로 마지막 선택한 항목 번호 기억
let conjRuleOpen = false;         // 활용 규칙표 펼침/접힘 상태 스위치

// [N5 어순 조립 상태]
let builderState = { index: 0, shuffledChunks: [], selectedIndices: [], checked: false };

// [N5 실전 ★ 배열 상태]
let starState = { index: 0, shuffledChunks: [], slots: [null, null, null, null], checked: false, showKo: false };

// [v2.10] N5 실전 독해 상태
let readingState = { index: 0, shuffledOptions: [], checked: false, selectedOrigIdx: null, showKo: false };

// [v2.10] N5 기초 청해(TTS) 상태 및 순차 재생 제어 토큰
let listenState = { index: 0, shuffledOptions: [], checked: false, selectedOrigIdx: null, showScript: false };
let listenPlayToken = 0;          // 재생을 멈추거나 문항을 바꿀 때 이전 예약 대사를 취소하는 번호표
let listenPauseTimer = null;      // 대화 줄 사이 짧은 쉼(타이머) 보관 변수

// [플래시카드 상태]
let fcDeck = [];
let fcIndex = 0;
let fcIsFlipped = false;
let fcFilterMode = "all";

// [4지선다 퀴즈 상태]
let quizQuestionType = "forward";
let currentQuizSubTab = "normal";   // 퀴즈 뷰 서브 탭 ("normal" | "mock" | "analytics")
let quizState = { isPlaying: false, isWrongMode: false, questions: [], currentIndex: 0, correctCount: 0, answered: false, sessionMissed: [] };

// 3. HTML 화면 요소 연결 (DOM: 화면의 버튼·영역을 자바스크립트에서 조종할 수 있게 연결)
const versionBadge = document.getElementById("versionBadge");
const themeToggleBtn = document.getElementById("themeToggleBtn");
const studyHeaderControls = document.getElementById("studyHeaderControls");
const speedControlBar = document.getElementById("speedControlBar");
const toggleFuriganaBtn = document.getElementById("toggleFuriganaBtn");
const levelV1Btn = document.getElementById("levelV1Btn");
const levelV2Btn = document.getElementById("levelV2Btn");
const dueReviewBanner = document.getElementById("dueReviewBanner");
const dueReviewCountText = document.getElementById("dueReviewCountText");
const startDueReviewBtn = document.getElementById("startDueReviewBtn");
const scriptTabsContainer = document.getElementById("scriptTabsContainer");
const categoryTabsContainer = document.getElementById("categoryTabs");

// 4개 메인 화면 뷰
const homeView = document.getElementById("homeView");
const chartView = document.getElementById("chartView");
const flashcardView = document.getElementById("flashcardView");
const quizView = document.getElementById("quizView");

// 홈 대시보드 요소 연결
const ddayTitle = document.getElementById("ddayTitle");
const ddayNumber = document.getElementById("ddayNumber");
const examDateInput = document.getElementById("examDateInput");
const homeStreakDays = document.getElementById("homeStreakDays");
const homeStreakSub = document.getElementById("homeStreakSub");
const homeTodayCount = document.getElementById("homeTodayCount");
const homeDailyGoal = document.getElementById("homeDailyGoal");
const homeGoalFill = document.getElementById("homeGoalFill");
const changeGoalBtn = document.getElementById("changeGoalBtn");
const homeCtaTitle = document.getElementById("homeCtaTitle");
const homeCtaSub = document.getElementById("homeCtaSub");
const homeStartReviewBtn = document.getElementById("homeStartReviewBtn");
const homeStartWrongBtn = document.getElementById("homeStartWrongBtn");
const homeV2TotalPct = document.getElementById("homeV2TotalPct");
const homeV2Cards = document.getElementById("homeV2Cards");
const homeV1TotalPct = document.getElementById("homeV1TotalPct");
const homeV1Cards = document.getElementById("homeV1Cards");

// 학습실 요소 연결 (문자 / 단어·문법 / 한자 / 활용 / 어순 / ★ 배열)
const conjRuleWrap = document.getElementById("conjRuleWrap");
const conjRuleToggleBtn = document.getElementById("conjRuleToggleBtn");
const conjRulePanel = document.getElementById("conjRulePanel");

const kanaDetailCard = document.getElementById("kanaDetailCard");
const wordDetailCard = document.getElementById("wordDetailCard");
const kanjiDetailCard = document.getElementById("kanjiDetailCard");
const conjDetailCard = document.getElementById("conjDetailCard");
const builderStageCard = document.getElementById("builderStageCard");
const starStageCard = document.getElementById("starStageCard");
const readingStageCard = document.getElementById("readingStageCard");
const listeningStageCard = document.getElementById("listeningStageCard");
const kanaChartSection = document.getElementById("kanaChartSection");
const kanjiGridSection = document.getElementById("kanjiGridSection");
const wordListSection = document.getElementById("wordListSection");

const columnHeaders = document.getElementById("columnHeaders");
const kanaGrid = document.getElementById("kanaGrid");
const detailChar = document.getElementById("detailChar");
const detailReading = document.getElementById("detailReading");
const detailTip = document.getElementById("detailTip");
const replayBtn = document.getElementById("replayBtn");

const wordDetailTag = document.getElementById("wordDetailTag");
const wordThemeBadge = document.getElementById("wordThemeBadge");
const wordSrsBadge = document.getElementById("wordSrsBadge");
const wordDetailReading = document.getElementById("wordDetailReading");
const wordDetailMain = document.getElementById("wordDetailMain");
const wordDetailPron = document.getElementById("wordDetailPron");
const wordDetailMeaning = document.getElementById("wordDetailMeaning");
const grammarTipBox = document.getElementById("grammarTipBox");
const wordExampleReading = document.getElementById("wordExampleReading");
const wordExampleJp = document.getElementById("wordExampleJp");
const wordExampleKo = document.getElementById("wordExampleKo");
const wordSpeakBtn = document.getElementById("wordSpeakBtn");
const wordExampleSpeakBtn = document.getElementById("wordExampleSpeakBtn");

// 한자 상세 카드 요소 연결
const kanjiDetailChar = document.getElementById("kanjiDetailChar");
const kanjiStrokeBadge = document.getElementById("kanjiStrokeBadge");
const kanjiSrsBadge = document.getElementById("kanjiSrsBadge");
const kanjiDetailMeaning = document.getElementById("kanjiDetailMeaning");
const kanjiOnyomi = document.getElementById("kanjiOnyomi");
const kanjiKunyomi = document.getElementById("kanjiKunyomi");
const kanjiDetailTip = document.getElementById("kanjiDetailTip");
const kanjiExamplesList = document.getElementById("kanjiExamplesList");
const kanjiSpeakBtn = document.getElementById("kanjiSpeakBtn");

// 동사·형용사 활용 드릴 상세 카드 요소 연결
const conjGroupBadge = document.getElementById("conjGroupBadge");
const conjSrsBadge = document.getElementById("conjSrsBadge");
const conjDetailReading = document.getElementById("conjDetailReading");
const conjDetailBase = document.getElementById("conjDetailBase");
const conjDetailMeaning = document.getElementById("conjDetailMeaning");
const conjFormsGrid = document.getElementById("conjFormsGrid");
const conjDetailTip = document.getElementById("conjDetailTip");
const conjSpeakBtn = document.getElementById("conjSpeakBtn");
const conjTeSpeakBtn = document.getElementById("conjTeSpeakBtn");

// [v2.10] 실전 독해 무대 요소 연결
const readingCounter = document.getElementById("readingCounter");
const readingTypeBadge = document.getElementById("readingTypeBadge");
const readingSrsBadge = document.getElementById("readingSrsBadge");
const readingTitle = document.getElementById("readingTitle");
const readingSubtitle = document.getElementById("readingSubtitle");
const readingBody = document.getElementById("readingBody");
const readingFoot = document.getElementById("readingFoot");
const readingSpeakBtn = document.getElementById("readingSpeakBtn");
const readingToggleKoBtn = document.getElementById("readingToggleKoBtn");
const readingKoBox = document.getElementById("readingKoBox");
const readingQuestion = document.getElementById("readingQuestion");
const readingOptionsGrid = document.getElementById("readingOptionsGrid");
const readingFeedback = document.getElementById("readingFeedback");
const readingPrevBtn = document.getElementById("readingPrevBtn");
const readingNextBtn = document.getElementById("readingNextBtn");

// [v2.10] 기초 청해(TTS) 무대 요소 연결
const listenCounter = document.getElementById("listenCounter");
const listenTypeBadge = document.getElementById("listenTypeBadge");
const listenSrsBadge = document.getElementById("listenSrsBadge");
const listenQuestionLabel = document.getElementById("listenQuestionLabel");
const listenQuestionText = document.getElementById("listenQuestionText");
const listenSpeakerBar = document.getElementById("listenSpeakerBar");
const listenStatusText = document.getElementById("listenStatusText");
const listenPlayBtn = document.getElementById("listenPlayBtn");
const listenStopBtn = document.getElementById("listenStopBtn");
const listenToggleScriptBtn = document.getElementById("listenToggleScriptBtn");
const listenScriptBox = document.getElementById("listenScriptBox");
const listenOptionsGrid = document.getElementById("listenOptionsGrid");
const listenFeedback = document.getElementById("listenFeedback");
const listenPrevBtn = document.getElementById("listenPrevBtn");
const listenNextBtn = document.getElementById("listenNextBtn");

// 어순 조립 요소 연결
const builderCounter = document.getElementById("builderCounter");
const builderSrsBadge = document.getElementById("builderSrsBadge");
const builderKoPrompt = document.getElementById("builderKoPrompt");
const builderAnswerSlots = document.getElementById("builderAnswerSlots");
const builderWordBank = document.getElementById("builderWordBank");
const builderCheckBtn = document.getElementById("builderCheckBtn");
const builderClearBtn = document.getElementById("builderClearBtn");
const builderSpeakBtn = document.getElementById("builderSpeakBtn");
const builderFeedback = document.getElementById("builderFeedback");
const builderPrevBtn = document.getElementById("builderPrevBtn");
const builderNextBtn = document.getElementById("builderNextBtn");

// 실전 별표(★) 배열 무대 요소 연결
const starCounter = document.getElementById("starCounter");
const starSrsBadge = document.getElementById("starSrsBadge");
const starSentenceFrame = document.getElementById("starSentenceFrame");
const starToggleKoBtn = document.getElementById("starToggleKoBtn");
const starKoHint = document.getElementById("starKoHint");
const starWordBank = document.getElementById("starWordBank");
const starCheckBtn = document.getElementById("starCheckBtn");
const starClearBtn = document.getElementById("starClearBtn");
const starSpeakBtn = document.getElementById("starSpeakBtn");
const starFeedback = document.getElementById("starFeedback");
const starPrevBtn = document.getElementById("starPrevBtn");
const starNextBtn = document.getElementById("starNextBtn");

const progressLabel = document.getElementById("progressLabel");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");
const resetBtn = document.getElementById("resetBtn");
const navWrongBadge = document.getElementById("navWrongBadge");

// 플래시카드 요소 연결
const fcToggleReadingBtn = document.getElementById("fcToggleReadingBtn");
const fcEmptyState = document.getElementById("fcEmptyState");
const fcEmptyTitle = document.getElementById("fcEmptyTitle");
const fcStudyArea = document.getElementById("fcStudyArea");
const fcCounter = document.getElementById("fcCounter");
const fcSrsText = document.getElementById("fcSrsText");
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

// 퀴즈 & 오답 노트 요소 연결
const quizSetupPanel = document.getElementById("quizSetupPanel");
const quizPlayPanel = document.getElementById("quizPlayPanel");
const quizResultPanel = document.getElementById("quizResultPanel");
const quizTargetDesc = document.getElementById("quizTargetDesc");
const qTypeBtn1 = document.getElementById("qTypeBtn1");
const qTypeBtn2 = document.getElementById("qTypeBtn2");
const qTypeBtn3 = document.getElementById("qTypeBtn3");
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
 * [공통 도우미 함수] 저장소, Streak, SRS, 후리가나 토글, 음성 재생
 * ============================================================
 */

// 저장소에서 JSON(데이터를 글자 형태로 정리해 둔 표준 형식)을 안전하게 불러옴
function loadJsonFromStorage(key, fallbackObj) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? { ...fallbackObj, ...JSON.parse(saved) } : { ...fallbackObj };
  } catch (err) {
    return { ...fallbackObj };
  }
}

function saveStudyStats() {
  localStorage.setItem(STATS_STORAGE_KEY, JSON.stringify(studyStats));
}

// 오늘 날짜를 "YYYY-MM-DD" 문자열로 반환
function getLocalDateStr(dateObj = new Date()) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, "0");
  const d = String(dateObj.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function getYesterdayDateStr() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return getLocalDateStr(d);
}

// 학습 활동 1회 기록 (연속 학습일 및 오늘 목표 달성 횟수 누적)
function recordDailyActivity() {
  const today = getLocalDateStr();
  const yesterday = getYesterdayDateStr();

  if (studyStats.lastStudyDate === today) {
    studyStats.todayCount += 1;
  } else if (studyStats.lastStudyDate === yesterday) {
    studyStats.streakDays = (studyStats.streakDays || 0) + 1;
    studyStats.todayCount = 1;
    studyStats.lastStudyDate = today;
  } else {
    studyStats.streakDays = 1;
    studyStats.todayCount = 1;
    studyStats.lastStudyDate = today;
  }
  saveStudyStats();
}

// 배열(목록)을 무작위로 섞어주는 피셔-예이츠 셔플 함수
function shuffleArray(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// 전역 후리가나(읽기 힌트) 표시 버튼 모양 동기화 및 토글
function syncFuriganaButtonsUI() {
  const isOn = studyStats.showFurigana !== false;
  if (toggleFuriganaBtn) {
    toggleFuriganaBtn.classList.toggle("active", isOn);
    toggleFuriganaBtn.innerHTML = isOn ? `あ 읽기 ON <kbd>F</kbd>` : `あ 읽기 OFF <kbd>F</kbd>`;
  }
  if (fcToggleReadingBtn) {
    fcToggleReadingBtn.classList.toggle("active-toggle", isOn);
    fcToggleReadingBtn.textContent = isOn ? "👁️ 읽기 ON" : "🙈 읽기 OFF";
  }
}

// 라이트/다크 모드 적용 및 토글
function applyThemeUI() {
  const isDark = Boolean(studyStats.darkMode);
  document.body.classList.toggle("dark-mode", isDark);
  if (themeToggleBtn) {
    themeToggleBtn.textContent = isDark ? "☀️" : "🌙";
    themeToggleBtn.title = isDark ? "라이트 모드로 전환" : "다크 모드로 전환";
  }
}

function toggleThemeMode() {
  studyStats.darkMode = !studyStats.darkMode;
  saveStudyStats();
  applyThemeUI();
}

function toggleFurigana() {
  studyStats.showFurigana = studyStats.showFurigana === false ? true : false;
  saveStudyStats();
  syncFuriganaButtonsUI();

  if (currentView === "chart") renderStudyRoom();
  else if (currentView === "flashcard") renderFlashcard();
}

// 간격 반복(SRS: 복습 시기를 자동으로 계산해 주는 알고리즘) 저장 함수
function saveProgress(itemId, score, shouldRecordActivity = true) {
  const now = Date.now();
  const prev = progressMap[itemId];
  const prevStep = prev && prev.srsStep ? prev.srsStep : 0;

  let nextStep = 0;
  let nextReviewAt = now;

  if (score === 1) {
    // 조금 헷갈림 -> 12시간 뒤 복습
    nextStep = 1;
    nextReviewAt = now + 12 * 60 * 60 * 1000;
  } else if (score === 2) {
    // 완벽히 외움 -> 1일 -> 3일 -> 7일 -> 14일 간격 확대
    nextStep = Math.min(prevStep + 1, 4);
    const intervalDays = [1, 1, 3, 7, 14][nextStep];
    nextReviewAt = now + intervalDays * 24 * 60 * 60 * 1000;
  }

  progressMap[itemId] = {
    level: currentLevel,
    script: currentScript,
    category: currentCategory,
    id: itemId,
    score: score,
    srsStep: nextStep,
    nextReviewAt: nextReviewAt,
    updatedAt: now
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progressMap));

  if (shouldRecordActivity) recordDailyActivity();
  if (currentView !== "home") renderCategoryTabs();
  updateDueBannerUI();
}

function isItemDueForReview(itemId) {
  const rec = progressMap[itemId];
  if (!rec || rec.score === 0) return false;
  if (!rec.nextReviewAt) return rec.score === 1;
  return Date.now() >= rec.nextReviewAt;
}

function getSrsStatusText(itemId) {
  const rec = progressMap[itemId];
  if (!rec || rec.score === 0) return "미학습 · 즉시 복습";
  const now = Date.now();
  if (!rec.nextReviewAt || now >= rec.nextReviewAt) return "⏰ 복습 도래!";

  const diffHours = Math.round((rec.nextReviewAt - now) / (1000 * 60 * 60));
  if (diffHours < 24) return `${diffHours}시간 후 복습`;
  return `${Math.round(diffHours / 24)}일 후 복습`;
}

// 현재 학습 모드 판별 도우미 함수들
function isKanaChartMode() {
  return currentLevel === "v1" && (currentScript === "hiragana" || currentScript === "katakana");
}
function isKanjiMode() {
  return currentLevel === "v2" && currentScript === "n5_kanji";
}
function isConjMode() {
  return currentLevel === "v2" && currentScript === "n5_conj";
}
function isStarMode() {
  return currentLevel === "v2" && currentScript === "n5_star";
}
function isReadingMode() {
  return currentLevel === "v2" && currentScript === "n5_reading";
}
function isListeningMode() {
  return currentLevel === "v2" && currentScript === "n5_listening";
}

// 현재 레벨·탭·세부 분류 필터에 맞는 실제 학습 항목 목록 반환 (빈 칸 null 제외)
function getCurrentItemsList() {
  if (currentLevel === "v1") {
    if (currentScript === "words") return WORDS_CATALOG[currentCategory].items;
    return KANA_CATALOG[currentScript].categories[currentCategory].items.filter((i) => i.char !== null);
  }

  const rawItems = N5_CATALOG[currentScript] ? N5_CATALOG[currentScript].items : [];
  if (currentCategory === "due") {
    return rawItems.filter((i) => isItemDueForReview(i.id));
  }
  if (currentScript === "n5_vocab") {
    if (currentCategory === "noun") return rawItems.filter((i) => i.pos === "명사");
    if (currentCategory === "verb") return rawItems.filter((i) => i.pos === "동사");
    if (currentCategory === "adj_adv") return rawItems.filter((i) => ["い형용사", "な형용사", "부사", "접속사", "표현"].includes(i.pos));
    if (currentCategory === "num_time") return rawItems.filter((i) => i.tag === "number" || i.tag === "time");
    if (currentCategory === "katakana") return rawItems.filter((i) => i.tag === "katakana");
    if (currentCategory === "family_demo") return rawItems.filter((i) => i.tag === "family" || i.tag === "demo");
  }
  if (currentScript === "n5_kanji" && currentCategory !== "all") {
    return rawItems.filter((i) => i.group === currentCategory);
  }
  if (currentScript === "n5_conj" && currentCategory !== "all") {
    return rawItems.filter((i) => i.group === currentCategory);
  }
  if ((currentScript === "n5_reading" || currentScript === "n5_listening") && currentCategory !== "all") {
    return rawItems.filter((i) => i.type === currentCategory);
  }
  return rawItems;
}

function getCurrentScriptLabel() {
  const labels = {
    hiragana: "히라가나",
    katakana: "가타카나",
    words: "기초 단어",
    n5_vocab: "N5 어휘·표현",
    n5_kanji: "N5 기초 한자",
    n5_conj: "N5 동사·형용사 활용",
    n5_grammar: "N5 핵심 문법",
    n5_builder: "N5 어순 조립",
    n5_star: "N5 실전 ★ 배열",
    n5_reading: "N5 실전 독해",
    n5_listening: "N5 기초 청해"
  };
  return labels[currentScript] || "";
}

function getTabKey() {
  return `${currentLevel}_${currentScript}_${currentCategory}`;
}

// 현재 선택된 항목 1개 반환 (v1 문자 차트는 빈 칸 포함 원본 50칸 배열 기준 조회)
function getSelectedItem() {
  const idx = selectedIndexMap[getTabKey()] || 0;

  if (isKanaChartMode()) {
    const rawItems = KANA_CATALOG[currentScript].categories[currentCategory].items;
    if (rawItems[idx] && rawItems[idx].char !== null) return rawItems[idx];
    return rawItems.find((item) => item.char !== null);
  }

  const items = getCurrentItemsList();
  return items[idx] || items[0];
}

// 활용 항목의 て형/연결형 1개를 안전하게 찾는 도우미 함수
function getConjTeForm(item) {
  if (!item || !item.forms) return null;
  return item.forms.find((f) => f.label.includes("て") || f.label.includes("연결")) || item.forms[0];
}

// 실전 ★ 문장 배열의 ＿ ＿ ★ ＿ HTML 프레임을 만드는 도우미 함수
function buildStarFrameHtml(item) {
  const slotsHtml = item.chunks
    .map((_, i) =>
      i === item.starIndex
        ? `<span class="q-star-slot is-star">★</span>`
        : `<span class="q-star-slot">＿</span>`
    )
    .join(" ");
  const periodCls = item.suffix === "。" ? " is-period" : "";
  return `<div class="quiz-star-frame"><span>${item.prefix}</span> ${slotsHtml} <span class="star-fixed-text${periodCls}">${item.suffix}</span></div>`;
}

// 항목 유형에 관계없이 음성으로 읽어 줄 정확한 일본어 텍스트 추출
// 독해 지문 전체를 TTS용 히라가나 텍스트로 이어 붙이는 도우미 함수
function getReadingSpeakText(item) {
  if (!item) return "";
  if (item.type === "short" && item.lines) {
    return item.lines.map((l) => l.reading || l.jp).join(" ");
  }
  return item.reading || item.title || "";
}

function getSpeakableText(item) {
  if (!item) return "";
  if (item.type === "short" || item.type === "info") return getReadingSpeakText(item);
  if (item.type === "hidden_listen" || item.type === "quick_reply" || item.type === "dialogue") {
    return (item.lines || []).map((l) => l.reading || l.jp).join(" ");
  }
  if (item.forms) return item.reading;
  if (item.starIndex !== undefined) return item.reading;
  if (item.kanji) return item.examples && item.examples[0] ? item.examples[0].reading : item.kanji;
  if (item.chunks) return item.reading;
  if (item.pattern) return item.exampleReading || item.example;
  if (item.reading) return item.reading;
  return item.char || "";
}

// 오답 노트 카드·퀴즈 결과 칩에 보여 줄 짧은 대표 제목 반환
function getItemDisplayTitle(item) {
  if (!item) return "";
  if (item.type === "short" || item.type === "info") return item.title.split(" (")[0];
  if (item.type === "hidden_listen" || item.type === "quick_reply" || item.type === "dialogue") {
    return `${item.typeLabel} · ${item.tag || ""}`.replace(/ · $/, "");
  }
  if (item.forms) return item.base;
  if (item.starIndex !== undefined) return `★ ${item.chunks[item.starIndex]}`;
  if (item.kanji) return item.kanji;
  if (item.pattern) return item.pattern;
  if (item.word) return item.word;
  if (item.chunks) return item.chunks.join("");
  return item.char || "";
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

// Web Speech API(브라우저 기본 내장 일본어 음성 합성 기능)로 발음 재생
// 모든 배속 버튼(상단 바 + 청해 무대 내부)의 활성 표시를 한 번에 맞춤
function setSpeechRate(newRate) {
  speechRate = Number(newRate);
  document.querySelectorAll(".speed-btn, .listen-speed-btn").forEach((btn) => {
    btn.classList.toggle("active", Number(btn.dataset.rate) === speechRate);
  });
}

// 진행 중인 대화 순차 재생 및 예약된 쉼 타이머를 즉시 안전하게 정지
function stopListeningPlayback() {
  listenPlayToken += 1;
  if (listenPauseTimer) {
    clearTimeout(listenPauseTimer);
    listenPauseTimer = null;
  }
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
  if (listenStopBtn) listenStopBtn.disabled = true;
  if (listenPlayBtn) listenPlayBtn.textContent = "🔊 듣기 재생";
  if (listenSpeakerBar) {
    listenSpeakerBar.querySelectorAll(".speaker-chip").forEach((c) => c.classList.remove("is-speaking"));
  }
}

// 기기에 설치된 일본어(ja-JP) 목소리 목록에서 남/여 목소리를 최대한 다르게 선택
function pickJapaneseVoice(speakerCode) {
  if (!("speechSynthesis" in window)) return null;
  const voices = window.speechSynthesis.getVoices().filter((v) => v.lang && v.lang.toLowerCase().startsWith("ja"));
  if (voices.length === 0) return null;
  if (voices.length === 1) return voices[0];
  const maleHint = voices.find((v) => /ichiro|otoya|keita|male|hattori|takumi/i.test(v.name));
  const femaleHint = voices.find((v) => /haruka|ayumi|sayaka|nanami|kyoko|female|o-ren/i.test(v.name));
  if (speakerCode === "M") return maleHint || voices[0];
  if (speakerCode === "F") return femaleHint || voices[1] || voices[0];
  return voices[0];
}

// 1줄짜리 안내 또는 2~4줄 남/여 대화를 한 줄씩 순서대로(비동기 체인) 재생하는 엔진
function playListeningSequence(item, onStatusChange) {
  stopListeningPlayback();
  if (!item || !item.lines || item.lines.length === 0) return;

  if (!("speechSynthesis" in window)) {
    if (onStatusChange) onStatusChange("이 브라우저는 음성 합성(TTS)을 지원하지 않습니다.");
    return;
  }

  const myToken = listenPlayToken; // 지금 재생을 식별하는 고유 번호표
  if (listenStopBtn) listenStopBtn.disabled = false;
  if (listenPlayBtn) listenPlayBtn.textContent = "🔁 처음부터 재생";

  const speakerNames = { M: "남", F: "여", A: "안내" };

  function playLine(lineIdx) {
    if (myToken !== listenPlayToken) return; // 정지·화면 전환 시 즉시 종료
    if (lineIdx >= item.lines.length) {
      if (listenStopBtn) listenStopBtn.disabled = true;
      if (listenSpeakerBar) {
        listenSpeakerBar.querySelectorAll(".speaker-chip").forEach((c) => c.classList.remove("is-speaking"));
      }
      if (onStatusChange) onStatusChange("재생 완료! 다시 들으려면 재생 버튼을 누르세요.");
      return;
    }

    const lineObj = item.lines[lineIdx];
    const utterance = new SpeechSynthesisUtterance(lineObj.reading || lineObj.jp);
    utterance.lang = "ja-JP";
    utterance.rate = speechRate;

    // 기기 목소리가 1종뿐이어도 음높이(pitch) 차이로 남/여 화자를 직관적으로 구분
    const chosenVoice = pickJapaneseVoice(lineObj.speaker);
    if (chosenVoice) utterance.voice = chosenVoice;
    utterance.pitch = lineObj.speaker === "M" ? 0.88 : lineObj.speaker === "F" ? 1.18 : 1.0;

    if (listenSpeakerBar && currentScript === "n5_listening" && currentView === "chart") {
      listenSpeakerBar.querySelectorAll(".speaker-chip").forEach((chip) => {
        chip.classList.toggle("is-speaking", chip.dataset.speaker === lineObj.speaker);
      });
    }
    if (onStatusChange) {
      const label = speakerNames[lineObj.speaker] || "화자";
      onStatusChange(`🔊 ${label} 대사 (${lineIdx + 1} / ${item.lines.length}) 재생 중...`);
    }

    const advance = () => {
      if (myToken !== listenPlayToken) return;
      listenPauseTimer = setTimeout(() => playLine(lineIdx + 1), 420);
    };
    utterance.onend = advance;
    utterance.onerror = () => {
      if (myToken !== listenPlayToken) return;
      stopListeningPlayback();
      if (onStatusChange) onStatusChange("음성 재생 중 문제가 발생했습니다. 다시 눌러 보세요.");
    };

    window.speechSynthesis.speak(utterance);
  }

  playLine(0);
}

function speakJapanese(text) {
  if (!("speechSynthesis" in window) || !text) return;
  stopListeningPlayback();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "ja-JP";
  utterance.rate = speechRate;
  window.speechSynthesis.speak(utterance);
}

/**
 * ============================================================
 * [기능] 학습 기록 백업(파일 저장) & 복원(파일 불러오기)
 * - Blob(블롭): 글자 데이터를 실제 다운로드 파일로 포장해 주는 도구
 * - FileReader(파일 리더): 선택한 파일 내용을 읽어 오는 도구
 * ============================================================
 */

function exportBackupData() {
  const backupPayload = {
    app: "KanaStep",
    version: "2.12",
    exportedAt: new Date().toISOString(),
    progressMap: progressMap,
    wrongNotesMap: wrongNotesMap,
    studyStats: studyStats,
    analyticsData: typeof getAnalyticsExportPayload === "function" ? getAnalyticsExportPayload() : null
  };

  const jsonText = JSON.stringify(backupPayload, null, 2);
  const blob = new Blob([jsonText], { type: "application/json;charset=utf-8" });
  const downloadUrl = URL.createObjectURL(blob);

  const tempLink = document.createElement("a");
  tempLink.href = downloadUrl;
  tempLink.download = `kanastep_backup_${getLocalDateStr()}.json`;
  document.body.appendChild(tempLink);
  tempLink.click();
  document.body.removeChild(tempLink);
  URL.revokeObjectURL(downloadUrl);
}

function importBackupFile(file) {
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (event) => {
    try {
      const parsed = JSON.parse(event.target.result);
      if (!parsed || typeof parsed.progressMap !== "object") {
        alert("올바른 KanaStep 백업 파일(.json)이 아닙니다.");
        return;
      }

      const itemCount = Object.keys(parsed.progressMap || {}).length;
      const wrongCount = Object.keys(parsed.wrongNotesMap || {}).length;
      const streak = parsed.studyStats && parsed.studyStats.streakDays ? parsed.studyStats.streakDays : 0;

      const ok = confirm(
        `백업 파일을 불러올까요?\n\n` +
        `• 학습 기록: ${itemCount}개 항목\n` +
        `• 오답 노트: ${wrongCount}개 항목\n` +
        `• 연속 학습일: ${streak}일\n\n` +
        `※ 현재 기기의 기록은 선택한 백업 파일 내용으로 교체됩니다.`
      );
      if (!ok) return;

      progressMap = parsed.progressMap || {};
      wrongNotesMap = parsed.wrongNotesMap || {};
      studyStats = { ...DEFAULT_STUDY_STATS, ...(parsed.studyStats || {}) };

      localStorage.setItem(STORAGE_KEY, JSON.stringify(progressMap));
      localStorage.setItem(WRONG_STORAGE_KEY, JSON.stringify(wrongNotesMap));
      saveStudyStats();

      if (parsed.analyticsData && typeof restoreAnalyticsPayload === "function") {
        restoreAnalyticsPayload(parsed.analyticsData);
      }
      applyThemeUI();
      syncFuriganaButtonsUI();
      updateWrongBadgeUI();
      renderHomeDashboard();
      alert("✅ 학습 기록 복원이 완료되었습니다!");
    } catch (err) {
      alert("파일을 읽는 중 오류가 발생했습니다. 손상되지 않은 .json 백업 파일을 선택해 주세요.");
    }
  };
  reader.readAsText(file, "UTF-8");
}

function ensureBackupCardExists() {
  if (document.getElementById("homeBackupCard")) return;

  const card = document.createElement("section");
  card.id = "homeBackupCard";
  card.className = "cta-card";
  card.style.borderColor = "#cbd5e1";
  card.innerHTML = `
    <div class="cta-info">
      <h3>💾 학습 기록 백업 · 기기 이동</h3>
      <p>스마트폰과 태블릿 간 진도를 옮기거나, 캐시 삭제에 대비해 기록을 파일로 보관하세요.</p>
    </div>
    <div class="cta-actions">
      <button id="exportBackupBtn" class="fc-nav-btn" type="button" style="width:100%;">📤 기록 내보내기 (.json)</button>
      <button id="importBackupBtn" class="fc-nav-btn" type="button" style="width:100%;">📥 백업 불러오기</button>
      <input type="file" id="importBackupInput" accept=".json,application/json" class="hidden">
    </div>
  `;

  homeView.appendChild(card);

  document.getElementById("exportBackupBtn").addEventListener("click", exportBackupData);
  const importInput = document.getElementById("importBackupInput");
  document.getElementById("importBackupBtn").addEventListener("click", () => importInput.click());
  importInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file) importBackupFile(file);
    importInput.value = "";
  });
}

/**
 * ============================================================
 * [화면 0] 홈 대시보드 렌더링 (D-Day · Streak · 통합 진도 · 백업)
 * ============================================================
 */

function getDashboardSectionsData() {
  const allHiragana = [...HIRAGANA_SEION, ...HIRAGANA_DAKUON, ...HIRAGANA_YOON].filter((i) => i.char !== null);
  const allKatakana = [...KATAKANA_SEION, ...KATAKANA_DAKUON, ...KATAKANA_YOON].filter((i) => i.char !== null);
  const allBasicWords = [...WORDS_GREETINGS, ...WORDS_NUMBERS, ...WORDS_DAILY_NOUNS, ...WORDS_PEOPLE_NATURE];

  const v2Sections = [
    { level: "v2", script: "n5_vocab", name: "N5 빈출 어휘·표현", items: N5_CATALOG.n5_vocab.items, unit: "개" },
    ...(N5_CATALOG.n5_kanji ? [{ level: "v2", script: "n5_kanji", name: "N5 기초 한자", items: N5_CATALOG.n5_kanji.items, unit: "자" }] : []),
    ...(N5_CATALOG.n5_conj ? [{ level: "v2", script: "n5_conj", name: "N5 동사·형용사 활용", items: N5_CATALOG.n5_conj.items, unit: "종" }] : []),
    { level: "v2", script: "n5_grammar", name: "N5 핵심 문법 패턴", items: N5_CATALOG.n5_grammar.items, unit: "개" },
    { level: "v2", script: "n5_builder", name: "N5 문장 어순 조립", items: N5_CATALOG.n5_builder.items, unit: "문항" },
    ...(N5_CATALOG.n5_star ? [{ level: "v2", script: "n5_star", name: "N5 실전 ★ 배열", items: N5_CATALOG.n5_star.items, unit: "문항" }] : []),
    ...(N5_CATALOG.n5_reading ? [{ level: "v2", script: "n5_reading", name: "N5 실전 독해", items: N5_CATALOG.n5_reading.items, unit: "세트" }] : []),
    ...(N5_CATALOG.n5_listening ? [{ level: "v2", script: "n5_listening", name: "N5 기초 청해 (TTS)", items: N5_CATALOG.n5_listening.items, unit: "문항" }] : [])
  ];

  return {
    v2: v2Sections,
    v1: [
      { level: "v1", script: "hiragana", name: "히라가나 (청음·탁음·요음)", items: allHiragana, unit: "자" },
      { level: "v1", script: "katakana", name: "가타카나 (청음·탁음·요음)", items: allKatakana, unit: "자" },
      { level: "v1", script: "words", name: "입문 필수 기초 단어", items: allBasicWords, unit: "개" }
    ]
  };
}

function renderHomeDashboard() {
  const targetStr = studyStats.examDate || "2027-07-04";
  const [ty, tm, td] = targetStr.split("-").map(Number);
  const targetDate = new Date(ty, tm - 1, td);
  const todayObj = new Date();
  const todayMidnight = new Date(todayObj.getFullYear(), todayObj.getMonth(), todayObj.getDate());
  const diffDays = Math.ceil((targetDate - todayMidnight) / (1000 * 60 * 60 * 24));

  ddayTitle.textContent = studyStats.examLabel || `목표 시험일 (${targetStr})`;
  examDateInput.value = targetStr;
  ddayNumber.textContent = diffDays > 0 ? `D-${diffDays}` : diffDays === 0 ? "D-Day!" : `D+${Math.abs(diffDays)}`;

  document.querySelectorAll(".dday-preset-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.date === targetStr);
  });

  const todayStr = getLocalDateStr();
  const yesterdayStr = getYesterdayDateStr();
  const activeStreak =
    studyStats.lastStudyDate === todayStr || studyStats.lastStudyDate === yesterdayStr
      ? studyStats.streakDays
      : 0;
  const todayDone = studyStats.lastStudyDate === todayStr ? studyStats.todayCount : 0;
  const dailyGoal = studyStats.dailyGoal || 20;
  const goalPct = Math.min(100, Math.round((todayDone / dailyGoal) * 100));

  homeStreakDays.textContent = activeStreak;
  homeStreakSub.textContent =
    studyStats.lastStudyDate === todayStr
      ? "오늘도 꾸준히 학습 중입니다!"
      : activeStreak > 0
      ? "오늘 공부하면 연속 기록이 이어져요!"
      : "오늘 첫 학습을 시작해 보세요!";

  homeTodayCount.textContent = todayDone;
  homeDailyGoal.textContent = dailyGoal;
  homeGoalFill.style.width = `${goalPct}%`;

  const sections = getDashboardSectionsData();
  const allSections = [...sections.v2, ...sections.v1];
  let totalDueCount = 0;
  allSections.forEach((sec) => {
    totalDueCount += sec.items.filter((i) => isItemDueForReview(i.id)).length;
  });

  const wrongCount = Object.keys(wrongNotesMap).length;
  homeStartWrongBtn.textContent = `📕 오답 노트 집중 복습 (${wrongCount}개)`;
  homeStartWrongBtn.disabled = wrongCount === 0;

  if (totalDueCount > 0) {
    homeCtaTitle.textContent = `⏰ 복습 시기가 된 항목이 ${totalDueCount}개 있어요!`;
    homeCtaSub.textContent = "기억이 흐려지기 전에 간격 반복(SRS) 플래시카드로 바로 복습하세요.";
    homeStartReviewBtn.textContent = `🔥 오늘의 복습 시작하기 (${totalDueCount}개)`;
  } else {
    const readCnt = N5_CATALOG.n5_reading ? N5_CATALOG.n5_reading.items.length : 0;
    const listenCnt = N5_CATALOG.n5_listening ? N5_CATALOG.n5_listening.items.length : 0;
    homeCtaTitle.textContent = "🎯 JLPT N5 공부를 이어서 진행해 볼까요?";
    homeCtaSub.textContent = `어휘 ${N5_CATALOG.n5_vocab.items.length} · 문법 ${N5_CATALOG.n5_grammar.items.length} · 독해 ${readCnt} · 청해 ${listenCnt}문항으로 대비하세요.`;
    homeStartReviewBtn.textContent = "🚀 JLPT N5 학습 바로 시작하기";
  }

  renderSectionProgressCards(sections.v2, homeV2Cards, homeV2TotalPct);
  if (typeof renderHomeAnalyticsCard === "function") renderHomeAnalyticsCard();
  renderSectionProgressCards(sections.v1, homeV1Cards, homeV1TotalPct);
  ensureBackupCardExists();
}

function renderSectionProgressCards(sectionList, containerEl, totalPctEl) {
  let groupTotal = 0;
  let groupMastered = 0;
  containerEl.innerHTML = "";

  sectionList.forEach((sec) => {
    const total = sec.items.length;
    const mastered = sec.items.filter((i) => progressMap[i.id] && progressMap[i.id].score === 2).length;
    const due = sec.items.filter((i) => isItemDueForReview(i.id)).length;
    const pct = total > 0 ? Math.round((mastered / total) * 100) : 0;

    groupTotal += total;
    groupMastered += mastered;

    const card = document.createElement("button");
    card.className = "home-prog-card";
    card.type = "button";
    card.innerHTML = `
      <div class="home-prog-top">
        <span class="home-prog-name">
          ${sec.name}
          ${due > 0 ? `<span class="home-prog-due">복습 ${due}</span>` : ""}
        </span>
        <span class="home-prog-meta">${mastered} / ${total}${sec.unit} (${pct}%)</span>
      </div>
      <div class="progress-track" style="height: 8px;">
        <div class="progress-fill" style="width: ${pct}%;"></div>
      </div>
    `;

    card.addEventListener("click", () => {
      currentLevel = sec.level;
      currentScript = sec.script;
      currentCategory = sec.level === "v1" ? (sec.script === "words" ? "greetings" : "seion") : "all";
      renderTopNavigation();
      updateProgressUI();
      switchMainView("chart");
    });

    containerEl.appendChild(card);
  });

  const groupPct = groupTotal > 0 ? Math.round((groupMastered / groupTotal) * 100) : 0;
  totalPctEl.textContent = `전체 ${groupPct}% 완료`;
}

/**
 * ============================================================
 * [상단 탭 & 진도율 UI 렌더링]
 * ============================================================
 */

function updateDueBannerUI() {
  const items = getCurrentItemsList();
  const dueCount = items.filter((item) => isItemDueForReview(item.id)).length;
  if (dueCount > 0) {
    dueReviewCountText.textContent = `⏰ 복습 시기가 된 항목이 ${dueCount}개 있습니다.`;
    dueReviewBanner.classList.remove("hidden");
  } else {
    dueReviewBanner.classList.add("hidden");
  }
}

function renderTopNavigation() {
  levelV1Btn.classList.toggle("active", currentLevel === "v1");
  levelV2Btn.classList.toggle("active", currentLevel === "v2");

  if (currentLevel === "v1") {
    versionBadge.textContent = "v2.12 · 입문";
    versionBadge.classList.add("v1-mode");
    scriptTabsContainer.className = "script-tabs";
    scriptTabsContainer.innerHTML = `
      <button class="script-tab ${currentScript === "hiragana" ? "active" : ""}" type="button" data-script="hiragana">히라가나</button>
      <button class="script-tab ${currentScript === "katakana" ? "active" : ""}" type="button" data-script="katakana">가타카나</button>
      <button class="script-tab ${currentScript === "words" ? "active" : ""}" type="button" data-script="words">기초 단어 (100)</button>
    `;
  } else {
    versionBadge.textContent = "v2.12 · JLPT N5";
    versionBadge.classList.remove("v1-mode");
    const vocabCount = N5_CATALOG.n5_vocab.items.length;
    const kanjiCount = N5_CATALOG.n5_kanji ? N5_CATALOG.n5_kanji.items.length : 0;
    const conjCount = N5_CATALOG.n5_conj ? N5_CATALOG.n5_conj.items.length : 0;
    const grammarCount = N5_CATALOG.n5_grammar.items.length;
    const builderCount = N5_CATALOG.n5_builder.items.length;
    const starCount = N5_CATALOG.n5_star ? N5_CATALOG.n5_star.items.length : 0;
    const readingCount = N5_CATALOG.n5_reading ? N5_CATALOG.n5_reading.items.length : 0;
    const listeningCount = N5_CATALOG.n5_listening ? N5_CATALOG.n5_listening.items.length : 0;

    // 모바일·태블릿 세로 4x2, PC 가로 8열 1줄 정렬
    scriptTabsContainer.className = "script-tabs eight-tabs";
    scriptTabsContainer.innerHTML = `
      <button class="script-tab ${currentScript === "n5_vocab" ? "active" : ""}" type="button" data-script="n5_vocab">어휘 (${vocabCount})</button>
      <button class="script-tab ${currentScript === "n5_kanji" ? "active" : ""}" type="button" data-script="n5_kanji">한자 (${kanjiCount})</button>
      <button class="script-tab ${currentScript === "n5_conj" ? "active" : ""}" type="button" data-script="n5_conj">활용 (${conjCount})</button>
      <button class="script-tab ${currentScript === "n5_grammar" ? "active" : ""}" type="button" data-script="n5_grammar">문법 (${grammarCount})</button>
      <button class="script-tab ${currentScript === "n5_builder" ? "active" : ""}" type="button" data-script="n5_builder">어순 (${builderCount})</button>
      <button class="script-tab ${currentScript === "n5_star" ? "active" : ""}" type="button" data-script="n5_star">★ 배열 (${starCount})</button>
      <button class="script-tab ${currentScript === "n5_reading" ? "active" : ""}" type="button" data-script="n5_reading">독해 (${readingCount})</button>
      <button class="script-tab ${currentScript === "n5_listening" ? "active" : ""}" type="button" data-script="n5_listening">청해 (${listeningCount})</button>
    `;
  }

  scriptTabsContainer.querySelectorAll(".script-tab").forEach((btn) => {
    btn.addEventListener("click", () => switchScript(btn.dataset.script));
  });
  renderCategoryTabs();
}

function renderCategoryTabs() {
  if (currentLevel === "v1") {
    if (currentScript === "words") {
      categoryTabsContainer.className = "category-tabs four-cols";
      const cats = [
        { key: "greetings", label: "인사·표현" },
        { key: "numbers", label: "숫자·시간" },
        { key: "daily_nouns", label: "음식·사물" },
        { key: "people_nature", label: "사람·형용사" }
      ];
      categoryTabsContainer.innerHTML = cats
        .map((c) => `<button class="category-tab ${currentCategory === c.key ? "active" : ""}" type="button" data-category="${c.key}">${c.label}</button>`)
        .join("");
    } else {
      categoryTabsContainer.className = "category-tabs";
      const cats = [
        { key: "seion", label: "청음 (46)" },
        { key: "dakuon", label: "탁음·반탁음 (25)" },
        { key: "yoon", label: "요음 (33)" }
      ];
      categoryTabsContainer.innerHTML = cats
        .map((c) => `<button class="category-tab ${currentCategory === c.key ? "active" : ""}" type="button" data-category="${c.key}">${c.label}</button>`)
        .join("");
    }
  } else if (currentScript === "n5_vocab") {
    categoryTabsContainer.className = "category-tabs wrap-tabs";
    const allItems = N5_CATALOG.n5_vocab.items;
    const dueCnt = allItems.filter((i) => isItemDueForReview(i.id)).length;
    const cats = [
      { key: "all", label: `전체 (${allItems.length})` },
      { key: "noun", label: `명사 (${allItems.filter((i) => i.pos === "명사").length})` },
      { key: "verb", label: `동사 (${allItems.filter((i) => i.pos === "동사").length})` },
      { key: "adj_adv", label: `형용·부사 (${allItems.filter((i) => ["い형용사", "な형용사", "부사", "접속사", "표현"].includes(i.pos)).length})` },
      { key: "num_time", label: `숫자·시간 (${allItems.filter((i) => i.tag === "number" || i.tag === "time").length})` },
      { key: "katakana", label: `외래어 (${allItems.filter((i) => i.tag === "katakana").length})` },
      { key: "family_demo", label: `가족·지시 (${allItems.filter((i) => i.tag === "family" || i.tag === "demo").length})` },
      { key: "due", label: `⏰ 복습 (${dueCnt})` }
    ];
    categoryTabsContainer.innerHTML = cats
      .map((c) => `<button class="category-tab ${currentCategory === c.key ? "active" : ""}" type="button" data-category="${c.key}">${c.label}</button>`)
      .join("");
  } else if (currentScript === "n5_kanji") {
    categoryTabsContainer.className = "category-tabs wrap-tabs";
    const allItems = N5_CATALOG.n5_kanji ? N5_CATALOG.n5_kanji.items : [];
    const dueCnt = allItems.filter((i) => isItemDueForReview(i.id)).length;
    const cats = [
      { key: "all", label: `전체 (${allItems.length})` },
      { key: "num_time", label: `숫자·시간 (${allItems.filter((i) => i.group === "num_time").length})` },
      { key: "dir_nature", label: `방향·자연 (${allItems.filter((i) => i.group === "dir_nature").length})` },
      { key: "person_body", label: `사람·신체 (${allItems.filter((i) => i.group === "person_body").length})` },
      { key: "action_adj", label: `동사·형용 (${allItems.filter((i) => i.group === "action_adj").length})` },
      { key: "life_school", label: `생활·학교 (${allItems.filter((i) => i.group === "life_school").length})` },
      { key: "due", label: `⏰ 복습 (${dueCnt})` }
    ];
    categoryTabsContainer.innerHTML = cats
      .map((c) => `<button class="category-tab ${currentCategory === c.key ? "active" : ""}" type="button" data-category="${c.key}">${c.label}</button>`)
      .join("");
  } else if (currentScript === "n5_conj") {
    categoryTabsContainer.className = "category-tabs wrap-tabs";
    const allItems = N5_CATALOG.n5_conj ? N5_CATALOG.n5_conj.items : [];
    const dueCnt = allItems.filter((i) => isItemDueForReview(i.id)).length;
    const cats = [
      { key: "all", label: `전체 (${allItems.length})` },
      { key: "v1", label: `1그룹 (${allItems.filter((i) => i.group === "v1").length})` },
      { key: "v2", label: `2그룹 (${allItems.filter((i) => i.group === "v2").length})` },
      { key: "v3", label: `3그룹 (${allItems.filter((i) => i.group === "v3").length})` },
      { key: "adj_i", label: `い형 (${allItems.filter((i) => i.group === "adj_i").length})` },
      { key: "adj_na", label: `な·명 (${allItems.filter((i) => i.group === "adj_na").length})` },
      { key: "due", label: `⏰ 복습 (${dueCnt})` }
    ];
    categoryTabsContainer.innerHTML = cats
      .map((c) => `<button class="category-tab ${currentCategory === c.key ? "active" : ""}" type="button" data-category="${c.key}">${c.label}</button>`)
      .join("");
  } else if (currentScript === "n5_reading") {
    categoryTabsContainer.className = "category-tabs four-cols";
    const allItems = N5_CATALOG.n5_reading ? N5_CATALOG.n5_reading.items : [];
    const dueCnt = allItems.filter((i) => isItemDueForReview(i.id)).length;
    const cats = [
      { key: "all", label: `전체 (${allItems.length})` },
      { key: "short", label: `단문 (${allItems.filter((i) => i.type === "short").length})` },
      { key: "info", label: `정보 검색 (${allItems.filter((i) => i.type === "info").length})` },
      { key: "due", label: `⏰ 복습 (${dueCnt})` }
    ];
    categoryTabsContainer.innerHTML = cats
      .map((c) => `<button class="category-tab ${currentCategory === c.key ? "active" : ""}" type="button" data-category="${c.key}">${c.label}</button>`)
      .join("");
  } else if (currentScript === "n5_listening") {
    categoryTabsContainer.className = "category-tabs wrap-tabs";
    const allItems = N5_CATALOG.n5_listening ? N5_CATALOG.n5_listening.items : [];
    const dueCnt = allItems.filter((i) => isItemDueForReview(i.id)).length;
    const cats = [
      { key: "all", label: `전체 (${allItems.length})` },
      { key: "hidden_listen", label: `숫자·장소 (${allItems.filter((i) => i.type === "hidden_listen").length})` },
      { key: "quick_reply", label: `즉시 응답 (${allItems.filter((i) => i.type === "quick_reply").length})` },
      { key: "dialogue", label: `대화 (${allItems.filter((i) => i.type === "dialogue").length})` },
      { key: "due", label: `⏰ 복습 (${dueCnt})` }
    ];
    categoryTabsContainer.innerHTML = cats
      .map((c) => `<button class="category-tab ${currentCategory === c.key ? "active" : ""}" type="button" data-category="${c.key}">${c.label}</button>`)
      .join("");
  } else {
    categoryTabsContainer.className = "category-tabs two-cols";
    const allCount = N5_CATALOG[currentScript].items.length;
    const dueCount = N5_CATALOG[currentScript].items.filter((i) => isItemDueForReview(i.id)).length;
    categoryTabsContainer.innerHTML = `
      <button class="category-tab ${currentCategory === "all" ? "active" : ""}" type="button" data-category="all">전체 목록 (${allCount})</button>
      <button class="category-tab ${currentCategory === "due" ? "active" : ""}" type="button" data-category="due">⏰ SRS 복습 (${dueCount})</button>
    `;
  }

  categoryTabsContainer.querySelectorAll(".category-tab").forEach((btn) => {
    btn.addEventListener("click", () => switchCategory(btn.dataset.category));
  });
}

function updateProgressUI() {
  const baseItems =
    currentLevel === "v1"
      ? currentScript === "words"
        ? WORDS_CATALOG[currentCategory].items
        : KANA_CATALOG[currentScript].categories[currentCategory].items.filter((i) => i.char !== null)
      : N5_CATALOG[currentScript].items;

  const totalCount = baseItems.length;
  const masteredCount = baseItems.filter((item) => progressMap[item.id] && progressMap[item.id].score === 2).length;
  const percent = totalCount > 0 ? Math.round((masteredCount / totalCount) * 100) : 0;
  const unit =
    currentScript === "n5_kanji" || isKanaChartMode()
      ? "자"
      : currentScript === "n5_conj"
      ? "종"
      : currentScript === "n5_reading"
      ? "세트"
      : currentScript === "n5_builder" || currentScript === "n5_star" || currentScript === "n5_listening"
      ? "문항"
      : "개";

  progressLabel.textContent = `${getCurrentScriptLabel()} 마스터 진도`;
  progressText.textContent = `${masteredCount} / ${totalCount}${unit} (${percent}%)`;
  progressFill.style.width = `${percent}%`;
  updateDueBannerUI();
}

/**
 * ============================================================
 * [화면 1] 학습실 (문자 / 한자 / 활용 / 어휘·문법 / 어순 / ★ 배열)
 * ============================================================
 */

function renderStudyRoom() {
  stopListeningPlayback();
  conjRuleWrap.classList.add("hidden");
  kanaDetailCard.classList.add("hidden");
  wordDetailCard.classList.add("hidden");
  kanjiDetailCard.classList.add("hidden");
  conjDetailCard.classList.add("hidden");
  builderStageCard.classList.add("hidden");
  starStageCard.classList.add("hidden");
  readingStageCard.classList.add("hidden");
  listeningStageCard.classList.add("hidden");
  kanaChartSection.classList.add("hidden");
  kanjiGridSection.classList.add("hidden");
  wordListSection.classList.add("hidden");

  if (isKanaChartMode()) {
    kanaDetailCard.classList.remove("hidden");
    kanaChartSection.classList.remove("hidden");
    selectCharacterByIndex(selectedIndexMap[getTabKey()] || 0);
  } else if (isKanjiMode()) {
    kanjiGridSection.classList.remove("hidden");
    selectKanjiByIndex(selectedIndexMap[getTabKey()] || 0);
  } else if (isConjMode()) {
    conjRuleWrap.classList.remove("hidden");
    renderConjRules();
    wordListSection.classList.remove("hidden");
    selectConjByIndex(selectedIndexMap[getTabKey()] || 0);
  } else if (isStarMode()) {
    starStageCard.classList.remove("hidden");
    loadStarPuzzle(starState.index);
  } else if (isReadingMode()) {
    readingStageCard.classList.remove("hidden");
    loadReadingPuzzle(readingState.index);
  } else if (isListeningMode()) {
    listeningStageCard.classList.remove("hidden");
    loadListeningPuzzle(listenState.index);
  } else if (currentLevel === "v2" && currentScript === "n5_builder") {
    builderStageCard.classList.remove("hidden");
    loadBuilderPuzzle(builderState.index);
  } else {
    wordListSection.classList.remove("hidden");
    selectListItemByIndex(selectedIndexMap[getTabKey()] || 0);
  }
}

// ============================================================
// [v2.10 신규] 실전 독해 무대 (단문 12 + 정보 검색 6)
// ============================================================
function loadReadingPuzzle(index) {
  const items = getCurrentItemsList();
  if (items.length === 0) {
    readingCounter.textContent = "지문 0 / 0";
    readingTypeBadge.textContent = "완료";
    readingSrsBadge.textContent = "완료";
    readingTitle.textContent = "복습할 지문이 없습니다!";
    readingSubtitle.classList.add("hidden");
    readingBody.innerHTML = `<p style="font-size:0.86rem;color:#64748b;">상단에서 '전체' 탭을 눌러 다른 독해 지문을 학습해 보세요.</p>`;
    readingFoot.classList.add("hidden");
    readingKoBox.classList.add("hidden");
    readingQuestion.textContent = "";
    readingOptionsGrid.innerHTML = "";
    readingFeedback.classList.add("hidden");
    return;
  }

  const safeIndex = ((index % items.length) + items.length) % items.length;
  const item = items[safeIndex];
  const shuffledOpts = shuffleArray(item.options.map((text, origIdx) => ({ text, origIdx })));
  readingState = { index: safeIndex, shuffledOptions: shuffledOpts, checked: false, selectedOrigIdx: null, showKo: false };
  renderReadingUI();
}

function renderReadingBodyHtml(item, showFuri) {
  if (item.type === "info") {
    const rowsHtml = (item.infoRows || [])
      .map(
        (r) => `
        <tr>
          <th>${r.label}</th>
          <td>${r.value}${showFuri && r.reading ? `<span class="info-row-read">${r.reading}</span>` : ""}</td>
        </tr>`
      )
      .join("");
    return `<table class="info-notice-table"><tbody>${rowsHtml}</tbody></table>`;
  }
  return (item.lines || [])
    .map(
      (ln) => `
      <div class="reading-line-item">
        ${showFuri && ln.reading && ln.reading !== ln.jp ? `<span class="reading-line-read">${ln.reading}</span>` : ""}
        <span class="reading-line-jp">${ln.jp}</span>
      </div>`
    )
    .join("");
}

function renderReadingUI() {
  const items = getCurrentItemsList();
  if (items.length === 0) return;
  const item = items[readingState.index];
  const showFuri = studyStats.showFurigana !== false;

  readingCounter.textContent = `지문 ${readingState.index + 1} / ${items.length}`;
  readingTypeBadge.textContent = item.typeLabel + (item.category ? ` · ${item.category}` : "");
  readingSrsBadge.textContent = getSrsStatusText(item.id);
  readingSrsBadge.classList.toggle("is-due", isItemDueForReview(item.id));

  readingTitle.textContent = item.title;
  if (item.subtitle) {
    readingSubtitle.textContent = item.subtitle;
    readingSubtitle.classList.remove("hidden");
  } else {
    readingSubtitle.classList.add("hidden");
  }

  readingBody.innerHTML = renderReadingBodyHtml(item, showFuri);

  if (item.infoFoot) {
    readingFoot.textContent = item.infoFoot;
    readingFoot.classList.remove("hidden");
  } else {
    readingFoot.classList.add("hidden");
  }

  readingToggleKoBtn.textContent = readingState.showKo ? "🇰🇷 해석 숨기기" : "🇰🇷 해석 보기";
  if (readingState.showKo) {
    readingKoBox.innerHTML =
      item.type === "info"
        ? item.ko
        : item.lines.map((l) => `<div>${l.ko}</div>`).join("");
    readingKoBox.classList.remove("hidden");
  } else {
    readingKoBox.classList.add("hidden");
  }

  readingQuestion.textContent = item.question;
  readingOptionsGrid.innerHTML = "";
  readingState.shuffledOptions.forEach((optObj, btnIdx) => {
    const btn = document.createElement("button");
    btn.className = "reading-opt-btn";
    btn.type = "button";
    btn.disabled = readingState.checked;
    if (readingState.checked) {
      if (optObj.origIdx === item.answerIndex) btn.classList.add("correct");
      else if (optObj.origIdx === readingState.selectedOrigIdx) btn.classList.add("wrong");
    }
    btn.innerHTML = `<kbd>${btnIdx + 1}</kbd> <span>${optObj.text}</span>`;
    btn.addEventListener("click", () => checkReadingAnswer(optObj.origIdx));
    readingOptionsGrid.appendChild(btn);
  });

  if (!readingState.checked) readingFeedback.classList.add("hidden");
}

function checkReadingAnswer(selectedOrigIdx) {
  const items = getCurrentItemsList();
  if (items.length === 0 || readingState.checked) return;
  const item = items[readingState.index];

  readingState.checked = true;
  readingState.selectedOrigIdx = selectedOrigIdx;
  readingState.showKo = true;

  const isCorrect = selectedOrigIdx === item.answerIndex;
  if (typeof recordDomainStat === "function") recordDomainStat("reading", isCorrect);
  readingFeedback.classList.remove("hidden", "is-correct", "is-wrong");

  if (isCorrect) {
    readingFeedback.classList.add("is-correct");
    saveProgress(item.id, 2);
    readingFeedback.innerHTML =
      `<div class="quiz-feedback-title">⭕ 정답입니다!</div>` +
      `<p class="quiz-feedback-tip">💡 ${item.tip}</p>`;
  } else {
    readingFeedback.classList.add("is-wrong");
    saveProgress(item.id, 1);
    const existing = wrongNotesMap[item.id];
    wrongNotesMap[item.id] = {
      ...item,
      scriptLabel: "N5 실전 독해",
      wrongCount: existing ? existing.wrongCount + 1 : 1,
      updatedAt: Date.now()
    };
    saveWrongNotes();
    readingFeedback.innerHTML =
      `<div class="quiz-feedback-title">❌ 정답: ${item.options[item.answerIndex]}</div>` +
      `<p class="quiz-feedback-tip">💡 ${item.tip}</p>`;
  }

  updateProgressUI();
  renderReadingUI();
}

// ============================================================
// [v2.10 신규] 기초 청해(TTS) 무대 (숨김 듣기·즉시 응답·대화 순차 재생)
// ============================================================
function loadListeningPuzzle(index) {
  stopListeningPlayback();
  const items = getCurrentItemsList();
  if (items.length === 0) {
    listenCounter.textContent = "문항 0 / 0";
    listenTypeBadge.textContent = "완료";
    listenSrsBadge.textContent = "완료";
    listenQuestionText.textContent = "복습할 청해 문항이 없습니다! 상단에서 '전체' 탭을 선택하세요.";
    listenSpeakerBar.innerHTML = "";
    listenStatusText.textContent = "";
    listenPlayBtn.disabled = true;
    listenOptionsGrid.innerHTML = "";
    listenScriptBox.classList.add("hidden");
    listenFeedback.classList.add("hidden");
    return;
  }

  const safeIndex = ((index % items.length) + items.length) % items.length;
  const item = items[safeIndex];
  const shuffledOpts = shuffleArray(item.options.map((text, origIdx) => ({ text, origIdx })));
  listenState = { index: safeIndex, shuffledOptions: shuffledOpts, checked: false, selectedOrigIdx: null, showScript: false };
  listenPlayBtn.disabled = false;
  renderListeningUI();
}

function renderListeningScriptHtml(item, showFuri) {
  const speakerNames = { M: "남", F: "여", A: "안내" };
  return (item.lines || [])
    .map((ln) => {
      const spLabel = speakerNames[ln.speaker] || "화자";
      const readHtml = showFuri && ln.reading && ln.reading !== ln.jp ? `<span class="script-line-read">${ln.reading}</span>` : "";
      return `
        <div class="script-line">
          <span class="script-speaker-tag role-${ln.speaker}">${spLabel}</span>
          <strong>${ln.jp}</strong>
          ${readHtml}
          <span class="script-line-ko">${ln.ko}</span>
        </div>`;
    })
    .join("");
}

function renderListeningUI() {
  const items = getCurrentItemsList();
  if (items.length === 0) return;
  const item = items[listenState.index];
  const showFuri = studyStats.showFurigana !== false;

  listenCounter.textContent = `문항 ${listenState.index + 1} / ${items.length}`;
  listenTypeBadge.textContent = `${item.typeLabel}${item.tag ? " · " + item.tag : ""}`;
  listenSrsBadge.textContent = getSrsStatusText(item.id);
  listenSrsBadge.classList.toggle("is-due", isItemDueForReview(item.id));

  listenQuestionLabel.textContent =
    item.type === "dialogue"
      ? `남/여 대화 (${item.lines.length}줄 순차 재생) · 듣고 질문에 답하세요`
      : item.type === "quick_reply"
      ? "JLPT N5 問題4 유형 · 듣고 알맞은 대답을 고르세요"
      : "글자 숨김 듣기 · 소리만 듣고 핵심 정보를 고르세요";
  listenQuestionText.textContent = item.question;

  const speakerNames = { M: "👨 남", F: "👩 여", A: "📢 안내" };
  const uniqueSpeakers = [...new Set((item.lines || []).map((l) => l.speaker))];
  listenSpeakerBar.innerHTML = uniqueSpeakers
    .map((sp) => `<span class="speaker-chip role-${sp}" data-speaker="${sp}">${speakerNames[sp] || sp}</span>`)
    .join("");

  if (!listenState.checked) {
    listenStatusText.textContent = "🔊 듣기 재생 버튼을 눌러 문제를 들어 보세요 (대본은 기본 숨김)";
  }

  listenToggleScriptBtn.textContent = listenState.showScript ? "📜 대본 숨기기" : "📜 대본 보기";
  if (listenState.showScript) {
    listenScriptBox.innerHTML = renderListeningScriptHtml(item, showFuri);
    listenScriptBox.classList.remove("hidden");
  } else {
    listenScriptBox.classList.add("hidden");
  }

  listenOptionsGrid.innerHTML = "";
  listenState.shuffledOptions.forEach((optObj, btnIdx) => {
    const btn = document.createElement("button");
    btn.className = "reading-opt-btn";
    btn.type = "button";
    btn.disabled = listenState.checked;
    if (listenState.checked) {
      if (optObj.origIdx === item.answerIndex) btn.classList.add("correct");
      else if (optObj.origIdx === listenState.selectedOrigIdx) btn.classList.add("wrong");
    }
    btn.innerHTML = `<kbd>${btnIdx + 1}</kbd> <span>${optObj.text}</span>`;
    btn.addEventListener("click", () => checkListeningAnswer(optObj.origIdx));
    listenOptionsGrid.appendChild(btn);
  });

  if (!listenState.checked) listenFeedback.classList.add("hidden");
}

function checkListeningAnswer(selectedOrigIdx) {
  const items = getCurrentItemsList();
  if (items.length === 0 || listenState.checked) return;
  const item = items[listenState.index];

  listenState.checked = true;
  listenState.selectedOrigIdx = selectedOrigIdx;
  listenState.showScript = true;

  const isCorrect = selectedOrigIdx === item.answerIndex;
  if (typeof recordDomainStat === "function") recordDomainStat("listening", isCorrect);
  listenFeedback.classList.remove("hidden", "is-correct", "is-wrong");

  if (isCorrect) {
    listenFeedback.classList.add("is-correct");
    saveProgress(item.id, 2);
    listenFeedback.innerHTML =
      `<div class="quiz-feedback-title">⭕ 정답입니다!</div>` +
      `<p class="quiz-feedback-tip">💡 ${item.tip}</p>`;
  } else {
    listenFeedback.classList.add("is-wrong");
    saveProgress(item.id, 1);
    const existing = wrongNotesMap[item.id];
    wrongNotesMap[item.id] = {
      ...item,
      scriptLabel: "N5 기초 청해",
      wrongCount: existing ? existing.wrongCount + 1 : 1,
      updatedAt: Date.now()
    };
    saveWrongNotes();
    listenFeedback.innerHTML =
      `<div class="quiz-feedback-title">❌ 정답: ${item.options[item.answerIndex]}</div>` +
      `<p class="quiz-feedback-tip">💡 ${item.tip}</p>`;
  }

  updateProgressUI();
  renderListeningUI();
}

// [1-0] 동사·형용사 활용 규칙표 렌더링
function renderConjRules() {
  if (typeof N5_CONJ_RULES === "undefined") return;
  conjRuleToggleBtn.textContent = conjRuleOpen
    ? "📕 동사·형용사 활용 규칙표 접기"
    : "📘 동사·형용사 활용 규칙표 보기";
  conjRulePanel.classList.toggle("hidden", !conjRuleOpen);
  if (!conjRuleOpen) return;

  const targetRules =
    currentCategory === "all" || currentCategory === "due"
      ? N5_CONJ_RULES
      : N5_CONJ_RULES.filter((r) => r.group === currentCategory);

  conjRulePanel.innerHTML = targetRules
    .map((rule) => {
      const rowsHtml = rule.rows
        .map(
          (row) => `
          <tr>
            <td><strong>${row.pattern}</strong></td>
            <td>${row.te}</td>
            <td>${row.masu}</td>
            <td>${row.nai}</td>
            <td>${row.ex}</td>
          </tr>`
        )
        .join("");

      return `
        <article class="conj-rule-card">
          <div class="conj-rule-head">
            <h4 class="conj-rule-title">${rule.title}</h4>
            <span class="conj-rule-badge">${rule.badge}</span>
          </div>
          <p class="conj-rule-summary">${rule.summary}</p>
          <div class="conj-rule-scroll">
            <table class="conj-rule-table">
              <thead>
                <tr>
                  <th>구분</th>
                  <th>て형 / 긍정</th>
                  <th>ます / 부정</th>
                  <th>ない / 연결</th>
                  <th>대표 예시</th>
                </tr>
              </thead>
              <tbody>${rowsHtml}</tbody>
            </table>
          </div>
        </article>`;
    })
    .join("");
}

// [1-A] v1 50음도 표 그리기
function renderGrid() {
  const categoryData = KANA_CATALOG[currentScript].categories[currentCategory];
  const colCount = categoryData.columns.length;
  const currentIndex = selectedIndexMap[getTabKey()] || 0;

  columnHeaders.style.gridTemplateColumns = `repeat(${colCount}, 1fr)`;
  kanaGrid.style.gridTemplateColumns = `repeat(${colCount}, 1fr)`;
  columnHeaders.innerHTML = categoryData.columns.map((c) => `<div>${c}</div>`).join("");

  kanaGrid.innerHTML = "";
  categoryData.items.forEach((item, index) => {
    if (!item.char) {
      const emptyDiv = document.createElement("div");
      emptyDiv.className = "kana-empty";
      kanaGrid.appendChild(emptyDiv);
      return;
    }
    const cell = document.createElement("button");
    cell.className = "kana-cell";
    cell.type = "button";
    const score = progressMap[item.id] ? progressMap[item.id].score : 0;
    if (score > 0) cell.classList.add(`status-${score}`);
    if (index === currentIndex) cell.classList.add("selected");

    cell.innerHTML = `
      <span class="${item.char.length > 1 ? "kana-char yoon-text" : "kana-char"}">${item.char}</span>
      <span class="kana-romaji">${item.romaji}</span>
    `;
    cell.addEventListener("click", () => {
      selectCharacterByIndex(index);
      speakJapanese(item.char);
    });
    kanaGrid.appendChild(cell);
  });
}

function selectCharacterByIndex(index, shouldScroll = false) {
  const items = KANA_CATALOG[currentScript].categories[currentCategory].items;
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

  if (shouldScroll) {
    const selectedEl = kanaGrid.querySelector(".kana-cell.selected");
    if (selectedEl) selectedEl.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }
}

// [1-B] N5 기초 한자 5열 타일 그리드 & 상세 카드 렌더링
function renderKanjiGrid() {
  const items = getCurrentItemsList();
  const currentIndex = selectedIndexMap[getTabKey()] || 0;

  if (items.length === 0) {
    kanjiGridSection.style.gridTemplateColumns = "1fr";
    kanjiGridSection.innerHTML = `
      <div class="fc-empty-box">
        <div class="fc-empty-icon">🎉</div>
        <h3>현재 복습할 한자를 모두 완료했습니다!</h3>
        <p>간격 반복(SRS) 일정에 따라 복습 시기가 되면 자동으로 다시 나타납니다.</p>
        <button id="emptyKanjiBackBtn" class="replay-btn" type="button">전체 한자로 돌아가기</button>
      </div>
    `;
    const backBtn = document.getElementById("emptyKanjiBackBtn");
    if (backBtn) backBtn.addEventListener("click", () => switchCategory("all"));
    return;
  }

  kanjiGridSection.style.gridTemplateColumns = "";
  kanjiGridSection.innerHTML = "";
  items.forEach((item, index) => {
    const cell = document.createElement("button");
    cell.className = "kanji-cell";
    cell.type = "button";
    const score = progressMap[item.id] ? progressMap[item.id].score : 0;
    if (score > 0) cell.classList.add(`status-${score}`);
    if (index === currentIndex) cell.classList.add("selected");

    cell.innerHTML = `
      <span class="kanji-cell-char">${item.kanji}</span>
      <span class="kanji-cell-mean">${item.meaning.split(" / ")[0]}</span>
    `;
    cell.addEventListener("click", () => {
      selectKanjiByIndex(index);
      speakJapanese(getSpeakableText(item));
    });
    kanjiGridSection.appendChild(cell);
  });
}

function selectKanjiByIndex(index, shouldScroll = false) {
  const items = getCurrentItemsList();
  if (items.length === 0) {
    kanjiDetailCard.classList.add("hidden");
    renderKanjiGrid();
    return;
  }

  kanjiDetailCard.classList.remove("hidden");
  const safeIndex = Math.min(index, items.length - 1);
  const item = items[safeIndex];
  selectedIndexMap[getTabKey()] = safeIndex;
  const showFuri = studyStats.showFurigana !== false;

  kanjiDetailChar.textContent = item.kanji;
  kanjiStrokeBadge.textContent = `${item.strokes}획`;
  kanjiSrsBadge.textContent = getSrsStatusText(item.id);
  kanjiSrsBadge.classList.toggle("is-due", isItemDueForReview(item.id));
  kanjiDetailMeaning.textContent = item.meaning;
  kanjiOnyomi.textContent = showFuri ? item.onyomi : item.onyomi.split(" (")[0];
  kanjiKunyomi.textContent = showFuri ? item.kunyomi : item.kunyomi.split(" (")[0];
  kanjiDetailTip.textContent = `💡 암기·비교 팁: ${item.tip}`;

  kanjiExamplesList.innerHTML = "";
  (item.examples || []).forEach((ex) => {
    const chip = document.createElement("button");
    chip.className = "kanji-ex-chip";
    chip.type = "button";
    chip.innerHTML = `
      <span class="kanji-ex-word">${ex.word}</span>
      ${showFuri ? `<span class="kanji-ex-read">(${ex.reading})</span>` : ""}
      <span class="kanji-ex-mean">${ex.meaning}</span>
    `;
    chip.addEventListener("click", () => speakJapanese(ex.reading));
    kanjiExamplesList.appendChild(chip);
  });

  syncScoreButtons(item.id);
  renderKanjiGrid();

  if (shouldScroll) {
    const selectedEl = kanjiGridSection.querySelector(".kanji-cell.selected");
    if (selectedEl) selectedEl.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }
}

// [1-C] 동사·형용사 활용 드릴 상세 카드 선택 및 표시
function selectConjByIndex(index, shouldScroll = false) {
  const items = getCurrentItemsList();
  if (items.length === 0) {
    conjDetailCard.classList.add("hidden");
    renderItemList();
    return;
  }

  conjDetailCard.classList.remove("hidden");
  const safeIndex = Math.min(index, items.length - 1);
  const item = items[safeIndex];
  selectedIndexMap[getTabKey()] = safeIndex;
  const showFuri = studyStats.showFurigana !== false;

  conjGroupBadge.textContent = item.groupLabel;
  conjSrsBadge.textContent = getSrsStatusText(item.id);
  conjSrsBadge.classList.toggle("is-due", isItemDueForReview(item.id));
  conjDetailReading.textContent = item.reading;
  conjDetailReading.classList.toggle("hidden", !showFuri);
  conjDetailBase.textContent = item.base;
  conjDetailMeaning.textContent = item.meaning;
  conjDetailTip.textContent = `💡 ${item.tip}`;

  // 활용 변화 버튼 목록 (터치하면 각 변형 발음 재생)
  conjFormsGrid.innerHTML = "";
  (item.forms || []).forEach((fm) => {
    const btn = document.createElement("button");
    btn.className = "conj-form-chip";
    btn.type = "button";
    btn.innerHTML = `
      <span class="cf-label">${fm.label}</span>
      <span class="cf-text">${fm.text}</span>
      ${showFuri ? `<span class="cf-read">${fm.reading}</span>` : ""}
    `;
    btn.addEventListener("click", () => speakJapanese(fm.reading));
    conjFormsGrid.appendChild(btn);
  });

  syncScoreButtons(item.id);
  renderItemList();

  if (shouldScroll) {
    const selectedEl = wordListSection.querySelector(".word-row-card.selected");
    if (selectedEl) selectedEl.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }
}

// [1-D] v1 기초 단어 · v2 N5 어휘(800) · 문법(60) · 활용(45) 공용 목록 렌더링
function renderItemList() {
  const items = getCurrentItemsList();
  const currentIndex = selectedIndexMap[getTabKey()] || 0;
  const showFuri = studyStats.showFurigana !== false;

  if (items.length === 0) {
    wordListSection.innerHTML = `
      <div class="fc-empty-box" style="grid-column: 1 / -1;">
        <div class="fc-empty-icon">🎉</div>
        <h3>현재 복습할 항목을 모두 완료했습니다!</h3>
        <p>간격 반복(SRS) 일정에 따라 복습 시기가 되면 자동으로 다시 나타납니다.</p>
        <button id="emptyBackToAllBtn" class="replay-btn" type="button">전체 목록으로 돌아가기</button>
      </div>
    `;
    const backBtn = document.getElementById("emptyBackToAllBtn");
    if (backBtn) backBtn.addEventListener("click", () => switchCategory("all"));
    return;
  }

  wordListSection.innerHTML = "";
  items.forEach((item, index) => {
    const row = document.createElement("button");
    row.className = "word-row-card";
    row.type = "button";
    const score = progressMap[item.id] ? progressMap[item.id].score : 0;
    if (score > 0) row.classList.add(`status-${score}`);
    if (index === currentIndex) row.classList.add("selected");

    let titleText = "";
    let subText = "";
    if (item.forms) {
      titleText = item.base;
      const teObj = getConjTeForm(item);
      subText = showFuri
        ? `${item.reading} · ${teObj ? teObj.text : ""} · ${item.groupLabel}`
        : `${item.groupLabel} · ${getSrsStatusText(item.id)}`;
    } else if (item.pattern) {
      titleText = item.pattern;
      subText = `${item.example} · ${getSrsStatusText(item.id)}`;
    } else {
      titleText = item.word;
      subText = showFuri
        ? `${item.reading} (${item.ko}) · ${getSrsStatusText(item.id)}`
        : `${item.pos ? "N5 " + item.pos + " · " : ""}${getSrsStatusText(item.id)}`;
    }

    row.innerHTML = `
      <div class="word-row-left">
        <span class="word-row-jp">${titleText}</span>
        <span class="word-row-sub">${subText}</span>
      </div>
      <div class="word-row-right">${item.meaning}</div>
    `;
    row.addEventListener("click", () => {
      if (item.forms) selectConjByIndex(index);
      else selectListItemByIndex(index);
      speakJapanese(getSpeakableText(item));
    });
    wordListSection.appendChild(row);
  });
}

function selectListItemByIndex(index, shouldScroll = false) {
  const items = getCurrentItemsList();
  if (items.length === 0) {
    wordDetailCard.classList.add("hidden");
    renderItemList();
    return;
  }

  wordDetailCard.classList.remove("hidden");
  const safeIndex = Math.min(index, items.length - 1);
  const item = items[safeIndex];
  selectedIndexMap[getTabKey()] = safeIndex;
  const showFuri = studyStats.showFurigana !== false;

  wordSrsBadge.textContent = getSrsStatusText(item.id);
  wordSrsBadge.classList.toggle("is-due", isItemDueForReview(item.id));

  if (item.pattern) {
    wordDetailTag.textContent = "JLPT N5 문법";
    wordThemeBadge.classList.add("hidden");
    wordDetailReading.textContent = "핵심 문형 패턴";
    wordDetailReading.classList.remove("hidden");
    wordDetailMain.textContent = item.pattern;
    wordDetailPron.textContent = "";
    wordDetailPron.classList.add("hidden");
    wordDetailMeaning.textContent = item.meaning;
    grammarTipBox.textContent = `💡 시험 포인트: ${item.tip}`;
    grammarTipBox.classList.remove("hidden");
  } else {
    wordDetailTag.textContent = item.pos ? `N5 ${item.pos}` : "기초 단어";
    if (item.tag && THEME_LABELS[item.tag]) {
      wordThemeBadge.textContent = THEME_LABELS[item.tag];
      wordThemeBadge.classList.remove("hidden");
    } else {
      wordThemeBadge.classList.add("hidden");
    }

    if (showFuri) {
      wordDetailReading.textContent = item.word !== item.reading ? item.reading : "가나 표기";
      wordDetailReading.classList.remove("hidden");
      wordDetailPron.textContent = `${item.romaji} (${item.ko})`;
      wordDetailPron.classList.remove("hidden");
    } else {
      wordDetailReading.classList.add("hidden");
      wordDetailPron.classList.add("hidden");
    }

    wordDetailMain.textContent = item.word;
    wordDetailMeaning.textContent = item.meaning;
    grammarTipBox.classList.add("hidden");
  }

  if (showFuri && item.exampleReading) {
    wordExampleReading.textContent = item.exampleReading;
    wordExampleReading.classList.remove("hidden");
  } else {
    wordExampleReading.classList.add("hidden");
  }

  wordExampleJp.textContent = item.example;
  wordExampleKo.textContent = item.exampleKo;
  syncScoreButtons(item.id);
  renderItemList();

  if (shouldScroll) {
    const selectedEl = wordListSection.querySelector(".word-row-card.selected");
    if (selectedEl) selectedEl.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }
}

function syncScoreButtons(itemId) {
  const currentScore = progressMap[itemId] ? progressMap[itemId].score : 0;
  document.querySelectorAll(".score-btn").forEach((btn) => {
    btn.classList.toggle("active", Number(btn.dataset.score) === currentScore);
  });
}

// PC 학습실 키보드 방향키(←↑↓→) 탐색
function moveStudySelectionByArrow(arrowKey) {
  if (isKanaChartMode()) {
    const categoryData = KANA_CATALOG[currentScript].categories[currentCategory];
    const rawItems = categoryData.items;
    const colCount = categoryData.columns.length;
    const cur = selectedIndexMap[getTabKey()] || 0;
    let next = cur;

    if (arrowKey === "ArrowRight") {
      for (let i = cur + 1; i < rawItems.length; i++) {
        if (rawItems[i] && rawItems[i].char !== null) { next = i; break; }
      }
    } else if (arrowKey === "ArrowLeft") {
      for (let i = cur - 1; i >= 0; i--) {
        if (rawItems[i] && rawItems[i].char !== null) { next = i; break; }
      }
    } else if (arrowKey === "ArrowDown") {
      for (let i = cur + colCount; i < rawItems.length; i += colCount) {
        if (rawItems[i] && rawItems[i].char !== null) { next = i; break; }
      }
    } else if (arrowKey === "ArrowUp") {
      for (let i = cur - colCount; i >= 0; i -= colCount) {
        if (rawItems[i] && rawItems[i].char !== null) { next = i; break; }
      }
    }

    if (next !== cur) {
      selectCharacterByIndex(next, true);
      speakJapanese(rawItems[next].char);
    }
    return;
  }

  if (isKanjiMode()) {
    const items = getCurrentItemsList();
    if (items.length === 0) return;
    const cur = selectedIndexMap[getTabKey()] || 0;
    let next = cur;
    if (arrowKey === "ArrowRight") next = Math.min(cur + 1, items.length - 1);
    else if (arrowKey === "ArrowLeft") next = Math.max(cur - 1, 0);
    else if (arrowKey === "ArrowDown") next = Math.min(cur + 5, items.length - 1);
    else if (arrowKey === "ArrowUp") next = Math.max(cur - 5, 0);

    if (next !== cur) {
      selectKanjiByIndex(next, true);
      speakJapanese(getSpeakableText(items[next]));
    }
    return;
  }

  const items = getCurrentItemsList();
  if (items.length === 0) return;
  const cur = selectedIndexMap[getTabKey()] || 0;
  let next = cur;
  if (arrowKey === "ArrowDown" || arrowKey === "ArrowRight") next = Math.min(cur + 1, items.length - 1);
  else if (arrowKey === "ArrowUp" || arrowKey === "ArrowLeft") next = Math.max(cur - 1, 0);

  if (next !== cur) {
    if (isConjMode()) selectConjByIndex(next, true);
    else selectListItemByIndex(next, true);
    speakJapanese(getSpeakableText(items[next]));
  }
}

// [1-E] JLPT N5 어순 조립 훈련 (한→일 15문항)
function loadBuilderPuzzle(index) {
  const items = getCurrentItemsList();
  if (items.length === 0) {
    builderCounter.textContent = "문장 0 / 0";
    builderSrsBadge.textContent = "완료";
    builderKoPrompt.textContent = "복습할 문장이 없습니다! 상단에서 '전체 목록'을 선택해 보세요.";
    builderAnswerSlots.innerHTML = "";
    builderWordBank.innerHTML = "";
    builderFeedback.classList.add("hidden");
    return;
  }

  const safeIndex = ((index % items.length) + items.length) % items.length;
  const puzzle = items[safeIndex];
  let shuffled = shuffleArray(puzzle.chunks);
  if (puzzle.chunks.length > 1 && shuffled.join("") === puzzle.chunks.join("")) {
    shuffled = [...puzzle.chunks].reverse();
  }

  builderState = { index: safeIndex, shuffledChunks: shuffled, selectedIndices: [], checked: false };
  renderBuilderUI();
}

function renderBuilderUI() {
  const items = getCurrentItemsList();
  if (items.length === 0) return;
  const puzzle = items[builderState.index];

  builderCounter.textContent = `문장 ${builderState.index + 1} / ${items.length}`;
  builderSrsBadge.textContent = getSrsStatusText(puzzle.id);
  builderSrsBadge.classList.toggle("is-due", isItemDueForReview(puzzle.id));
  builderKoPrompt.textContent = puzzle.ko;

  builderAnswerSlots.innerHTML = "";
  if (builderState.selectedIndices.length === 0) {
    builderAnswerSlots.innerHTML = `<span style="font-size:0.8rem;color:#64748b;">아래 단어 조각을 순서대로 눌러 문장을 조립하세요</span>`;
  } else {
    builderState.selectedIndices.forEach((chunkIdx, slotPos) => {
      const btn = document.createElement("button");
      btn.className = "word-chip-btn in-slot";
      btn.type = "button";
      btn.textContent = builderState.shuffledChunks[chunkIdx];
      btn.disabled = builderState.checked;
      btn.addEventListener("click", () => {
        if (builderState.checked) return;
        builderState.selectedIndices.splice(slotPos, 1);
        renderBuilderUI();
      });
      builderAnswerSlots.appendChild(btn);
    });
  }

  builderWordBank.innerHTML = "";
  builderState.shuffledChunks.forEach((chunkText, chunkIdx) => {
    const isUsed = builderState.selectedIndices.includes(chunkIdx);
    const btn = document.createElement("button");
    btn.className = "word-chip-btn";
    btn.type = "button";
    btn.textContent = chunkText;
    btn.disabled = isUsed || builderState.checked;
    btn.addEventListener("click", () => {
      if (isUsed || builderState.checked) return;
      builderState.selectedIndices.push(chunkIdx);
      renderBuilderUI();
    });
    builderWordBank.appendChild(btn);
  });

  if (!builderState.checked) builderFeedback.classList.add("hidden");
}

function checkBuilderAnswer() {
  const items = getCurrentItemsList();
  if (items.length === 0 || builderState.checked) return;
  const puzzle = items[builderState.index];

  if (builderState.selectedIndices.length < puzzle.chunks.length) {
    alert("모든 단어 조각을 다 선택한 뒤 정답을 확인해 주세요!");
    return;
  }

  builderState.checked = true;
  const userSentence = builderState.selectedIndices.map((idx) => builderState.shuffledChunks[idx]).join("");
  const correctSentence = puzzle.chunks.join("");
  const isCorrect = userSentence === correctSentence;
  if (typeof recordDomainStat === "function") recordDomainStat("star", isCorrect);
  const readingLine = studyStats.showFurigana !== false ? `<br><span style="color:#2563eb;font-weight:700;">${puzzle.reading}</span>` : "";

  speakJapanese(puzzle.reading);
  builderFeedback.classList.remove("hidden", "is-correct", "is-wrong");

  if (isCorrect) {
    builderFeedback.classList.add("is-correct");
    saveProgress(puzzle.id, 2);
    builderFeedback.innerHTML = `<div class="quiz-feedback-title">⭕ 정확한 일본어 어순입니다!</div><p class="quiz-feedback-tip">${puzzle.tip}${readingLine}</p>`;
  } else {
    builderFeedback.classList.add("is-wrong");
    saveProgress(puzzle.id, 1);
    const existing = wrongNotesMap[puzzle.id];
    wrongNotesMap[puzzle.id] = {
      ...puzzle,
      scriptLabel: "N5 어순 조립",
      wrongCount: existing ? existing.wrongCount + 1 : 1,
      updatedAt: Date.now()
    };
    saveWrongNotes();
    builderFeedback.innerHTML = `<div class="quiz-feedback-title">❌ 정답 어순: ${correctSentence}</div><p class="quiz-feedback-tip">${puzzle.tip}${readingLine}</p>`;
  }

  updateProgressUI();
  renderBuilderUI();
}

// [1-F] JLPT N5 실전 별표(★) 문장 배열 훈련 (30문항)
function loadStarPuzzle(index) {
  const items = getCurrentItemsList();
  if (items.length === 0) {
    starCounter.textContent = "문항 0 / 0";
    starSrsBadge.textContent = "완료";
    starSentenceFrame.innerHTML = `<span style="font-size:0.86rem;color:#64748b;">복습할 문항이 없습니다! 상단에서 '전체 목록'을 선택해 보세요.</span>`;
    starWordBank.innerHTML = "";
    starKoHint.classList.add("hidden");
    starFeedback.classList.add("hidden");
    starSpeakBtn.disabled = true;
    starSpeakBtn.textContent = "🔒 발음 듣기";
    return;
  }

  const safeIndex = ((index % items.length) + items.length) % items.length;
  const puzzle = items[safeIndex];
  let shuffled = shuffleArray(puzzle.chunks);
  if (shuffled.join("") === puzzle.chunks.join("")) {
    shuffled = [...puzzle.chunks].reverse();
  }

  starState = { index: safeIndex, shuffledChunks: shuffled, slots: [null, null, null, null], checked: false, showKo: false };
  renderStarUI();
}

function renderStarUI() {
  const items = getCurrentItemsList();
  if (items.length === 0) return;
  const puzzle = items[starState.index];

  starCounter.textContent = `문항 ${starState.index + 1} / ${items.length}`;
  starSrsBadge.textContent = getSrsStatusText(puzzle.id);
  starSrsBadge.classList.toggle("is-due", isItemDueForReview(puzzle.id));

  // 뜻 힌트 버튼 및 문구 (기본은 실전 감각을 위해 숨김)
  starToggleKoBtn.textContent = starState.showKo ? "🇰🇷 뜻 힌트 숨기기" : "🇰🇷 뜻 힌트 보기";
  starKoHint.textContent = puzzle.ko;
  starKoHint.classList.toggle("hidden", !starState.showKo);

  // 4개 빈칸 프레임 (prefix [ _ ] [ _ ] [ ★ ] [ _ ] suffix) 생성
  starSentenceFrame.innerHTML = "";
  const preSpan = document.createElement("span");
  preSpan.className = "star-fixed-text";
  preSpan.textContent = puzzle.prefix;
  starSentenceFrame.appendChild(preSpan);

  starState.slots.forEach((chosenIdx, slotPos) => {
    const slotBtn = document.createElement("button");
    slotBtn.type = "button";
    slotBtn.className = "star-slot-btn";
    if (slotPos === puzzle.starIndex) slotBtn.classList.add("is-star");
    if (chosenIdx !== null) {
      slotBtn.classList.add("is-filled");
      slotBtn.textContent = starState.shuffledChunks[chosenIdx];
    } else {
      slotBtn.textContent = slotPos === puzzle.starIndex ? "★" : "＿";
    }
    slotBtn.disabled = starState.checked || chosenIdx === null;
    slotBtn.addEventListener("click", () => {
      if (starState.checked || chosenIdx === null) return;
      starState.slots[slotPos] = null;
      renderStarUI();
    });
    starSentenceFrame.appendChild(slotBtn);
  });

  const sufSpan = document.createElement("span");
  sufSpan.className = puzzle.suffix === "。" ? "star-fixed-text is-period" : "star-fixed-text";
  sufSpan.textContent = puzzle.suffix;
  starSentenceFrame.appendChild(sufSpan);

  // 선택할 4개 조각 버튼
  starWordBank.innerHTML = "";
  starState.shuffledChunks.forEach((chunkText, chunkIdx) => {
    const isUsed = starState.slots.includes(chunkIdx);
    const btn = document.createElement("button");
    btn.className = "word-chip-btn";
    btn.type = "button";
    btn.textContent = `${chunkIdx + 1}. ${chunkText}`;
    btn.disabled = isUsed || starState.checked;
    btn.addEventListener("click", () => {
      if (isUsed || starState.checked) return;
      const emptyPos = starState.slots.indexOf(null);
      if (emptyPos !== -1) {
        starState.slots[emptyPos] = chunkIdx;
        renderStarUI();
      }
    });
    starWordBank.appendChild(btn);
  });

  if (!starState.checked) {
    starFeedback.classList.add("hidden");
    starSpeakBtn.disabled = true;
    starSpeakBtn.textContent = "🔒 발음 듣기";
  } else {
    starSpeakBtn.disabled = false;
    starSpeakBtn.textContent = "🔊 발음 듣기";
  }
}

function checkStarAnswer() {
  const items = getCurrentItemsList();
  if (items.length === 0 || starState.checked) return;
  const puzzle = items[starState.index];

  if (starState.slots.includes(null)) {
    alert("4개 빈칸을 모두 채운 뒤 정답을 확인해 주세요!");
    return;
  }

  starState.checked = true;
  starState.showKo = true;
  const userOrder = starState.slots.map((idx) => starState.shuffledChunks[idx]);
  const fullMatch = userOrder.join("") === puzzle.chunks.join("");
  if (typeof recordDomainStat === "function") recordDomainStat("star", fullMatch);
  const starWord = puzzle.chunks[puzzle.starIndex];
  const fullSentence = `${puzzle.prefix}${puzzle.chunks.join("")}${puzzle.suffix}`;
  const readingHtml = studyStats.showFurigana !== false ? `<span style="color:#2563eb;font-weight:700;">${puzzle.reading}</span><br>` : "";

  speakJapanese(puzzle.reading);
  starFeedback.classList.remove("hidden", "is-correct", "is-wrong");

  if (fullMatch) {
    starFeedback.classList.add("is-correct");
    saveProgress(puzzle.id, 2);
    starFeedback.innerHTML =
      `<div class="quiz-feedback-title">⭕ 정답입니다! ★ = 「${starWord}」</div>` +
      `<p class="quiz-feedback-tip"><strong>완성:</strong> ${fullSentence}<br>${readingHtml}<strong>뜻:</strong> ${puzzle.ko}<br>💡 ${puzzle.tip}</p>`;
  } else {
    starFeedback.classList.add("is-wrong");
    saveProgress(puzzle.id, 1);
    const existing = wrongNotesMap[puzzle.id];
    wrongNotesMap[puzzle.id] = {
      ...puzzle,
      scriptLabel: "N5 실전 ★ 배열",
      wrongCount: existing ? existing.wrongCount + 1 : 1,
      updatedAt: Date.now()
    };
    saveWrongNotes();
    starFeedback.innerHTML =
      `<div class="quiz-feedback-title">❌ 정답 어순: ${fullSentence} (★ = 「${starWord}」)</div>` +
      `<p class="quiz-feedback-tip">${readingHtml}<strong>뜻:</strong> ${puzzle.ko}<br>💡 ${puzzle.tip}</p>`;
  }

  updateProgressUI();
  renderStarUI();
}

/**
 * ============================================================
 * [화면 2] 3D 플래시카드 & SRS 복습 엔진 (활용·★ 배열 포함)
 * ============================================================
 */

function buildFlashcardDeck(shouldShuffle = false) {
  const baseItems = getCurrentItemsList();
  let filtered = [...baseItems];

  if (fcFilterMode === "due") {
    filtered = filtered.filter((item) => isItemDueForReview(item.id));
  } else if (fcFilterMode === "review") {
    filtered = filtered.filter((item) => !progressMap[item.id] || progressMap[item.id].score < 2);
  }

  fcDeck = shouldShuffle ? shuffleArray(filtered) : filtered;
  fcIndex = 0;
  fcIsFlipped = false;

  const showHintBtn = ["words", "n5_vocab", "n5_kanji", "n5_conj", "n5_reading", "n5_listening"].includes(currentScript);
  fcToggleReadingBtn.classList.toggle("hidden", !showHintBtn);
  syncFuriganaButtonsUI();
  renderFlashcard();
}

function renderFlashcard() {
  stopListeningPlayback();
  if (fcDeck.length === 0) {
    fcEmptyState.classList.remove("hidden");
    fcStudyArea.classList.add("hidden");
    fcEmptyTitle.textContent = fcFilterMode === "due" ? "⏰ 복습 도래 카드를 모두 마쳤습니다!" : "🎉 이 분류를 모두 마스터했습니다!";
    return;
  }

  fcEmptyState.classList.add("hidden");
  fcStudyArea.classList.remove("hidden");

  const card = fcDeck[fcIndex];
  const score = progressMap[card.id] ? progressMap[card.id].score : 0;
  const statusLabels = ["미학습", "헷갈림", "마스터 완료"];
  const showFuri = studyStats.showFurigana !== false;

  fcCounter.textContent = `${fcIndex + 1} / ${fcDeck.length}`;
  fcSrsText.textContent = getSrsStatusText(card.id);
  fcStatusBadge.textContent = statusLabels[score];
  fcStatusBadge.className = `fc-status-badge status-${score}`;

  // 별표(★) 카드는 앞면에서 정답 스포일러 방지를 위해 발음 버튼 잠금
  const lockFrontSpeak = card.starIndex !== undefined && !fcIsFlipped;
  fcFrontSpeakBtn.disabled = lockFrontSpeak;
  fcFrontSpeakBtn.innerHTML = lockFrontSpeak
    ? "🔒 뒤집고 발음 듣기"
    : (card.type === "hidden_listen" || card.type === "quick_reply" || card.type === "dialogue")
    ? `🔊 듣기 재생 <kbd>R</kbd>`
    : `🔊 발음 듣기 <kbd>R</kbd>`;

  if (card.type === "short" || card.type === "info") {
    fcFrontSub.textContent = `${card.typeLabel} · 클릭해 정답 확인`;
    fcFrontSub.classList.remove("hidden");
    fcFrontChar.className = "fc-front-char star-size";
    fcFrontChar.innerHTML = `<strong>${card.title}</strong><br><span style="font-size:0.86rem;color:#475569;">${card.question}</span>`;
    fcBackChar.textContent = card.title.split(" (")[0];
    fcBackReading.textContent = card.options[card.answerIndex];
    fcBackTip.innerHTML = `${card.type === "info" ? card.ko : card.lines.map((l) => l.jp).join(" ")}<br><span style="color:#64748b;">💡 ${card.tip}</span>`;
  } else if (card.type === "hidden_listen" || card.type === "quick_reply" || card.type === "dialogue") {
    fcFrontSub.textContent = `${card.typeLabel} · 소리를 듣고 대답해 보세요`;
    fcFrontSub.classList.remove("hidden");
    fcFrontChar.className = "fc-front-char star-size";
    fcFrontChar.innerHTML = `🎧 ${card.question}`;
    fcBackChar.textContent = card.options[card.answerIndex];
    fcBackReading.textContent = `${card.lines.length}줄 대본`;
    fcBackTip.innerHTML = `${renderListeningScriptHtml(card, showFuri)}<div style="margin-top:6px;color:#64748b;">💡 ${card.tip}</div>`;
  } else if (card.forms) {
    fcFrontSub.textContent = showFuri ? `${card.groupLabel} · ${card.reading}` : card.groupLabel;
    fcFrontSub.classList.remove("hidden");
    fcFrontChar.textContent = card.base;
    fcFrontChar.className = "fc-front-char word-size";
    fcBackChar.textContent = `${card.base} (${card.groupLabel})`;
    fcBackReading.textContent = card.meaning;
    const formsText = card.forms
      .map((f) => `<strong>${f.label}:</strong> ${f.text}${showFuri ? ` (${f.reading})` : ""}`)
      .join("<br>");
    fcBackTip.innerHTML = `${formsText}<br><span style="color:#64748b;">💡 ${card.tip}</span>`;
  } else if (card.starIndex !== undefined) {
    fcFrontSub.textContent = "JLPT N5 問題3 · ★에 들어갈 표현은?";
    fcFrontSub.classList.remove("hidden");
    fcFrontChar.className = "fc-front-char star-size";
    fcFrontChar.innerHTML = buildStarFrameHtml(card);
    fcBackChar.textContent = `★ = 「${card.chunks[card.starIndex]}」`;
    fcBackReading.textContent = `${card.prefix}${card.chunks.join("")}${card.suffix}`;
    const rdHtml = showFuri ? `<span style="color:#2563eb;">${card.reading}</span><br>` : "";
    fcBackTip.innerHTML = `${rdHtml}<strong>뜻:</strong> ${card.ko}<br>💡 ${card.tip}`;
  } else if (card.kanji) {
    fcFrontSub.textContent = `${card.strokes}획`;
    fcFrontSub.classList.toggle("hidden", !showFuri);
    fcFrontChar.textContent = card.kanji;
    fcFrontChar.className = "fc-front-char";
    fcBackChar.textContent = `${card.kanji} (${card.strokes}획)`;
    fcBackReading.textContent = card.meaning;
    const exText = (card.examples || []).map((e) => `${e.word}(${e.reading}): ${e.meaning}`).join(" · ");
    fcBackTip.innerHTML = `<strong>음독:</strong> ${card.onyomi}<br><strong>훈독:</strong> ${card.kunyomi}<br>${exText}<br><span style="color:#64748b;">💡 ${card.tip}</span>`;
  } else if (card.pattern) {
    fcFrontSub.classList.add("hidden");
    fcFrontChar.textContent = card.pattern;
    fcFrontChar.className = "fc-front-char word-size";
    fcBackChar.textContent = card.pattern;
    fcBackReading.textContent = card.meaning;
    const exRead = showFuri && card.exampleReading ? `<br><span style="color:#2563eb;">${card.exampleReading}</span>` : "";
    fcBackTip.innerHTML = `${card.tip}<br><strong>예문:</strong> ${card.example}${exRead} (${card.exampleKo})`;
  } else if (card.chunks) {
    fcFrontSub.classList.add("hidden");
    fcFrontChar.textContent = card.ko;
    fcFrontChar.className = "fc-front-char word-size";
    fcBackChar.textContent = card.chunks.join(" ");
    fcBackReading.textContent = showFuri ? card.reading : "";
    fcBackTip.textContent = card.tip;
  } else if (card.word) {
    fcFrontSub.textContent = card.reading;
    fcFrontSub.classList.toggle("hidden", !(showFuri && card.word !== card.reading));
    fcFrontChar.textContent = card.word;
    fcFrontChar.className = "fc-front-char word-size";
    fcBackChar.textContent = `${card.word} (${card.reading})`;
    fcBackReading.textContent = card.meaning;
    const exRead = showFuri && card.exampleReading ? `<br><span style="color:#2563eb;font-size:0.74rem;">${card.exampleReading}</span>` : "";
    fcBackTip.innerHTML = `<strong>${card.romaji} (${card.ko})</strong><br>${card.example}${exRead}<br><span style="color:#64748b;">${card.exampleKo}</span>`;
  } else {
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
    const c = fcDeck[fcIndex];
    if (c && (c.type === "hidden_listen" || c.type === "quick_reply" || c.type === "dialogue")) {
      playListeningSequence(c);
    } else {
      speakJapanese(getSpeakableText(c));
    }
  }
}

function evaluateFlashcard(scoreValue) {
  if (fcDeck.length === 0) return;
  saveProgress(fcDeck[fcIndex].id, scoreValue);
  updateProgressUI();

  if ((fcFilterMode === "due" && scoreValue >= 1) || (fcFilterMode === "review" && scoreValue === 2)) {
    fcDeck.splice(fcIndex, 1);
    if (fcIndex >= fcDeck.length) fcIndex = Math.max(0, fcDeck.length - 1);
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
    alert("마지막 카드까지 학습을 마쳤습니다!");
  }
}

/**
 * ============================================================
 * [화면 3] JLPT 실전 4지선다 퀴즈 & 자동 오답 노트
 * - 한자 읽기/표기, 동사·형용사 활용(て/ない/ます·과거), ★ 배열(問題3) 포함
 * ============================================================
 */

function renderQuizHome() {
  stopListeningPlayback();
  quizState.isPlaying = false;
  quizSetupPanel.classList.remove("hidden");
  quizPlayPanel.classList.add("hidden");
  quizResultPanel.classList.add("hidden");

  if (currentScript === "n5_kanji") {
    qTypeBtn1.textContent = "한자 읽기";
    qTypeBtn2.textContent = "한자 표기";
    qTypeBtn3.textContent = "혼합 출제";
  } else if (currentScript === "n5_conj") {
    qTypeBtn1.textContent = "て형 · 연결";
    qTypeBtn2.textContent = "ない · 부정";
    qTypeBtn3.textContent = "혼합(ます·과거)";
  } else if (currentScript === "n5_star") {
    qTypeBtn1.textContent = "★ 별표 고르기";
    qTypeBtn2.textContent = "완성 문장 → 뜻";
    qTypeBtn3.textContent = "혼합 출제";
  } else if (currentScript === "n5_reading") {
    qTypeBtn1.textContent = "독해 4지선다";
    qTypeBtn2.textContent = "지문 이해";
    qTypeBtn3.textContent = "전체 혼합";
  } else if (currentScript === "n5_listening") {
    qTypeBtn1.textContent = "청해 듣기";
    qTypeBtn2.textContent = "소리·대화";
    qTypeBtn3.textContent = "전체 혼합";
  } else if (currentScript === "n5_grammar") {
    qTypeBtn1.textContent = "문법 빈칸 문제";
    qTypeBtn2.textContent = "문형 → 뜻";
    qTypeBtn3.textContent = "혼합 출제";
  } else if (currentScript === "words" || currentScript === "n5_vocab") {
    qTypeBtn1.textContent = "단어 → 뜻";
    qTypeBtn2.textContent = "뜻·소리 → 단어";
    qTypeBtn3.textContent = "혼합 출제";
  } else if (currentScript === "n5_builder") {
    qTypeBtn1.textContent = "한국어 → 일본어";
    qTypeBtn2.textContent = "일본어 → 한국어";
    qTypeBtn3.textContent = "혼합 출제";
  } else {
    qTypeBtn1.textContent = "글자 → 발음";
    qTypeBtn2.textContent = "소리 → 글자";
    qTypeBtn3.textContent = "혼합 출제";
  }

  const items = getCurrentItemsList();
  const levelName = currentLevel === "v1" ? "v1 입문" : "v2 JLPT N5";
  const qUnit = currentScript === "n5_kanji" || isKanaChartMode() ? "자" : currentScript === "n5_conj" ? "종" : currentScript === "n5_reading" ? "세트" : (currentScript === "n5_builder" || currentScript === "n5_star" || currentScript === "n5_listening") ? "문항" : "개";
  quizTargetDesc.innerHTML = `현재 범위: <strong>${levelName} · ${getCurrentScriptLabel()} (${items.length}${qUnit})</strong>`;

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
      const mainLabel = getItemDisplayTitle(item);
      const subLabel = item.meaning || item.ko || `${item.romaji} (${item.ko})`;
      const card = document.createElement("div");
      card.className = "wrong-item-card";
      card.innerHTML = `
        <div class="wrong-item-left">
          <span class="wrong-item-char">${mainLabel}</span>
          <div class="wrong-item-info">
            <span class="wrong-item-reading">${subLabel}</span>
            <span class="wrong-item-meta">${item.scriptLabel} · ${item.wrongCount}회 오답</span>
          </div>
        </div>
        <div class="wrong-item-actions">
          <button class="wrong-mini-btn speak-wrong" type="button" title="발음 듣기">🔊</button>
          <button class="wrong-mini-btn remove-wrong" type="button" title="삭제">삭제</button>
        </div>
      `;
      card.querySelector(".speak-wrong").addEventListener("click", () => speakJapanese(getSpeakableText(item)));
      card.querySelector(".remove-wrong").addEventListener("click", () => {
        delete wrongNotesMap[item.id];
        saveWrongNotes();
        renderQuizHome();
      });
      wrongListGrid.appendChild(card);
    });
}

// ※ 주의: starIndex 체크를 chunks 체크보다 먼저 해야 별표 배열 문항이 어순 조립으로 오인되지 않음
function getItemKind(item) {
  if (item.type === "short" || item.type === "info") return "n5_reading";
  if (item.type === "hidden_listen" || item.type === "quick_reply" || item.type === "dialogue") return "n5_listening";
  if (item.forms) return "n5_conj";
  if (item.starIndex !== undefined) return "n5_star";
  if (item.kanji) return "n5_kanji";
  if (item.pattern) return "n5_grammar";
  if (item.chunks) return "n5_builder";
  if (item.word) return "word";
  return "kana";
}

function buildQuizQuestionObject(item, allPool) {
  const kind = getItemKind(item);
  const mode = quizQuestionType === "mixed" ? (Math.random() < 0.5 ? "forward" : "reverse") : quizQuestionType;

  // [v2.10 신규] 실전 독해(단문·정보 검색) 4지선다 퀴즈
  if (kind === "n5_reading") {
    const showFuri = studyStats.showFurigana !== false;
    const footHtml = item.infoFoot ? `<div class="reading-foot" style="margin-top:6px;">${item.infoFoot}</div>` : "";
    const choices = shuffleArray(item.options.map((label, origIdx) => ({ label, isCorrect: origIdx === item.answerIndex })));
    return {
      item,
      promptType: `JLPT N5 ${item.typeLabel} · ${item.title}`,
      subText: item.question,
      mainText: "",
      mainHtml: `<div style="text-align:left;font-size:0.86rem;font-weight:700;">${renderReadingBodyHtml(item, showFuri)}${footHtml}</div>`,
      isStarPrompt: true,
      hideSpeakBeforeAnswer: false,
      speakText: getReadingSpeakText(item),
      options: choices,
      answerSummary: item.options[item.answerIndex]
    };
  }

  // [v2.10 신규] 기초 청해(TTS) 4지선다 퀴즈 (정답 전 대본 비공개 + 순차 재생)
  if (kind === "n5_listening") {
    const choices = shuffleArray(item.options.map((label, origIdx) => ({ label, isCorrect: origIdx === item.answerIndex })));
    return {
      item,
      promptType: `JLPT N5 ${item.typeLabel} · 소리를 듣고 답하세요`,
      subText: item.question,
      mainText: item.type === "dialogue" ? `🎧 대화 (${item.lines.length}줄) · 재생 버튼을 누르세요` : "🎧 소리 문제 · 재생 버튼을 누르세요",
      isWordPrompt: true,
      hideSpeakBeforeAnswer: false,
      useListeningSeq: true,
      speakText: getSpeakableText(item),
      options: choices,
      answerSummary: item.options[item.answerIndex]
    };
  }

  if (kind === "n5_conj") {
    let pick = "Te";
    if (quizQuestionType === "reverse") pick = "Nai";
    else if (quizQuestionType === "mixed") {
      const pool = ["Te", "Nai", "Alt"];
      pick = pool[Math.floor(Math.random() * pool.length)];
    }

    const prompt = item[`quiz${pick}Prompt`];
    const answer = item[`quiz${pick}Answer`];
    const distractors = item[`quiz${pick}Distractors`];
    const choices = shuffleArray([answer, ...distractors]);

    return {
      item,
      promptType: `JLPT N5 활용 변환 (${item.groupLabel}) · 알맞은 형태를 고르세요`,
      subText: `뜻: ${item.meaning}`,
      mainText: prompt,
      isWordPrompt: true,
      hideSpeakBeforeAnswer: false,
      speakText: item.reading,
      options: choices.map((text) => ({ label: text, isCorrect: text === answer })),
      answerSummary: `${prompt} = ${answer}`
    };
  }

  if (kind === "n5_star") {
    if (mode === "forward") {
      const starAnswer = item.chunks[item.starIndex];
      const shuffledChoices = shuffleArray(item.chunks);
      return {
        item,
        promptType: "JLPT N5 問題3 · 4개 조각을 배열해 ★ 자리에 들어갈 것을 고르세요",
        subText: "",
        mainText: "",
        mainHtml: buildStarFrameHtml(item),
        isStarPrompt: true,
        hideSpeakBeforeAnswer: true,
        speakText: item.reading,
        options: shuffledChoices.map((text) => ({ label: text, isCorrect: text === starAnswer })),
        answerSummary: `★ = 「${starAnswer}」 (${item.prefix}${item.chunks.join("")}${item.suffix})`
      };
    } else {
      const others = shuffleArray(
        (typeof N5_STAR_DATA !== "undefined" ? N5_STAR_DATA : []).filter((s) => s.id !== item.id)
      ).slice(0, 3);
      const fullJp = `${item.prefix}${item.chunks.join("")}${item.suffix}`;
      return {
        item,
        promptType: "완성된 일본어 문장의 알맞은 뜻을 고르세요",
        subText: studyStats.showFurigana !== false ? item.reading : "",
        mainText: fullJp,
        isWordPrompt: true,
        hideSpeakBeforeAnswer: false,
        speakText: item.reading,
        options: shuffleArray([item, ...others]).map((s) => ({ label: s.ko, isCorrect: s.id === item.id })),
        answerSummary: `${fullJp} (${item.ko})`
      };
    }
  }

  if (kind === "n5_kanji") {
    if (mode === "forward") {
      const choices = shuffleArray([item.quizReadAnswer, ...item.quizReadDistractors]);
      return {
        item,
        promptType: "JLPT N5 한자 읽기 · 알맞은 발음(히라가나)을 고르세요",
        subText: item.meaning,
        mainText: item.quizReadPrompt,
        isWordPrompt: true,
        hideSpeakBeforeAnswer: true,
        speakText: item.quizReadAnswer,
        options: choices.map((text) => ({ label: text, isCorrect: text === item.quizReadAnswer })),
        answerSummary: `${item.quizReadPrompt} = ${item.quizReadAnswer}`
      };
    } else {
      const choices = shuffleArray([item.quizWriteAnswer, ...item.quizWriteDistractors]);
      const writeReading = item.quizWritePrompt.split(" [")[0];
      return {
        item,
        promptType: "JLPT N5 한자 표기 · 알맞은 한자 표기를 고르세요",
        subText: "비슷한 모양의 한자를 주의해서 고르세요",
        mainText: item.quizWritePrompt,
        isWordPrompt: true,
        hideSpeakBeforeAnswer: false,
        speakText: writeReading,
        options: choices.map((text) => ({ label: text, isCharChoice: true, isCorrect: text === item.quizWriteAnswer })),
        answerSummary: `${item.quizWritePrompt} → ${item.quizWriteAnswer}`
      };
    }
  }

  if (kind === "n5_grammar") {
    if (mode === "forward") {
      const choices = shuffleArray([item.quizAnswer, ...item.quizDistractors]);
      return {
        item,
        promptType: "JLPT N5 문법 · 괄호 안에 알맞은 표현을 고르세요",
        subText: "",
        mainText: item.quizPrompt,
        isWordPrompt: true,
        options: choices.map((text) => ({ label: text, isCorrect: text === item.quizAnswer })),
        answerSummary: `${item.pattern} (${item.meaning})`
      };
    }
    const others = shuffleArray(N5_GRAMMAR_DATA.filter((g) => g.id !== item.id)).slice(0, 3);
    return {
      item,
      promptType: "이 일본어 문법 패턴의 알맞은 뜻을 고르세요",
      subText: item.example,
      mainText: item.pattern,
      isWordPrompt: true,
      options: shuffleArray([item, ...others]).map((g) => ({ label: g.meaning, isCorrect: g.id === item.id })),
      answerSummary: `${item.pattern} = ${item.meaning}`
    };
  }

  if (kind === "n5_builder") {
    const others = shuffleArray(N5_BUILDER_DATA.filter((b) => b.id !== item.id)).slice(0, 3);
    return {
      item,
      promptType: mode === "forward" ? "뜻에 맞는 올바른 일본어 문장을 고르세요" : "일본어 문장의 알맞은 뜻을 고르세요",
      subText: "",
      mainText: mode === "forward" ? item.ko : item.chunks.join(" "),
      isWordPrompt: true,
      options: shuffleArray([item, ...others]).map((b) => ({ label: mode === "forward" ? b.chunks.join(" ") : b.ko, isCorrect: b.id === item.id })),
      answerSummary: `${item.chunks.join(" ")} (${item.ko})`
    };
  }

  if (kind === "word") {
    const samePool = allPool.filter((p) => Boolean(p.word) && p.id !== item.id && p.meaning !== item.meaning);
    const showFuriHint = studyStats.showFurigana !== false && mode === "forward" && item.word !== item.reading;
    return {
      item,
      promptType: mode === "forward" ? "이 일본어 단어의 알맞은 뜻을 고르세요" : "뜻과 발음을 보고 알맞은 단어를 고르세요",
      subText: showFuriHint ? item.reading : "",
      mainText: mode === "forward" ? item.word : `🔊 ${item.meaning}`,
      isWordPrompt: true,
      autoSpeak: mode === "reverse",
      options: shuffleArray([item, ...shuffleArray(samePool).slice(0, 3)]).map((w) => ({
        label: mode === "forward" ? w.meaning : w.word,
        isCorrect: w.id === item.id
      })),
      answerSummary: `${item.word} (${item.reading}) = ${item.meaning}`
    };
  }

  const kanaPool = allPool.filter((p) => p.char && p.id !== item.id && p.romaji !== item.romaji && p.ko !== item.ko);
  return {
    item,
    promptType: mode === "forward" ? "이 글자의 알맞은 발음을 고르세요" : "소리를 듣고 알맞은 글자를 고르세요",
    subText: "",
    mainText: mode === "forward" ? item.char : `🔊 ${item.romaji} (${item.ko})`,
    isWordPrompt: false,
    autoSpeak: mode === "reverse",
    options: shuffleArray([item, ...shuffleArray(kanaPool).slice(0, 3)]).map((k) => ({
      label: mode === "forward" ? `${k.romaji} (${k.ko})` : k.char,
      isCharChoice: mode === "reverse",
      isCorrect: k.id === item.id
    })),
    answerSummary: `${item.char} = ${item.romaji} (${item.ko})`
  };
}

function startQuiz(isWrongMode = false) {
  const targetItems = isWrongMode ? Object.values(wrongNotesMap) : getCurrentItemsList();
  if (targetItems.length === 0) {
    alert(isWrongMode ? "복습할 오답이 없습니다!" : "출제할 항목이 없습니다!");
    return;
  }

  const allPool = [
    ...HIRAGANA_SEION, ...HIRAGANA_DAKUON, ...HIRAGANA_YOON,
    ...KATAKANA_SEION, ...KATAKANA_DAKUON, ...KATAKANA_YOON,
    ...WORDS_GREETINGS, ...WORDS_NUMBERS, ...WORDS_DAILY_NOUNS, ...WORDS_PEOPLE_NATURE,
    ...N5_GRAMMAR_DATA, ...N5_CATALOG.n5_vocab.items, ...N5_BUILDER_DATA,
    ...(typeof N5_KANJI_DATA !== "undefined" ? N5_KANJI_DATA : []),
    ...(typeof N5_CONJ_DATA !== "undefined" ? N5_CONJ_DATA : []),
    ...(typeof N5_STAR_DATA !== "undefined" ? N5_STAR_DATA : []),
    ...(typeof N5_READING_DATA !== "undefined" ? N5_READING_DATA : []),
    ...(typeof N5_LISTENING_DATA !== "undefined" ? N5_LISTENING_DATA : [])
  ].filter((i) => i.char !== null);

  const questions = shuffleArray(targetItems).slice(0, 10).map((item) => buildQuizQuestionObject(item, allPool));
  quizState = { isPlaying: true, isWrongMode, questions, currentIndex: 0, correctCount: 0, answered: false, sessionMissed: [] };

  document.getElementById("mockSetupPanel")?.classList.add("hidden");
  document.getElementById("mockPlayPanel")?.classList.add("hidden");
  document.getElementById("mockResultPanel")?.classList.add("hidden");
  document.getElementById("analyticsPanel")?.classList.add("hidden");
  quizSetupPanel.classList.add("hidden");
  quizResultPanel.classList.add("hidden");
  quizPlayPanel.classList.remove("hidden");
  renderQuizQuestion();
}

function renderQuizQuestion() {
  stopListeningPlayback();
  const total = quizState.questions.length;
  const idx = quizState.currentIndex;
  const q = quizState.questions[idx];
  quizState.answered = false;

  quizModeBadge.textContent = quizState.isWrongMode ? "📕 오답 집중 복습" : "🎯 JLPT 실전 퀴즈";
  quizModeBadge.classList.toggle("wrong-mode", quizState.isWrongMode);
  quizProgressLabel.textContent = `문제 ${idx + 1} / ${total}`;
  quizProgressFill.style.width = `${Math.round(((idx + 1) / total) * 100)}%`;

  quizPromptType.textContent = q.promptType;
  quizQuestionSub.textContent = q.subText || "";
  quizQuestionSub.classList.toggle("hidden", !q.subText);

  quizQuestionMain.className = "quiz-question-main";
  if (q.mainHtml) {
    quizQuestionMain.innerHTML = q.mainHtml;
    if (q.isStarPrompt) quizQuestionMain.classList.add("star-prompt");
  } else {
    quizQuestionMain.textContent = q.mainText;
    if (q.isWordPrompt) quizQuestionMain.classList.add("word-prompt");
  }

  if (q.hideSpeakBeforeAnswer) {
    quizSpeakBtn.disabled = true;
    quizSpeakBtn.textContent = "🔒 정답 확인 후 발음 듣기";
  } else if (q.useListeningSeq) {
    quizSpeakBtn.disabled = false;
    quizSpeakBtn.innerHTML = q.item.type === "dialogue" ? `🔊 대화 순차 재생 <kbd>R</kbd>` : `🔊 문제 듣기 재생 <kbd>R</kbd>`;
  } else {
    quizSpeakBtn.disabled = false;
    quizSpeakBtn.innerHTML = `🔊 발음 듣기 <kbd>R</kbd>`;
  }

  if (q.autoSpeak) {
    quizQuestionMain.classList.add("sound-prompt");
    speakJapanese(q.speakText || getSpeakableText(q.item));
  }

  quizFeedbackBox.classList.add("hidden");
  quizFeedbackBox.classList.remove("is-correct", "is-wrong");

  quizOptionsGrid.innerHTML = "";
  q.options.forEach((opt, optIndex) => {
    const btn = document.createElement("button");
    btn.className = "quiz-option-btn";
    btn.type = "button";
    if (opt.isCharChoice) btn.classList.add("char-choice");
    btn.innerHTML = `<kbd>${optIndex + 1}</kbd> <span>${opt.label}</span>`;
    btn.addEventListener("click", () => handleQuizAnswer(optIndex));
    quizOptionsGrid.appendChild(btn);
  });
}

function handleQuizAnswer(selectedOptIndex) {
  if (!quizState.isPlaying || quizState.answered) return;
  quizState.answered = true;

  const q = quizState.questions[quizState.currentIndex];
  const isCorrect = q.options[selectedOptIndex].isCorrect;
  if (typeof recordDomainStat === "function") recordDomainStat(getItemKind(q.item), isCorrect);

  quizOptionsGrid.querySelectorAll(".quiz-option-btn").forEach((btn, idx) => {
    btn.disabled = true;
    if (q.options[idx].isCorrect) btn.classList.add("correct");
    else if (idx === selectedOptIndex && !isCorrect) btn.classList.add("wrong");
  });

  quizSpeakBtn.disabled = false;
  quizSpeakBtn.innerHTML = q.useListeningSeq ? `🔊 다시 듣기 <kbd>R</kbd>` : `🔊 발음 듣기 <kbd>R</kbd>`;
  if (!q.useListeningSeq && q.item.type !== "short" && q.item.type !== "info") {
    speakJapanese(q.speakText || getSpeakableText(q.item));
  }
  recordDailyActivity();

  if (isCorrect) {
    quizState.correctCount += 1;
    quizFeedbackBox.classList.add("is-correct");
    if (quizState.isWrongMode && wrongNotesMap[q.item.id]) {
      delete wrongNotesMap[q.item.id];
      saveWrongNotes();
      quizFeedbackTitle.textContent = "🎉 정답입니다! 오답 노트에서 졸업했습니다!";
    } else {
      quizFeedbackTitle.textContent = `⭕ 정답입니다! (${q.answerSummary})`;
    }
  } else {
    quizFeedbackBox.classList.add("is-wrong");
    quizFeedbackTitle.textContent = `❌ 아쉽네요! 정답은 '${q.answerSummary}' 입니다.`;
    if (!quizState.sessionMissed.some((m) => m.id === q.item.id)) quizState.sessionMissed.push(q.item);

    const existing = wrongNotesMap[q.item.id];
    wrongNotesMap[q.item.id] = {
      ...q.item,
      scriptLabel: existing ? existing.scriptLabel : getCurrentScriptLabel(),
      wrongCount: existing ? existing.wrongCount + 1 : 1,
      updatedAt: Date.now()
    };
    saveWrongNotes();
    // 이미 위에서 recordDailyActivity()를 1회 실행했으므로 false로 중복 증가 차단
    saveProgress(q.item.id, 1, false);
    updateProgressUI();
  }

  if (q.item.type === "short" || q.item.type === "info") {
    const tr = q.item.type === "info" ? q.item.ko : q.item.lines.map((l) => l.ko).join(" ");
    quizFeedbackTip.textContent = `💡 해석: ${tr} — ${q.item.tip}`;
  } else if (q.item.type === "hidden_listen" || q.item.type === "quick_reply" || q.item.type === "dialogue") {
    const sc = q.item.lines.map((l) => `${l.speaker === "M" ? "남" : l.speaker === "F" ? "여" : "안내"}: ${l.jp}`).join(" / ");
    quizFeedbackTip.textContent = `📜 대본: ${sc} — 💡 ${q.item.tip}`;
  } else if (q.item.forms) {
    const summary = q.item.forms.map((f) => `${f.label}: ${f.text}`).join(" · ");
    quizFeedbackTip.textContent = `💡 ${summary} — ${q.item.tip}`;
  } else if (q.item.starIndex !== undefined) {
    const rd = studyStats.showFurigana !== false ? `${q.item.reading} / ` : "";
    quizFeedbackTip.textContent = `💡 ${rd}${q.item.ko} — ${q.item.tip}`;
  } else if (q.item.kanji) {
    quizFeedbackTip.textContent = `💡 ${q.item.kanji}(${q.item.meaning}) | 음독: ${q.item.onyomi} | 훈독: ${q.item.kunyomi} — ${q.item.tip}`;
  } else if (q.item.tip) {
    quizFeedbackTip.textContent = `💡 해설: ${q.item.tip}`;
  } else {
    quizFeedbackTip.textContent = `예문: ${q.item.example} (${q.item.exampleKo})`;
  }

  const isLast = quizState.currentIndex === quizState.questions.length - 1;
  quizNextBtn.innerHTML = isLast ? `🏆 최종 결과 보기 <kbd>Space</kbd>` : `다음 문제 ▶ <kbd>Space</kbd>`;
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
  quizResultEmoji.textContent = percent === 100 ? "🏆" : percent >= 70 ? "👏" : "💪";
  quizResultMessage.textContent =
    percent === 100
      ? "완벽합니다! JLPT N5 합격에 한 걸음 더 가까워졌습니다."
      : "틀린 항목은 오답 노트와 SRS 복습에 자동 등록되었습니다.";

  if (quizState.sessionMissed.length > 0) {
    quizSessionMissedBox.classList.remove("hidden");
    reviewMissedNowBtn.classList.remove("hidden");
    quizSessionMissedList.innerHTML = quizState.sessionMissed
      .map((item) => `<span class="missed-chip">${getItemDisplayTitle(item)}</span>`)
      .join("");
  } else {
    quizSessionMissedBox.classList.add("hidden");
    reviewMissedNowBtn.classList.add("hidden");
  }
}

/**
 * ============================================================
 * [화면 전환 & 버튼·키보드 이벤트 연결]
 * ============================================================
 */

function switchLevel(targetLevel) {
  currentLevel = targetLevel;
  currentScript = targetLevel === "v1" ? "hiragana" : "n5_vocab";
  currentCategory = targetLevel === "v1" ? "seion" : "all";
  renderTopNavigation();
  updateProgressUI();
  switchMainView(currentView);
}

function switchScript(targetScript) {
  currentScript = targetScript;
  currentCategory = currentLevel === "v1" ? (targetScript === "words" ? "greetings" : "seion") : "all";
  renderTopNavigation();
  updateProgressUI();
  switchMainView(currentView);
}

function switchCategory(targetCategory) {
  currentCategory = targetCategory;
  renderCategoryTabs();
  updateProgressUI();
  switchMainView(currentView);
}

// 퀴즈 뷰 내부의 3개 서브 탭(단원 퀴즈 / 미니 모의고사 / 정답률·기록) 전환
function setQuizSubTab(subTab) {
  if (typeof isMockExamRunning === "function" && isMockExamRunning() && subTab !== "mock") {
    if (!confirm("진행 중인 미니 모의고사를 중단하고 이동할까요?")) return;
    abortMockExam();
  }
  currentQuizSubTab = subTab;
  document.querySelectorAll(".quiz-sub-tab").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.subtab === subTab);
  });

  const subTabsBar = document.getElementById("quizSubTabs");
  if (subTabsBar) subTabsBar.classList.remove("hidden");
  document.getElementById("mockSetupPanel")?.classList.add("hidden");
  document.getElementById("mockPlayPanel")?.classList.add("hidden");
  document.getElementById("mockResultPanel")?.classList.add("hidden");
  document.getElementById("analyticsPanel")?.classList.add("hidden");
  quizSetupPanel.classList.add("hidden");
  quizPlayPanel.classList.add("hidden");
  quizResultPanel.classList.add("hidden");

  // 단원 퀴즈에서만 상단 레벨/범위/속도 바를 표시해 모의·분석 화면을 깔끔하게 유지
  const showStudyBar = subTab === "normal" && currentView === "quiz";
  studyHeaderControls.classList.toggle("hidden", !showStudyBar);
  speedControlBar.classList.toggle("hidden", !showStudyBar);

  if (subTab === "normal") {
    renderTopNavigation();
    updateProgressUI();
    renderQuizHome();
  } else if (subTab === "mock") {
    if (typeof renderMockSetupPanel === "function") renderMockSetupPanel();
    document.getElementById("mockSetupPanel")?.classList.remove("hidden");
  } else if (subTab === "analytics") {
    if (typeof renderAnalyticsPanel === "function") renderAnalyticsPanel();
    document.getElementById("analyticsPanel")?.classList.remove("hidden");
  }
}

function switchMainView(targetTab) {
  if (typeof isMockExamRunning === "function" && isMockExamRunning() && targetTab !== "quiz") {
    if (!confirm("진행 중인 미니 모의고사를 중단하고 다른 화면으로 이동할까요?")) return;
    abortMockExam();
  }
  stopListeningPlayback();
  currentView = targetTab;
  document.querySelectorAll(".nav-item").forEach((btn) => btn.classList.toggle("active", btn.dataset.tab === targetTab));

  const isHome = targetTab === "home";
  studyHeaderControls.classList.toggle("hidden", isHome);
  speedControlBar.classList.toggle("hidden", isHome);

  homeView.classList.add("hidden");
  chartView.classList.add("hidden");
  flashcardView.classList.add("hidden");
  quizView.classList.add("hidden");

  syncFuriganaButtonsUI();

  if (isHome) {
    homeView.classList.remove("hidden");
    versionBadge.textContent = "v2.12 · JLPT N5";
    versionBadge.classList.remove("v1-mode");
    renderHomeDashboard();
  } else if (targetTab === "chart") {
    chartView.classList.remove("hidden");
    renderTopNavigation();
    updateProgressUI();
    renderStudyRoom();
  } else if (targetTab === "flashcard") {
    flashcardView.classList.remove("hidden");
    renderTopNavigation();
    updateProgressUI();
    buildFlashcardDeck(false);
  } else if (targetTab === "quiz") {
    quizView.classList.remove("hidden");
    setQuizSubTab(currentQuizSubTab || "normal");
  }
}

// [홈 대시보드 이벤트]
document.querySelectorAll(".dday-preset-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    studyStats.examDate = btn.dataset.date;
    studyStats.examLabel = btn.dataset.label;
    saveStudyStats();
    renderHomeDashboard();
  });
});

examDateInput.addEventListener("change", (e) => {
  if (!e.target.value) return;
  studyStats.examDate = e.target.value;
  studyStats.examLabel = `목표 시험일 (${e.target.value})`;
  saveStudyStats();
  renderHomeDashboard();
});

changeGoalBtn.addEventListener("click", () => {
  const presets = [10, 20, 30, 50];
  const currentIdx = presets.indexOf(studyStats.dailyGoal);
  studyStats.dailyGoal = presets[(currentIdx + 1) % presets.length];
  saveStudyStats();
  renderHomeDashboard();
});

homeStartReviewBtn.addEventListener("click", () => {
  const sections = getDashboardSectionsData();
  const dueSec = [...sections.v2, ...sections.v1].find((s) => s.items.some((i) => isItemDueForReview(i.id)));

  if (dueSec) {
    currentLevel = dueSec.level;
    currentScript = dueSec.script;
    currentCategory = dueSec.level === "v1" ? (dueSec.script === "words" ? "greetings" : "seion") : "all";
    fcFilterMode = "due";
    document.querySelectorAll(".fc-filter-btn").forEach((b) => b.classList.toggle("active", b.dataset.filter === "due"));
    switchMainView("flashcard");
  } else {
    currentLevel = "v2";
    currentScript = "n5_vocab";
    currentCategory = "all";
    switchMainView("chart");
  }
});

homeStartWrongBtn.addEventListener("click", () => {
  currentQuizSubTab = "normal";
  switchMainView("quiz");
  startQuiz(true);
});

// 상단 레벨 · SRS 알림 · 후리가나 토글 · 발음 속도
levelV1Btn.addEventListener("click", () => switchLevel("v1"));
levelV2Btn.addEventListener("click", () => switchLevel("v2"));
startDueReviewBtn.addEventListener("click", () => {
  fcFilterMode = "due";
  document.querySelectorAll(".fc-filter-btn").forEach((b) => b.classList.toggle("active", b.dataset.filter === "due"));
  switchMainView("flashcard");
});
if (themeToggleBtn) themeToggleBtn.addEventListener("click", toggleThemeMode);
if (toggleFuriganaBtn) toggleFuriganaBtn.addEventListener("click", toggleFurigana);
document.querySelectorAll(".speed-btn, .listen-speed-btn").forEach((btn) => {
  btn.addEventListener("click", () => setSpeechRate(btn.dataset.rate));
});

// 활용 규칙표 열기·닫기 토글
if (conjRuleToggleBtn) {
  conjRuleToggleBtn.addEventListener("click", () => {
    conjRuleOpen = !conjRuleOpen;
    renderConjRules();
  });
}

// 학습실 발음 및 평가 버튼
replayBtn.addEventListener("click", () => speakJapanese(getSpeakableText(getSelectedItem())));
wordSpeakBtn.addEventListener("click", () => speakJapanese(getSpeakableText(getSelectedItem())));
wordExampleSpeakBtn.addEventListener("click", () => {
  const item = getSelectedItem();
  if (item) speakJapanese(item.exampleReading || item.example);
});
if (kanjiSpeakBtn) kanjiSpeakBtn.addEventListener("click", () => speakJapanese(getSpeakableText(getSelectedItem())));
if (conjSpeakBtn) conjSpeakBtn.addEventListener("click", () => speakJapanese(getSpeakableText(getSelectedItem())));
if (conjTeSpeakBtn) {
  conjTeSpeakBtn.addEventListener("click", () => {
    const teForm = getConjTeForm(getSelectedItem());
    if (teForm) speakJapanese(teForm.reading);
  });
}

document.querySelectorAll(".score-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = getSelectedItem();
    if (!item) return;
    saveProgress(item.id, Number(btn.dataset.score));
    updateProgressUI();
    renderStudyRoom();
  });
});

// N5 어순 조립 버튼
builderCheckBtn.addEventListener("click", checkBuilderAnswer);
builderClearBtn.addEventListener("click", () => { builderState.selectedIndices = []; builderState.checked = false; renderBuilderUI(); });
builderSpeakBtn.addEventListener("click", () => {
  const items = getCurrentItemsList();
  if (items[builderState.index]) speakJapanese(items[builderState.index].reading);
});
builderPrevBtn.addEventListener("click", () => loadBuilderPuzzle(builderState.index - 1));
builderNextBtn.addEventListener("click", () => loadBuilderPuzzle(builderState.index + 1));

// N5 실전 별표(★) 배열 버튼
starToggleKoBtn.addEventListener("click", () => {
  starState.showKo = !starState.showKo;
  renderStarUI();
});
starCheckBtn.addEventListener("click", checkStarAnswer);
starClearBtn.addEventListener("click", () => {
  starState.slots = [null, null, null, null];
  starState.checked = false;
  renderStarUI();
});
starSpeakBtn.addEventListener("click", () => {
  const items = getCurrentItemsList();
  if (starState.checked && items[starState.index]) {
    speakJapanese(items[starState.index].reading);
  }
});
starPrevBtn.addEventListener("click", () => loadStarPuzzle(starState.index - 1));
starNextBtn.addEventListener("click", () => loadStarPuzzle(starState.index + 1));

// [v2.10] 실전 독해 무대 버튼
readingSpeakBtn.addEventListener("click", () => {
  const items = getCurrentItemsList();
  if (items[readingState.index]) speakJapanese(getReadingSpeakText(items[readingState.index]));
});
readingToggleKoBtn.addEventListener("click", () => {
  readingState.showKo = !readingState.showKo;
  renderReadingUI();
});
readingPrevBtn.addEventListener("click", () => loadReadingPuzzle(readingState.index - 1));
readingNextBtn.addEventListener("click", () => loadReadingPuzzle(readingState.index + 1));

// [v2.10] 기초 청해(TTS) 무대 버튼
listenPlayBtn.addEventListener("click", () => {
  const items = getCurrentItemsList();
  if (items[listenState.index]) {
    playListeningSequence(items[listenState.index], (msg) => {
      listenStatusText.textContent = msg;
    });
  }
});
listenStopBtn.addEventListener("click", () => {
  stopListeningPlayback();
  listenStatusText.textContent = "재생을 정지했습니다.";
});
listenToggleScriptBtn.addEventListener("click", () => {
  listenState.showScript = !listenState.showScript;
  renderListeningUI();
});
listenPrevBtn.addEventListener("click", () => loadListeningPuzzle(listenState.index - 1));
listenNextBtn.addEventListener("click", () => loadListeningPuzzle(listenState.index + 1));

// 플래시카드 버튼
flashcardEl.addEventListener("click", flipFlashcard);
fcFrontSpeakBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  const card = fcDeck[fcIndex];
  if (!card || (card.starIndex !== undefined && !fcIsFlipped)) return;
  if (card.type === "hidden_listen" || card.type === "quick_reply" || card.type === "dialogue") {
    playListeningSequence(card);
  } else {
    speakJapanese(getSpeakableText(card));
  }
});
fcBackSpeakBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  const card = fcDeck[fcIndex];
  if (card) speakJapanese(card.exampleReading || card.example || getSpeakableText(card));
});
fcToggleReadingBtn.addEventListener("click", toggleFurigana);
document.querySelectorAll(".fc-filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".fc-filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    fcFilterMode = btn.dataset.filter;
    buildFlashcardDeck(false);
  });
});
document.getElementById("fcShuffleBtn").addEventListener("click", () => buildFlashcardDeck(true));
document.getElementById("fcShowAllBtn").addEventListener("click", () => document.getElementById("fcFilterAll").click());
fcPrevBtn.addEventListener("click", () => { if (fcIndex > 0) { fcIndex -= 1; fcIsFlipped = false; renderFlashcard(); } });
fcNextBtn.addEventListener("click", () => { if (fcIndex < fcDeck.length - 1) { fcIndex += 1; fcIsFlipped = false; renderFlashcard(); } });
document.querySelectorAll(".fc-score-btn").forEach((btn) => btn.addEventListener("click", () => evaluateFlashcard(Number(btn.dataset.score))));

// 퀴즈 & 오답 노트 버튼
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
  if (confirm("오답 노트를 모두 비울까요?")) { wrongNotesMap = {}; saveWrongNotes(); renderQuizHome(); }
});
quizSpeakBtn.addEventListener("click", () => {
  if (!quizState.isPlaying) return;
  const q = quizState.questions[quizState.currentIndex];
  if (q.hideSpeakBeforeAnswer && !quizState.answered) return;
  if (q.useListeningSeq) playListeningSequence(q.item);
  else speakJapanese(q.speakText || getSpeakableText(q.item));
});
quizNextBtn.addEventListener("click", () => {
  if (!quizState.isPlaying) return;
  if (quizState.currentIndex < quizState.questions.length - 1) { quizState.currentIndex += 1; renderQuizQuestion(); }
  else showQuizResult();
});
document.getElementById("quitQuizBtn").addEventListener("click", () => { if (confirm("퀴즈를 그만둘까요?")) renderQuizHome(); });
document.getElementById("retryQuizBtn").addEventListener("click", () => startQuiz(quizState.isWrongMode));
reviewMissedNowBtn.addEventListener("click", () => startQuiz(true));
document.getElementById("backToQuizHomeBtn").addEventListener("click", renderQuizHome);

// 전체 초기화 & 하단 탭
resetBtn.addEventListener("click", () => {
  if (confirm("저장된 모든 학습 진도, 연속 학습일, 오답 노트를 초기화할까요?")) {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(WRONG_STORAGE_KEY);
    localStorage.removeItem(STATS_STORAGE_KEY);
    progressMap = {};
    wrongNotesMap = {};
    if (typeof abortMockExam === "function" && typeof isMockExamRunning === "function" && isMockExamRunning()) abortMockExam();
    if (typeof resetAnalyticsData === "function") resetAnalyticsData();
    studyStats = { ...DEFAULT_STUDY_STATS };
    applyThemeUI();
    syncFuriganaButtonsUI();
    updateWrongBadgeUI();
    switchMainView(currentView);
  }
});
document.querySelectorAll(".nav-item").forEach((btn) => btn.addEventListener("click", () => switchMainView(btn.dataset.tab)));

// PC 키보드 단축키 (방향키 이동 + Space/R 발음 + S 속도 + F 후리가나 + 1~4 평가/정답)
document.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();
  const aboutModalEl = document.getElementById("aboutModal");
  const activeTag = document.activeElement ? document.activeElement.tagName : "";

  if (["INPUT", "TEXTAREA"].includes(activeTag)) return;
  if (currentView === "home" || (aboutModalEl && !aboutModalEl.classList.contains("hidden"))) return;

  if (key === "s") {
    const rates = [1.0, 0.7, 1.2];
    const nextRate = rates[(rates.indexOf(speechRate) + 1) % rates.length];
    setSpeechRate(nextRate);
    return;
  }

  // 진행 중인 타이머 모의고사 단축키 우선 처리
  if (currentView === "quiz" && typeof handleMockKeydown === "function" && handleMockKeydown(event, key)) {
    return;
  }

  if (key === "f") {
    toggleFurigana();
    return;
  }

  if (currentView === "chart" && !["n5_builder", "n5_star", "n5_reading", "n5_listening"].includes(currentScript)) {
    if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) {
      event.preventDefault();
      moveStudySelectionByArrow(event.key);
    } else if (event.code === "Space") {
      event.preventDefault();
      const item = getSelectedItem();
      if (item) speakJapanese(getSpeakableText(item));
    } else if (key === "r") {
      const item = getSelectedItem();
      if (!item) return;
      if (isConjMode()) {
        const teForm = getConjTeForm(item);
        if (teForm) speakJapanese(teForm.reading);
      } else if (isKanaChartMode()) {
        speakJapanese(item.char);
      } else if (isKanjiMode()) {
        speakJapanese(getSpeakableText(item));
      } else {
        speakJapanese(item.exampleReading || item.example);
      }
    } else if (["1", "2", "3"].includes(key)) {
      const item = getSelectedItem();
      if (!item) return;
      saveProgress(item.id, Number(key) - 1);
      updateProgressUI();
      renderStudyRoom();
    }
    return;
  }

  // [v2.10] 독해·청해 무대 단축키 (1~4: 보기 선택, R: 지문/음성 재생, 방향키: 이전/다음)
  if (currentView === "chart" && isReadingMode()) {
    if (!readingState.checked && ["1", "2", "3", "4"].includes(key)) {
      const opt = readingState.shuffledOptions[Number(key) - 1];
      if (opt) checkReadingAnswer(opt.origIdx);
    } else if (key === "r") {
      readingSpeakBtn.click();
    } else if (event.key === "ArrowLeft") readingPrevBtn.click();
    else if (event.key === "ArrowRight") readingNextBtn.click();
    return;
  }
  if (currentView === "chart" && isListeningMode()) {
    if (!listenState.checked && ["1", "2", "3", "4"].includes(key)) {
      const opt = listenState.shuffledOptions[Number(key) - 1];
      if (opt) checkListeningAnswer(opt.origIdx);
    } else if (key === "r" || event.code === "Space") {
      event.preventDefault();
      listenPlayBtn.click();
    } else if (event.key === "ArrowLeft") listenPrevBtn.click();
    else if (event.key === "ArrowRight") listenNextBtn.click();
    return;
  }

  if (currentView === "flashcard") {
    if (event.code === "Space" || event.key === "Enter") { event.preventDefault(); flipFlashcard(); }
    else if (key === "r" && fcDeck[fcIndex]) {
      const card = fcDeck[fcIndex];
      if (!(card.starIndex !== undefined && !fcIsFlipped)) {
        if (card.type === "hidden_listen" || card.type === "quick_reply" || card.type === "dialogue") {
          playListeningSequence(card);
        } else {
          speakJapanese(getSpeakableText(card));
        }
      }
    }
    else if (event.key === "ArrowLeft") fcPrevBtn.click();
    else if (event.key === "ArrowRight") fcNextBtn.click();
    else if (["1", "2", "3"].includes(key)) evaluateFlashcard(Number(key) - 1);
  } else if (currentView === "quiz" && quizState.isPlaying) {
    if (key === "r") {
      const q = quizState.questions[quizState.currentIndex];
      if (!(q.hideSpeakBeforeAnswer && !quizState.answered)) {
        if (q.useListeningSeq) playListeningSequence(q.item);
        else speakJapanese(q.speakText || getSpeakableText(q.item));
      }
    } else if (!quizState.answered && ["1", "2", "3", "4"].includes(key)) handleQuizAnswer(Number(key) - 1);
    else if (quizState.answered && (event.code === "Space" || event.key === "Enter")) { event.preventDefault(); quizNextBtn.click(); }
  }
});

/**
 * [앱 시작] 테마·모의고사 모듈 연결 후 홈 대시보드 첫 화면 실행
 */
document.addEventListener("DOMContentLoaded", () => {
  applyThemeUI();
  syncFuriganaButtonsUI();
  updateWrongBadgeUI();
  if (typeof initMockAnalyticsUI === "function") initMockAnalyticsUI();
  switchMainView("home");
});
