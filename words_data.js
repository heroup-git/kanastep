/**
 * ============================================================
 * 카나스텝 (KanaStep) v4.0 입문 필수 기초 단어 100개 데이터
 * - 주제별 25개씩 총 4개 분류(100단어)로 구성
 * - word: 일본어 표기 (한자/가나)
 * - reading: 히라가나 읽기 (정확한 원어민 음성 재생 및 힌트용)
 * - romaji: 로마자 발음 표기
 * - ko: 한국어 발음 힌트
 * - meaning: 한국어 뜻
 * - example: 기초 실전 예문
 * - exampleKo: 예문 한국어 해석
 * ============================================================
 */

// 1. 인사·필수 표현 (25개)
const WORDS_GREETINGS = [
  { id: "w_001", word: "おはようございます", reading: "おはようございます", romaji: "ohayou gozaimasu", ko: "오하요- 고자이마스", meaning: "안녕하세요 (아침 인사)", example: "おはようございます、先生。", exampleKo: "안녕하세요, 선생님." },
  { id: "w_002", word: "こんにちは", reading: "こんにちは", romaji: "konnichiwa", ko: "콘니치와", meaning: "안녕하세요 (낮 인사)", example: "こんにちは、元気ですか。", exampleKo: "안녕하세요, 잘 지내세요?" },
  { id: "w_003", word: "こんばんは", reading: "こんばんは", romaji: "konbanwa", ko: "콘방와", meaning: "안녕하세요 (저녁 인사)", example: "こんばんは、いい天気ですね。", exampleKo: "안녕하세요, 날씨가 좋네요." },
  { id: "w_004", word: "おやすみなさい", reading: "おやすみなさい", romaji: "oyasuminasai", ko: "오야스미나사이", meaning: "안녕히 주무세요", example: "もう遅いので、おやすみなさい。", exampleKo: "벌써 늦었으니 안녕히 주무세요." },
  { id: "w_005", word: "ありがとうございます", reading: "ありがとうございます", romaji: "arigatou gozaimasu", ko: "아리가토- 고자이마스", meaning: "감사합니다", example: "いつもありがとうございます。", exampleKo: "항상 감사합니다." },
  { id: "w_006", word: "すみません", reading: "すみません", romaji: "sumimasen", ko: "스미마셍", meaning: "죄송합니다 / 저기요", example: "すみません、駅はどこですか。", exampleKo: "실례합니다, 역은 어디인가요?" },
  { id: "w_007", word: "ごめんなさい", reading: "ごめんなさい", romaji: "gomennasai", ko: "고멘나사이", meaning: "미안합니다", example: "遅れてごめんなさい。", exampleKo: "늦어서 미안해요." },
  { id: "w_008", word: "はい", reading: "はい", romaji: "hai", ko: "하이", meaning: "네 (긍정 대답)", example: "はい、分かりました。", exampleKo: "네, 알겠습니다." },
  { id: "w_009", word: "いいえ", reading: "いいえ", romaji: "iie", ko: "이-에", meaning: "아니요 (부정 대답)", example: "いいえ、大丈夫です。", exampleKo: "아니요, 괜찮습니다." },
  { id: "w_010", word: "お願いします", reading: "おねがいします", romaji: "onegaishimasu", ko: "오네가이시마스", meaning: "부탁합니다", example: "お水を一つお願いします。", exampleKo: "물 하나 부탁합니다." },
  { id: "w_011", word: "初めまして", reading: "はじめまして", romaji: "hajimemashite", ko: "하지메마시테", meaning: "처음 뵙겠습니다", example: "初めまして、キムです。", exampleKo: "처음 뵙겠습니다, 김입니다." },
  { id: "w_012", word: "よろしくお願いします", reading: "よろしくおねがいします", romaji: "yoroshiku onegaishimasu", ko: "요로시쿠 오네가이시마스", meaning: "잘 부탁드립니다", example: "これからよろしくお願いします。", exampleKo: "앞으로 잘 부탁드립니다." },
  { id: "w_013", word: "さようなら", reading: "さようなら", romaji: "sayounara", ko: "사요-나라", meaning: "안녕히 가세요 (작별 인사)", example: "先生、さようなら。", exampleKo: "선생님, 안녕히 계세요." },
  { id: "w_014", word: "またね", reading: "またね", romaji: "matane", ko: "마타네", meaning: "또 봐 (친구 사이 인사)", example: "じゃあ、またね。", exampleKo: "그럼 또 봐." },
  { id: "w_015", word: "行ってきます", reading: "いってきます", romaji: "ittekimasu", ko: "잇테키마스", meaning: "다녀오겠습니다", example: "学校に行ってきます。", exampleKo: "학교에 다녀오겠습니다." },
  { id: "w_016", word: "行ってらっしゃい", reading: "いってらっしゃい", romaji: "itterasshai", ko: "잇테랏샤이", meaning: "다녀오세요", example: "気をつけて行ってらっしゃい。", exampleKo: "조심해서 다녀오세요." },
  { id: "w_017", word: "ただいま", reading: "ただいま", romaji: "tadaima", ko: "타다이마", meaning: "다녀왔습니다", example: "ただいま、今帰りました。", exampleKo: "다녀왔습니다, 지금 돌아왔어요." },
  { id: "w_018", word: "お帰りなさい", reading: "おかえりなさい", romaji: "okaerinasai", ko: "오카에리나사이", meaning: "어서 오세요 (귀가 맞이)", example: "お帰りなさい、お疲れ様。", exampleKo: "어서 오세요, 수고했어요." },
  { id: "w_019", word: "いただきます", reading: "いただきます", romaji: "itadakimasu", ko: "이타다키마스", meaning: "잘 먹겠습니다", example: "美味しそうですね、いただきます。", exampleKo: "맛있겠네요, 잘 먹겠습니다." },
  { id: "w_020", word: "ごちそうさまでした", reading: "ごちそうさまでした", romaji: "gochisousama deshita", ko: "고치소-사마데시타", meaning: "잘 먹었습니다", example: "本当に美味しかったです、ごちそうさまでした。", exampleKo: "정말 맛있었습니다, 잘 먹었습니다." },
  { id: "w_021", word: "おめでとうございます", reading: "おめでとうございます", romaji: "omedetou gozaimasu", ko: "오메데토- 고자이마스", meaning: "축하합니다", example: "お誕生日おめでとうございます。", exampleKo: "생일 축하합니다." },
  { id: "w_022", word: "大丈夫です", reading: "だいじょうぶです", romaji: "daijoubu desu", ko: "다이죠-부데스", meaning: "괜찮습니다", example: "心配しないで、大丈夫です。", exampleKo: "걱정하지 마세요, 괜찮습니다." },
  { id: "w_023", word: "失礼します", reading: "しつれいします", romaji: "shitsurei shimasu", ko: "시츠레이시마스", meaning: "실례합니다", example: "お先に失礼します。", exampleKo: "먼저 실례하겠습니다." },
  { id: "w_024", word: "もしもし", reading: "もしもし", romaji: "moshimoshi", ko: "모시모시", meaning: "여보세요 (전화 인사)", example: "もしもし、今どこですか。", exampleKo: "여보세요, 지금 어디세요?" },
  { id: "w_025", word: "お疲れ様です", reading: "おつかれさまです", romaji: "otsukaresama desu", ko: "오츠카레사마데스", meaning: "수고하셨습니다", example: "今日も一日お疲れ様です。", exampleKo: "오늘 하루도 수고하셨습니다." }
];

