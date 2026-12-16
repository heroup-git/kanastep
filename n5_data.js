/**
 * ============================================================
 * 카나스텝 (KanaStep) v2.0 - JLPT N5 시험 대비 데이터 파일
 * 1. N5_GRAMMAR_DATA : 핵심 조사·동사·형용사 문법 15종 (실전 빈칸 퀴즈 포함)
 * 2. N5_VOCAB_DATA   : N5 빈출 어휘·기초 한자 25종 (추후 500개까지 계속 추가 가능)
 * 3. N5_BUILDER_DATA : JLPT 별표(★) 문제 대비 문장 어순 조립 15문항
 * ============================================================
 */

// 1. JLPT N5 핵심 문법 패턴 (15개)
const N5_GRAMMAR_DATA = [
  {
    id: "n5_g01",
    pattern: "〜は 〜です",
    meaning: "~은/는 ~입니다 (명사 기본 문장)",
    tip: "주어 뒤에 조사 'は(와)'를 붙이고, 문장 끝에 정중체 'です'를 붙여 단정합니다.",
    example: "私は会社員です。",
    exampleReading: "わたしは かいしゃいんです",
    exampleKo: "저는 회사원입니다.",
    quizPrompt: "これ（ ）私の本です。 [이것은 제 책입니다.]",
    quizAnswer: "は",
    quizDistractors: ["を", "に", "で"]
  },
  {
    id: "n5_g02",
    pattern: "〜じゃありません",
    meaning: "~이/가 아닙니다 (명사 현재 부정)",
    tip: "명사의 부정형입니다. 회화에서는 'じゃありません', 격식 있는 글에서는 'ではありません'을 씁니다.",
    example: "私は学生じゃありません。",
    exampleReading: "わたしは がくせいじゃありません",
    exampleKo: "저는 학생이 아닙니다.",
    quizPrompt: "田中さんは先生（ ）。 [다나카 씨는 선생님이 아닙니다.]",
    quizAnswer: "じゃありません",
    quizDistractors: ["です", "ます", "ありませんでした"]
  },
  {
    id: "n5_g03",
    pattern: "〜の 〜",
    meaning: "~의 ~ (소유·소속 연결 조사)",
    tip: "명사와 명사 사이를 연결할 때 씁니다. 한국어 '의'와 쓰임이 거의 같습니다.",
    example: "これは日本語の辞書です。",
    exampleReading: "これは にほんごの じしょです",
    exampleKo: "이것은 일본어 사전입니다.",
    quizPrompt: "あれはキムさん（ ）傘です。 [저것은 김 씨의 우산입니다.]",
    quizAnswer: "の",
    quizDistractors: ["を", "で", "へ"]
  },
  {
    id: "n5_g04",
    pattern: "〜を 〜ます",
    meaning: "~을/를 ~합니다 (목적격 조사 を)",
    tip: "동작의 대상(목적어) 뒤에 조사 'を(오)'를 붙입니다. 먹다·마시다·읽다 등과 자주 쓰입니다.",
    example: "毎朝コーヒーを飲みます。",
    exampleReading: "まいあさ こーひーを のみます",
    exampleKo: "매일 아침 커피를 마십니다.",
    quizPrompt: "図書館で本（ ）読みます。 [도서관에서 책을 읽습니다.]",
    quizAnswer: "を",
    quizDistractors: ["に", "へ", "と"]
  },
  {
    id: "n5_g05",
    pattern: "장소 + で",
    meaning: "~에서 (동작이 일어나는 장소)",
    tip: "먹고, 공부하고, 일하는 등 '행동이 벌어지는 장소' 뒤에는 'に'가 아니라 'で'를 씁니다.",
    example: "レストランで昼ご飯を食べます。",
    exampleReading: "れすとらんで ひるごはんを たべます",
    exampleKo: "레스토랑에서 점심밥을 먹습니다.",
    quizPrompt: "スーパー（ ）野菜を買いました。 [슈퍼에서 채소를 샀습니다.]",
    quizAnswer: "で",
    quizDistractors: ["を", "へ", "が"]
  },
  {
    id: "n5_g06",
    pattern: "시간 + に",
    meaning: "~에 (구체적인 시각·요일)",
    tip: "7시, 월요일 등 숫자가 들어간 구체적 시간 뒤에 'に'를 붙입니다. (今日·明日 뒤에는 안 붙임)",
    example: "朝七時に起きます。",
    exampleReading: "あさ しちじに おきます",
    exampleKo: "아침 7시에 일어납니다.",
    quizPrompt: "夜十一時（ ）寝ます。 [밤 11시에 잡니다.]",
    quizAnswer: "に",
    quizDistractors: ["で", "を", "は"]
  },
  {
    id: "n5_g07",
    pattern: "장소 + に / へ 行きます",
    meaning: "~에 / ~로 갑니다 (이동 목적지)",
    tip: "가다(行きます), 오다(来ます), 돌아가다(帰ります) 앞의 도착지에는 'に' 또는 'へ(에)'를 씁니다.",
    example: "来年日本へ行きます。",
    exampleReading: "らいねん にほんへ いきます",
    exampleKo: "내년에 일본으로 갑니다.",
    quizPrompt: "日曜日、公園（ ）行きます。 [일요일에 공원에 갑니다.]",
    quizAnswer: "へ",
    quizDistractors: ["を", "で", "が"]
  },
  {
    id: "n5_g08",
    pattern: "수단 + で",
    meaning: "~로 (교통수단·도구)",
    tip: "전철, 버스, 젓가락, 일본어 등 방법이나 수단을 나타낼 때 조사 'で'를 씁니다.",
    example: "毎日電車で会社に行きます。",
    exampleReading: "まいにち でんしゃで かいしゃに いきます",
    exampleKo: "매일 전철로 회사에 갑니다.",
    quizPrompt: "はし（ ）ご飯を食べます。 [젓가락으로 밥을 먹습니다.]",
    quizAnswer: "で",
    quizDistractors: ["に", "を", "へ"]
  },
  {
    id: "n5_g09",
    pattern: "사람 + と",
    meaning: "~와/과 함께 (동행자)",
    tip: "누군가와 함께 행동할 때 사람 뒤에 'と'를 붙입니다. (혼자서는 '一人で')",
    example: "友達と映画を見ました。",
    exampleReading: "ともだちと えいがを みました",
    exampleKo: "친구와 영화를 보았습니다.",
    quizPrompt: "家族（ ）旅行に行きました。 [가족과 여행에 갔습니다.]",
    quizAnswer: "と",
    quizDistractors: ["を", "で", "へ"]
  },
  {
    id: "n5_g10",
    pattern: "〜から 〜まで",
    meaning: "~부터 ~까지 (시작점과 끝점)",
    tip: "시간이나 거리의 시작은 'から', 끝은 'まで'로 표현합니다.",
    example: "仕事は九時から六時までです。",
    exampleReading: "しごとは くじから ろくじまでです",
    exampleKo: "일은 9시부터 6시까지입니다.",
    quizPrompt: "家（ ）駅まで歩いて十分です。 [집부터 역까지 걸어서 10분입니다.]",
    quizAnswer: "から",
    quizDistractors: ["まで", "で", "を"]
  },
  {
    id: "n5_g11",
    pattern: "〜があります / 〜がいます",
    meaning: "~이/가 있습니다 (사물 vs 생물 존재)",
    tip: "움직이지 않는 사물·식물은 'あります', 사람·동물은 'います'를 구분해 쓰는 것이 N5 핵심 출제 포인트입니다.",
    example: "部屋に猫がいます。",
    exampleReading: "へやに ねこが います",
    exampleKo: "방에 고양이가 있습니다.",
    quizPrompt: "机の上に本が（ ）。 [책상 위에 책이 있습니다.]",
    quizAnswer: "あります",
    quizDistractors: ["います", "します", "行きます"]
  },
  {
    id: "n5_g12",
    pattern: "〜ました / 〜ませんでした",
    meaning: "~했습니다 / ~하지 않았습니다 (동사 과거)",
    tip: "동사 'ます'를 'ました'로 바꾸면 과거 긍정, 'ませんでした'로 바꾸면 과거 부정이 됩니다.",
    example: "昨日、日本語を勉強しました。",
    exampleReading: "きのう にほんごを べんきょうしました",
    exampleKo: "어제 일본어를 공부했습니다.",
    quizPrompt: "今朝、朝ご飯を食べ（ ）。 [오늘 아침, 아침밥을 먹지 않았습니다.]",
    quizAnswer: "ませんでした",
    quizDistractors: ["ました", "ます", "じゃありません"]
  },
  {
    id: "n5_g13",
    pattern: "〜たいです",
    meaning: "~하고 싶습니다 (희망 표현)",
    tip: "동사 'ます형'에서 'ます'를 떼고 'たいです'를 붙입니다. (예: 食べます → 食べたいです)",
    example: "冷たい水が飲みたいです。",
    exampleReading: "つめたい みずが のみたいです",
    exampleKo: "차가운 물이 마시고 싶습니다.",
    quizPrompt: "夏休みに海へ行き（ ）。 [여름방학에 바다에 가고 싶습니다.]",
    quizAnswer: "たいです",
    quizDistractors: ["ます", "でした", "ください"]
  },
  {
    id: "n5_g14",
    pattern: "い형용사 + くないです",
    meaning: "~하지 않습니다 (い형용사 부정)",
    tip: "い형용사 끝의 'い'를 떼고 'くないです'를 붙입니다. (예: 高い → 高くないです)",
    example: "この靴は高くないです。",
    exampleReading: "この くつは たかくないです",
    exampleKo: "이 신발은 비싸지 않습니다.",
    quizPrompt: "今日のテストは（ ）。 [오늘 시험은 어렵지 않습니다.]",
    quizAnswer: "難しくないです",
    quizDistractors: ["難しいくないです", "難しないです", "難しいじゃありません"]
  },
  {
    id: "n5_g15",
    pattern: "〜てください",
    meaning: "~해 주세요 (정중한 요청·지시)",
    tip: "동사 'て형' 뒤에 'ください'를 붙여 부탁할 때 씁니다. N5 독해와 청해에서 매우 자주 나옵니다.",
    example: "ここに名前を書いてください。",
    exampleReading: "ここに なまえを かいてください",
    exampleKo: "여기에 이름을 써 주세요.",
    quizPrompt: "すみません、もう一度（ ）。 [실례합니다, 한 번 더 말해 주세요.]",
    quizAnswer: "言ってください",
    quizDistractors: ["言います", "言いました", "言いません"]
  }
];

