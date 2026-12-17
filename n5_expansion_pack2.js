/**
 * ============================================================
 * 카나스텝 (KanaStep) v2.2 - JLPT N5 확장팩 데이터 (Pack 2)
 * - N5 핵심 문법 15개 추가 (n5_g16 ~ n5_g30 -> 총 30개)
 * - N5 빈출 어휘 50개 추가 (n5_v101 ~ n5_v150 -> 총 150개)
 * - 파일 맨 아래 코드가 기존 목록(배열)에 새 데이터를 자동으로 이어 붙여 줍니다.
 * ============================================================
 */

// ============================================================
// [파트 1] JLPT N5 핵심 문법 추가 15종 (n5_g16 ~ n5_g30)
// ============================================================
const N5_GRAMMAR_EXTRA_2 = [
  {
    id: "n5_g16",
    pattern: "〜ています",
    meaning: "~하고 있습니다 (진행 / 상태)",
    tip: "동사 'て형' 뒤에 'います'를 붙여 지금 진행 중인 동작이나 계속되는 상태(살고 있다, 알고 있다 등)를 표현합니다.",
    example: "今、姉は電話で話しています。",
    exampleReading: "いま あねは でんわで はなしています",
    exampleKo: "지금 언니는 전화로 이야기하고 있습니다.",
    quizPrompt: "今、姉は電話で話し（ ）。 [지금 언니는 전화로 이야기하고 있습니다.]",
    quizAnswer: "ています",
    quizDistractors: ["ました", "たいです", "てください"]
  },
  {
    id: "n5_g17",
    pattern: "〜てもいいです",
    meaning: "~해도 됩니다 (허가·질문)",
    tip: "동사 'て형' + 'もいいですか' 형태로 상대방에게 정중하게 허락을 구할 때 N5 청해·문법에서 자주 출제됩니다.",
    example: "ここに座ってもいいですか。",
    exampleReading: "ここに すわっても いいですか",
    exampleKo: "여기에 앉아도 될까요?",
    quizPrompt: "ここに座っ（ ）ですか。 [여기에 앉아도 될까요?]",
    quizAnswer: "てもいい",
    quizDistractors: ["てはいけません", "ないでください", "ています"]
  },
  {
    id: "n5_g18",
    pattern: "〜てはいけません",
    meaning: "~해서는 안 됩니다 (금지)",
    tip: "동사 'て형' 뒤에 'はいけません'을 붙여 규칙이나 금지를 나타냅니다. '〜てもいいです(허가)'와 짝으로 외우세요.",
    example: "図書館で大きく話してはいけません。",
    exampleReading: "としょかんで おおきく はなしては いけません",
    exampleKo: "도서관에서 크게 이야기해서는 안 됩니다.",
    quizPrompt: "図書館で大きく話し（ ）。 [도서관에서 크게 이야기해서는 안 됩니다.]",
    quizAnswer: "てはいけません",
    quizDistractors: ["てもいいです", "てください", "ています"]
  },
  {
    id: "n5_g19",
    pattern: "〜ないでください",
    meaning: "~하지 말아 주세요 (부정 요청)",
    tip: "동사 'ない형(부정형)' 뒤에 'でください'를 붙입니다. (예: 撮る → 撮らないでください)",
    example: "ここで写真を撮らないでください。",
    exampleReading: "ここで しゃしんを とらないで ください",
    exampleKo: "여기서 사진을 찍지 말아 주세요.",
    quizPrompt: "ここで写真を（ ）。 [여기서 사진을 찍지 말아 주세요.]",
    quizAnswer: "撮らないでください",
    quizDistractors: ["撮ってください", "撮っています", "撮りました"]
  },
  {
    id: "n5_g20",
    pattern: "동사 사전형 + ことができます",
    meaning: "~할 수 있습니다 (능력·가능)",
    tip: "동사 기본형(사전형) 뒤에 'ことができます'를 붙이면 '~할 수 있다'라는 가능 표현이 됩니다.",
    example: "私は漢字を少し読むことができます。",
    exampleReading: "わたしは かんじを すこし よむ ことが できます",
    exampleKo: "저는 한자를 조금 읽을 수 있습니다.",
    quizPrompt: "私は漢字を少し読む（ ）。 [저는 한자를 조금 읽을 수 있습니다.]",
    quizAnswer: "ことができます",
    quizDistractors: ["てもいいです", "前に", "たりします"]
  },
  {
    id: "n5_g21",
    pattern: "동사 사전형 + のが好きです",
    meaning: "~하는 것을 좋아합니다 (동사 명사화)",
    tip: "동사 뒤에 'の'를 붙이면 '~하는 것'이라는 명사처럼 바뀌어 好きです(좋아함), 上手です(잘함) 앞에 올 수 있습니다.",
    example: "私は音楽を聞くのが好きです。",
    exampleReading: "わたしは おんがくを きくのが すきです",
    exampleKo: "저는 음악을 듣는 것을 좋아합니다.",
    quizPrompt: "私は音楽を聞く（ ）好きです。 [저는 음악을 듣는 것을 좋아합니다.]",
    quizAnswer: "のが",
    quizDistractors: ["を", "に", "で"]
  },
  {
    id: "n5_g22",
    pattern: "〜たり 〜たりします",
    meaning: "~하거나 ~하거나 합니다 (동작 나열)",
    tip: "동사 과거형(た/だ) 뒤에 'り'를 붙입니다. 読む처럼 'んだ'로 끝나는 동사는 'だり(読んだり)'로 탁점이 붙는 점에 주의하세요.",
    example: "日曜日は本を読んだり映画を見たりします。",
    exampleReading: "にちようびは ほんを よんだり えいがを みたりします",
    exampleKo: "일요일에는 책을 읽거나 영화를 보거나 합니다.",
    quizPrompt: "日曜日は本を読ん（ ）映画を見たりします。 [일요일에는 책을 읽거나 영화를 보거나 합니다.]",
    quizAnswer: "だり",
    quizDistractors: ["たり", "て", "から"]
  },
  {
    id: "n5_g23",
    pattern: "동사 사전형 / 명사+の + 前に",
    meaning: "~하기 전에 (시간 순서)",
    tip: "동사가 올 때는 반드시 '사전형(기본형) + 前に'를 씁니다. (예: 寝る前に 자기 전에 / 食事の前に 식사 전에)",
    example: "寝る前に、歯を磨きます。",
    exampleReading: "ねる まえに はを みがきます",
    exampleKo: "자기 전에 이를 닦습니다.",
    quizPrompt: "寝る（ ）、歯を磨きます。 [자기 전에 이를 닦습니다.]",
    quizAnswer: "前に",
    quizDistractors: ["後で", "から", "より"]
  },
  {
    id: "n5_g24",
    pattern: "동사 た형 + 後で",
    meaning: "~한 후에 (시간 순서)",
    tip: "'前に'는 사전형을 쓰지만, '後で(후에)' 앞에는 반드시 과거형인 'た형'을 쓰는 것이 N5 단골 시험 포인트입니다.",
    example: "仕事が終わった後で、飲みに行きましょう。",
    exampleReading: "しごとが おわった あとで のみに いきましょう",
    exampleKo: "일이 끝난 후에 마시러 갑시다.",
    quizPrompt: "仕事が終わっ（ ）、飲みに行きましょう。 [일이 끝난 후에 마시러 갑시다.]",
    quizAnswer: "た後で",
    quizDistractors: ["る前に", "てはいけません", "ないでください"]
  },
  {
    id: "n5_g25",
    pattern: "〜から (원인·이유)",
    meaning: "~이기 때문에 / ~니까",
    tip: "앞 문장이 뒤 문장의 이유가 될 때 붙입니다. '시간/장소 + から(~부터)'와 문맥으로 구분하세요.",
    example: "今日は雨ですから、傘を持って行きます。",
    exampleReading: "きょうは あめですから かさを もって いきます",
    exampleKo: "오늘은 비가 오기 때문에 우산을 가지고 갑니다.",
    quizPrompt: "今日は雨です（ ）、傘を持って行きます。 [오늘은 비가 오기 때문에 우산을 가지고 갑니다.]",
    quizAnswer: "から",
    quizDistractors: ["まで", "より", "が"]
  },
  {
    id: "n5_g26",
    pattern: "〜が / 〜けど",
    meaning: "~하지만 / ~인데 (역접·연결)",
    tip: "앞뒤 문장이 반대 내용일 때 이어 줍니다. 격식 있는 문장에서는 '〜が', 일상 회화에서는 '〜けど'를 많이 씁니다.",
    example: "日本語は難しいですが、面白いです。",
    exampleReading: "にほんごは むずかしいですが おもしろいです",
    exampleKo: "일본어는 어렵지만 재미있습니다.",
    quizPrompt: "日本語は難しいです（ ）、面白いです。 [일본어는 어렵지만 재미있습니다.]",
    quizAnswer: "が",
    quizDistractors: ["から", "より", "まで"]
  },
  {
    id: "n5_g27",
    pattern: "Aより Bのほうが 〜",
    meaning: "A보다 B 쪽이 더 ~합니다 (비교)",
    tip: "비교 대상 뒤에 'より(~보다)'를 붙이고, 더 정도가 큰 쪽 뒤에 'のほうが(~쪽이)'를 붙입니다.",
    example: "バスより電車のほうが速いです。",
    exampleReading: "ばすより でんしゃの ほうが はやいです",
    exampleKo: "버스보다 전철 쪽이 빠릅니다.",
    quizPrompt: "バス（ ）電車のほうが速いです。 [버스보다 전철 쪽이 빠릅니다.]",
    quizAnswer: "より",
    quizDistractors: ["から", "まで", "の中で"]
  },
  {
    id: "n5_g28",
    pattern: "〜の中で 一番 〜",
    meaning: "~중에서 가장 ~합니다 (최상급)",
    tip: "범위 뒤에 'の中で(~중에서)'를 쓰고, 최고를 뜻하는 '一番(いちばん, 가장)'을 함께 사용합니다.",
    example: "季節の中で夏が一番好きです。",
    exampleReading: "きせつの なかで なつが いちばん すきです",
    exampleKo: "계절 중에서 여름을 가장 좋아합니다.",
    quizPrompt: "季節の中で夏が（ ）好きです。 [계절 중에서 여름을 가장 좋아합니다.]",
    quizAnswer: "一番",
    quizDistractors: ["より", "あまり", "まだ"]
  },
  {
    id: "n5_g29",
    pattern: "명사·な형용사 + になります",
    meaning: "~이/가 됩니다 (상태 변화)",
    tip: "명사나 な형용사 뒤에 'になります'를 붙여 변화 결과를 나타냅니다. (참고: い형용사는 い를 く로 바꿔 '寒くなります')",
    example: "もうすぐ春になります。",
    exampleReading: "もうすぐ はるに なります",
    exampleKo: "곧 봄이 됩니다.",
    quizPrompt: "もうすぐ春（ ）なります。 [곧 봄이 됩니다.]",
    quizAnswer: "に",
    quizDistractors: ["を", "で", "へ"]
  },
  {
    id: "n5_g30",
    pattern: "〜ませんか / 〜ましょう",
    meaning: "~하지 않겠습니까? / ~합시다 (권유)",
    tip: "'〜ませんか'는 상대의 의향을 정중히 묻는 권유이고, '〜ましょう'는 함께 하자고 적극적으로 제안할 때 씁니다.",
    example: "一緒に昼ご飯を食べませんか。",
    exampleReading: "いっしょに ひるごはんを たべませんか",
    exampleKo: "함께 점심밥을 먹지 않겠습니까?",
    quizPrompt: "一緒に昼ご飯を食べ（ ）か。 [함께 점심밥을 먹지 않겠습니까?]",
    quizAnswer: "ません",
    quizDistractors: ["ました", "ませんでした", "たいです"]
  }
];