// 2. 숫자·시간·요일 (25개)
const WORDS_NUMBERS = [
  { id: "w_026", word: "一", reading: "いち", romaji: "ichi", ko: "이치", meaning: "1 (일)", example: "りんごを一つ買います。", exampleKo: "사과를 하나 삽니다." },
  { id: "w_027", word: "二", reading: "に", romaji: "ni", ko: "니", meaning: "2 (이)", example: "二人で映画を見ます。", exampleKo: "둘이서 영화를 봅니다." },
  { id: "w_028", word: "三", reading: "さん", romaji: "san", ko: "산", meaning: "3 (삼)", example: "三時に会いましょう。", exampleKo: "3시에 만납시다." },
  { id: "w_029", word: "四", reading: "よん", romaji: "yon", ko: "욘", meaning: "4 (사)", example: "四月は春です。", exampleKo: "4월은 봄입니다." },
  { id: "w_030", word: "五", reading: "ご", romaji: "go", ko: "고", meaning: "5 (오)", example: "五分だけ待ってください。", exampleKo: "5분만 기다려 주세요." },
  { id: "w_031", word: "六", reading: "ろく", romaji: "roku", ko: "로쿠", meaning: "6 (육)", example: "朝六時に起きます。", exampleKo: "아침 6시에 일어납니다." },
  { id: "w_032", word: "七", reading: "なな", romaji: "nana", ko: "나나", meaning: "7 (칠)", example: "七日間旅行します。", exampleKo: "7일간 여행합니다." },
  { id: "w_033", word: "八", reading: "はち", romaji: "hachi", ko: "하치", meaning: "8 (팔)", example: "八時に家を出ます。", exampleKo: "8시에 집을 나섭니다." },
  { id: "w_034", word: "九", reading: "きゅう", romaji: "kyuu", ko: "큐-", meaning: "9 (구)", example: "九時から仕事です。", exampleKo: "9시부터 일입니다." },
  { id: "w_035", word: "十", reading: "じゅう", romaji: "juu", ko: "쥬-", meaning: "10 (십)", example: "十ページを読んでください。", exampleKo: "10페이지를 읽어 주세요." },
  { id: "w_036", word: "百", reading: "ひゃく", romaji: "hyaku", ko: "햐쿠", meaning: "100 (백)", example: "このペンは百円です。", exampleKo: "이 펜은 100엔입니다." },
  { id: "w_037", word: "千", reading: "せん", romaji: "sen", ko: "센", meaning: "1,000 (천)", example: "ランチは千円でした。", exampleKo: "점심은 1,000엔이었습니다." },
  { id: "w_038", word: "万", reading: "まん", romaji: "man", ko: "만", meaning: "10,000 (만)", example: "一万円札があります。", exampleKo: "1만 엔짜리 지폐가 있습니다." },
  { id: "w_039", word: "今日", reading: "きょう", romaji: "kyou", ko: "쿄-", meaning: "오늘", example: "今日はとても暑いです。", exampleKo: "오늘은 매우 덥습니다." },
  { id: "w_040", word: "明日", reading: "あした", romaji: "ashita", ko: "아시타", meaning: "내일", example: "明日また来ます。", exampleKo: "내일 다시 오겠습니다." },
  { id: "w_041", word: "昨日", reading: "きのう", romaji: "kinou", ko: "키노-", meaning: "어제", example: "昨日は雨でした。", exampleKo: "어제는 비가 왔습니다." },
  { id: "w_042", word: "今", reading: "いま", romaji: "ima", ko: "이마", meaning: "지금", example: "今、何時ですか。", exampleKo: "지금 몇 시인가요?" },
  { id: "w_043", word: "朝", reading: "あさ", romaji: "asa", ko: "아사", meaning: "아침", example: "毎朝コーヒーを飲みます。", exampleKo: "매일 아침 커피를 마십니다." },
  { id: "w_044", word: "昼", reading: "ひる", romaji: "hiru", ko: "히루", meaning: "낮 / 점심", example: "昼ご飯を食べましょう。", exampleKo: "점심밥을 먹읍시다." },
  { id: "w_045", word: "夜", reading: "よる", romaji: "yoru", ko: "요루", meaning: "밤", example: "夜は静かです。", exampleKo: "밤은 조용합니다." },
  { id: "w_046", word: "毎日", reading: "まいにち", romaji: "mainichi", ko: "마이니치", meaning: "매일", example: "毎日日本語を勉強します。", exampleKo: "매일 일본어를 공부합니다." },
  { id: "w_047", word: "月曜日", reading: "げつようび", romaji: "getsuyoubi", ko: "게츠요-비", meaning: "월요일", example: "明日は月曜日です。", exampleKo: "내일은 월요일입니다." },
  { id: "w_048", word: "水曜日", reading: "すいようび", romaji: "suiyoubi", ko: "스이요-비", meaning: "수요일", example: "水曜日は休みです。", exampleKo: "수요일은 휴일입니다." },
  { id: "w_049", word: "金曜日", reading: "きんようび", romaji: "kinyoubi", ko: "킨요-비", meaning: "금요일", example: "金曜日の夜が好きです。", exampleKo: "금요일 밤을 좋아합니다." },
  { id: "w_050", word: "日曜日", reading: "にちようび", romaji: "nichiyoubi", ko: "니치요-비", meaning: "일요일", example: "日曜日に公園へ行きます。", exampleKo: "일요일에 공원에 갑니다." }
];

