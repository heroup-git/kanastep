/**
 * ============================================================
 * KanaStep v2.11 - JLPT N5 타이머 미니 모의고사 & 영역별 정답률 분석
 * - [신규] 3종 타이머 모의고사 프리셋:
 *     1) 퀵 체크 (10문항 · 8분)
 *     2) 표준 미니 모의 (20문항 · 20분)
 *     3) 실전 풀세트 모의 (35문항 · 35분)
 * - [신규] 실전 시험 모드: 언어지식 -> 독해 -> 청해 순서 출제,
 *     타이머 카운트다운, 일시 정지, 검토 표시(🚩), 문항 번호표 점프,
 *     시험 종료 후 일괄 채점 + 과락 참고 환산(언어·독해 120 / 청해 60)
 * - [신규] 7개 영역 누적 정답률 막대 그래프 + 약점 자동 진단
 * - [신규] 최근 모의고사 점수 추이 꺾은선 그래프(순수 인라인 SVG) + 기록 보관
 * - 기존 학습 기록(kanastep_progress_v1 등)과 분리된 별도 키로 안전하게 저장
 * ============================================================
 */

// 1. 분석·모의고사 기록 전용 LocalStorage 키 이름
const ANALYTICS_STORAGE_KEY = "kanastep_analytics_v1";

// 2. JLPT N5 7대 영역 메타 정보 (순서대로 시험 출제·그래프 표시)
const N5_DOMAINS = [
  { key: "vocab",     label: "어휘",       script: "n5_vocab",     group: "lang",   color: "#2563eb" },
  { key: "kanji",     label: "한자",       script: "n5_kanji",     group: "lang",   color: "#4f46e5" },
  { key: "conj",      label: "활용",       script: "n5_conj",      group: "lang",   color: "#0284c7" },
  { key: "grammar",   label: "문법",       script: "n5_grammar",   group: "lang",   color: "#0891b2" },
  { key: "star",      label: "★ 배열·어순", script: "n5_star",      group: "lang",   color: "#d97706" },
  { key: "reading",   label: "실전 독해",  script: "n5_reading",   group: "read",   color: "#059669" },
  { key: "listening", label: "기초 청해",  script: "n5_listening", group: "listen", color: "#db2777" }
];

// 3. 타이머 미니 모의고사 프리셋 3종
const MOCK_PRESETS = {
  quick: {
    key: "quick",
    badge: "⚡ 퀵 체크",
    title: "퀵 체크 (10문항 · 8분)",
    desc: "자투리 시간에 전 영역 감각을 빠르게 점검합니다.",
    timeLimitSec: 8 * 60,
    counts: { vocab: 2, kanji: 1, conj: 1, grammar: 2, star: 1, reading: 1, listening: 2 }
  },
  mini: {
    key: "mini",
    badge: "🎯 표준 미니",
    title: "표준 미니 모의 (20문항 · 20분)",
    desc: "JLPT N5 출제 비율을 압축한 대표 모의고사입니다.",
    timeLimitSec: 20 * 60,
    counts: { vocab: 4, kanji: 3, conj: 2, grammar: 3, star: 2, reading: 3, listening: 3 }
  },
  full: {
    key: "full",
    badge: "🏆 실전 풀세트",
    title: "실전 풀세트 모의 (35문항 · 35분)",
    desc: "언어지식 23 · 독해 5 · 청해 7문항의 집중 실전 평가입니다.",
    timeLimitSec: 35 * 60,
    counts: { vocab: 6, kanji: 5, conj: 4, grammar: 5, star: 3, reading: 5, listening: 7 }
  }
};

// 기본 빈 분석 데이터 생성기 (다른 곳에 복사해 쓸 때 참조가 섞이지 않게 함수로 생성)
function createDefaultAnalyticsData() {
  const domains = {};
  N5_DOMAINS.forEach((d) => {
    domains[d.key] = { correct: 0, wrong: 0 };
  });
  return {
    domains,
    mockHistory: []
  };
}

// LocalStorage에서 분석 데이터 안전하게 불러오기
function loadAnalyticsData() {
  const base = createDefaultAnalyticsData();
  try {
    const raw = localStorage.getItem(ANALYTICS_STORAGE_KEY);
    if (!raw) return base;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return base;
    const mergedDomains = { ...base.domains };
    if (parsed.domains && typeof parsed.domains === "object") {
      N5_DOMAINS.forEach((d) => {
        const rec = parsed.domains[d.key];
        if (rec && typeof rec === "object") {
          mergedDomains[d.key] = {
            correct: Math.max(0, Number(rec.correct) || 0),
            wrong: Math.max(0, Number(rec.wrong) || 0)
          };
        }
      });
    }
    return {
      domains: mergedDomains,
      mockHistory: Array.isArray(parsed.mockHistory) ? parsed.mockHistory.slice(0, 20) : []
    };
  } catch (err) {
    return base;
  }
}

let analyticsData = loadAnalyticsData();
let selectedMockPresetKey = "mini";

// 진행 중인 타이머 미니 모의고사 상태 상자
let mockState = {
  isPlaying: false,
  isPaused: false,
  presetKey: "mini",
  questions: [],      // 각 요소: { ...questionObj, domainKey, domainLabel, sectionGroup, userChoiceIdx, flagged }
  currentIndex: 0,
  timeLimitSec: 1200,
  remainingSec: 1200,
  timerId: null,
  lastResult: null,
  lastMissedItems: []
};

function saveAnalyticsData() {
  localStorage.setItem(ANALYTICS_STORAGE_KEY, JSON.stringify(analyticsData));
}

// 백업·복원·초기화에서 호출하는 공개 도우미 함수들
function getAnalyticsExportPayload() {
  return analyticsData;
}

function restoreAnalyticsPayload(incoming) {
  const base = createDefaultAnalyticsData();
  if (incoming && typeof incoming === "object") {
    if (incoming.domains && typeof incoming.domains === "object") {
      N5_DOMAINS.forEach((d) => {
        const rec = incoming.domains[d.key];
        if (rec && typeof rec === "object") {
          base.domains[d.key] = {
            correct: Math.max(0, Number(rec.correct) || 0),
            wrong: Math.max(0, Number(rec.wrong) || 0)
          };
        }
      });
    }
    if (Array.isArray(incoming.mockHistory)) {
      base.mockHistory = incoming.mockHistory.slice(0, 20);
    }
  }
  analyticsData = base;
  saveAnalyticsData();
}

function resetAnalyticsData() {
  analyticsData = createDefaultAnalyticsData();
  localStorage.removeItem(ANALYTICS_STORAGE_KEY);
}