// 2. JLPT N5 빈출 어휘 및 기초 한자 (25개)
const N5_VOCAB_DATA = [
  { id: "n5_v01", word: "時間", reading: "じかん", romaji: "jikan", ko: "지캉", pos: "명사", meaning: "시간", example: "時間がありません。", exampleKo: "시간이 없습니다." },
  { id: "n5_v02", word: "天気", reading: "てんき", romaji: "tenki", ko: "텡키", pos: "명사", meaning: "날씨", example: "明日はいい天気でしょう。", exampleKo: "내일은 좋은 날씨겠지요." },
  { id: "n5_v03", word: "電車", reading: "でんしゃ", romaji: "densha", ko: "덴샤", pos: "명사", meaning: "전철", example: "電車が遅れています。", exampleKo: "전철이 연착되고 있습니다." },
  { id: "n5_v04", word: "図書館", reading: "としょかん", romaji: "toshokan", ko: "토쇼캉", pos: "명사", meaning: "도서관", example: "図書館で本を読みます。", exampleKo: "도서관에서 책을 읽습니다." },
  { id: "n5_v05", word: "郵便局", reading: "ゆうびんきょく", romaji: "yuubinkyoku", ko: "유-빙쿄쿠", pos: "명사", meaning: "우체국", example: "郵便局で切手を買います。", exampleKo: "우체국에서 우표를 삽니다." },
  { id: "n5_v06", word: "外国", reading: "がいこく", romaji: "gaikoku", ko: "가이코쿠", pos: "명사", meaning: "외국", example: "外国の友達が多いです。", exampleKo: "외국 친구가 많습니다." },
  { id: "n5_v07", word: "料理", reading: "りょうり", romaji: "ryouri", ko: "료-리", pos: "명사", meaning: "요리", example: "母の料理は美味しいです。", exampleKo: "어머니의 요리는 맛있습니다." },
  { id: "n5_v08", word: "旅行", reading: "りょこう", romaji: "ryokou", ko: "료코-", pos: "명사", meaning: "여행", example: "夏休みに旅行します。", exampleKo: "여름방학에 여행합니다." },
  { id: "n5_v09", word: "買い物", reading: "かいもの", romaji: "kaimono", ko: "카이모노", pos: "명사", meaning: "쇼핑 / 장보기", example: "デパートで買い物をします。", exampleKo: "백화점에서 쇼핑을 합니다." },
  { id: "n5_v10", word: "宿題", reading: "しゅくだい", romaji: "shukudai", ko: "슈쿠다이", pos: "명사", meaning: "숙제", example: "もう宿題をしましたか。", exampleKo: "벌써 숙제를 했나요?" },
  { id: "n5_v11", word: "食べる", reading: "たべる", romaji: "taberu", ko: "타베루", pos: "동사", meaning: "먹다", example: "晩ご飯を食べます。", exampleKo: "저녁밥을 먹습니다." },
  { id: "n5_v12", word: "飲む", reading: "のむ", romaji: "nomu", ko: "노무", pos: "동사", meaning: "마시다", example: "毎日水をたくさん飲みます。", exampleKo: "매일 물을 많이 마십니다." },
  { id: "n5_v13", word: "行く", reading: "いく", romaji: "iku", ko: "이쿠", pos: "동사", meaning: "가다", example: "来月日本へ行きます。", exampleKo: "다음 달 일본에 갑니다." },
  { id: "n5_v14", word: "来る", reading: "くる", romaji: "kuru", ko: "쿠루", pos: "동사", meaning: "오다", example: "友達が家に来ます。", exampleKo: "친구가 집에 옵니다." },
  { id: "n5_v15", word: "帰る", reading: "かえる", romaji: "kaeru", ko: "카에루", pos: "동사", meaning: "돌아가다 / 귀가하다", example: "六時に家へ帰ります。", exampleKo: "6시에 집에 돌아갑니다." },
  { id: "n5_v16", word: "見る", reading: "みる", romaji: "miru", ko: "미루", pos: "동사", meaning: "보다", example: "テレビでニュースを見ます。", exampleKo: "TV로 뉴스를 봅니다." },
  { id: "n5_v17", word: "聞く", reading: "きく", romaji: "kiku", ko: "키쿠", pos: "동사", meaning: "듣다 / 묻다", example: "音楽を聞くのが好きです。", exampleKo: "음악을 듣는 것을 좋아합니다." },
  { id: "n5_v18", word: "読む", reading: "よむ", romaji: "yomu", ko: "요무", pos: "동사", meaning: "읽다", example: "朝新聞を読みます。", exampleKo: "아침에 신문을 읽습니다." },
  { id: "n5_v19", word: "書く", reading: "かく", romaji: "kaku", ko: "카쿠", pos: "동사", meaning: "쓰다 / 적다", example: "ノートに漢字を書きます。", exampleKo: "노트에 한자를 씁니다." },
  { id: "n5_v20", word: "買う", reading: "かう", romaji: "kau", ko: "카우", pos: "동사", meaning: "사다", example: "駅で切符を買います。", exampleKo: "역에서 표를 삽니다." },
  { id: "n5_v21", word: "忙しい", reading: "いそがしい", romaji: "isogashii", ko: "이소가시-", pos: "い형용사", meaning: "바쁘다", example: "今週はとても忙しいです。", exampleKo: "이번 주는 매우 바쁩니다." },
  { id: "n5_v22", word: "元気", reading: "げんき", romaji: "genki", ko: "겡키", pos: "な형용사", meaning: "건강하다 / 기운차다", example: "祖父はとても元気です。", exampleKo: "할아버지는 매우 건강하십니다." },
  { id: "n5_v23", word: "静か", reading: "しずか", romaji: "shizuka", ko: "시즈카", pos: "な형용사", meaning: "조용하다", example: "ここは静かな町です。", exampleKo: "여기는 조용한 마을입니다." },
  { id: "n5_v24", word: "有名", reading: "ゆうめい", romaji: "yuumei", ko: "유-메-", pos: "な형용사", meaning: "유명하다", example: "富士山はとても有名です。", exampleKo: "후지산은 매우 유명합니다." },
  { id: "n5_v25", word: "とても", reading: "とても", romaji: "totemo", ko: "토테모", pos: "부사", meaning: "매우 / 대단히", example: "今日はとても寒いです。", exampleKo: "오늘은 매우 춥습니다." }
];