// 3. 음식·장소·사물 (25개)
const WORDS_DAILY_NOUNS = [
  { id: "w_051", word: "水", reading: "みず", romaji: "mizu", ko: "미즈", meaning: "물", example: "冷たい水をください。", exampleKo: "차가운 물을 주세요." },
  { id: "w_052", word: "お茶", reading: "おちゃ", romaji: "ocha", ko: "오차", meaning: "차 (녹차)", example: "熱いお茶を飲みます。", exampleKo: "뜨거운 차를 마십니다." },
  { id: "w_053", word: "ご飯", reading: "ごはん", romaji: "gohan", ko: "고항", meaning: "밥 / 식사", example: "朝ご飯を食べましたか。", exampleKo: "아침밥을 먹었나요?" },
  { id: "w_054", word: "パン", reading: "ぱん", romaji: "pan", ko: "팡", meaning: "빵", example: "パンと牛乳を買います。", exampleKo: "빵과 우유를 삽니다." },
  { id: "w_055", word: "肉", reading: "にく", romaji: "niku", ko: "니쿠", meaning: "고기", example: "私は肉が好きです。", exampleKo: "저는 고기를 좋아합니다." },
  { id: "w_056", word: "魚", reading: "さかな", romaji: "sakana", ko: "사카나", meaning: "생선 / 물고기", example: "新鮮な魚を食べます。", exampleKo: "신선한 생선을 먹습니다." },
  { id: "w_057", word: "野菜", reading: "やさい", romaji: "yasai", ko: "야사이", meaning: "채소", example: "野菜もたくさん食べてください。", exampleKo: "채소도 많이 드세요." },
  { id: "w_058", word: "果物", reading: "くだもの", romaji: "kudamono", ko: "쿠다모노", meaning: "과일", example: "どんな果物が好きですか。", exampleKo: "어떤 과일을 좋아하세요?" },
  { id: "w_059", word: "コーヒー", reading: "こーひー", romaji: "koohii", ko: "코-히-", meaning: "커피", example: "カフェでコーヒーを飲みます。", exampleKo: "카페에서 커피를 마십니다." },
  { id: "w_060", word: "家", reading: "いえ", romaji: "ie", ko: "이에", meaning: "집", example: "私の家は駅の近くです。", exampleKo: "제 집은 역 근처입니다." },
  { id: "w_061", word: "学校", reading: "がっこう", romaji: "gakkou", ko: "각코-", meaning: "학교", example: "歩いて学校へ行きます。", exampleKo: "걸어서 학교에 갑니다." },
  { id: "w_062", word: "会社", reading: "かいしゃ", romaji: "kaisha", ko: "카이샤", meaning: "회사", example: "父は会社で働いています。", exampleKo: "아버지는 회사에서 일하고 계십니다." },
  { id: "w_063", word: "駅", reading: "えき", romaji: "eki", ko: "에키", meaning: "역 (지하철·기차역)", example: "駅の前で待ちます。", exampleKo: "역 앞에서 기다립니다." },
  { id: "w_064", word: "病院", reading: "びょういん", romaji: "byouin", ko: "뵤-잉", meaning: "병원", example: "風邪を引いて病院へ行きました。", exampleKo: "감기에 걸려 병원에 갔습니다." },
  { id: "w_065", word: "銀行", reading: "ぎんこう", romaji: "ginkou", ko: "긴코-", meaning: "은행", example: "銀行でお金を下ろします。", exampleKo: "은행에서 돈을 인출합니다." },
  { id: "w_066", word: "店", reading: "みせ", romaji: "mise", ko: "미세", meaning: "가게", example: "この店は安くて美味しいです。", exampleKo: "이 가게는 싸고 맛있습니다." },
  { id: "w_067", word: "トイレ", reading: "といれ", romaji: "toire", ko: "토이레", meaning: "화장실", example: "すみません、トイレはどこですか。", exampleKo: "실례합니다, 화장실은 어디인가요?" },
  { id: "w_068", word: "部屋", reading: "へや", romaji: "heya", ko: "헤야", meaning: "방", example: "部屋をきれいに掃除します。", exampleKo: "방을 깨끗하게 청소합니다." },
  { id: "w_069", word: "本", reading: "ほん", romaji: "hon", ko: "홍", meaning: "책", example: "図書館で本を借ります。", exampleKo: "도서관에서 책을 빌립니다." },
  { id: "w_070", word: "電話", reading: "でんわ", romaji: "denwa", ko: "덴와", meaning: "전화", example: "後で電話をかけます。", exampleKo: "나중에 전화를 걸겠습니다." },
  { id: "w_071", word: "車", reading: "くるま", romaji: "kuruma", ko: "쿠루마", meaning: "자동차", example: "車で旅行に行きます。", exampleKo: "자동차로 여행을 갑니다." },
  { id: "w_072", word: "電車", reading: "でんしゃ", romaji: "densha", ko: "덴샤", meaning: "전철", example: "毎日電車に乗ります。", exampleKo: "매일 전철을 탑니다." },
  { id: "w_073", word: "お金", reading: "おかね", romaji: "okane", ko: "오카네", meaning: "돈", example: "お金が足りません。", exampleKo: "돈이 부족합니다." },
  { id: "w_074", word: "傘", reading: "かさ", romaji: "kasa", ko: "카사", meaning: "우산", example: "雨が降るので傘を持ちます。", exampleKo: "비가 오니까 우산을 챙깁니다." },
  { id: "w_075", word: "鞄", reading: "かばん", romaji: "kaban", ko: "카방", meaning: "가방", example: "鞄の中に財布があります。", exampleKo: "가방 안에 지갑이 있습니다." }
];