// item 또는 script 이름을 N5 7대 영역 키로 변환
function resolveDomainKeyFromKind(kindOrScript) {
  if (kindOrScript === "n5_vocab" || kindOrScript === "word" || kindOrScript === "words") return "vocab";
  if (kindOrScript === "n5_kanji") return "kanji";
  if (kindOrScript === "n5_conj") return "conj";
  if (kindOrScript === "n5_grammar") return "grammar";
  if (kindOrScript === "n5_star" || kindOrScript === "n5_builder") return "star";
  if (kindOrScript === "n5_reading") return "reading";
  if (kindOrScript === "n5_listening") return "listening";
  return null;
}

function getDomainMeta(domainKey) {
  return N5_DOMAINS.find((d) => d.key === domainKey) || N5_DOMAINS[0];
}

// 퀴즈·어순·★ 배열·독해·청해·모의고사 어디서든 정오답 1건 누적 기록
function recordDomainStat(domainKeyOrScript, isCorrect) {
  const key = N5_DOMAINS.some((d) => d.key === domainKeyOrScript)
    ? domainKeyOrScript
    : resolveDomainKeyFromKind(domainKeyOrScript);
  if (!key) return;
  if (!analyticsData.domains[key]) analyticsData.domains[key] = { correct: 0, wrong: 0 };
  if (isCorrect) analyticsData.domains[key].correct += 1;
  else analyticsData.domains[key].wrong += 1;
  saveAnalyticsData();
}

// 정답률에 따른 막대 색상 클래스 반환
function getAccuracyTierClass(pct, total) {
  if (total === 0) return "tier-none";
  if (pct >= 80) return "tier-high";
  if (pct >= 60) return "tier-mid";
  if (pct >= 40) return "tier-low";
  return "tier-weak";
}

// 가장 약한 영역 찾기 (최소 1회 이상 푼 영역 대상; 아무것도 안 풀었으면 null)
function getWeakestDomainSummary() {
  const attempted = N5_DOMAINS.map((meta) => {
    const rec = analyticsData.domains[meta.key] || { correct: 0, wrong: 0 };
    const total = rec.correct + rec.wrong;
    const pct = total > 0 ? Math.round((rec.correct / total) * 100) : null;
    return { ...meta, correct: rec.correct, wrong: rec.wrong, total, pct };
  }).filter((x) => x.total > 0);

  if (attempted.length === 0) return null;
  attempted.sort((a, b) => a.pct - b.pct || b.wrong - a.wrong);
  return attempted[0];
}

// 초(seconds)를 "MM:SS" 형태로 변환
function formatTimerMMSS(totalSec) {
  const safe = Math.max(0, Math.floor(totalSec));
  const m = String(Math.floor(safe / 60)).padStart(2, "0");
  const s = String(safe % 60).padStart(2, "0");
  return `${m}:${s}`;
}

// ============================================================
// [그래프 1] 7대 영역별 누적 정답률 막대 그래프 HTML 생성기
// ============================================================
function buildDomainAccuracyBarsHtml(options = {}) {
  const compact = Boolean(options.compact);
  return N5_DOMAINS.map((meta) => {
    const rec = analyticsData.domains[meta.key] || { correct: 0, wrong: 0 };
    const total = rec.correct + rec.wrong;
    const pct = total > 0 ? Math.round((rec.correct / total) * 100) : 0;
    const tierCls = getAccuracyTierClass(pct, total);
    const widthStyle = total > 0 ? `${Math.max(4, pct)}%` : "0%";
    const countLabel = total > 0 ? `${rec.correct}/${total} (${pct}%)` : "미응시";

    return `
      <button class="acc-bar-row ${compact ? "is-compact" : ""}" type="button" data-domain-script="${meta.script}" title="${meta.label} 학습실로 바로 이동">
        <span class="acc-bar-name">${meta.label}</span>
        <span class="acc-bar-track">
          <span class="acc-bar-fill ${tierCls}" style="width: ${widthStyle};"></span>
        </span>
        <span class="acc-bar-val ${tierCls}">${countLabel}</span>
      </button>`;
  }).join("");
}

// 영역 막대 클릭 시 해당 학습실로 즉시 점프하도록 이벤트 연결
function bindDomainBarClickEvents(containerEl) {
  if (!containerEl) return;
  containerEl.querySelectorAll(".acc-bar-row").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetScript = btn.dataset.domainScript;
      if (!targetScript) return;
      currentLevel = "v2";
      currentScript = targetScript;
      currentCategory = "all";
      switchMainView("chart");
    });
  });
}

// ============================================================
// [그래프 2] 최근 미니 모의고사 점수 추이 인라인 SVG 꺾은선 그래프
// ============================================================
function buildMockTrendSvgHtml() {
  const recent = [...analyticsData.mockHistory].slice(0, 10).reverse(); // 오래된 -> 최신 순서
  if (recent.length === 0) {
    return `<div class="wrong-empty-msg">아직 응시한 미니 모의고사가 없습니다. 첫 시험을 치르면 점수 추이 그래프가 그려집니다!</div>`;
  }

  const w = 360;
  const h = 155;
  const padL = 32;
  const padR = 16;
  const padT = 18;
  const padB = 28;
  const innerW = w - padL - padR;
  const innerH = h - padT - padB;

  const yPos = (pct) => padT + innerH - (Math.max(0, Math.min(100, pct)) / 100) * innerH;
  const xPos = (i) => recent.length === 1 ? padL + innerW / 2 : padL + (i / (recent.length - 1)) * innerW;

  // 가로 기준선 (0, 50, 100) 및 참고 합격권(45% ≈ 80/180)
  const passY = yPos(45);
  const gridLines = [0, 50, 100].map((v) => {
    const y = yPos(v);
    return `
      <line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" class="svg-grid-line" />
      <text x="${padL - 6}" y="${y + 4}" text-anchor="end" class="svg-axis-label">${v}</text>`;
  }).join("");

  const passLine = `
    <line x1="${padL}" y1="${passY}" x2="${w - padR}" y2="${passY}" class="svg-pass-line" />
    <text x="${w - padR}" y="${passY - 4}" text-anchor="end" class="svg-pass-label">참고 합격선(45%)</text>`;

  const pts = recent.map((rec, i) => `${xPos(i).toFixed(1)},${yPos(rec.scorePct).toFixed(1)}`).join(" ");
  const polyline = recent.length > 1
    ? `<polyline points="${pts}" fill="none" class="svg-trend-line" />`
    : "";

  const dots = recent.map((rec, i) => {
    const cx = xPos(i).toFixed(1);
    const cy = yPos(rec.scorePct).toFixed(1);
    const shortDate = (rec.date || "").slice(5); // MM-DD
    const dotCls = rec.passed ? "svg-dot is-pass" : "svg-dot is-fail";
    return `
      <circle cx="${cx}" cy="${cy}" r="5" class="${dotCls}" />
      <text x="${cx}" y="${Math.max(12, Number(cy) - 8)}" text-anchor="middle" class="svg-point-label">${rec.scorePct}%</text>
      <text x="${cx}" y="${h - 8}" text-anchor="middle" class="svg-axis-label">${shortDate || `${i + 1}회`}</text>`;
  }).join("");

  return `
    <div class="svg-chart-wrap">
      <svg viewBox="0 0 ${w} ${h}" class="mock-trend-svg" role="img" aria-label="최근 미니 모의고사 점수 추이 그래프">
        ${gridLines}
        ${passLine}
        ${polyline}
        ${dots}
      </svg>
    </div>`;
}