// 3. JLPT N5 문장 어순 조립 훈련 문제 (15문항)
const N5_BUILDER_DATA = [
  {
    id: "n5_b01",
    ko: "저는 매일 일본어를 공부합니다.",
    chunks: ["私は", "毎日", "日本語を", "勉強します。"],
    reading: "わたしは まいにち にほんごを べんきょうします",
    tip: "주어(私は) + 시간(毎日) + 목적어(日本語を) + 동사(勉強します) 순서로 조립합니다."
  },
  {
    id: "n5_b02",
    ko: "내일 친구와 도쿄에 갑니다.",
    chunks: ["明日", "友達と", "東京に", "行きます。"],
    reading: "あした ともだちと とうきょうに いきます",
    tip: "시간(明日) + 동행자(友達と) + 목적지(東京に) + 이동동사(行きます) 순서입니다."
  },
  {
    id: "n5_b03",
    ko: "책상 위에 일본어 책이 있습니다.",
    chunks: ["机の", "上に", "日本語の本が", "あります。"],
    reading: "つくえの うえに にほんごの ほんが あります",
    tip: "위치(机の上に) + 사물 주어(日本語の本が) + 존재동사(あります) 어순입니다."
  },
  {
    id: "n5_b04",
    ko: "매일 아침 7시에 일어납니다.",
    chunks: ["毎朝", "七時に", "起きます。"],
    reading: "まいあさ しちじに おきます",
    tip: "'毎朝(매일 아침)' 뒤에는 'に'를 붙이지 않고, 구체적 시각 '七時(7시)' 뒤에만 'に'를 붙입니다."
  },
  {
    id: "n5_b05",
    ko: "전철로 회사에 갑니다.",
    chunks: ["電車で", "会社に", "行きます。"],
    reading: "でんしゃで かいしゃに いきます",
    tip: "교통수단 뒤에는 'で(電車で)', 도착지 뒤에는 'に(会社に)'를 사용합니다."
  },
  {
    id: "n5_b06",
    ko: "이것은 다나카 씨의 우산입니다.",
    chunks: ["これは", "田中さんの", "傘です。"],
    reading: "これは たなかさんの かさです",
    tip: "지시대명사(これは) + 소유 표현(田中さんの) + 명사(傘です) 구조입니다."
  },
  {
    id: "n5_b07",
    ko: "도서관에서 책을 빌렸습니다.",
    chunks: ["図書館で", "本を", "借りました。"],
    reading: "としょかんで ほんを かりました",
    tip: "동작이 이루어지는 장소(図書館で) + 대상(本を) + 과거동사(借りました) 순서입니다."
  },
  {
    id: "n5_b08",
    ko: "저는 차가운 물이 마시고 싶습니다.",
    chunks: ["私は", "冷たい水が", "飲みたいです。"],
    reading: "わたしは つめたい みずが のみたいです",
    tip: "희망 표현 '~たいです(마시고 싶다)' 앞에는 대상 조사 'が' 또는 'を'가 옵니다."
  },
  {
    id: "n5_b09",
    ko: "함께 점심밥을 먹지 않겠습니까?",
    chunks: ["一緒に", "昼ご飯を", "食べませんか。"],
    reading: "いっしょに ひるごはんを たべませんか",
    tip: "부사(一緒に) + 목적어(昼ご飯を) + 권유 표현(食べませんか) 어순입니다."
  },
  {
    id: "n5_b10",
    ko: "여기에 이름을 써 주세요.",
    chunks: ["ここに", "名前を", "書いてください。"],
    reading: "ここに なまえを かいてください",
    tip: "착점 장소(ここに) + 대상(名前を) + 요청 표현(書いてください) 순서입니다."
  },
  {
    id: "n5_b11",
    ko: "어제는 비가 아니었습니다.",
    chunks: ["昨日は", "雨", "じゃありませんでした。"],
    reading: "きのうは あめ じゃありませんでした",
    tip: "명사의 과거 부정형은 '명사 + じゃありませんでした' 형태를 씁니다."
  },
  {
    id: "n5_b12",
    ko: "일은 9시부터 6시까지입니다.",
    chunks: ["仕事は", "九時から", "六時までです。"],
    reading: "しごとは くじから ろくじまでです",
    tip: "시작 시각(九時から)과 종료 시각(六時まで)을 차례대로 연결합니다."
  },
  {
    id: "n5_b13",
    ko: "백화점에서 새로운 가방을 샀습니다.",
    chunks: ["デパートで", "新しい鞄を", "買いました。"],
    reading: "でぱーとで あたらしい かばんを かいました",
    tip: "장소(デパートで) + 형용사 수식 명사(新しい鞄を) + 과거 동사(買いました) 어순입니다."
  },
  {
    id: "n5_b14",
    ko: "공원에 작은 강아지가 있습니다.",
    chunks: ["公園に", "小さい犬が", "います。"],
    reading: "こうえんに ちいさい いぬが います",
    tip: "강아지(犬)는 살아 움직이는 동물이므로 존재 동사로 'います'를 선택합니다."
  },
  {
    id: "n5_b15",
    ko: "일본 라멘은 매우 맛있습니다.",
    chunks: ["日本の", "ラーメンは", "とても", "美味しいです。"],
    reading: "にほんの らーめんは とても おいしいです",
    tip: "수식어(日本の) + 주어(ラーメンは) + 정도 부사(とても) + 형용사(美味しいです) 순서입니다."
  }
];

// v2 N5 데이터를 키 이름으로 편하게 꺼내 쓰기 위한 묶음 객체(사전 구조)
const N5_CATALOG = {
  n5_grammar: {
    label: "N5 핵심 문법",
    items: N5_GRAMMAR_DATA
  },
  n5_vocab: {
    label: "N5 어휘·한자",
    items: N5_VOCAB_DATA
  },
  n5_builder: {
    label: "N5 어순 조립",
    items: N5_BUILDER_DATA
  }
};