// ============================================================
// [파트 2] JLPT N5 빈출 어휘 추가 50개 (n5_v101 ~ n5_v150)
// - 기존 100개와 중복 없는 방향·위치 한자, 필수 동사, 형용사·부사
// ============================================================
const N5_VOCAB_EXTRA_2 = [
  // [명사 20개] 위치·방향·장소·생활 필수 한자 (n5_v101 ~ n5_v120)
  { id: "n5_v101", word: "上", reading: "うえ", romaji: "ue", ko: "우에", pos: "명사", meaning: "위", example: "机の上に本があります。", exampleKo: "책상 위에 책이 있습니다." },
  { id: "n5_v102", word: "下", reading: "した", romaji: "shita", ko: "시타", pos: "명사", meaning: "아래 / 밑", example: "椅子の下に猫がいます。", exampleKo: "의자 아래에 고양이가 있습니다." },
  { id: "n5_v103", word: "前", reading: "まえ", romaji: "mae", ko: "마에", pos: "명사", meaning: "앞 / 전", example: "駅の前で会いましょう。", exampleKo: "역 앞에서 만납시다." },
  { id: "n5_v104", word: "後ろ", reading: "うしろ", romaji: "ushiro", ko: "우시로", pos: "명사", meaning: "뒤", example: "銀行の後ろに公園があります。", exampleKo: "은행 뒤에 공원이 있습니다." },
  { id: "n5_v105", word: "右", reading: "みぎ", romaji: "migi", ko: "미기", pos: "명사", meaning: "오른쪽", example: "次の角を右に曲がってください。", exampleKo: "다음 모퉁이에서 오른쪽으로 도세요." },
  { id: "n5_v106", word: "左", reading: "ひだり", romaji: "hidari", ko: "히다리", pos: "명사", meaning: "왼쪽", example: "左に郵便局が見えます。", exampleKo: "왼쪽에 우체국이 보입니다." },
  { id: "n5_v107", word: "中", reading: "なか", romaji: "naka", ko: "나카", pos: "명사", meaning: "안 / 속 / 가운데", example: "箱の中に何がありますか。", exampleKo: "상자 안에 무엇이 있습니까?" },
  { id: "n5_v108", word: "外", reading: "そと", romaji: "soto", ko: "소토", pos: "명사", meaning: "밖 / 바깥", example: "外は今、雨が降っています。", exampleKo: "밖은 지금 비가 내리고 있습니다." },
  { id: "n5_v109", word: "隣", reading: "となり", romaji: "tonari", ko: "토나리", pos: "명사", meaning: "옆 / 이웃", example: "病院の隣に薬局があります。", exampleKo: "병원 옆에 약국이 있습니다." },
  { id: "n5_v110", word: "近く", reading: "ちかく", romaji: "chikaku", ko: "치카쿠", pos: "명사", meaning: "근처 / 가까운 곳", example: "家の近くにスーパーがあります。", exampleKo: "집 근처에 슈퍼가 있습니다." },
  { id: "n5_v111", word: "入口", reading: "いりぐち", romaji: "iriguchi", ko: "이리구치", pos: "명사", meaning: "입구", example: "入口で切符を見せてください。", exampleKo: "입구에서 표를 보여 주세요." },
  { id: "n5_v112", word: "出口", reading: "でぐち", romaji: "deguchi", ko: "데구치", pos: "명사", meaning: "출구", example: "駅の東の出口で待ちます。", exampleKo: "역 동쪽 출구에서 기다립니다." },
  { id: "n5_v113", word: "交差点", reading: "こうさてん", romaji: "kousaten", ko: "코-사텡", pos: "명사", meaning: "교차로 / 사거리", example: "あの交差点を真っ直ぐ行きます。", exampleKo: "저 교차로를 똑바로 갑니다." },
  { id: "n5_v114", word: "建物", reading: "たてもの", romaji: "tatemono", ko: "타테모노", pos: "명사", meaning: "건물", example: "あの高い建物は何ですか。", exampleKo: "저 높은 건물은 무엇입니까?" },
  { id: "n5_v115", word: "階段", reading: "かいだん", romaji: "kaidan", ko: "카이당", pos: "명사", meaning: "계단", example: "階段を上って二階へ行きます。", exampleKo: "계단을 올라가 2층으로 갑니다." },
  { id: "n5_v116", word: "机", reading: "つくえ", romaji: "tsukue", ko: "츠쿠에", pos: "명사", meaning: "책상", example: "机の上をきれいにします。", exampleKo: "책상 위를 깨끗하게 합니다." },
  { id: "n5_v117", word: "椅子", reading: "いす", romaji: "isu", ko: "이스", pos: "명사", meaning: "의자", example: "どうぞこの椅子に座ってください。", exampleKo: "부디 이 의자에 앉아 주세요." },
  { id: "n5_v118", word: "窓", reading: "まど", romaji: "mado", ko: "마도", pos: "명사", meaning: "창문", example: "暑いので窓を開けましょう。", exampleKo: "더우니까 창문을 엽시다." },
  { id: "n5_v119", word: "鉛筆", reading: "えんぴつ", romaji: "enpitsu", ko: "엠피츠", pos: "명사", meaning: "연필", example: "鉛筆で名前を書いてください。", exampleKo: "연필로 이름을 써 주세요." },
  { id: "n5_v120", word: "質問", reading: "しつもん", romaji: "shitsumon", ko: "시츠몽", pos: "명사", meaning: "질문", example: "何か質問はありますか。", exampleKo: "무슨 질문이 있으신가요?" },

  // [동사 15개] JLPT N5 핵심 일상 동사 (n5_v121 ~ n5_v135)
  { id: "n5_v121", word: "走る", reading: "はしる", romaji: "hashiru", ko: "하시루", pos: "동사", meaning: "달리다 / 뛰다", example: "毎朝公園を走っています。", exampleKo: "매일 아침 공원을 달리고 있습니다." },
  { id: "n5_v122", word: "立つ", reading: "たつ", romaji: "tatsu", ko: "타츠", pos: "동사", meaning: "서다 / 일어서다", example: "電車の中で立っています。", exampleKo: "전철 안에서 서 있습니다." },
  { id: "n5_v123", word: "座る", reading: "すわる", romaji: "suwaru", ko: "스와루", pos: "동사", meaning: "앉다", example: "空いている席に座ります。", exampleKo: "비어 있는 자리에 앉습니다." },
  { id: "n5_v124", word: "入る", reading: "はいる", romaji: "hairu", ko: "하이루", pos: "동사", meaning: "들어가다", example: "部屋に入ってください。", exampleKo: "방에 들어가세요." },
  { id: "n5_v125", word: "出る", reading: "でる", romaji: "deru", ko: "데루", pos: "동사", meaning: "나가다 / 출발하다", example: "朝八時に家を出ます。", exampleKo: "아침 8시에 집을 나섭니다." },
  { id: "n5_v126", word: "洗う", reading: "あらう", romaji: "arau", ko: "아라우", pos: "동사", meaning: "씻다", example: "食べる前に手を洗います。", exampleKo: "먹기 전에 손을 씻습니다." },
  { id: "n5_v127", word: "切る", reading: "きる", romaji: "kiru", ko: "키루", pos: "동사", meaning: "자르다 / 썰다", example: "はさみで紙を切ります。", exampleKo: "가위로 종이를 자릅니다." },
  { id: "n5_v128", word: "置く", reading: "おく", romaji: "oku", ko: "오쿠", pos: "동사", meaning: "놓다 / 두다", example: "荷物をここに置いてください。", exampleKo: "짐을 여기에 놓아 주세요." },
  { id: "n5_v129", word: "持つ", reading: "もつ", romaji: "motsu", ko: "모츠", pos: "동사", meaning: "들다 / 가지다", example: "重い荷物を持ちましょうか。", exampleKo: "무거운 짐을 들어드릴까요?" },
  { id: "n5_v130", word: "呼ぶ", reading: "よぶ", romaji: "yobu", ko: "요부", pos: "동사", meaning: "부르다", example: "タクシーを呼びましょう。", exampleKo: "택시를 부릅시다." },
  { id: "n5_v131", word: "忘れる", reading: "わすれる", romaji: "wasureru", ko: "와스레루", pos: "동사", meaning: "잊다 / 깜빡하다", example: "電車に傘を忘れました。", exampleKo: "전철에 우산을 깜빡 두고 내렸습니다." },
  { id: "n5_v132", word: "覚える", reading: "おぼえる", romaji: "oboeru", ko: "오보에루", pos: "동사", meaning: "외우다 / 기억하다", example: "毎日単語を十個覚えます。", exampleKo: "매일 단어를 10개 외웁니다." },
  { id: "n5_v133", word: "分かる", reading: "わかる", romaji: "wakaru", ko: "와카루", pos: "동사", meaning: "알다 / 이해하다", example: "説明がよく分かりました。", exampleKo: "설명을 잘 이해했습니다." },
  { id: "n5_v134", word: "終わる", reading: "おわる", romaji: "owaru", ko: "오와루", pos: "동사", meaning: "끝나다", example: "授業は三時に終わります。", exampleKo: "수업은 3시에 끝납니다." },
  { id: "n5_v135", word: "始まる", reading: "はじまる", romaji: "hajimaru", ko: "하지마루", pos: "동사", meaning: "시작되다", example: "試験は九時から始まります。", exampleKo: "시험은 9시부터 시작됩니다." },

  // [형용사·부사 15개] JLPT N5 빈출 형용사·부사 (n5_v136 ~ n5_v150)
  { id: "n5_v136", word: "明るい", reading: "あかるい", romaji: "akarui", ko: "아카루이", pos: "い형용사", meaning: "밝다", example: "この部屋はとても明るいです。", exampleKo: "이 방은 매우 밝습니다." },
  { id: "n5_v137", word: "暗い", reading: "くらい", romaji: "kurai", ko: "쿠라이", pos: "い형용사", meaning: "어둡다", example: "外が暗くなりましたね。", exampleKo: "밖이 어두워졌네요." },
  { id: "n5_v138", word: "甘い", reading: "あまい", romaji: "amai", ko: "아마이", pos: "い형용사", meaning: "달다 (맛)", example: "甘いケーキが好きです。", exampleKo: "달콤한 케이크를 좋아합니다." },
  { id: "n5_v139", word: "辛い", reading: "からい", romaji: "karai", ko: "카라이", pos: "い형용사", meaning: "맵다 (맛)", example: "韓国のキムチは辛いです。", exampleKo: "한국 김치는 맵습니다." },
  { id: "n5_v140", word: "冷たい", reading: "つめたい", romaji: "tsumetai", ko: "츠메타이", pos: "い형용사", meaning: "차갑다 (물·물건)", example: "冷たいジュースを飲みます。", exampleKo: "차가운 주스를 마십니다." },
  { id: "n5_v141", word: "熱い", reading: "あつい", romaji: "atsui", ko: "아츠이", pos: "い형용사", meaning: "뜨겁다 (물·음식)", example: "熱いお茶に気をつけてください。", exampleKo: "뜨거운 차를 조심하세요." },
  { id: "n5_v142", word: "面白い", reading: "おもしろい", romaji: "omoshiroi", ko: "오모시로이", pos: "い형용사", meaning: "재미있다", example: "この映画はとても面白いです。", exampleKo: "이 영화는 매우 재미있습니다." },
  { id: "n5_v143", word: "危ない", reading: "あぶない", romaji: "abunai", ko: "아부나이", pos: "い형용사", meaning: "위험하다", example: "暗い道は危ないですから気をつけて。", exampleKo: "어두운 길은 위험하니까 조심하세요." },
  { id: "n5_v144", word: "賑やか", reading: "にぎやか", romaji: "nigiyaka", ko: "니기야카", pos: "な형용사", meaning: "번화하다 / 활기차다", example: "駅の前はいつも賑やかです。", exampleKo: "역 앞은 언제나 활기찹니다." },
  { id: "n5_v145", word: "暇", reading: "ひま", romaji: "hima", ko: "히마", pos: "な형용사", meaning: "한가하다", example: "日曜日は暇ですか。", exampleKo: "일요일은 한가하신가요?" },
  { id: "n5_v146", word: "大変", reading: "たいへん", romaji: "taihen", ko: "타이헹", pos: "な형용사", meaning: "힘들다 / 큰일이다", example: "仕事と勉強は大変ですが頑張ります。", exampleKo: "일과 공부는 힘들지만 열심히 하겠습니다." },
  { id: "n5_v147", word: "下手", reading: "へた", romaji: "heta", ko: "헤타", pos: "な형용사", meaning: "서투르다 / 못하다", example: "私は絵が下手です。", exampleKo: "저는 그림을 못 그립니다." },
  { id: "n5_v148", word: "もう", reading: "もう", romaji: "mou", ko: "모-", pos: "부사", meaning: "벌써 / 이미", example: "もう昼ご飯を食べました。", exampleKo: "벌써 점심밥을 먹었습니다." },
  { id: "n5_v149", word: "まだ", reading: "まだ", romaji: "mada", ko: "마다", pos: "부사", meaning: "아직", example: "宿題はまだ終わっていません。", exampleKo: "숙제는 아직 끝나지 않았습니다." },
  { id: "n5_v150", word: "いつも", reading: "いつも", romaji: "itsumo", ko: "이츠모", pos: "부사", meaning: "언제나 / 항상", example: "いつもありがとうございます。", exampleKo: "언제나 감사합니다." }
];

// ============================================================
// [자동 병합 실행] 기존 데이터 목록(배열) 뒤에 새 확장 데이터를 이어 붙임
// - push(...배열): 기존 바구니의 맨 뒤에 새 물건들을 한꺼번에 집어넣는 기능
// ============================================================
if (typeof N5_GRAMMAR_DATA !== "undefined") {
  N5_GRAMMAR_DATA.push(...N5_GRAMMAR_EXTRA_2);
}

if (typeof N5_VOCAB_EXTRA !== "undefined") {
  N5_VOCAB_EXTRA.push(...N5_VOCAB_EXTRA_2);
}