// ============================================================
// [홈 대시보드] 요약 정답률 그래프 & 미니 모의고사 바로가기 카드
// ============================================================
function renderHomeAnalyticsCard() {
  const slot = document.getElementById("homeAnalyticsSlot");
  if (!slot) return;

  const weakest = getWeakestDomainSummary();
  const mockCount = analyticsData.mockHistory.length;
  const lastMock = mockCount > 0 ? analyticsData.mockHistory[0] : null;
  const totalTried = N5_DOMAINS.reduce((acc, d) => {
    const r = analyticsData.domains[d.key] || { correct: 0, wrong: 0 };
    return acc + r.correct + r.wrong;
  }, 0);
  const totalCorrect = N5_DOMAINS.reduce((acc, d) => {
    const r = analyticsData.domains[d.key] || { correct: 0, wrong: 0 };
    return acc + r.correct;
  }, 0);
  const overallPct = totalTried > 0 ? Math.round((totalCorrect / totalTried) * 100) : 0;

  const summaryBadge = totalTried > 0 ? `누적 정답률 ${overallPct}% (${totalCorrect}/${totalTried})` : "퀴즈·모의고사 기록 전";
  const lastMockText = lastMock
    ? `최근 모의고사: <strong>${lastMock.scorePct}점</strong> (${lastMock.correct}/${lastMock.total} · ${lastMock.date})`
    : "아직 미니 모의고사 응시 기록이 없습니다.";

  const weakHtml = weakest
    ? `<div class="weak-callout">
         <span>💡 약점 보강 추천: <strong>${weakest.label}</strong> (${weakest.pct}%)</span>
         <button id="homeWeakJumpBtn" class="due-action-btn" type="button">보강하기</button>
       </div>`
    : "";

  slot.innerHTML = `
    <div class="home-analytics-card">
      <div class="home-section-header" style="margin-bottom:6px;">
        <h3>📊 N5 영역별 정답률</h3>
        <span class="section-pct" style="color:#2563eb;">${summaryBadge}</span>
      </div>
      <p class="home-mock-sub">${lastMockText}</p>
      ${weakHtml}
      <div id="homeDomainBars" class="acc-bars-list">${buildDomainAccuracyBarsHtml({ compact: true })}</div>
      <div class="home-analytics-actions">
        <button id="homeOpenMockBtn" class="quiz-primary-btn" type="button">⏱️ 타이머 미니 모의고사 응시</button>
        <button id="homeOpenAnalyticsBtn" class="fc-nav-btn" type="button">📈 상세 그래프·기록 보기</button>
      </div>
    </div>`;

  bindDomainBarClickEvents(document.getElementById("homeDomainBars"));

  const weakBtn = document.getElementById("homeWeakJumpBtn");
  if (weakBtn && weakest) {
    weakBtn.addEventListener("click", () => {
      currentLevel = "v2";
      currentScript = weakest.script;
      currentCategory = "all";
      switchMainView("quiz");
      setQuizSubTab("normal");
    });
  }

  document.getElementById("homeOpenMockBtn").addEventListener("click", () => {
    switchMainView("quiz");
    setQuizSubTab("mock");
  });

  document.getElementById("homeOpenAnalyticsBtn").addEventListener("click", () => {
    switchMainView("quiz");
    setQuizSubTab("analytics");
  });
}

// ============================================================
// [퀴즈·모의·분석 탭] 서브 패널 렌더링
// ============================================================
function renderMockSetupPanel() {
  const presetGrid = document.getElementById("mockPresetGrid");
  if (!presetGrid) return;

  presetGrid.innerHTML = Object.values(MOCK_PRESETS).map((p) => {
    const total = Object.values(p.counts).reduce((a, b) => a + b, 0);
    const activeCls = p.key === selectedMockPresetKey ? "active" : "";
    const langCnt = p.counts.vocab + p.counts.kanji + p.counts.conj + p.counts.grammar + p.counts.star;
    return `
      <button class="mock-preset-card ${activeCls}" type="button" data-preset="${p.key}">
        <div class="mock-preset-top">
          <span class="mock-preset-badge">${p.badge}</span>
          <span class="mock-preset-time">⏱️ ${Math.round(p.timeLimitSec / 60)}분</span>
        </div>
        <div class="mock-preset-title">${p.title}</div>
        <div class="mock-preset-desc">${p.desc}</div>
        <div class="mock-preset-meta">언어지식 ${langCnt} · 독해 ${p.counts.reading} · 청해 ${p.counts.listening} (총 ${total}문항)</div>
      </button>`;
  }).join("");

  presetGrid.querySelectorAll(".mock-preset-card").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedMockPresetKey = btn.dataset.preset;
      renderMockSetupPanel();
    });
  });

  const lastInfo = document.getElementById("mockSetupLastInfo");
  if (lastInfo) {
    if (analyticsData.mockHistory.length > 0) {
      const recent = analyticsData.mockHistory[0];
      lastInfo.innerHTML = `최근 기록: <strong>${recent.presetLabel}</strong> · ${recent.correct}/${recent.total} (${recent.scorePct}점) · ${recent.date}`;
    } else {
      lastInfo.textContent = "응시 기록이 쌓이면 '정답률·기록' 탭에 점수 추이 그래프가 자동 생성됩니다.";
    }
  }
}

