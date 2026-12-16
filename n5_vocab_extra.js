/**
 * ============================================================
 * 카나스텝 (KanaStep) v2.1 - JLPT N5 빈출 어휘 추가 75개 데이터
 * - 기존 n5_data.js의 25개(n5_v01 ~ n5_v25)와 app.js에서 자동 합쳐져 총 100개가 됩니다.
 * - const(상수): 값이 바뀌지 않는 고정된 데이터 상자를 선언하는 키워드
 * - 배열([]): 여러 개의 단어 데이터 객체({})를 순서대로 담아두는 목록
 * ============================================================
 */

const N5_VOCAB_EXTRA = [
  // ==========================================================
  // [파트 1] N5 빈출 명사 25개 (n5_v26 ~ n5_v50)
  // ==========================================================
  { id: "n5_v26", word: "映画", reading: "えいが", romaji: "eiga", ko: "에-가", pos: "명사", meaning: "영화", example: "週末に映画を見ます。", exampleKo: "주말에 영화를 봅니다." },
  { id: "n5_v27", word: "音楽", reading: "おんがく", romaji: "ongaku", ko: "옹가쿠", pos: "명사", meaning: "음악", example: "電車で音楽を聞きます。", exampleKo: "전철에서 음악을 듣습니다." },
  { id: "n5_v28", word: "写真", reading: "しゃしん", romaji: "shashin", ko: "샤싱", pos: "명사", meaning: "사진", example: "ここで写真を撮ってもいいですか。", exampleKo: "여기서 사진을 찍어도 될까요?" },
  { id: "n5_v29", word: "手紙", reading: "てがみ", romaji: "tegami", ko: "테가미", pos: "명사", meaning: "편지", example: "友達に手紙を書きました。", exampleKo: "친구에게 편지를 썼습니다." },
  { id: "n5_v30", word: "新聞", reading: "しんぶん", romaji: "shinbun", ko: "신붕", pos: "명사", meaning: "신문", example: "父は毎朝新聞を読みます。", exampleKo: "아버지는 매일 아침 신문을 읽으십니다." },
  { id: "n5_v31", word: "雑誌", reading: "ざっし", romaji: "zasshi", ko: "잣시", pos: "명사", meaning: "잡지", example: "本屋で雑誌を買いました。", exampleKo: "서점에서 잡지를 샀습니다." },
  { id: "n5_v32", word: "辞書", reading: "じしょ", romaji: "jisho", ko: "지쇼", pos: "명사", meaning: "사전", example: "辞書を使って調べます。", exampleKo: "사전을 사용해서 찾아봅니다." },
  { id: "n5_v33", word: "切符", reading: "きっぷ", romaji: "kippu", ko: "킷푸", pos: "명사", meaning: "표 / 티켓", example: "駅の窓口で切符を買います。", exampleKo: "역 창구에서 표를 삽니다." },
  { id: "n5_v34", word: "地図", reading: "ちず", romaji: "chizu", ko: "치즈", pos: "명사", meaning: "지도", example: "地図を見ながら歩きます。", exampleKo: "지도를 보면서 걷습니다." },
  { id: "n5_v35", word: "時計", reading: "とけい", romaji: "tokei", ko: "토케-", pos: "명사", meaning: "시계", example: "壁に大きい時計があります。", exampleKo: "벽에 큰 시계가 있습니다." },
  { id: "n5_v36", word: "眼鏡", reading: "めがね", romaji: "megane", ko: "메가네", pos: "명사", meaning: "안경", example: "本を読むとき眼鏡をかけます。", exampleKo: "책을 읽을 때 안경을 씁니다." },
  { id: "n5_v37", word: "財布", reading: "さいふ", romaji: "saifu", ko: "사이후", pos: "명사", meaning: "지갑", example: "鞄の中に財布があります。", exampleKo: "가방 안에 지갑이 있습니다." },
  { id: "n5_v38", word: "鍵", reading: "かぎ", romaji: "kagi", ko: "카기", pos: "명사", meaning: "열쇠", example: "部屋の鍵を忘れました。", exampleKo: "방 열쇠를 깜빡했습니다." },
  { id: "n5_v39", word: "靴", reading: "くつ", romaji: "kutsu", ko: "쿠츠", pos: "명사", meaning: "신발", example: "新しい靴を履きます。", exampleKo: "새 신발을 신습니다." },
  { id: "n5_v40", word: "服", reading: "ふく", romaji: "fuku", ko: "후쿠", pos: "명사", meaning: "옷 / 의복", example: "デパートで冬の服を買います。", exampleKo: "백화점에서 겨울 옷을 삽니다." },
  { id: "n5_v41", word: "荷物", reading: "にもつ", romaji: "nimotsu", ko: "니모츠", pos: "명사", meaning: "짐 / 수하물", example: "この荷物はとても重いです。", exampleKo: "이 짐은 매우 무겁습니다." },
  { id: "n5_v42", word: "空港", reading: "くうこう", romaji: "kuukou", ko: "쿠-코-", pos: "명사", meaning: "공항", example: "バスで空港へ行きます。", exampleKo: "버스로 공항에 갑니다." },
  { id: "n5_v43", word: "公園", reading: "こうえん", romaji: "kouen", ko: "코-엥", pos: "명사", meaning: "공원", example: "朝、公園を散歩します。", exampleKo: "아침에 공원을 산책합니다." },
  { id: "n5_v44", word: "喫茶店", reading: "きっさてん", romaji: "kissaten", ko: "킷사텡", pos: "명사", meaning: "찻집 / 카페", example: "喫茶店でコーヒーを飲みます。", exampleKo: "카페에서 커피를 마십니다." },
  { id: "n5_v45", word: "教室", reading: "きょうしつ", romaji: "kyoushitsu", ko: "쿄-시츠", pos: "명사", meaning: "교실", example: "教室に学生が十人います。", exampleKo: "교실에 학생이 10명 있습니다." },
  { id: "n5_v46", word: "会社員", reading: "かいしゃいん", romaji: "kaishain", ko: "카이샤잉", pos: "명사", meaning: "회사원", example: "兄は銀行の会社員です。", exampleKo: "형은 은행 회사원입니다." },
  { id: "n5_v47", word: "医者", reading: "いしゃ", romaji: "isha", ko: "이샤", pos: "명사", meaning: "의사", example: "将来、医者になりたいです。", exampleKo: "장래에 의사가 되고 싶습니다." },
  { id: "n5_v48", word: "休み", reading: "やすみ", romaji: "yasumi", ko: "야스미", pos: "명사", meaning: "휴일 / 쉼", example: "明日は学校の休みです。", exampleKo: "내일은 학교 휴일입니다." },
  { id: "n5_v49", word: "誕生日", reading: "たんじょうび", romaji: "tanjoubi", ko: "탄죠-비", pos: "명사", meaning: "생일", example: "誕生日にケーキを食べます。", exampleKo: "생일에 케이크를 먹습니다." },
  { id: "n5_v50", word: "季節", reading: "きせつ", romaji: "kisetsu", ko: "키세츠", pos: "명사", meaning: "계절", example: "どの季節が一番好きですか。", exampleKo: "어느 계절을 가장 좋아하세요?" },

  // ==========================================================
  // [파트 2] N5 빈출 동사 25개 (n5_v51 ~ n5_v75)
  // ==========================================================
  { id: "n5_v51", word: "話す", reading: "はなす", romaji: "hanasu", ko: "하나스", pos: "동사", meaning: "이야기하다 / 말하다", example: "日本語で話しましょう。", exampleKo: "일본어로 이야기합시다." },
  { id: "n5_v52", word: "言う", reading: "いう", romaji: "iu", ko: "이우", pos: "동사", meaning: "말하다", example: "もう一度言ってください。", exampleKo: "한 번 더 말해 주세요." },
  { id: "n5_v53", word: "会う", reading: "あう", romaji: "au", ko: "아우", pos: "동사", meaning: "만나다", example: "駅で友達に会います。", exampleKo: "역에서 친구를 만납니다." },
  { id: "n5_v54", word: "遊ぶ", reading: "あそぶ", romaji: "asobu", ko: "아소부", pos: "동사", meaning: "놀다", example: "子供たちが公園で遊びます。", exampleKo: "아이들이 공원에서 놉니다." },
  { id: "n5_v55", word: "泳ぐ", reading: "およぐ", romaji: "oyogu", ko: "오요구", pos: "동사", meaning: "수영하다", example: "夏に海で泳ぎます。", exampleKo: "여름에 바다에서 수영합니다." },
  { id: "n5_v56", word: "歌う", reading: "うたう", romaji: "utau", ko: "우타우", pos: "동사", meaning: "노래하다", example: "みんなで楽しく歌います。", exampleKo: "다 함께 즐겁게 노래합니다." },
  { id: "n5_v57", word: "撮る", reading: "とる", romaji: "toru", ko: "토루", pos: "동사", meaning: "찍다 (사진·영상)", example: "家族の写真を撮りました。", exampleKo: "가족 사진을 찍었습니다." },
  { id: "n5_v58", word: "売る", reading: "うる", romaji: "uru", ko: "우루", pos: "동사", meaning: "팔다", example: "あの店で果物を売っています。", exampleKo: "저 가게에서 과일을 팔고 있습니다." },
  { id: "n5_v59", word: "待つ", reading: "まつ", romaji: "matsu", ko: "마츠", pos: "동사", meaning: "기다리다", example: "少し待ってください。", exampleKo: "잠시 기다려 주세요." },
  { id: "n5_v60", word: "起きる", reading: "おきる", romaji: "okiru", ko: "오키루", pos: "동사", meaning: "일어나다", example: "毎朝七時に起きます。", exampleKo: "매일 아침 7시에 일어납니다." },
  { id: "n5_v61", word: "寝る", reading: "ねる", romaji: "neru", ko: "네루", pos: "동사", meaning: "자다", example: "昨日は十一時に寝ました。", exampleKo: "어제는 11시에 잤습니다." },
  { id: "n5_v62", word: "働く", reading: "はたらく", romaji: "hataraku", ko: "하타라쿠", pos: "동사", meaning: "일하다", example: "銀行で働いています。", exampleKo: "은행에서 일하고 있습니다." },
  { id: "n5_v63", word: "休む", reading: "やすむ", romaji: "yasumu", ko: "야스무", pos: "동사", meaning: "쉬다 / 결석하다", example: "少し休みましょう。", exampleKo: "조금 쉽시다." },
  { id: "n5_v64", word: "勉強する", reading: "べんきょうする", romaji: "benkyou suru", ko: "벵쿄-스루", pos: "동사", meaning: "공부하다", example: "毎日日本語を勉強します。", exampleKo: "매일 일본어를 공부합니다." },
  { id: "n5_v65", word: "作る", reading: "つくる", romaji: "tsukuru", ko: "츠쿠루", pos: "동사", meaning: "만들다", example: "晩ご飯を作ります。", exampleKo: "저녁밥을 만듭니다." },
  { id: "n5_v66", word: "使う", reading: "つかう", romaji: "tsukau", ko: "츠카우", pos: "동사", meaning: "사용하다", example: "パソコンを使います。", exampleKo: "컴퓨터를 사용합니다." },
  { id: "n5_v67", word: "教える", reading: "おしえる", romaji: "oshieru", ko: "오시에루", pos: "동사", meaning: "가르치다 / 알려주다", example: "道を教えてください。", exampleKo: "길을 알려 주세요." },
  { id: "n5_v68", word: "習う", reading: "ならう", romaji: "narau", ko: "나라우", pos: "동사", meaning: "배우다", example: "先生に日本語を習います。", exampleKo: "선생님께 일본어를 배웁니다." },
  { id: "n5_v69", word: "借りる", reading: "かりる", romaji: "kariru", ko: "카리루", pos: "동사", meaning: "빌리다", example: "図書館で本を借りました。", exampleKo: "도서관에서 책을 빌렸습니다." },
  { id: "n5_v70", word: "貸す", reading: "かす", romaji: "kasu", ko: "카스", pos: "동사", meaning: "빌려주다", example: "傘を貸してください。", exampleKo: "우산을 빌려 주세요." },
  { id: "n5_v71", word: "開ける", reading: "あける", romaji: "akeru", ko: "아케루", pos: "동사", meaning: "열다", example: "窓を開けてもいいですか。", exampleKo: "창문을 열어도 될까요?" },
  { id: "n5_v72", word: "閉める", reading: "しめる", romaji: "shimeru", ko: "시메루", pos: "동사", meaning: "닫다", example: "ドアを閉めてください。", exampleKo: "문을 닫아 주세요." },
  { id: "n5_v73", word: "乗る", reading: "のる", romaji: "noru", ko: "노루", pos: "동사", meaning: "타다", example: "ここでバスに乗ります。", exampleKo: "여기서 버스를 탑니다." },
  { id: "n5_v74", word: "降りる", reading: "おりる", romaji: "oriru", ko: "오리루", pos: "동사", meaning: "내리다", example: "次の駅で降ります。", exampleKo: "다음 역에서 내립니다." },
  { id: "n5_v75", word: "歩く", reading: "あるく", romaji: "aruku", ko: "아루쿠", pos: "동사", meaning: "걷다", example: "駅まで十分歩きます。", exampleKo: "역까지 10분 걷습니다." },

  // ==========================================================
  // [파트 3] N5 빈출 형용사·부사 25개 (n5_v76 ~ n5_v100)
  // ==========================================================
  { id: "n5_v76", word: "暑い", reading: "あつい", romaji: "atsui", ko: "아츠이", pos: "い형용사", meaning: "덥다 (날씨)", example: "今日はとても暑いです。", exampleKo: "오늘은 매우 덥습니다." },
  { id: "n5_v77", word: "寒い", reading: "さむい", romaji: "samui", ko: "사무이", pos: "い형용사", meaning: "춥다 (날씨)", example: "外は少し寒いです。", exampleKo: "밖은 조금 춥습니다." },
  { id: "n5_v78", word: "暖かい", reading: "あたたかい", romaji: "atatakai", ko: "아타타카이", pos: "い형용사", meaning: "따뜻하다", example: "春は暖かいです。", exampleKo: "봄은 따뜻합니다." },
  { id: "n5_v79", word: "涼しい", reading: "すずしい", romaji: "suzushii", ko: "스즈시-", pos: "い형용사", meaning: "시원하다 / 선선하다", example: "山の上は涼しいです。", exampleKo: "산 위는 시원합니다." },
  { id: "n5_v80", word: "近い", reading: "ちかい", romaji: "chikai", ko: "치카이", pos: "い형용사", meaning: "가깝다", example: "駅から家まで近いです。", exampleKo: "역에서 집까지 가깝습니다." },
  { id: "n5_v81", word: "遠い", reading: "とおい", romaji: "tooi", ko: "토-이", pos: "い형용사", meaning: "멀다", example: "空港は少し遠いです。", exampleKo: "공항은 조금 멉니다." },
  { id: "n5_v82", word: "速い", reading: "はやい", romaji: "hayai", ko: "하야이", pos: "い형용사", meaning: "빠르다 (속도)", example: "新幹線はとても速いです。", exampleKo: "신칸센은 매우 빠릅니다." },
  { id: "n5_v83", word: "遅い", reading: "おそい", romaji: "osoi", ko: "오소이", pos: "い형용사", meaning: "느리다 / 늦다", example: "昨日帰るのが遅かったです。", exampleKo: "어제 귀가가 늦었습니다." },
  { id: "n5_v84", word: "多い", reading: "おおい", romaji: "ooi", ko: "오-이", pos: "い형용사", meaning: "많다", example: "この町は人が多いです。", exampleKo: "이 마을은 사람이 많습니다." },
  { id: "n5_v85", word: "少ない", reading: "すくない", romaji: "sukunai", ko: "스쿠나이", pos: "い형용사", meaning: "적다", example: "今日は車が少ないです。", exampleKo: "오늘은 차가 적습니다." },
  { id: "n5_v86", word: "広い", reading: "ひろい", romaji: "hiroi", ko: "히로이", pos: "い형용사", meaning: "넓다", example: "この公園はとても広いです。", exampleKo: "이 공원은 매우 넓습니다." },
  { id: "n5_v87", word: "狭い", reading: "せまい", romaji: "semai", ko: "세마이", pos: "い형용사", meaning: "좁다", example: "この道は少し狭いです。", exampleKo: "이 길은 조금 좁습니다." },
  { id: "n5_v88", word: "長い", reading: "ながい", romaji: "nagai", ko: "나가이", pos: "い형용사", meaning: "길다", example: "冬休みは長いです。", exampleKo: "겨울방학은 깁니다." },
  { id: "n5_v89", word: "短い", reading: "みじかい", romaji: "mijikai", ko: "미지카이", pos: "い형용사", meaning: "짧다", example: "この鉛筆は短いです。", exampleKo: "이 연필은 짧습니다." },
  { id: "n5_v90", word: "重い", reading: "おもい", romaji: "omoi", ko: "오모이", pos: "い형용사", meaning: "무겁다", example: "この荷物はとても重いです。", exampleKo: "이 짐은 매우 무겁습니다." },
  { id: "n5_v91", word: "軽い", reading: "かるい", romaji: "karui", ko: "카루이", pos: "い형용사", meaning: "가볍다", example: "新しいパソコンは軽いです。", exampleKo: "새 컴퓨터는 가볍습니다." },
  { id: "n5_v92", word: "易しい", reading: "やさしい", romaji: "yasashii", ko: "야사시-", pos: "い형용사", meaning: "쉽다 (난이도)", example: "この問題は易しいです。", exampleKo: "이 문제는 쉽습니다." },
  { id: "n5_v93", word: "きれい", reading: "きれい", romaji: "kirei", ko: "키레-", pos: "な형용사", meaning: "예쁘다 / 깨끗하다", example: "きれいな花が咲いています。", exampleKo: "예쁜 꽃이 피어 있습니다." },
  { id: "n5_v94", word: "便利", reading: "べんり", romaji: "benri", ko: "벤리", pos: "な형용사", meaning: "편리하다", example: "駅の近くは便利です。", exampleKo: "역 근처는 편리합니다." },
  { id: "n5_v95", word: "不便", reading: "ふべん", romaji: "fuben", ko: "후벤", pos: "な형용사", meaning: "불편하다", example: "車がないと少し不便です。", exampleKo: "차가 없으면 조금 불편합니다." },
  { id: "n5_v96", word: "大切", reading: "たいせつ", romaji: "taisetsu", ko: "타이세츠", pos: "な형용사", meaning: "소중하다 / 중요하다", example: "健康はとても大切です。", exampleKo: "건강은 매우 중요합니다." },
  { id: "n5_v97", word: "好き", reading: "すき", romaji: "suki", ko: "스키", pos: "な형용사", meaning: "좋아하다", example: "私は猫が好きです。", exampleKo: "저는 고양이를 좋아합니다." },
  { id: "n5_v98", word: "上手", reading: "じょうず", romaji: "jouzu", ko: "죠-즈", pos: "な형용사", meaning: "잘하다 / 능숙하다", example: "日本語がとても上手ですね。", exampleKo: "일본어를 매우 잘하시네요." },
  { id: "n5_v99", word: "少し", reading: "すこし", romaji: "sukoshi", ko: "스코시", pos: "부사", meaning: "조금 / 약간", example: "日本語が少し分かります。", exampleKo: "일본어를 조금 압니다." },
  { id: "n5_v100", word: "たくさん", reading: "たくさん", romaji: "takusan", ko: "타쿠상", pos: "부사", meaning: "많이", example: "野菜をたくさん食べます。", exampleKo: "채소를 많이 먹습니다." }
];