// 4. 사람·자연·기초 형용사 (25개)
const WORDS_PEOPLE_NATURE = [
  { id: "w_076", word: "私", reading: "わたし", romaji: "watashi", ko: "와타시", meaning: "나 / 저", example: "私は韓国人です。", exampleKo: "저는 한국인입니다." },
  { id: "w_077", word: "あなた", reading: "あなた", romaji: "anata", ko: "아나타", meaning: "당신", example: "あなたのお名前は何ですか。", exampleKo: "당신의 성함은 무엇입니까?" },
  { id: "w_078", word: "友達", reading: "ともだち", romaji: "tomodachi", ko: "토모다치", meaning: "친구", example: "友達と買い物に行きます。", exampleKo: "친구와 쇼핑하러 갑니다." },
  { id: "w_079", word: "家族", reading: "かぞく", romaji: "kazoku", ko: "카조쿠", meaning: "가족", example: "家族は全部で四人です。", exampleKo: "가족은 모두 4명입니다." },
  { id: "w_080", word: "先生", reading: "せんせい", romaji: "sensei", ko: "센세-", meaning: "선생님", example: "田中先生はとても優しいです。", exampleKo: "다나카 선생님은 매우 상냥합니다." },
  { id: "w_081", word: "学生", reading: "がくせい", romaji: "gakusei", ko: "각세-", meaning: "학생", example: "私は大学生です。", exampleKo: "저는 대학생입니다." },
  { id: "w_082", word: "人", reading: "ひと", romaji: "hito", ko: "히토", meaning: "사람", example: "あの人は誰ですか。", exampleKo: "저 사람은 누구인가요?" },
  { id: "w_083", word: "名前", reading: "なまえ", romaji: "namae", ko: "나마에", meaning: "이름", example: "ここに名前を書いてください。", exampleKo: "여기에 이름을 써 주세요." },
  { id: "w_084", word: "天気", reading: "てんき", romaji: "tenki", ko: "텡키", meaning: "날씨", example: "今日はいい天気ですね。", exampleKo: "오늘은 좋은 날씨네요." },
  { id: "w_085", word: "雨", reading: "あめ", romaji: "ame", ko: "아메", meaning: "비", example: "朝から雨が降っています。", exampleKo: "아침부터 비가 내리고 있습니다." },
  { id: "w_086", word: "雪", reading: "ゆき", romaji: "yuki", ko: "유키", meaning: "눈", example: "冬に雪がたくさん降ります。", exampleKo: "겨울에 눈이 많이 내립니다." },
  { id: "w_087", word: "山", reading: "やま", romaji: "yama", ko: "야마", meaning: "산", example: "週末に山へ登ります。", exampleKo: "주말에 산에 오릅니다." },
  { id: "w_088", word: "海", reading: "うみ", romaji: "umi", ko: "우미", meaning: "바다", example: "夏は海で泳ぎたいです。", exampleKo: "여름에는 바다에서 수영하고 싶습니다." },
  { id: "w_089", word: "花", reading: "はな", romaji: "hana", ko: "하나", meaning: "꽃", example: "公園にきれいな花が咲いています。", exampleKo: "공원에 예쁜 꽃이 피어 있습니다." },
  { id: "w_090", word: "犬", reading: "いぬ", romaji: "inu", ko: "이누", meaning: "개 / 강아지", example: "私は犬を飼っています。", exampleKo: "저는 강아지를 키우고 있습니다." },
  { id: "w_091", word: "猫", reading: "ねこ", romaji: "neko", ko: "네코", meaning: "고양이", example: "猫がソファで寝ています。", exampleKo: "고양이가 소파에서 자고 있습니다." },
  { id: "w_092", word: "大きい", reading: "おおきい", romaji: "ookii", ko: "오-키-", meaning: "크다", example: "このりんごは大きいです。", exampleKo: "이 사과는 큽니다." },
  { id: "w_093", word: "小さい", reading: "ちいさい", romaji: "chiisai", ko: "치-사이", meaning: "작다", example: "小さい犬が可愛いです。", exampleKo: "작은 강아지가 귀엽습니다." },
  { id: "w_094", word: "新しい", reading: "あたらしい", romaji: "atarashii", ko: "아타라시-", meaning: "새롭다", example: "新しい靴を買いました。", exampleKo: "새 신발을 샀습니다." },
  { id: "w_095", word: "古い", reading: "ふるい", romaji: "furui", ko: "후루이", meaning: "오래되다 / 낡다", example: "これは古い写真です。", exampleKo: "이것은 오래된 사진입니다." },
  { id: "w_096", word: "高い", reading: "たかい", romaji: "takai", ko: "타카이", meaning: "비싸다 / 높다", example: "この時計はとても高いです。", exampleKo: "이 시계는 매우 비쌉니다." },
  { id: "w_097", word: "安い", reading: "やすい", romaji: "yasui", ko: "야스이", meaning: "싸다 (저렴하다)", example: "スーパーは野菜が安いです。", exampleKo: "슈퍼는 채소가 쌉니다." },
  { id: "w_098", word: "美味しい", reading: "おいしい", romaji: "oishii", ko: "오이시-", meaning: "맛있다", example: "日本のラーメンは美味しいです。", exampleKo: "일본 라멘은 맛있습니다." },
  { id: "w_099", word: "楽しい", reading: "たのしい", romaji: "tanoshii", ko: "타노시-", meaning: "즐겁다", example: "日本語の勉強は楽しいです。", exampleKo: "일본어 공부는 즐겁습니다." },
  { id: "w_100", word: "難しい", reading: "むずかしい", romaji: "muzukashii", ko: "무즈카시-", meaning: "어렵다", example: "漢字は少し難しいです。", exampleKo: "한자는 조금 어렵습니다." }
];

// 주제별로 데이터를 쉽게 꺼내 쓰기 위한 묶음 객체
const WORDS_CATALOG = {
  greetings: {
    label: "인사·표현",
    items: WORDS_GREETINGS
  },
  numbers: {
    label: "숫자·시간",
    items: WORDS_NUMBERS
  },
  daily_nouns: {
    label: "음식·사물",
    items: WORDS_DAILY_NOUNS
  },
  people_nature: {
    label: "사람·형용사",
    items: WORDS_PEOPLE_NATURE
  }
};