function renderAnalyticsPanel() {
  const barsEl = document.getElementById("analyticsDomainBars");
  const trendEl = document.getElementById("analyticsTrendChart");
  const historyEl = document.getElementById("analyticsHistoryList");
  const weakBanner = document.getElementById("analyticsWeakBanner");
  const clearBtn = document.getElementById("clearAnalyticsBtn");

  if (!barsEl) return;

  barsEl.innerHTML = buildDomainAccuracyBarsHtml({ compact: false });
  bindDomainBarClickEvents(barsEl);

  const weakest = getWeakestDomainSummary();
  if (weakBanner) {
    if (weakest) {
      weakBanner.classList.remove("hidden");
      weakBanner.innerHTML = `
        <div>
          <div class="weak-title">🎯 현재 가장 약한 영역: ${weakest.label} (${weakest.pct}%)</div>
          <p class="weak-desc">누적 ${weakest.total}회 중 ${weakest.correct}회 정답 · ${weakest.wrong}회 오답입니다. 집중 보강을 추천해요!</p>
        </div>
        <button id="analyticsWeakQuizBtn" class="quiz-primary-btn" type="button" style="width:auto;white-space:nowrap;">바로 퀴즈 풀기</button>`;
      document.getElementById("analyticsWeakQuizBtn").addEventListener("click", () => {
        currentLevel = "v2";
        currentScript = weakest.script;
        currentCategory = "all";
        switchMainView("quiz");
        setQuizSubTab("normal");
        startQuiz(false);
      });
    } else {
      weakBanner.classList.add("hidden");
    }
  }

  if (trendEl) trendEl.innerHTML = buildMockTrendSvgHtml();

  const totalTried = N5_DOMAINS.reduce((acc, d) => {
    const r = analyticsData.domains[d.key] || { correct: 0, wrong: 0 };
    return acc + r.correct + r.wrong;
  }, 0);
  if (clearBtn) clearBtn.classList.toggle("hidden", totalTried === 0 && analyticsData.mockHistory.length === 0);

  if (historyEl) {
    if (analyticsData.mockHistory.length === 0) {
      historyEl.innerHTML = `<div class="wrong-empty-msg">아직 저장된 모의고사 기록이 없습니다.</div>`;
    } else {
      historyEl.innerHTML = analyticsData.mockHistory.map((rec) => {
        const badgeCls = rec.passed ? "mock-pass-badge is-pass" : "mock-pass-badge is-fail";
        const badgeText = rec.passed ? "합격권(참고)" : "보강 필요";
        const timeoutTag = rec.timedOut ? " · 시간종료" : "";
        return `
          <div class="mock-history-row">
            <div class="mock-hist-left">
              <div class="mock-hist-title">${rec.presetLabel} <span class="${badgeCls}">${badgeText}</span></div>
              <div class="mock-hist-meta">${rec.date} · 소요 ${formatTimerMMSS(rec.elapsedSec)}${timeoutTag}</div>
            </div>
            <div class="mock-hist-right">
              <strong class="mock-hist-score">${rec.scorePct}점</strong>
              <span class="mock-hist-sub">${rec.correct}/${rec.total}</span>
              <button class="wrong-mini-btn mock-del-btn" type="button" data-mock-id="${rec.id}" title="기록 삭제">삭제</button>
            </div>
          </div>`;
      }).join("");

      historyEl.querySelectorAll(".mock-del-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          analyticsData.mockHistory = analyticsData.mockHistory.filter((r) => r.id !== btn.dataset.mockId);
          saveAnalyticsData();
          renderAnalyticsPanel();
        });
      });
    }
  }
}

// ============================================================
// [타이머 미니 모의고사] 영역별 균형 출제 엔진
// ============================================================
function pickMockReadingItems(count) {
  const pool = typeof N5_READING_DATA !== "undefined" ? N5_READING_DATA : [];
  if (pool.length === 0) return [];
  const shorts = shuffleArray(pool.filter((r) => r.type === "short"));
  const infos = shuffleArray(pool.filter((r) => r.type === "info"));
  const chosen = [];
  const infoTarget = count >= 4 ? 2 : count >= 2 ? 1 : 0;
  const shortTarget = count - infoTarget;
  chosen.push(...shorts.slice(0, shortTarget));
  chosen.push(...infos.slice(0, infoTarget));
  if (chosen.length < count) {
    const usedIds = new Set(chosen.map((x) => x.id));
    chosen.push(...shuffleArray(pool.filter((x) => !usedIds.has(x.id))).slice(0, count - chosen.length));
  }
  return chosen.slice(0, count);
}

function pickMockListeningItems(count) {
  const pool = typeof N5_LISTENING_DATA !== "undefined" ? N5_LISTENING_DATA : [];
  if (pool.length === 0) return [];
  const hidden = shuffleArray(pool.filter((x) => x.type === "hidden_listen"));
  const quick = shuffleArray(pool.filter((x) => x.type === "quick_reply"));
  const dial = shuffleArray(pool.filter((x) => x.type === "dialogue"));
  const chosen = [];
  if (count >= 7) {
    chosen.push(...hidden.slice(0, 2), ...quick.slice(0, 3), ...dial.slice(0, 2));
  } else if (count >= 3) {
    chosen.push(...hidden.slice(0, 1), ...quick.slice(0, 1), ...dial.slice(0, 1));
  } else {
    chosen.push(...quick.slice(0, 1), ...dial.slice(0, 1));
  }
  if (chosen.length < count) {
    const usedIds = new Set(chosen.map((x) => x.id));
    chosen.push(...shuffleArray(pool.filter((x) => !usedIds.has(x.id))).slice(0, count - chosen.length));
  }
  return chosen.slice(0, count);
}

function generateMockQuestions(preset) {
  const allVocabPool = N5_CATALOG && N5_CATALOG.n5_vocab ? N5_CATALOG.n5_vocab.items : [];
  const prevQuizType = quizQuestionType;
  const result = [];

  try {
    N5_DOMAINS.forEach((meta) => {
      const targetCnt = preset.counts[meta.key] || 0;
      if (targetCnt <= 0) return;

      let pickedItems = [];
      if (meta.key === "vocab") pickedItems = shuffleArray(allVocabPool).slice(0, targetCnt);
      else if (meta.key === "kanji") pickedItems = shuffleArray(typeof N5_KANJI_DATA !== "undefined" ? N5_KANJI_DATA : []).slice(0, targetCnt);
      else if (meta.key === "conj") pickedItems = shuffleArray(typeof N5_CONJ_DATA !== "undefined" ? N5_CONJ_DATA : []).slice(0, targetCnt);
      else if (meta.key === "grammar") pickedItems = shuffleArray(typeof N5_GRAMMAR_DATA !== "undefined" ? N5_GRAMMAR_DATA : []).slice(0, targetCnt);
      else if (meta.key === "star") pickedItems = shuffleArray(typeof N5_STAR_DATA !== "undefined" ? N5_STAR_DATA : []).slice(0, targetCnt);
      else if (meta.key === "reading") pickedItems = pickMockReadingItems(targetCnt);
      else if (meta.key === "listening") pickedItems = pickMockListeningItems(targetCnt);

      pickedItems.forEach((item, idx) => {
        // 실제 JLPT 시험 형식에 맞게 영역별 출제 유형 고정
        if (meta.key === "vocab") quizQuestionType = idx % 3 === 2 ? "reverse" : "forward";
        else if (meta.key === "kanji") quizQuestionType = idx % 2 === 0 ? "forward" : "reverse";
        else if (meta.key === "conj") quizQuestionType = "mixed";
        else quizQuestionType = "forward"; // grammar=빈칸, star=★고르기, reading=지문4지선다, listening=소리

        const qObj = buildQuizQuestionObject(item, allVocabPool);
        // 모의고사에서는 비청해 문항 자동 발음·힌트 노출을 완전히 차단해 실전감 유지
        qObj.autoSpeak = false;
        if (meta.key !== "listening") {
          qObj.hideSpeakBeforeAnswer = true;
        }
        // 비청해 어휘 역방향(뜻->단어) 출제 시 🔊 아이콘·소리 안내 문구 제거
        if (meta.key === "vocab" && quizQuestionType === "reverse") {
          qObj.promptType = "뜻에 알맞은 일본어 단어를 고르세요";
          qObj.mainText = item.meaning;
        }
        // 독해에서 후리가나 끄기 유지 (원문 실전 독해)
        if (meta.key === "reading") {
          const footHtml = item.infoFoot ? `<div class="reading-foot" style="margin-top:6px;">${item.infoFoot}</div>` : "";
          qObj.mainHtml = `<div style="text-align:left;font-size:0.86rem;font-weight:700;">${renderReadingBodyHtml(item, false)}${footHtml}</div>`;
        }
        result.push({
          ...qObj,
          domainKey: meta.key,
          domainLabel: meta.label,
          sectionGroup: meta.group,
          userChoiceIdx: null,
          flagged: false
        });
      });
    });
  } finally {
    quizQuestionType = prevQuizType;
  }

  return result;
}

// ============================================================
// [타이머 미니 모의고사] 시작 · 타이머 · 일시정지 · 렌더링 · 채점
// ============================================================
function clearMockTimer() {
  if (mockState.timerId) {
    clearInterval(mockState.timerId);
    mockState.timerId = null;
  }
}

function updateMockTimerDisplay() {
  const timerEl = document.getElementById("mockTimerDisplay");
  if (!timerEl) return;
  timerEl.textContent = formatTimerMMSS(mockState.remainingSec);
  timerEl.classList.toggle("is-warn", mockState.remainingSec <= 120 && mockState.remainingSec > 30);
  timerEl.classList.toggle("is-urgent", mockState.remainingSec <= 30);
}

function startMockTimerInterval() {
  clearMockTimer();
  mockState.timerId = setInterval(() => {
    if (!mockState.isPlaying || mockState.isPaused) return;
    mockState.remainingSec -= 1;
    updateMockTimerDisplay();
    if (mockState.remainingSec <= 0) {
      clearMockTimer();
      submitMockExam(true);
    }
  }, 1000);
}

function isMockExamRunning() {
  return Boolean(mockState.isPlaying);
}

function abortMockExam() {
  clearMockTimer();
  stopListeningPlayback();
  mockState.isPlaying = false;
  mockState.isPaused = false;
  const overlay = document.getElementById("mockPauseOverlay");
  if (overlay) overlay.classList.add("hidden");
}

function startMockExam(presetKey) {
  const preset = MOCK_PRESETS[presetKey || selectedMockPresetKey] || MOCK_PRESETS.mini;
  const questions = generateMockQuestions(preset);
  if (questions.length === 0) {
    alert("출제할 모의고사 데이터를 불러오지 못했습니다. 파일이 모두 적용되었는지 확인해 주세요.");
    return;
  }

  stopListeningPlayback();
  mockState = {
    isPlaying: true,
    isPaused: false,
    presetKey: preset.key,
    questions,
    currentIndex: 0,
    timeLimitSec: preset.timeLimitSec,
    remainingSec: preset.timeLimitSec,
    timerId: null,
    lastResult: null,
    lastMissedItems: []
  };

  // 시험 중 상단 레벨/탭 컨트롤 숨김 (집중 모드)
  studyHeaderControls.classList.add("hidden");
  speedControlBar.classList.add("hidden");

  document.getElementById("quizSubTabs").classList.add("hidden");
  document.getElementById("quizSetupPanel").classList.add("hidden");
  document.getElementById("mockSetupPanel").classList.add("hidden");
  document.getElementById("analyticsPanel").classList.add("hidden");
  document.getElementById("mockResultPanel").classList.add("hidden");
  document.getElementById("mockPlayPanel").classList.remove("hidden");
  document.getElementById("mockPauseOverlay").classList.add("hidden");

  updateMockTimerDisplay();
  renderMockQuestion();
  startMockTimerInterval();
}

function toggleMockPause() {
  if (!mockState.isPlaying) return;
  mockState.isPaused = !mockState.isPaused;
  if (mockState.isPaused) stopListeningPlayback();

  const overlay = document.getElementById("mockPauseOverlay");
  const pauseBtn = document.getElementById("mockPauseBtn");
  if (overlay) overlay.classList.toggle("hidden", !mockState.isPaused);
  if (pauseBtn) pauseBtn.textContent = mockState.isPaused ? "▶ 계속" : "⏸ 정지";
}

function renderMockJumpGrid() {
  const grid = document.getElementById("mockJumpGrid");
  if (!grid) return;

  grid.innerHTML = mockState.questions.map((q, i) => {
    const classes = ["mock-jump-btn"];
    if (i === mockState.currentIndex) classes.push("is-current");
    if (q.userChoiceIdx !== null) classes.push("is-answered");
    if (q.flagged) classes.push("is-flagged");
    return `<button class="${classes.join(" ")}" type="button" data-qidx="${i}" title="${q.domainLabel}">${i + 1}${q.flagged ? "🚩" : ""}</button>`;
  }).join("");

  grid.querySelectorAll(".mock-jump-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (mockState.isPaused) return;
      stopListeningPlayback();
      mockState.currentIndex = Number(btn.dataset.qidx);
      renderMockQuestion();
    });
  });

  const answeredCnt = mockState.questions.filter((q) => q.userChoiceIdx !== null).length;
  const flagCnt = mockState.questions.filter((q) => q.flagged).length;
  const metaEl = document.getElementById("mockAnsweredMeta");
  if (metaEl) metaEl.textContent = `풀이 ${answeredCnt}/${mockState.questions.length} · 검토 ${flagCnt}`;
}

function renderMockQuestion() {
  const q = mockState.questions[mockState.currentIndex];
  if (!q) return;

  const sectionNames = { lang: "① 언어지식", read: "② 독해", listen: "③ 청해" };
  document.getElementById("mockSectionBadge").textContent = `${sectionNames[q.sectionGroup] || ""} · ${q.domainLabel}`;
  document.getElementById("mockProgressText").textContent = `문항 ${mockState.currentIndex + 1} / ${mockState.questions.length}`;
  document.getElementById("mockProgressFill").style.width = `${Math.round(((mockState.currentIndex + 1) / mockState.questions.length) * 100)}%`;

  const flagBtn = document.getElementById("mockFlagBtn");
  if (flagBtn) {
    flagBtn.classList.toggle("is-flagged", q.flagged);
    flagBtn.textContent = q.flagged ? "🚩 검토 해제" : "🏳 검토 표시";
  }

  document.getElementById("mockPromptType").textContent = q.promptType;
  const subEl = document.getElementById("mockQuestionSub");
  subEl.textContent = q.subText || "";
  subEl.classList.toggle("hidden", !q.subText);

  const mainEl = document.getElementById("mockQuestionMain");
  mainEl.className = "quiz-question-main";
  if (q.mainHtml) {
    mainEl.innerHTML = q.mainHtml;
    if (q.isStarPrompt) mainEl.classList.add("star-prompt");
  } else {
    mainEl.textContent = q.mainText;
    if (q.isWordPrompt) mainEl.classList.add("word-prompt");
  }

  const audioBar = document.getElementById("mockAudioBar");
  const speakBtn = document.getElementById("mockSpeakBtn");
  const stopBtn = document.getElementById("mockStopAudioBtn");
  if (q.useListeningSeq) {
    audioBar.classList.remove("hidden");
    speakBtn.disabled = false;
    speakBtn.innerHTML = q.item.type === "dialogue" ? `🔊 대화 순차 재생 <kbd>R</kbd>` : `🔊 문제 듣기 재생 <kbd>R</kbd>`;
    if (stopBtn) stopBtn.disabled = false;
  } else {
    audioBar.classList.add("hidden");
  }

  const optsGrid = document.getElementById("mockOptionsGrid");
  optsGrid.innerHTML = "";
  q.options.forEach((opt, optIdx) => {
    const btn = document.createElement("button");
    btn.className = "quiz-option-btn";
    if (opt.isCharChoice) btn.classList.add("char-choice");
    if (q.userChoiceIdx === optIdx) btn.classList.add("mock-selected");
    btn.type = "button";
    btn.innerHTML = `<kbd>${optIdx + 1}</kbd> <span>${opt.label}</span>`;
    btn.addEventListener("click", () => selectMockOption(optIdx));
    optsGrid.appendChild(btn);
  });

  document.getElementById("mockPrevBtn").disabled = mockState.currentIndex === 0;
  document.getElementById("mockNextBtn").textContent =
    mockState.currentIndex === mockState.questions.length - 1 ? "검토 완료" : "다음 문항 ▶";

  renderMockJumpGrid();
}

function selectMockOption(optIdx) {
  if (!mockState.isPlaying || mockState.isPaused) return;
  const q = mockState.questions[mockState.currentIndex];
  if (!q) return;
  q.userChoiceIdx = optIdx;
  renderMockQuestion();
}

function submitMockExam(timedOut = false) {
  if (!mockState.isPlaying) return;
  if (!timedOut) {
    const unanswered = mockState.questions.filter((q) => q.userChoiceIdx === null).length;
    const msg = unanswered > 0
      ? `아직 선택하지 않은 문항이 ${unanswered}개 있습니다.\n그대로 제출하고 채점할까요?`
      : "모든 문항을 선택했습니다.\n지금 시험지를 제출하고 채점할까요?";
    if (!confirm(msg)) return;
  }

  clearMockTimer();
  stopListeningPlayback();
  mockState.isPlaying = false;
  mockState.isPaused = false;
  document.getElementById("mockPauseOverlay").classList.add("hidden");

  const preset = MOCK_PRESETS[mockState.presetKey] || MOCK_PRESETS.mini;
  const elapsedSec = Math.max(1, mockState.timeLimitSec - Math.max(0, mockState.remainingSec));
  const total = mockState.questions.length;

  let correct = 0;
  let langReadTotal = 0;
  let langReadCorrect = 0;
  let listenTotal = 0;
  let listenCorrect = 0;
  const sections = {};
  N5_DOMAINS.forEach((d) => { sections[d.key] = { correct: 0, total: 0 }; });
  const missedQuestions = [];

  mockState.questions.forEach((q) => {
    const isCorrect = q.userChoiceIdx !== null && Boolean(q.options[q.userChoiceIdx]?.isCorrect);
    sections[q.domainKey].total += 1;
    if (isCorrect) {
      correct += 1;
      sections[q.domainKey].correct += 1;
    }

    if (q.sectionGroup === "listen") {
      listenTotal += 1;
      if (isCorrect) listenCorrect += 1;
    } else {
      langReadTotal += 1;
      if (isCorrect) langReadCorrect += 1;
    }

    // 누적 영역별 정답률 통계 반영
    recordDomainStat(q.domainKey, isCorrect);

    // 틀리거나 미응답인 문항은 오답 노트 + SRS 복습 자동 등록
    if (!isCorrect) {
      missedQuestions.push(q);
      const existing = wrongNotesMap[q.item.id];
      wrongNotesMap[q.item.id] = {
        ...q.item,
        scriptLabel: `모의고사 · ${q.domainLabel}`,
        wrongCount: existing ? existing.wrongCount + 1 : 1,
        updatedAt: Date.now()
      };
      saveProgress(q.item.id, 1, false);
    }
  });

  saveWrongNotes();
  recordDailyActivity();

  const scorePct = Math.round((correct / total) * 100);
  // 참고 환산 (실제 JLPT N5: 언어·독해 120점 만점 기준점 38 / 청해 60점 만점 기준점 19 / 총 180점 기준점 80)
  const estLangRead = langReadTotal > 0 ? Math.round((langReadCorrect / langReadTotal) * 120) : 0;
  const estListen = listenTotal > 0 ? Math.round((listenCorrect / listenTotal) * 60) : 0;
  const estTotal180 = estLangRead + estListen;
  const passed = estTotal180 >= 80 && estLangRead >= 38 && estListen >= 19;

  const record = {
    id: `mock_${Date.now()}`,
    date: getLocalDateStr(),
    timestamp: Date.now(),
    presetKey: preset.key,
    presetLabel: preset.title,
    total,
    correct,
    scorePct,
    estLangRead,
    estListen,
    estTotal180,
    elapsedSec,
    timeLimitSec: mockState.timeLimitSec,
    passed,
    timedOut,
    sections
  };

  analyticsData.mockHistory.unshift(record);
  if (analyticsData.mockHistory.length > 20) analyticsData.mockHistory = analyticsData.mockHistory.slice(0, 20);
  saveAnalyticsData();

  mockState.lastResult = record;
  mockState.lastMissedItems = missedQuestions;
  renderMockResultPanel(record, missedQuestions);
}

function getFeedbackTipForItem(item) {
  if (!item) return "";
  if (item.type === "short" || item.type === "info") {
    const tr = item.type === "info" ? item.ko : (item.lines || []).map((l) => l.ko).join(" ");
    return `해석: ${tr} — ${item.tip}`;
  }
  if (item.type === "hidden_listen" || item.type === "quick_reply" || item.type === "dialogue") {
    const sc = (item.lines || []).map((l) => `${l.speaker === "M" ? "남" : l.speaker === "F" ? "여" : "안내"}: ${l.jp}`).join(" / ");
    return `대본: ${sc} — ${item.tip}`;
  }
  if (item.forms) {
    return `${item.forms.map((f) => `${f.label}: ${f.text}`).join(" · ")} — ${item.tip}`;
  }
  if (item.starIndex !== undefined) return `${item.reading} / ${item.ko} — ${item.tip}`;
  if (item.kanji) return `${item.kanji}(${item.meaning}) | 음독 ${item.onyomi} · 훈독 ${item.kunyomi} — ${item.tip}`;
  if (item.tip) return item.tip;
  return item.example ? `예문: ${item.example} (${item.exampleKo})` : "";
}

function renderMockResultPanel(rec, missedQuestions) {
  document.getElementById("mockPlayPanel").classList.add("hidden");
  document.getElementById("quizSubTabs").classList.remove("hidden");
  document.getElementById("mockResultPanel").classList.remove("hidden");

  const avgSec = Math.round(rec.elapsedSec / Math.max(1, rec.total));
  document.getElementById("mockResultEmoji").textContent = rec.passed ? (rec.scorePct >= 85 ? "🏆" : "🎉") : "💪";
  document.getElementById("mockResultScore").textContent = `${rec.correct} / ${rec.total} 정답 (${rec.scorePct}점)`;

  const statusMsg = rec.passed
    ? "참고 환산 기준 합격권입니다! 약한 영역만 다듬어 안정권을 굳혀 보세요."
    : rec.estListen < 19
    ? "청해 참고 환산 점수가 과락선(19점) 아래입니다. 청해(57) 탭을 집중 복습해 보세요!"
    : rec.estLangRead < 38
    ? "언어·독해 참고 환산 점수가 기준선(38점) 아래입니다. 어휘·문법 보강을 추천합니다!"
    : "총점 참고 환산 80점 미만입니다. 아래 오답 해설과 약점 영역을 다시 점검해 보세요!";

  document.getElementById("mockResultVerdict").innerHTML =
    `<span class="mock-pass-badge ${rec.passed ? "is-pass" : "is-fail"}">${rec.passed ? "합격권 예상 (참고)" : "보강 필요 (참고)"}</span>` +
    (rec.timedOut ? ` <span class="srs-pill is-due">⏰ 시간 종료 자동 채점</span>` : "");
  document.getElementById("mockResultMessage").textContent = statusMsg;

  document.getElementById("mockResultMetrics").innerHTML = `
    <div class="mock-metric-box">
      <span class="mm-label">언어·독해 환산</span>
      <strong class="mm-val">${rec.estLangRead} / 120</strong>
      <small class="mm-sub">참고 기준선 38</small>
    </div>
    <div class="mock-metric-box">
      <span class="mm-label">청해 환산</span>
      <strong class="mm-val">${rec.estListen} / 60</strong>
      <small class="mm-sub">참고 기준선 19</small>
    </div>
    <div class="mock-metric-box">
      <span class="mm-label">총점 환산(참고)</span>
      <strong class="mm-val">${rec.estTotal180} / 180</strong>
      <small class="mm-sub">참고 합격선 80</small>
    </div>
    <div class="mock-metric-box">
      <span class="mm-label">소요 시간</span>
      <strong class="mm-val">${formatTimerMMSS(rec.elapsedSec)}</strong>
      <small class="mm-sub">문항당 약 ${avgSec}초</small>
    </div>`;

  // 이번 시험 영역별 막대
  const secBars = document.getElementById("mockResultSectionBars");
  let weakestInExam = null;
  secBars.innerHTML = N5_DOMAINS.filter((d) => rec.sections[d.key] && rec.sections[d.key].total > 0).map((d) => {
    const s = rec.sections[d.key];
    const pct = Math.round((s.correct / s.total) * 100);
    const tierCls = getAccuracyTierClass(pct, s.total);
    if (!weakestInExam || pct < weakestInExam.pct) weakestInExam = { ...d, pct };
    return `
      <div class="acc-bar-row is-static">
        <span class="acc-bar-name">${d.label}</span>
        <span class="acc-bar-track"><span class="acc-bar-fill ${tierCls}" style="width:${Math.max(4, pct)}%;"></span></span>
        <span class="acc-bar-val ${tierCls}">${s.correct}/${s.total} (${pct}%)</span>
      </div>`;
  }).join("");

  // 약점 바로가기 버튼
  const weakJumpBtn = document.getElementById("mockWeakJumpBtn");
  if (weakestInExam && weakestInExam.pct < 100) {
    weakJumpBtn.classList.remove("hidden");
    weakJumpBtn.textContent = `🎯 약한 영역 '${weakestInExam.label}' 보강하러 가기`;
    weakJumpBtn.onclick = () => {
      currentLevel = "v2";
      currentScript = weakestInExam.script;
      currentCategory = "all";
      switchMainView("chart");
    };
  } else {
    weakJumpBtn.classList.add("hidden");
  }

  // 틀린 문제 복습 목록
  const reviewWrap = document.getElementById("mockReviewWrap");
  const reviewList = document.getElementById("mockReviewList");
  const wrongNowBtn = document.getElementById("mockReviewWrongBtn");
  if (missedQuestions.length === 0) {
    reviewWrap.classList.add("hidden");
    wrongNowBtn.classList.add("hidden");
  } else {
    reviewWrap.classList.remove("hidden");
    wrongNowBtn.classList.remove("hidden");
    reviewList.innerHTML = missedQuestions.map((q, idx) => {
      const picked = q.userChoiceIdx !== null ? q.options[q.userChoiceIdx].label : "(미응답)";
      const promptBrief = q.item.type === "short" || q.item.type === "info" ? `${q.item.title} — ${q.item.question}` : (q.mainText || q.item.quizPrompt || getItemDisplayTitle(q.item));
      return `
        <div class="mock-review-item">
          <div class="mock-review-head">
            <span class="pos-badge">${q.domainLabel}</span>
            <button class="wrong-mini-btn mock-rev-speak" type="button" data-ridx="${idx}">🔊 발음 듣기</button>
          </div>
          <div class="mock-review-q">${promptBrief}</div>
          <div class="mock-review-ans">내 답: <span class="ans-bad">${picked}</span> → 정답: <span class="ans-ok">${q.answerSummary}</span></div>
          <div class="mock-review-tip">💡 ${getFeedbackTipForItem(q.item)}</div>
        </div>`;
    }).join("");

    reviewList.querySelectorAll(".mock-rev-speak").forEach((btn) => {
      btn.addEventListener("click", () => {
        const q = missedQuestions[Number(btn.dataset.ridx)];
        if (!q) return;
        if (q.useListeningSeq) playListeningSequence(q.item);
        else speakJapanese(q.speakText || getSpeakableText(q.item));
      });
    });
  }
}

// ============================================================
// [키보드 단축키] 모의고사 진행 중 전용 핸들러
// ============================================================
function handleMockKeydown(event, key) {
  if (!mockState.isPlaying) return false;
  if (key === "p") {
    event.preventDefault();
    toggleMockPause();
    return true;
  }
  if (mockState.isPaused) return true;
  if (["1", "2", "3", "4"].includes(key)) {
    const q = mockState.questions[mockState.currentIndex];
    if (q && q.options[Number(key) - 1]) selectMockOption(Number(key) - 1);
    return true;
  }
  if (event.key === "ArrowLeft") {
    if (mockState.currentIndex > 0) {
      stopListeningPlayback();
      mockState.currentIndex -= 1;
      renderMockQuestion();
    }
    return true;
  }
  if (event.key === "ArrowRight") {
    if (mockState.currentIndex < mockState.questions.length - 1) {
      stopListeningPlayback();
      mockState.currentIndex += 1;
      renderMockQuestion();
    }
    return true;
  }
  if (key === "r" || event.code === "Space") {
    const q = mockState.questions[mockState.currentIndex];
    if (q && q.useListeningSeq) {
      event.preventDefault();
      playListeningSequence(q.item);
    }
    return true;
  }
  // 시험 중 후리가나(F) 단축키 스포일러 방지
  if (key === "f") return true;
  return false;
}

// ============================================================
// [초기화] 모의고사 & 분석 UI 버튼 이벤트 한 번에 연결
// ============================================================
function initMockAnalyticsUI() {
  const startMockBtn = document.getElementById("startMockExamBtn");
  if (startMockBtn) startMockBtn.addEventListener("click", () => startMockExam(selectedMockPresetKey));

  document.getElementById("mockPauseBtn")?.addEventListener("click", toggleMockPause);
  document.getElementById("mockResumeBtn")?.addEventListener("click", toggleMockPause);
  document.getElementById("mockFlagBtn")?.addEventListener("click", () => {
    if (!mockState.isPlaying || mockState.isPaused) return;
    const q = mockState.questions[mockState.currentIndex];
    if (!q) return;
    q.flagged = !q.flagged;
    renderMockQuestion();
  });
  document.getElementById("mockPrevBtn")?.addEventListener("click", () => {
    if (!mockState.isPlaying || mockState.isPaused || mockState.currentIndex <= 0) return;
    stopListeningPlayback();
    mockState.currentIndex -= 1;
    renderMockQuestion();
  });
  document.getElementById("mockNextBtn")?.addEventListener("click", () => {
    if (!mockState.isPlaying || mockState.isPaused) return;
    if (mockState.currentIndex < mockState.questions.length - 1) {
      stopListeningPlayback();
      mockState.currentIndex += 1;
      renderMockQuestion();
    } else {
      submitMockExam(false);
    }
  });
  document.getElementById("mockSubmitBtn")?.addEventListener("click", () => submitMockExam(false));
  document.getElementById("mockQuitBtn")?.addEventListener("click", () => {
    if (confirm("진행 중인 미니 모의고사를 중단할까요?\n중단하면 이번 시험 기록은 저장되지 않습니다.")) {
      abortMockExam();
      setQuizSubTab("mock");
    }
  });
  document.getElementById("mockSpeakBtn")?.addEventListener("click", () => {
    if (!mockState.isPlaying || mockState.isPaused) return;
    const q = mockState.questions[mockState.currentIndex];
    if (q && q.useListeningSeq) playListeningSequence(q.item);
  });
  document.getElementById("mockStopAudioBtn")?.addEventListener("click", stopListeningPlayback);

  document.getElementById("mockRetryBtn")?.addEventListener("click", () => startMockExam(mockState.presetKey));
  document.getElementById("mockReviewWrongBtn")?.addEventListener("click", () => {
    setQuizSubTab("normal");
    startQuiz(true);
  });
  document.getElementById("mockOpenAnalyticsBtn")?.addEventListener("click", () => setQuizSubTab("analytics"));
  document.getElementById("clearAnalyticsBtn")?.addEventListener("click", () => {
    if (confirm("누적 영역별 정답률 통계와 모의고사 기록을 모두 초기화할까요?\n(학습 진도율과 오답 노트는 유지됩니다.)")) {
      resetAnalyticsData();
      renderAnalyticsPanel();
    }
  });

  // 퀴즈 서브 탭(단원 퀴즈 / 미니 모의고사 / 정답률·기록) 연결
  document.querySelectorAll(".quiz-sub-tab").forEach((btn) => {
    btn.addEventListener("click", () => setQuizSubTab(btn.dataset.subtab));
  });
}
