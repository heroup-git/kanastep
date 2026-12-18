/**
 * ============================================================
 * KanaStep v2.8 - JLPT N5 기초 한자 100자 전용 데이터 파일
 * - 구성: 숫자·시간(24), 방향·자연(24), 사람·신체(18),
 *   핵심 동사·형용사(20), 생활·학교·장소(14) = 총 100자
 * - 각 한자마다 음독(音読み), 훈독(訓読み), 획수, 비교 팁, 대표 단어,
 *   그리고 실제 JLPT 유형인 '한자 읽기' / '한자 표기' 4지선다 문제 포함
 * ============================================================
 */

const N5_KANJI_DATA = [
  {
    "id": "n5_k001",
    "kanji": "一",
    "meaning": "하나 일",
    "onyomi": "イチ・イツ (이치·이츠)",
    "kunyomi": "ひと・ひとつ (히토·히토츠)",
    "group": "num_time",
    "strokes": 1,
    "tip": "가장 기본 한자입니다. 1일(一日)은 ついたち로 불규칙 읽기!",
    "examples": [
      {
        "word": "一人",
        "reading": "ひとり",
        "meaning": "혼자·1명"
      },
      {
        "word": "一月",
        "reading": "いちがつ",
        "meaning": "1월"
      },
      {
        "word": "一つ",
        "reading": "ひとつ",
        "meaning": "하나"
      }
    ],
    "quizReadPrompt": "一人",
    "quizReadAnswer": "ひとり",
    "quizReadDistractors": [
      "いちにん",
      "いっぴと",
      "いっちにん"
    ],
    "quizWritePrompt": "ひとり [혼자 / 한 명]",
    "quizWriteAnswer": "一人",
    "quizWriteDistractors": [
      "二人",
      "八人",
      "三人"
    ]
  },
  {
    "id": "n5_k002",
    "kanji": "二",
    "meaning": "둘 이",
    "onyomi": "ニ (니)",
    "kunyomi": "ふた・ふたつ (후타·후타츠)",
    "group": "num_time",
    "strokes": 2,
    "tip": "가로획이 2개입니다. 아래 획이 위 획보다 조금 깁니다.",
    "examples": [
      {
        "word": "二人",
        "reading": "ふたり",
        "meaning": "두 명"
      },
      {
        "word": "二月",
        "reading": "にがつ",
        "meaning": "2월"
      },
      {
        "word": "二日",
        "reading": "ふつか",
        "meaning": "2일·이틀"
      }
    ],
    "quizReadPrompt": "二日",
    "quizReadAnswer": "ふつか",
    "quizReadDistractors": [
      "ににち",
      "にっか",
      "ひとつか"
    ],
    "quizWritePrompt": "ふつか [2일 / 이틀]",
    "quizWriteAnswer": "二日",
    "quizWriteDistractors": [
      "三日",
      "一日",
      "四日"
    ]
  },
  {
    "id": "n5_k003",
    "kanji": "三",
    "meaning": "석 삼",
    "onyomi": "サン (상)",
    "kunyomi": "み・みつ・みっつ (미·밋츠)",
    "group": "num_time",
    "strokes": 3,
    "tip": "가운데 획이 가장 짧고 맨 아래 획이 가장 깁니다.",
    "examples": [
      {
        "word": "三日",
        "reading": "みっか",
        "meaning": "3일·사흘"
      },
      {
        "word": "三時",
        "reading": "さんじ",
        "meaning": "3시"
      },
      {
        "word": "三本",
        "reading": "さんぼん",
        "meaning": "세 자루"
      }
    ],
    "quizReadPrompt": "三本",
    "quizReadAnswer": "さんぼん",
    "quizReadDistractors": [
      "さんほん",
      "さんぽん",
      "みぼん"
    ],
    "quizWritePrompt": "さんぼん [세 자루]",
    "quizWriteAnswer": "三本",
    "quizWriteDistractors": [
      "三円",
      "三日",
      "二本"
    ]
  },
  {
    "id": "n5_k004",
    "kanji": "四",
    "meaning": "넉 사",
    "onyomi": "シ (시)",
    "kunyomi": "よん・よ・よっつ (용·욧츠)",
    "group": "num_time",
    "strokes": 5,
    "tip": "시각 4시는 'よじ', 4일은 'よっか', 4명은 'よにん'으로 읽습니다.",
    "examples": [
      {
        "word": "四時",
        "reading": "よじ",
        "meaning": "4시"
      },
      {
        "word": "四日",
        "reading": "よっか",
        "meaning": "4일·나흘"
      },
      {
        "word": "四人",
        "reading": "よにん",
        "meaning": "4명"
      }
    ],
    "quizReadPrompt": "四時",
    "quizReadAnswer": "よじ",
    "quizReadDistractors": [
      "しじ",
      "よんじ",
      "よっじ"
    ],
    "quizWritePrompt": "よじ [4시]",
    "quizWriteAnswer": "四時",
    "quizWriteDistractors": [
      "五時",
      "七時",
      "九時"
    ]
  },
  {
    "id": "n5_k005",
    "kanji": "五",
    "meaning": "다섯 오",
    "onyomi": "ゴ (고)",
    "kunyomi": "いつ・いつつ (이츠·이츠츠)",
    "group": "num_time",
    "strokes": 4,
    "tip": "5일(五日)은 いつか, 5개(五つ)는 いつつ로 훈독합니다.",
    "examples": [
      {
        "word": "五日",
        "reading": "いつか",
        "meaning": "5일·닷새"
      },
      {
        "word": "五円",
        "reading": "ごえん",
        "meaning": "5엔"
      },
      {
        "word": "五つ",
        "reading": "いつつ",
        "meaning": "다섯 개"
      }
    ],
    "quizReadPrompt": "五日",
    "quizReadAnswer": "いつか",
    "quizReadDistractors": [
      "ごにち",
      "ごっか",
      "むいか"
    ],
    "quizWritePrompt": "いつか [5일 / 닷새]",
    "quizWriteAnswer": "五日",
    "quizWriteDistractors": [
      "六日",
      "七日",
      "四日"
    ]
  },
  {
    "id": "n5_k006",
    "kanji": "六",
    "meaning": "여섯 륙",
    "onyomi": "ロク (로쿠)",
    "kunyomi": "む・むっつ (무·뭇츠)",
    "group": "num_time",
    "strokes": 4,
    "tip": "600(六百)은 촉음·반탁음이 붙어 ろっぴゃく로 읽습니다!",
    "examples": [
      {
        "word": "六日",
        "reading": "むいか",
        "meaning": "6일·엿새"
      },
      {
        "word": "六百",
        "reading": "ろっぴゃく",
        "meaning": "600"
      },
      {
        "word": "六時",
        "reading": "ろくじ",
        "meaning": "6시"
      }
    ],
    "quizReadPrompt": "六百",
    "quizReadAnswer": "ろっぴゃく",
    "quizReadDistractors": [
      "ろくひゃく",
      "ろっびゃく",
      "むひゃく"
    ],
    "quizWritePrompt": "ろっぴゃく [600]",
    "quizWriteAnswer": "六百",
    "quizWriteDistractors": [
      "三百",
      "八百",
      "六千"
    ]
  },
  {
    "id": "n5_k007",
    "kanji": "七",
    "meaning": "일곱 칠",
    "onyomi": "シチ (시치)",
    "kunyomi": "なな・なの (나나·나노)",
    "group": "num_time",
    "strokes": 2,
    "tip": "7시는 しちじ, 7월은 しちがつ, 7일은 なのか로 읽습니다.",
    "examples": [
      {
        "word": "七日",
        "reading": "なのか",
        "meaning": "7일·이레"
      },
      {
        "word": "七時",
        "reading": "しちじ",
        "meaning": "7시"
      },
      {
        "word": "七月",
        "reading": "しちがつ",
        "meaning": "7월"
      }
    ],
    "quizReadPrompt": "七日",
    "quizReadAnswer": "なのか",
    "quizReadDistractors": [
      "しちにち",
      "ななか",
      "ななっか"
    ],
    "quizWritePrompt": "なのか [7일 / 이레]",
    "quizWriteAnswer": "七日",
    "quizWriteDistractors": [
      "九日",
      "八日",
      "七時"
    ]
  },
  {
    "id": "n5_k008",
    "kanji": "八",
    "meaning": "여덟 팔",
    "onyomi": "ハチ (하치)",
    "kunyomi": "や・よう・やっつ (야·요-·얏츠)",
    "group": "num_time",
    "strokes": 2,
    "tip": "人(사람)과 헷갈리지 마세요! 위가 벌어진 쪽이 八(8)입니다.",
    "examples": [
      {
        "word": "八日",
        "reading": "ようか",
        "meaning": "8일·여드레"
      },
      {
        "word": "八百",
        "reading": "はっぴゃく",
        "meaning": "800"
      },
      {
        "word": "八時",
        "reading": "はちじ",
        "meaning": "8시"
      }
    ],
    "quizReadPrompt": "八日",
    "quizReadAnswer": "ようか",
    "quizReadDistractors": [
      "はちにち",
      "やっか",
      "よっか"
    ],
    "quizWritePrompt": "ようか [8일 / 여드레]",
    "quizWriteAnswer": "八日",
    "quizWriteDistractors": [
      "四日",
      "六日",
      "九日"
    ]
  },
  {
    "id": "n5_k009",
    "kanji": "九",
    "meaning": "아홉 구",
    "onyomi": "キュウ・ク (큐-·쿠)",
    "kunyomi": "ここの・ここのつ (코코노·코코노츠)",
    "group": "num_time",
    "strokes": 2,
    "tip": "9시는 くじ, 9월은 くがつ, 9일은 ここのか입니다.",
    "examples": [
      {
        "word": "九時",
        "reading": "くじ",
        "meaning": "9시"
      },
      {
        "word": "九月",
        "reading": "くがつ",
        "meaning": "9월"
      },
      {
        "word": "九日",
        "reading": "ここのか",
        "meaning": "9일·아흐레"
      }
    ],
    "quizReadPrompt": "九月",
    "quizReadAnswer": "くがつ",
    "quizReadDistractors": [
      "きゅうがつ",
      "ここのがつ",
      "ぐがつ"
    ],
    "quizWritePrompt": "くがつ [9월]",
    "quizWriteAnswer": "九月",
    "quizWriteDistractors": [
      "七月",
      "丸月",
      "九日"
    ]
  },
  {
    "id": "n5_k010",
    "kanji": "十",
    "meaning": "열 십",
    "onyomi": "ジュウ・ジッ (쥬-·짓)",
    "kunyomi": "とお (토-)",
    "group": "num_time",
    "strokes": 2,
    "tip": "千(천)의 맨 위 삐침이 없는 글자가 十(10)입니다.",
    "examples": [
      {
        "word": "十日",
        "reading": "とおか",
        "meaning": "10일·열흘"
      },
      {
        "word": "十分",
        "reading": "じゅっぷん",
        "meaning": "10분·충분"
      },
      {
        "word": "十月",
        "reading": "じゅうがつ",
        "meaning": "10월"
      }
    ],
    "quizReadPrompt": "十日",
    "quizReadAnswer": "とおか",
    "quizReadDistractors": [
      "じゅうにち",
      "とおっか",
      "じゅっか"
    ],
    "quizWritePrompt": "とおか [10일 / 열흘]",
    "quizWriteAnswer": "十日",
    "quizWriteDistractors": [
      "千日",
      "七日",
      "八日"
    ]
  },
  {
    "id": "n5_k011",
    "kanji": "百",
    "meaning": "일백 백",
    "onyomi": "ヒャク (햐쿠)",
    "kunyomi": "もも (참고)",
    "group": "num_time",
    "strokes": 6,
    "tip": "白(흰 백) 위에 가로획 하나를 더 얹은 모양입니다.",
    "examples": [
      {
        "word": "百円",
        "reading": "ひゃくえん",
        "meaning": "100엔"
      },
      {
        "word": "三百",
        "reading": "さんびゃく",
        "meaning": "300"
      },
      {
        "word": "八百",
        "reading": "はっぴゃく",
        "meaning": "800"
      }
    ],
    "quizReadPrompt": "三百",
    "quizReadAnswer": "さんびゃく",
    "quizReadDistractors": [
      "さんひゃく",
      "さんぴゃく",
      "さっぴゃく"
    ],
    "quizWritePrompt": "さんびゃく [300]",
    "quizWriteAnswer": "三百",
    "quizWriteDistractors": [
      "三白",
      "三千",
      "三円"
    ]
  },
  {
    "id": "n5_k012",
    "kanji": "千",
    "meaning": "일천 천",
    "onyomi": "セン (셍)",
    "kunyomi": "ち (치)",
    "group": "num_time",
    "strokes": 3,
    "tip": "十(10) 위에 왼쪽으로 짧은 삐침이 있으면 千(1,000)입니다.",
    "examples": [
      {
        "word": "千円",
        "reading": "せんえん",
        "meaning": "1,000엔"
      },
      {
        "word": "三千",
        "reading": "さんぜん",
        "meaning": "3,000"
      },
      {
        "word": "八千",
        "reading": "はっせん",
        "meaning": "8,000"
      }
    ],
    "quizReadPrompt": "三千",
    "quizReadAnswer": "さんぜん",
    "quizReadDistractors": [
      "さんせん",
      "さっせん",
      "みせん"
    ],
    "quizWritePrompt": "さんぜん [3,000]",
    "quizWriteAnswer": "三千",
    "quizWriteDistractors": [
      "三百",
      "三万",
      "三円"
    ]
  },
  {
    "id": "n5_k013",
    "kanji": "万",
    "meaning": "일만 만",
    "onyomi": "マン・バン (망·방)",
    "kunyomi": "よろず (참고)",
    "group": "num_time",
    "strokes": 3,
    "tip": "方(방향 방)과 헷갈리지 마세요! 위에 세로 점이 없는 게 万입니다.",
    "examples": [
      {
        "word": "一万",
        "reading": "いちまん",
        "meaning": "1만"
      },
      {
        "word": "万円",
        "reading": "まんえん",
        "meaning": "만 엔"
      },
      {
        "word": "万年",
        "reading": "まんねん",
        "meaning": "만년"
      }
    ],
    "quizReadPrompt": "一万",
    "quizReadAnswer": "いちまん",
    "quizReadDistractors": [
      "いちばん",
      "いちえん",
      "いっまん"
    ],
    "quizWritePrompt": "いちまん [1만]",
    "quizWriteAnswer": "一万",
    "quizWriteDistractors": [
      "一方",
      "一円",
      "一百"
    ]
  },
  {
    "id": "n5_k014",
    "kanji": "円",
    "meaning": "둥글 원 / 엔",
    "onyomi": "エン (엥)",
    "kunyomi": "まるい (마루이)",
    "group": "num_time",
    "strokes": 4,
    "tip": "일본 화폐 단위 '엔'으로 쓰이며, まるい(둥글다)의 뜻도 있습니다.",
    "examples": [
      {
        "word": "百円",
        "reading": "ひゃくえん",
        "meaning": "100엔"
      },
      {
        "word": "千円",
        "reading": "せんえん",
        "meaning": "1,000엔"
      },
      {
        "word": "円高",
        "reading": "えんだか",
        "meaning": "엔고"
      }
    ],
    "quizReadPrompt": "五百円",
    "quizReadAnswer": "ごひゃくえん",
    "quizReadDistractors": [
      "ごびゃくえん",
      "ごひゃくまん",
      "ごひゃっえん"
    ],
    "quizWritePrompt": "ごひゃくえん [500엔]",
    "quizWriteAnswer": "五百円",
    "quizWriteDistractors": [
      "五百万",
      "五百白",
      "五百日"
    ]
  },
  {
    "id": "n5_k015",
    "kanji": "年",
    "meaning": "해 년",
    "onyomi": "ネン (넹)",
    "kunyomi": "とし (토시)",
    "group": "num_time",
    "strokes": 6,
    "tip": "今年(올해)는 ことし, 去年(작년)은 きょねん으로 불규칙 읽기!",
    "examples": [
      {
        "word": "今年",
        "reading": "ことし",
        "meaning": "올해"
      },
      {
        "word": "来年",
        "reading": "らいねん",
        "meaning": "내년"
      },
      {
        "word": "去年",
        "reading": "きょねん",
        "meaning": "작년"
      }
    ],
    "quizReadPrompt": "今年",
    "quizReadAnswer": "ことし",
    "quizReadDistractors": [
      "こんねん",
      "きょうねん",
      "こねん"
    ],
    "quizWritePrompt": "ことし [올해]",
    "quizWriteAnswer": "今年",
    "quizWriteDistractors": [
      "今月",
      "今週",
      "去年"
    ]
  },
  {
    "id": "n5_k016",
    "kanji": "月",
    "meaning": "달 월",
    "onyomi": "ゲツ・ガツ (게츠·가츠)",
    "kunyomi": "つき (츠키)",
    "group": "num_time",
    "strokes": 4,
    "tip": "1월·2월은 'がつ', 이번 달·다음 달은 'げつ'로 읽습니다.",
    "examples": [
      {
        "word": "今月",
        "reading": "こんげつ",
        "meaning": "이번 달"
      },
      {
        "word": "月曜日",
        "reading": "げつようび",
        "meaning": "월요일"
      },
      {
        "word": "一月",
        "reading": "いちがつ",
        "meaning": "1월"
      }
    ],
    "quizReadPrompt": "来月",
    "quizReadAnswer": "らいげつ",
    "quizReadDistractors": [
      "らいがつ",
      "らいつき",
      "せんげつ"
    ],
    "quizWritePrompt": "らいげつ [다음 달]",
    "quizWriteAnswer": "来月",
    "quizWriteDistractors": [
      "来週",
      "来年",
      "先月"
    ]
  },
  {
    "id": "n5_k017",
    "kanji": "日",
    "meaning": "날 일 / 해",
    "onyomi": "ニチ・ジツ (니치·지츠)",
    "kunyomi": "ひ・び・か (히·비·카)",
    "group": "num_time",
    "strokes": 4,
    "tip": "目(눈 목)는 안쪽 가로획이 2개, 日(날 일)는 1개입니다.",
    "examples": [
      {
        "word": "日本",
        "reading": "にほん",
        "meaning": "일본"
      },
      {
        "word": "毎日",
        "reading": "まいにち",
        "meaning": "매일"
      },
      {
        "word": "日曜日",
        "reading": "にちようび",
        "meaning": "일요일"
      }
    ],
    "quizReadPrompt": "毎日",
    "quizReadAnswer": "まいにち",
    "quizReadDistractors": [
      "まいび",
      "まいひ",
      "まいつき"
    ],
    "quizWritePrompt": "まいにち [매일]",
    "quizWriteAnswer": "毎日",
    "quizWriteDistractors": [
      "毎目",
      "毎月",
      "毎白"
    ]
  },
  {
    "id": "n5_k018",
    "kanji": "時",
    "meaning": "때 시",
    "onyomi": "ジ (지)",
    "kunyomi": "とき (토키)",
    "group": "num_time",
    "strokes": 10,
    "tip": "날 일(日) + 절 사(寺). 시간(時間)과 시각(~時) 모두 N5 초빈출!",
    "examples": [
      {
        "word": "時間",
        "reading": "じかん",
        "meaning": "시간"
      },
      {
        "word": "三時",
        "reading": "さんじ",
        "meaning": "3시"
      },
      {
        "word": "時計",
        "reading": "とけい",
        "meaning": "시계"
      }
    ],
    "quizReadPrompt": "時間",
    "quizReadAnswer": "じかん",
    "quizReadDistractors": [
      "ときかん",
      "しがん",
      "じけん"
    ],
    "quizWritePrompt": "じかん [시간]",
    "quizWriteAnswer": "時間",
    "quizWriteDistractors": [
      "時門",
      "持間",
      "寺間"
    ]
  },
  {
    "id": "n5_k019",
    "kanji": "分",
    "meaning": "나눌 분",
    "onyomi": "ブン・フン・プン (붕·훈·푼)",
    "kunyomi": "わける・わかる (와케루·와카루)",
    "group": "num_time",
    "strokes": 4,
    "tip": "1·3·4·6·8·10분은 'ぷん(ふん 변형)'으로 읽습니다!",
    "examples": [
      {
        "word": "五分",
        "reading": "ごふん",
        "meaning": "5분"
      },
      {
        "word": "十分",
        "reading": "じゅっぷん",
        "meaning": "10분·충분"
      },
      {
        "word": "半分",
        "reading": "はんぶん",
        "meaning": "절반"
      }
    ],
    "quizReadPrompt": "五分",
    "quizReadAnswer": "ごふん",
    "quizReadDistractors": [
      "ごぷん",
      "ごぶん",
      "いつふん"
    ],
    "quizWritePrompt": "ごふん [5분]",
    "quizWriteAnswer": "五分",
    "quizWriteDistractors": [
      "五半",
      "五今",
      "五円"
    ]
  },
  {
    "id": "n5_k020",
    "kanji": "半",
    "meaning": "반 반",
    "onyomi": "ハン (항)",
    "kunyomi": "なかば (나카바)",
    "group": "num_time",
    "strokes": 5,
    "tip": "가운데 세로획이 끝까지 내려옵니다. '시각 + 半'은 ~시 반!",
    "examples": [
      {
        "word": "半分",
        "reading": "はんぶん",
        "meaning": "절반"
      },
      {
        "word": "一時半",
        "reading": "いちじはん",
        "meaning": "1시 반"
      },
      {
        "word": "半年",
        "reading": "はんとし",
        "meaning": "반년"
      }
    ],
    "quizReadPrompt": "一時半",
    "quizReadAnswer": "いちじはん",
    "quizReadDistractors": [
      "いちじふん",
      "いちじばん",
      "いっじはん"
    ],
    "quizWritePrompt": "いちじはん [1시 반]",
    "quizWriteAnswer": "一時半",
    "quizWriteDistractors": [
      "一時分",
      "一時間",
      "一時年"
    ]
  },
  {
    "id": "n5_k021",
    "kanji": "今",
    "meaning": "이제 금",
    "onyomi": "コン・キン (콩·킹)",
    "kunyomi": "いま (이마)",
    "group": "num_time",
    "strokes": 4,
    "tip": "今日(きょう), 今朝(けさ)는 특별히 불규칙으로 읽으니 통째로 암기!",
    "examples": [
      {
        "word": "今日",
        "reading": "きょう",
        "meaning": "오늘"
      },
      {
        "word": "今朝",
        "reading": "けさ",
        "meaning": "오늘 아침"
      },
      {
        "word": "今週",
        "reading": "こんしゅう",
        "meaning": "이번 주"
      }
    ],
    "quizReadPrompt": "今朝",
    "quizReadAnswer": "けさ",
    "quizReadDistractors": [
      "こんあさ",
      "いまあさ",
      "きょうあさ"
    ],
    "quizWritePrompt": "けさ [오늘 아침]",
    "quizWriteAnswer": "今朝",
    "quizWriteDistractors": [
      "今日",
      "今晩",
      "今週"
    ]
  },
  {
    "id": "n5_k022",
    "kanji": "午",
    "meaning": "낮 오",
    "onyomi": "ゴ (고)",
    "kunyomi": "うま (참고)",
    "group": "num_time",
    "strokes": 4,
    "tip": "牛(소 우)와 거의 같지만 맨 위 세로획이 가로선을 뚫지 않습니다!",
    "examples": [
      {
        "word": "午前",
        "reading": "ごぜん",
        "meaning": "오전"
      },
      {
        "word": "午後",
        "reading": "ごご",
        "meaning": "오후"
      }
    ],
    "quizReadPrompt": "午前",
    "quizReadAnswer": "ごぜん",
    "quizReadDistractors": [
      "ごご",
      "ぎゅうぜん",
      "うまぜん"
    ],
    "quizWritePrompt": "ごぜん [오전]",
    "quizWriteAnswer": "午前",
    "quizWriteDistractors": [
      "牛前",
      "午後",
      "午今"
    ]
  },
  {
    "id": "n5_k023",
    "kanji": "毎",
    "meaning": "매양 매",
    "onyomi": "マイ (마이)",
    "kunyomi": "ごと (참고)",
    "group": "num_time",
    "strokes": 6,
    "tip": "母(어머니 모) 위에 사람 인(𠂉)을 얹은 모양입니다.",
    "examples": [
      {
        "word": "毎日",
        "reading": "まいにち",
        "meaning": "매일"
      },
      {
        "word": "毎朝",
        "reading": "まいあさ",
        "meaning": "매일 아침"
      },
      {
        "word": "毎週",
        "reading": "まいしゅう",
        "meaning": "매주"
      }
    ],
    "quizReadPrompt": "毎朝",
    "quizReadAnswer": "まいあさ",
    "quizReadDistractors": [
      "まいにち",
      "まいばん",
      "ごあさ"
    ],
    "quizWritePrompt": "まいあさ [매일 아침]",
    "quizWriteAnswer": "毎朝",
    "quizWriteDistractors": [
      "毎晩",
      "毎日",
      "母朝"
    ]
  },
  {
    "id": "n5_k024",
    "kanji": "週",
    "meaning": "돌 주",
    "onyomi": "シュウ (슈-)",
    "kunyomi": "—",
    "group": "num_time",
    "strokes": 11,
    "tip": "주말(週末), 이번 주(今週), 지난주(先週), 다음 주(来週) 세트로!",
    "examples": [
      {
        "word": "今週",
        "reading": "こんしゅう",
        "meaning": "이번 주"
      },
      {
        "word": "来週",
        "reading": "らいしゅう",
        "meaning": "다음 주"
      },
      {
        "word": "先週",
        "reading": "せんしゅう",
        "meaning": "지난주"
      }
    ],
    "quizReadPrompt": "先週",
    "quizReadAnswer": "せんしゅう",
    "quizReadDistractors": [
      "こんしゅう",
      "らいしゅう",
      "せんつう"
    ],
    "quizWritePrompt": "せんしゅう [지난주]",
    "quizWriteAnswer": "先週",
    "quizWriteDistractors": [
      "今週",
      "来週",
      "先月"
    ]
  },
  {
    "id": "n5_k025",
    "kanji": "上",
    "meaning": "위 상",
    "onyomi": "ジョウ (죠-)",
    "kunyomi": "うえ・あ・のぼ (우에·아·노보)",
    "group": "dir_nature",
    "strokes": 3,
    "tip": "上手(잘함)는 じょうず, 上(위)는 うえ로 읽습니다.",
    "examples": [
      {
        "word": "上",
        "reading": "うえ",
        "meaning": "위"
      },
      {
        "word": "上手",
        "reading": "じょうず",
        "meaning": "능숙함·잘함"
      },
      {
        "word": "上る",
        "reading": "のぼる",
        "meaning": "오르다"
      }
    ],
    "quizReadPrompt": "上手",
    "quizReadAnswer": "じょうず",
    "quizReadDistractors": [
      "うわて",
      "じょうて",
      "うえしゅ"
    ],
    "quizWritePrompt": "じょうず [잘함 / 능숙함]",
    "quizWriteAnswer": "上手",
    "quizWriteDistractors": [
      "下手",
      "小手",
      "上人"
    ]
  },
  {
    "id": "n5_k026",
    "kanji": "下",
    "meaning": "아래 하",
    "onyomi": "カ・ゲ (카·게)",
    "kunyomi": "した・さ・くだ (시타·사·쿠다)",
    "group": "dir_nature",
    "strokes": 3,
    "tip": "下手(서투름)는 へた(불규칙 숙자훈!)로 읽습니다.",
    "examples": [
      {
        "word": "下",
        "reading": "した",
        "meaning": "아래"
      },
      {
        "word": "下手",
        "reading": "へた",
        "meaning": "서투름·못함"
      },
      {
        "word": "下さい",
        "reading": "ください",
        "meaning": "~주세요"
      }
    ],
    "quizReadPrompt": "下手",
    "quizReadAnswer": "へた",
    "quizReadDistractors": [
      "したて",
      "げしゅ",
      "かで"
    ],
    "quizWritePrompt": "へた [서투름 / 못함]",
    "quizWriteAnswer": "下手",
    "quizWriteDistractors": [
      "上手",
      "下足",
      "下人"
    ]
  },
  {
    "id": "n5_k027",
    "kanji": "左",
    "meaning": "왼 좌",
    "onyomi": "サ (사)",
    "kunyomi": "ひだり (히다리)",
    "group": "dir_nature",
    "strokes": 5,
    "tip": "아래에 工(장인 공)이 있으면 左(왼쪽)입니다. 右(口)와 구분!",
    "examples": [
      {
        "word": "左",
        "reading": "ひだり",
        "meaning": "왼쪽"
      },
      {
        "word": "左手",
        "reading": "ひだりて",
        "meaning": "왼손"
      },
      {
        "word": "左側",
        "reading": "ひだりがわ",
        "meaning": "왼쪽 편"
      }
    ],
    "quizReadPrompt": "左手",
    "quizReadAnswer": "ひだりて",
    "quizReadDistractors": [
      "みぎて",
      "さて",
      "ひだりしゅ"
    ],
    "quizWritePrompt": "ひだり [왼쪽]",
    "quizWriteAnswer": "左",
    "quizWriteDistractors": [
      "右",
      "工",
      "石"
    ]
  },
  {
    "id": "n5_k028",
    "kanji": "右",
    "meaning": "오른 우",
    "onyomi": "ウ・ユウ (우·유-)",
    "kunyomi": "みぎ (미기)",
    "group": "dir_nature",
    "strokes": 5,
    "tip": "아래에 口(입 구)가 있으면 右(오른쪽). '밥 먹는 손(口)'으로 기억!",
    "examples": [
      {
        "word": "右",
        "reading": "みぎ",
        "meaning": "오른쪽"
      },
      {
        "word": "右手",
        "reading": "みぎて",
        "meaning": "오른손"
      },
      {
        "word": "右折",
        "reading": "うせつ",
        "meaning": "우회전"
      }
    ],
    "quizReadPrompt": "右手",
    "quizReadAnswer": "みぎて",
    "quizReadDistractors": [
      "ひだりて",
      "うて",
      "ゆうて"
    ],
    "quizWritePrompt": "みぎ [오른쪽]",
    "quizWriteAnswer": "右",
    "quizWriteDistractors": [
      "左",
      "石",
      "古"
    ]
  },
  {
    "id": "n5_k029",
    "kanji": "中",
    "meaning": "가운데 중",
    "onyomi": "チュウ (츄-)",
    "kunyomi": "なか (나카)",
    "group": "dir_nature",
    "strokes": 4,
    "tip": "네모 가운데를 세로획이 뚫고 지나가는 모양입니다.",
    "examples": [
      {
        "word": "中",
        "reading": "なか",
        "meaning": "안·가운데"
      },
      {
        "word": "一日中",
        "reading": "いちにちじゅう",
        "meaning": "하루 종일"
      },
      {
        "word": "中国",
        "reading": "ちゅうごく",
        "meaning": "중국"
      }
    ],
    "quizReadPrompt": "中国",
    "quizReadAnswer": "ちゅうごく",
    "quizReadDistractors": [
      "なかぐに",
      "ちゅごく",
      "じゅうごく"
    ],
    "quizWritePrompt": "ちゅうごく [중국]",
    "quizWriteAnswer": "中国",
    "quizWriteDistractors": [
      "外国",
      "四国",
      "本国"
    ]
  },
  {
    "id": "n5_k030",
    "kanji": "外",
    "meaning": "바깥 외",
    "onyomi": "ガイ・ゲ (가이·게)",
    "kunyomi": "そと・ほか (소토·호카)",
    "group": "dir_nature",
    "strokes": 5,
    "tip": "저녁 석(夕) + 점 복(卜). 바깥(外)과 외국(外国)에 자주 쓰입니다.",
    "examples": [
      {
        "word": "外",
        "reading": "そと",
        "meaning": "밖"
      },
      {
        "word": "外国",
        "reading": "がいこく",
        "meaning": "외국"
      },
      {
        "word": "外国人",
        "reading": "がいこくじん",
        "meaning": "외국인"
      }
    ],
    "quizReadPrompt": "外国",
    "quizReadAnswer": "がいこく",
    "quizReadDistractors": [
      "そとくに",
      "がくこく",
      "げこく"
    ],
    "quizWritePrompt": "がいこく [외국]",
    "quizWriteAnswer": "外国",
    "quizWriteDistractors": [
      "中国",
      "外口",
      "内国"
    ]
  },
  {
    "id": "n5_k031",
    "kanji": "前",
    "meaning": "앞 전",
    "onyomi": "ゼン (젠)",
    "kunyomi": "まえ (마에)",
    "group": "dir_nature",
    "strokes": 9,
    "tip": "名前(이름), 午前(오전), 前(앞) 모두 N5 단골 한자입니다.",
    "examples": [
      {
        "word": "前",
        "reading": "まえ",
        "meaning": "앞·전"
      },
      {
        "word": "名前",
        "reading": "なまえ",
        "meaning": "이름"
      },
      {
        "word": "午前",
        "reading": "ごぜん",
        "meaning": "오전"
      }
    ],
    "quizReadPrompt": "名前",
    "quizReadAnswer": "なまえ",
    "quizReadDistractors": [
      "なぜん",
      "めいまえ",
      "なめい"
    ],
    "quizWritePrompt": "なまえ [이름]",
    "quizWriteAnswer": "名前",
    "quizWriteDistractors": [
      "名後",
      "名午",
      "各前"
    ]
  },
  {
    "id": "n5_k032",
    "kanji": "後",
    "meaning": "뒤 후",
    "onyomi": "ゴ・コウ (고·코-)",
    "kunyomi": "あと・うしろ (아토·우시로)",
    "group": "dir_nature",
    "strokes": 9,
    "tip": "뒤쪽 위치는 うしろ, 시간 '후에'는 あと로 읽습니다.",
    "examples": [
      {
        "word": "後ろ",
        "reading": "うしろ",
        "meaning": "뒤"
      },
      {
        "word": "後で",
        "reading": "あとで",
        "meaning": "나중에·후에"
      },
      {
        "word": "午後",
        "reading": "ごご",
        "meaning": "오후"
      }
    ],
    "quizReadPrompt": "午後",
    "quizReadAnswer": "ごご",
    "quizReadDistractors": [
      "ごぜん",
      "ごうしろ",
      "ごあと"
    ],
    "quizWritePrompt": "ごご [오후]",
    "quizWriteAnswer": "午後",
    "quizWriteDistractors": [
      "午前",
      "牛後",
      "午復"
    ]
  },
  {
    "id": "n5_k033",
    "kanji": "東",
    "meaning": "동녘 동",
    "onyomi": "トウ (토-)",
    "kunyomi": "ひがし (히가시)",
    "group": "dir_nature",
    "strokes": 8,
    "tip": "木(나무)에 日(해)가 걸려 해가 뜨는 동쪽! 東京(도쿄)의 앞 글자.",
    "examples": [
      {
        "word": "東",
        "reading": "ひがし",
        "meaning": "동쪽"
      },
      {
        "word": "東京",
        "reading": "とうきょう",
        "meaning": "도쿄"
      },
      {
        "word": "東口",
        "reading": "ひがしぐち",
        "meaning": "동쪽 출구"
      }
    ],
    "quizReadPrompt": "東京",
    "quizReadAnswer": "とうきょう",
    "quizReadDistractors": [
      "とぎょう",
      "ひがしきょう",
      "どうきょう"
    ],
    "quizWritePrompt": "とうきょう [도쿄]",
    "quizWriteAnswer": "東京",
    "quizWriteDistractors": [
      "車京",
      "南京",
      "西京"
    ]
  },
  {
    "id": "n5_k034",
    "kanji": "西",
    "meaning": "서녘 서",
    "onyomi": "セイ・サイ (세-·사이)",
    "kunyomi": "にし (니시)",
    "group": "dir_nature",
    "strokes": 6,
    "tip": "四(넷 사)와 윗부분이 비슷하지만 위 가로획이 한 줄 더 있습니다.",
    "examples": [
      {
        "word": "西",
        "reading": "にし",
        "meaning": "서쪽"
      },
      {
        "word": "西口",
        "reading": "にしぐち",
        "meaning": "서쪽 출구"
      },
      {
        "word": "東西",
        "reading": "とうざい",
        "meaning": "동서"
      }
    ],
    "quizReadPrompt": "西口",
    "quizReadAnswer": "にしぐち",
    "quizReadDistractors": [
      "ひがしぐち",
      "せいぐち",
      "にしくち"
    ],
    "quizWritePrompt": "にしぐち [서쪽 출구]",
    "quizWriteAnswer": "西口",
    "quizWriteDistractors": [
      "東口",
      "四口",
      "南口"
    ]
  },
  {
    "id": "n5_k035",
    "kanji": "南",
    "meaning": "남녘 남",
    "onyomi": "ナン (낭)",
    "kunyomi": "みなみ (미나미)",
    "group": "dir_nature",
    "strokes": 9,
    "tip": "아래쪽이 열리지 않고 양쪽으로 내려온 뒤 안에 羊 모양을 씁니다.",
    "examples": [
      {
        "word": "南",
        "reading": "みなみ",
        "meaning": "남쪽"
      },
      {
        "word": "南口",
        "reading": "みなみぐち",
        "meaning": "남쪽 출구"
      }
    ],
    "quizReadPrompt": "南口",
    "quizReadAnswer": "みなみぐち",
    "quizReadDistractors": [
      "きたぐち",
      "なんぐち",
      "みなみくち"
    ],
    "quizWritePrompt": "みなみぐち [남쪽 출구]",
    "quizWriteAnswer": "南口",
    "quizWriteDistractors": [
      "北口",
      "西口",
      "東口"
    ]
  },
  {
    "id": "n5_k036",
    "kanji": "北",
    "meaning": "북녘 북",
    "onyomi": "ホク (호쿠)",
    "kunyomi": "きた (키타)",
    "group": "dir_nature",
    "strokes": 5,
    "tip": "두 사람이 등을 맞대고 추운 북쪽 바람을 피하는 모습입니다.",
    "examples": [
      {
        "word": "北",
        "reading": "きた",
        "meaning": "북쪽"
      },
      {
        "word": "北口",
        "reading": "きたぐち",
        "meaning": "북쪽 출구"
      },
      {
        "word": "北海道",
        "reading": "ほっかいどう",
        "meaning": "홋카이도"
      }
    ],
    "quizReadPrompt": "北海道",
    "quizReadAnswer": "ほっかいどう",
    "quizReadDistractors": [
      "きたかいどう",
      "ほくかいどう",
      "ほっかいつう"
    ],
    "quizWritePrompt": "ほっかいどう [홋카이도]",
    "quizWriteAnswer": "北海道",
    "quizWriteDistractors": [
      "東海道",
      "南開道",
      "西海道"
    ]
  },
  {
    "id": "n5_k037",
    "kanji": "山",
    "meaning": "메 산",
    "onyomi": "サン (상)",
    "kunyomi": "やま (야마)",
    "group": "dir_nature",
    "strokes": 3,
    "tip": "세 봉우리가 솟은 상형문자. 富士山(후지산)은 さん으로 읽습니다.",
    "examples": [
      {
        "word": "山",
        "reading": "やま",
        "meaning": "산"
      },
      {
        "word": "富士山",
        "reading": "ふじさん",
        "meaning": "후지산"
      }
    ],
    "quizReadPrompt": "富士山",
    "quizReadAnswer": "ふじさん",
    "quizReadDistractors": [
      "ふじやま",
      "ふじざん",
      "ぷじさん"
    ],
    "quizWritePrompt": "やま [산]",
    "quizWriteAnswer": "山",
    "quizWriteDistractors": [
      "川",
      "出",
      "田"
    ]
  },
  {
    "id": "n5_k038",
    "kanji": "川",
    "meaning": "내 천",
    "onyomi": "セン (셍)",
    "kunyomi": "かわ (카와)",
    "group": "dir_nature",
    "strokes": 3,
    "tip": "물줄기가 흐르는 모습. 획 3개를 왼쪽에서 오른쪽으로 씁니다.",
    "examples": [
      {
        "word": "川",
        "reading": "かわ",
        "meaning": "강·냇물"
      },
      {
        "word": "小川",
        "reading": "おがわ",
        "meaning": "시냇물"
      }
    ],
    "quizReadPrompt": "川",
    "quizReadAnswer": "かわ",
    "quizReadDistractors": [
      "やま",
      "いけ",
      "うみ"
    ],
    "quizWritePrompt": "かわ [강]",
    "quizWriteAnswer": "川",
    "quizWriteDistractors": [
      "山",
      "田",
      "州"
    ]
  },
  {
    "id": "n5_k039",
    "kanji": "田",
    "meaning": "밭 전",
    "onyomi": "デン (뎅)",
    "kunyomi": "た (타)",
    "group": "dir_nature",
    "strokes": 5,
    "tip": "논밭을 네 칸으로 나눈 모양. 田中(다나카), 山田(야마다) 등 성씨에 자주 등장!",
    "examples": [
      {
        "word": "田中",
        "reading": "たなか",
        "meaning": "다나카(성)"
      },
      {
        "word": "山田",
        "reading": "やまだ",
        "meaning": "야마다(성)"
      }
    ],
    "quizReadPrompt": "田中",
    "quizReadAnswer": "たなか",
    "quizReadDistractors": [
      "でんちゅう",
      "たじゅう",
      "やまなか"
    ],
    "quizWritePrompt": "たなか [다나카]",
    "quizWriteAnswer": "田中",
    "quizWriteDistractors": [
      "山田",
      "田口",
      "由中"
    ]
  },
  {
    "id": "n5_k040",
    "kanji": "天",
    "meaning": "하늘 천",
    "onyomi": "テン (텡)",
    "kunyomi": "あめ・あま (아메·아마)",
    "group": "dir_nature",
    "strokes": 4,
    "tip": "大(큰 대) 위에 가로획 하나가 더 있으면 天(하늘 천)!",
    "examples": [
      {
        "word": "天気",
        "reading": "てんき",
        "meaning": "날씨"
      },
      {
        "word": "天ぷら",
        "reading": "てんぷら",
        "meaning": "튀김(덴푸라)"
      }
    ],
    "quizReadPrompt": "天気",
    "quizReadAnswer": "てんき",
    "quizReadDistractors": [
      "でんき",
      "あめき",
      "てんぎ"
    ],
    "quizWritePrompt": "てんき [날씨]",
    "quizWriteAnswer": "天気",
    "quizWriteDistractors": [
      "電気",
      "元気",
      "大気"
    ]
  },
  {
    "id": "n5_k041",
    "kanji": "気",
    "meaning": "기운 기",
    "onyomi": "キ・ケ (키·케)",
    "kunyomi": "—",
    "group": "dir_nature",
    "strokes": 6,
    "tip": "天気(날씨), 元気(건강), 電気(전기)처럼 N5 어휘에 빠지지 않습니다.",
    "examples": [
      {
        "word": "元気",
        "reading": "げんき",
        "meaning": "건강함"
      },
      {
        "word": "天気",
        "reading": "てんき",
        "meaning": "날씨"
      },
      {
        "word": "電気",
        "reading": "でんき",
        "meaning": "전기·불"
      }
    ],
    "quizReadPrompt": "元気",
    "quizReadAnswer": "げんき",
    "quizReadDistractors": [
      "けんき",
      "げんぎ",
      "もとき"
    ],
    "quizWritePrompt": "げんき [건강함]",
    "quizWriteAnswer": "元気",
    "quizWriteDistractors": [
      "天気",
      "電気",
      "人気"
    ]
  },
  {
    "id": "n5_k042",
    "kanji": "雨",
    "meaning": "비 우",
    "onyomi": "ウ (우)",
    "kunyomi": "あめ (아메)",
    "group": "dir_nature",
    "strokes": 8,
    "tip": "창밖으로 빗방울 4개가 떨어지는 모습을 그린 글자입니다.",
    "examples": [
      {
        "word": "雨",
        "reading": "あめ",
        "meaning": "비"
      },
      {
        "word": "大雨",
        "reading": "おおあめ",
        "meaning": "폭우"
      }
    ],
    "quizReadPrompt": "大雨",
    "quizReadAnswer": "おおあめ",
    "quizReadDistractors": [
      "だいう",
      "おおゆき",
      "だいあめ"
    ],
    "quizWritePrompt": "あめ [비]",
    "quizWriteAnswer": "雨",
    "quizWriteDistractors": [
      "電",
      "雲",
      "雪"
    ]
  },
  {
    "id": "n5_k043",
    "kanji": "火",
    "meaning": "불 화",
    "onyomi": "カ (카)",
    "kunyomi": "ひ (히)",
    "group": "dir_nature",
    "strokes": 4,
    "tip": "火曜日(화요일)의 앞 글자! 오른쪽·왼쪽 작은 점 2개를 먼저 씁니다.",
    "examples": [
      {
        "word": "火曜日",
        "reading": "かようび",
        "meaning": "화요일"
      },
      {
        "word": "火",
        "reading": "ひ",
        "meaning": "불"
      }
    ],
    "quizReadPrompt": "火曜日",
    "quizReadAnswer": "かようび",
    "quizReadDistractors": [
      "すいようび",
      "ひようび",
      "どようび"
    ],
    "quizWritePrompt": "かようび [화요일]",
    "quizWriteAnswer": "火曜日",
    "quizWriteDistractors": [
      "水曜日",
      "木曜日",
      "金曜日"
    ]
  },
  {
    "id": "n5_k044",
    "kanji": "水",
    "meaning": "물 수",
    "onyomi": "スイ (스이)",
    "kunyomi": "みず (미즈)",
    "group": "dir_nature",
    "strokes": 4,
    "tip": "木(나무 목)와 혼동 주의! 가운데 세로 갈고리에 양쪽 꺾임이 水입니다.",
    "examples": [
      {
        "word": "水",
        "reading": "みず",
        "meaning": "물"
      },
      {
        "word": "水曜日",
        "reading": "すいようび",
        "meaning": "수요일"
      },
      {
        "word": "水泳",
        "reading": "すいえい",
        "meaning": "수영"
      }
    ],
    "quizReadPrompt": "水曜日",
    "quizReadAnswer": "すいようび",
    "quizReadDistractors": [
      "みずようび",
      "かようび",
      "もくようび"
    ],
    "quizWritePrompt": "すいようび [수요일]",
    "quizWriteAnswer": "水曜日",
    "quizWriteDistractors": [
      "火曜日",
      "木曜日",
      "土曜日"
    ]
  },
  {
    "id": "n5_k045",
    "kanji": "木",
    "meaning": "나무 목",
    "onyomi": "モク・ボク (모쿠·보쿠)",
    "kunyomi": "き (키)",
    "group": "dir_nature",
    "strokes": 4,
    "tip": "本(책 본)에서 맨 아래 짧은 가로획이 없으면 木(나무 목)입니다.",
    "examples": [
      {
        "word": "木",
        "reading": "き",
        "meaning": "나무"
      },
      {
        "word": "木曜日",
        "reading": "もくようび",
        "meaning": "목요일"
      }
    ],
    "quizReadPrompt": "木曜日",
    "quizReadAnswer": "もくようび",
    "quizReadDistractors": [
      "きようび",
      "ぼくようび",
      "かようび"
    ],
    "quizWritePrompt": "もくようび [목요일]",
    "quizWriteAnswer": "木曜日",
    "quizWriteDistractors": [
      "本曜日",
      "水曜日",
      "日曜日"
    ]
  },
  {
    "id": "n5_k046",
    "kanji": "金",
    "meaning": "쇠 금 / 돈 금",
    "onyomi": "キン・コン (킹·콩)",
    "kunyomi": "かね (카네)",
    "group": "dir_nature",
    "strokes": 8,
    "tip": "お金(돈)과 金曜日(금요일) 모두 시험 최빈출 단어입니다.",
    "examples": [
      {
        "word": "お金",
        "reading": "おかね",
        "meaning": "돈"
      },
      {
        "word": "金曜日",
        "reading": "きんようび",
        "meaning": "금요일"
      }
    ],
    "quizReadPrompt": "お金",
    "quizReadAnswer": "おかね",
    "quizReadDistractors": [
      "おきん",
      "おがね",
      "おえん"
    ],
    "quizWritePrompt": "おかね [돈]",
    "quizWriteAnswer": "お金",
    "quizWriteDistractors": [
      "お全",
      "お円",
      "お今"
    ]
  },
  {
    "id": "n5_k047",
    "kanji": "土",
    "meaning": "흙 토",
    "onyomi": "ド・ト (도·토)",
    "kunyomi": "つち (츠치)",
    "group": "dir_nature",
    "strokes": 3,
    "tip": "위 가로획이 짧고 아래가 길면 土(흙), 반대로 위가 길면 士(선비)입니다.",
    "examples": [
      {
        "word": "土曜日",
        "reading": "どようび",
        "meaning": "토요일"
      },
      {
        "word": "土",
        "reading": "つち",
        "meaning": "흙"
      }
    ],
    "quizReadPrompt": "土曜日",
    "quizReadAnswer": "どようび",
    "quizReadDistractors": [
      "つちようび",
      "にちようび",
      "もくようび"
    ],
    "quizWritePrompt": "どようび [토요일]",
    "quizWriteAnswer": "土曜日",
    "quizWriteDistractors": [
      "日曜日",
      "士曜日",
      "金曜日"
    ]
  },
  {
    "id": "n5_k048",
    "kanji": "花",
    "meaning": "꽃 화",
    "onyomi": "カ (카)",
    "kunyomi": "はな (하나)",
    "group": "dir_nature",
    "strokes": 7,
    "tip": "초두머리(艹) + 될 화(化). 花見(벚꽃 구경)도 자주 나옵니다.",
    "examples": [
      {
        "word": "花",
        "reading": "はな",
        "meaning": "꽃"
      },
      {
        "word": "花屋",
        "reading": "はなや",
        "meaning": "꽃집"
      },
      {
        "word": "花火",
        "reading": "はなび",
        "meaning": "불꽃놀이"
      }
    ],
    "quizReadPrompt": "花火",
    "quizReadAnswer": "はなび",
    "quizReadDistractors": [
      "はなひ",
      "かか",
      "かび"
    ],
    "quizWritePrompt": "はなや [꽃집]",
    "quizWriteAnswer": "花屋",
    "quizWriteDistractors": [
      "本屋",
      "茶屋",
      "花店"
    ]
  },
  {
    "id": "n5_k049",
    "kanji": "人",
    "meaning": "사람 인",
    "onyomi": "ジン・ニン (징·닝)",
    "kunyomi": "ひと (히토)",
    "group": "person_body",
    "strokes": 2,
    "tip": "국적은 じん(韓国人), 사람 수는 にん(三人), 혼자·둘은 ひとり·ふたり!",
    "examples": [
      {
        "word": "人",
        "reading": "ひと",
        "meaning": "사람"
      },
      {
        "word": "韓国人",
        "reading": "かんこくじん",
        "meaning": "한국인"
      },
      {
        "word": "三人",
        "reading": "さんにん",
        "meaning": "3명"
      }
    ],
    "quizReadPrompt": "外国人",
    "quizReadAnswer": "がいこくじん",
    "quizReadDistractors": [
      "がいこくにん",
      "がいこくひと",
      "そとくにじん"
    ],
    "quizWritePrompt": "かんこくじん [한국인]",
    "quizWriteAnswer": "韓国人",
    "quizWriteDistractors": [
      "韓国入",
      "韓国八",
      "日本人"
    ]
  },
  {
    "id": "n5_k050",
    "kanji": "子",
    "meaning": "아들 자",
    "onyomi": "シ・ス (시·스)",
    "kunyomi": "こ (코)",
    "group": "person_body",
    "strokes": 3,
    "tip": "子供(아이), 男の子(남자아이), 女の子(여자아이)로 자주 쓰입니다.",
    "examples": [
      {
        "word": "子供",
        "reading": "こども",
        "meaning": "아이"
      },
      {
        "word": "女の子",
        "reading": "おんなのこ",
        "meaning": "여자아이"
      }
    ],
    "quizReadPrompt": "子供",
    "quizReadAnswer": "こども",
    "quizReadDistractors": [
      "しども",
      "ことぼ",
      "こどもの"
    ],
    "quizWritePrompt": "こども [아이]",
    "quizWriteAnswer": "子供",
    "quizWriteDistractors": [
      "予供",
      "子共",
      "小供"
    ]
  },
  {
    "id": "n5_k051",
    "kanji": "男",
    "meaning": "사내 남",
    "onyomi": "ダン・ナン (당·낭)",
    "kunyomi": "おとこ (오토코)",
    "group": "person_body",
    "strokes": 7,
    "tip": "밭(田)에서 힘(力)을 써서 일하는 사람 = 남자(男)!",
    "examples": [
      {
        "word": "男",
        "reading": "おとこ",
        "meaning": "남자"
      },
      {
        "word": "男の人",
        "reading": "おとこのひと",
        "meaning": "남자(분)"
      },
      {
        "word": "男性",
        "reading": "だんせい",
        "meaning": "남성"
      }
    ],
    "quizReadPrompt": "男の人",
    "quizReadAnswer": "おとこのひと",
    "quizReadDistractors": [
      "おんなのひと",
      "だんのひと",
      "おとこのじん"
    ],
    "quizWritePrompt": "おとこのひと [남자]",
    "quizWriteAnswer": "男の人",
    "quizWriteDistractors": [
      "女の人",
      "子の人",
      "田の人"
    ]
  },
  {
    "id": "n5_k052",
    "kanji": "女",
    "meaning": "계집 녀",
    "onyomi": "ジョ・ニョ (죠·뇨)",
    "kunyomi": "おんな (온나)",
    "group": "person_body",
    "strokes": 3,
    "tip": "안정적으로 쓰려면 맨 위 꺾이는 획과 삐침의 균형을 맞춰 보세요.",
    "examples": [
      {
        "word": "女",
        "reading": "おんな",
        "meaning": "여자"
      },
      {
        "word": "女の人",
        "reading": "おんなのひと",
        "meaning": "여자(분)"
      },
      {
        "word": "女性",
        "reading": "じょせい",
        "meaning": "여성"
      }
    ],
    "quizReadPrompt": "女の子",
    "quizReadAnswer": "おんなのこ",
    "quizReadDistractors": [
      "おとこのこ",
      "じょのし",
      "おんなご"
    ],
    "quizWritePrompt": "おんなのこ [여자아이]",
    "quizWriteAnswer": "女の子",
    "quizWriteDistractors": [
      "男の子",
      "友の子",
      "女子"
    ]
  },
  {
    "id": "n5_k053",
    "kanji": "父",
    "meaning": "아비 부",
    "onyomi": "フ (후)",
    "kunyomi": "ちち (치치)",
    "group": "person_body",
    "strokes": 4,
    "tip": "내 아버지는 ちち, 남의 아버지나 부를 때는 お父さん(おとうさん)!",
    "examples": [
      {
        "word": "父",
        "reading": "ちち",
        "meaning": "아버지(내)"
      },
      {
        "word": "お父さん",
        "reading": "おとうさん",
        "meaning": "아버님·아빠"
      }
    ],
    "quizReadPrompt": "お父さん",
    "quizReadAnswer": "おとうさん",
    "quizReadDistractors": [
      "おちちさん",
      "おふさん",
      "おかあさん"
    ],
    "quizWritePrompt": "おとうさん [아버님]",
    "quizWriteAnswer": "お父さん",
    "quizWriteDistractors": [
      "お母さん",
      "お兄さん",
      "お交さん"
    ]
  },
  {
    "id": "n5_k054",
    "kanji": "母",
    "meaning": "어미 모",
    "onyomi": "ボ (보)",
    "kunyomi": "はは (하하)",
    "group": "person_body",
    "strokes": 5,
    "tip": "毎(매양 매)의 아래쪽과 같습니다. お母さん(おかあさん)으로 읽어요.",
    "examples": [
      {
        "word": "母",
        "reading": "はは",
        "meaning": "어머니(내)"
      },
      {
        "word": "お母さん",
        "reading": "おかあさん",
        "meaning": "어머님·엄마"
      }
    ],
    "quizReadPrompt": "お母さん",
    "quizReadAnswer": "おかあさん",
    "quizReadDistractors": [
      "おははさん",
      "おとうさん",
      "おばあさん"
    ],
    "quizWritePrompt": "おかあさん [어머님]",
    "quizWriteAnswer": "お母さん",
    "quizWriteDistractors": [
      "お父さん",
      "お姉さん",
      "お毎さん"
    ]
  },
  {
    "id": "n5_k055",
    "kanji": "友",
    "meaning": "벗 우",
    "onyomi": "ユウ (유-)",
    "kunyomi": "とも (토모)",
    "group": "person_body",
    "strokes": 4,
    "tip": "左(왼쪽)와 윗부분이 닮았지만 아래에 又(또 우)가 붙습니다.",
    "examples": [
      {
        "word": "友達",
        "reading": "ともだち",
        "meaning": "친구"
      },
      {
        "word": "友人",
        "reading": "ゆうじん",
        "meaning": "친구(격식)"
      }
    ],
    "quizReadPrompt": "友達",
    "quizReadAnswer": "ともだち",
    "quizReadDistractors": [
      "ゆうだち",
      "ともたち",
      "とものたち"
    ],
    "quizWritePrompt": "ともだち [친구]",
    "quizWriteAnswer": "友達",
    "quizWriteDistractors": [
      "左達",
      "友遠",
      "反達"
    ]
  },
  {
    "id": "n5_k056",
    "kanji": "先",
    "meaning": "먼저 선",
    "onyomi": "セン (센)",
    "kunyomi": "さき (사키)",
    "group": "person_body",
    "strokes": 6,
    "tip": "先生(선생님), 先週(지난주), 先月(지난달)에 모두 쓰입니다.",
    "examples": [
      {
        "word": "先生",
        "reading": "せんせい",
        "meaning": "선생님"
      },
      {
        "word": "先週",
        "reading": "せんしゅう",
        "meaning": "지난주"
      },
      {
        "word": "先月",
        "reading": "せんげつ",
        "meaning": "지난달"
      }
    ],
    "quizReadPrompt": "先生",
    "quizReadAnswer": "せんせい",
    "quizReadDistractors": [
      "さきせい",
      "せんしょう",
      "ぜんせい"
    ],
    "quizWritePrompt": "せんせい [선생님]",
    "quizWriteAnswer": "先生",
    "quizWriteDistractors": [
      "学生",
      "出生",
      "先牛"
    ]
  },
  {
    "id": "n5_k057",
    "kanji": "生",
    "meaning": "날 생",
    "onyomi": "セイ・ショウ (세-·쇼-)",
    "kunyomi": "い・う・なま (이·우·나마)",
    "group": "person_body",
    "strokes": 5,
    "tip": "学生(학생), 先生(선생님), 誕生日(생일)처럼 활용 범위가 가장 넓습니다.",
    "examples": [
      {
        "word": "学生",
        "reading": "がくせい",
        "meaning": "학생"
      },
      {
        "word": "誕生日",
        "reading": "たんじょうび",
        "meaning": "생일"
      },
      {
        "word": "生まれる",
        "reading": "うまれる",
        "meaning": "태어나다"
      }
    ],
    "quizReadPrompt": "学生",
    "quizReadAnswer": "がくせい",
    "quizReadDistractors": [
      "かくせい",
      "がくしょう",
      "がくいき"
    ],
    "quizWritePrompt": "がくせい [학생]",
    "quizWriteAnswer": "学生",
    "quizWriteDistractors": [
      "先生",
      "学校",
      "牛生"
    ]
  },
  {
    "id": "n5_k058",
    "kanji": "名",
    "meaning": "이름 명",
    "onyomi": "メイ・ミョウ (메-·묘-)",
    "kunyomi": "な (나)",
    "group": "person_body",
    "strokes": 6,
    "tip": "夕(저녁 석) + 口(입 구). 밤에 자기 이름을 입으로 부르는 모습!",
    "examples": [
      {
        "word": "名前",
        "reading": "なまえ",
        "meaning": "이름"
      },
      {
        "word": "有名",
        "reading": "ゆうめい",
        "meaning": "유명함"
      }
    ],
    "quizReadPrompt": "有名",
    "quizReadAnswer": "ゆうめい",
    "quizReadDistractors": [
      "ゆうな",
      "ゆめい",
      "うめい"
    ],
    "quizWritePrompt": "ゆうめい [유명함]",
    "quizWriteAnswer": "有名",
    "quizWriteDistractors": [
      "有前",
      "各名",
      "友名"
    ]
  },
  {
    "id": "n5_k059",
    "kanji": "目",
    "meaning": "눈 목",
    "onyomi": "モク (모쿠)",
    "kunyomi": "め (메)",
    "group": "person_body",
    "strokes": 5,
    "tip": "日(날 일)는 가로획 1개, 目(눈 목)는 안쪽 가로획이 2개입니다.",
    "examples": [
      {
        "word": "目",
        "reading": "め",
        "meaning": "눈"
      },
      {
        "word": "一日目",
        "reading": "いちにちめ",
        "meaning": "첫째 날"
      }
    ],
    "quizReadPrompt": "目",
    "quizReadAnswer": "め",
    "quizReadDistractors": [
      "みみ",
      "くち",
      "て"
    ],
    "quizWritePrompt": "め [눈]",
    "quizWriteAnswer": "目",
    "quizWriteDistractors": [
      "日",
      "白",
      "耳"
    ]
  },
  {
    "id": "n5_k060",
    "kanji": "耳",
    "meaning": "귀 이",
    "onyomi": "ジ (지)",
    "kunyomi": "みみ (미미)",
    "group": "person_body",
    "strokes": 6,
    "tip": "가장 긴 아래 가로획이 오른쪽 끝으로 삐져나오는 모양을 기억하세요.",
    "examples": [
      {
        "word": "耳",
        "reading": "みみ",
        "meaning": "귀"
      },
      {
        "word": "耳が痛い",
        "reading": "みみがいたい",
        "meaning": "귀가 아프다"
      }
    ],
    "quizReadPrompt": "耳",
    "quizReadAnswer": "みみ",
    "quizReadDistractors": [
      "め",
      "くち",
      "あし"
    ],
    "quizWritePrompt": "みみ [귀]",
    "quizWriteAnswer": "耳",
    "quizWriteDistractors": [
      "目",
      "口",
      "見"
    ]
  },
  {
    "id": "n5_k061",
    "kanji": "口",
    "meaning": "입 구",
    "onyomi": "コウ・ク (코-·쿠)",
    "kunyomi": "くち・ぐち (쿠치·구치)",
    "group": "person_body",
    "strokes": 3,
    "tip": "入口(いりぐち), 出口(でぐち), 北口(きたぐち)처럼 뒷자리에 오면 탁음(ぐち)!",
    "examples": [
      {
        "word": "口",
        "reading": "くち",
        "meaning": "입"
      },
      {
        "word": "入口",
        "reading": "いりぐち",
        "meaning": "입구"
      },
      {
        "word": "出口",
        "reading": "でぐち",
        "meaning": "출구"
      }
    ],
    "quizReadPrompt": "入口",
    "quizReadAnswer": "いりぐち",
    "quizReadDistractors": [
      "いりくち",
      "にゅうこう",
      "はいりぐち"
    ],
    "quizWritePrompt": "いりぐち [입구]",
    "quizWriteAnswer": "入口",
    "quizWriteDistractors": [
      "出口",
      "人口",
      "入日"
    ]
  },
  {
    "id": "n5_k062",
    "kanji": "手",
    "meaning": "손 수",
    "onyomi": "シュ (슈)",
    "kunyomi": "て (테)",
    "group": "person_body",
    "strokes": 4,
    "tip": "手紙(편지), 切手(우표), 上手(잘함), 下手(못함)에 모두 들어갑니다.",
    "examples": [
      {
        "word": "手",
        "reading": "て",
        "meaning": "손"
      },
      {
        "word": "手紙",
        "reading": "てがみ",
        "meaning": "편지"
      },
      {
        "word": "切手",
        "reading": "きって",
        "meaning": "우표"
      }
    ],
    "quizReadPrompt": "切手",
    "quizReadAnswer": "きって",
    "quizReadDistractors": [
      "きってがみ",
      "せつしゅ",
      "きりて"
    ],
    "quizWritePrompt": "きって [우표]",
    "quizWriteAnswer": "切手",
    "quizWriteDistractors": [
      "手紙",
      "切口",
      "千手"
    ]
  },
  {
    "id": "n5_k063",
    "kanji": "足",
    "meaning": "발 족",
    "onyomi": "ソク (소쿠)",
    "kunyomi": "あし・た (아시·타)",
    "group": "person_body",
    "strokes": 7,
    "tip": "口(입) 아래에 멈출 지(止)의 변형. '다리·발' 외에 '충분하다(足りる)'도!",
    "examples": [
      {
        "word": "足",
        "reading": "あし",
        "meaning": "다리·발"
      },
      {
        "word": "足りる",
        "reading": "たりる",
        "meaning": "충분하다"
      }
    ],
    "quizReadPrompt": "足",
    "quizReadAnswer": "あし",
    "quizReadDistractors": [
      "て",
      "みみ",
      "め"
    ],
    "quizWritePrompt": "あし [다리 / 발]",
    "quizWriteAnswer": "足",
    "quizWriteDistractors": [
      "口",
      "走",
      "定"
    ]
  },
  {
    "id": "n5_k064",
    "kanji": "力",
    "meaning": "힘 력",
    "onyomi": "リョク・リキ (료쿠·리키)",
    "kunyomi": "ちから (치카라)",
    "group": "person_body",
    "strokes": 2,
    "tip": "가타카나 カ(카)와 닮았지만 한자 力은 오른쪽 획 끝이 안쪽으로 갈고리집니다.",
    "examples": [
      {
        "word": "力",
        "reading": "ちから",
        "meaning": "힘"
      },
      {
        "word": "体力",
        "reading": "たいりょく",
        "meaning": "체력"
      }
    ],
    "quizReadPrompt": "力",
    "quizReadAnswer": "ちから",
    "quizReadDistractors": [
      "かたな",
      "かり",
      "りき"
    ],
    "quizWritePrompt": "ちから [힘]",
    "quizWriteAnswer": "力",
    "quizWriteDistractors": [
      "刀",
      "方",
      "九"
    ]
  },
  {
    "id": "n5_k065",
    "kanji": "魚",
    "meaning": "물고기 어",
    "onyomi": "ギョ (교)",
    "kunyomi": "さかな (사카나)",
    "group": "person_body",
    "strokes": 11,
    "tip": "아래 점 4개(灬)를 물고기 지느러미·비늘로 연상해 외워 보세요.",
    "examples": [
      {
        "word": "魚",
        "reading": "さかな",
        "meaning": "생선·물고기"
      },
      {
        "word": "魚屋",
        "reading": "さかなや",
        "meaning": "생선가게"
      }
    ],
    "quizReadPrompt": "魚屋",
    "quizReadAnswer": "さかなや",
    "quizReadDistractors": [
      "さかなてん",
      "ぎょや",
      "とりや"
    ],
    "quizWritePrompt": "さかな [생선]",
    "quizWriteAnswer": "魚",
    "quizWriteDistractors": [
      "鳥",
      "肉",
      "角"
    ]
  },
  {
    "id": "n5_k066",
    "kanji": "何",
    "meaning": "어찌 하",
    "onyomi": "カ (카)",
    "kunyomi": "なに・なん (나니·난)",
    "group": "person_body",
    "strokes": 7,
    "tip": "何ですか(なんですか), 何時(なんじ), 何が(なにが) — 뒤 글자 소리로 구분!",
    "examples": [
      {
        "word": "何",
        "reading": "なに",
        "meaning": "무엇"
      },
      {
        "word": "何時",
        "reading": "なんじ",
        "meaning": "몇 시"
      },
      {
        "word": "何人",
        "reading": "なんにん",
        "meaning": "몇 명"
      }
    ],
    "quizReadPrompt": "何人",
    "quizReadAnswer": "なんにん",
    "quizReadDistractors": [
      "なににん",
      "なんじん",
      "ななにん"
    ],
    "quizWritePrompt": "なんじ [몇 시]",
    "quizWriteAnswer": "何時",
    "quizWriteDistractors": [
      "今時",
      "何日",
      "何分"
    ]
  },
  {
    "id": "n5_k067",
    "kanji": "行",
    "meaning": "갈 행",
    "onyomi": "コウ・ギョウ (코-·교-)",
    "kunyomi": "い・ゆ (이·유)",
    "group": "action_adj",
    "strokes": 6,
    "tip": "旅行(여행)은 りょこう, 銀行(은행)은 ぎんこう로 탁음 주의!",
    "examples": [
      {
        "word": "行く",
        "reading": "いく",
        "meaning": "가다"
      },
      {
        "word": "旅行",
        "reading": "りょこう",
        "meaning": "여행"
      },
      {
        "word": "銀行",
        "reading": "ぎんこう",
        "meaning": "은행"
      }
    ],
    "quizReadPrompt": "銀行",
    "quizReadAnswer": "ぎんこう",
    "quizReadDistractors": [
      "ぎんいく",
      "きんこう",
      "ぎんぎょう"
    ],
    "quizWritePrompt": "りょこう [여행]",
    "quizWriteAnswer": "旅行",
    "quizWriteDistractors": [
      "銀行",
      "旅先",
      "方行"
    ]
  },
  {
    "id": "n5_k068",
    "kanji": "来",
    "meaning": "올 래",
    "onyomi": "ライ (라이)",
    "kunyomi": "く・き・こ (쿠·키·코)",
    "group": "action_adj",
    "strokes": 7,
    "tip": "来週(다음 주), 来月(다음 달), 来年(내년)과 来る(오다)에 필수!",
    "examples": [
      {
        "word": "来る",
        "reading": "くる",
        "meaning": "오다"
      },
      {
        "word": "来週",
        "reading": "らいしゅう",
        "meaning": "다음 주"
      },
      {
        "word": "来年",
        "reading": "らいねん",
        "meaning": "내년"
      }
    ],
    "quizReadPrompt": "来る",
    "quizReadAnswer": "くる",
    "quizReadDistractors": [
      "いく",
      "みる",
      "かえる"
    ],
    "quizWritePrompt": "らいねん [내년]",
    "quizWriteAnswer": "来年",
    "quizWriteDistractors": [
      "去年",
      "今年",
      "未年"
    ]
  },
  {
    "id": "n5_k069",
    "kanji": "帰",
    "meaning": "돌아갈 귀",
    "onyomi": "キ (키)",
    "kunyomi": "かえ (카에)",
    "group": "action_adj",
    "strokes": 10,
    "tip": "'집에 돌아가다(帰る)'로 N5 청해·독해에서 매우 자주 나옵니다.",
    "examples": [
      {
        "word": "帰る",
        "reading": "かえる",
        "meaning": "돌아가다"
      },
      {
        "word": "帰国",
        "reading": "きこく",
        "meaning": "귀국"
      }
    ],
    "quizReadPrompt": "帰る",
    "quizReadAnswer": "かえる",
    "quizReadDistractors": [
      "くる",
      "いく",
      "きる"
    ],
    "quizWritePrompt": "かえる [돌아가다]",
    "quizWriteAnswer": "帰る",
    "quizWriteDistractors": [
      "入る",
      "切る",
      "返る"
    ]
  },
  {
    "id": "n5_k070",
    "kanji": "出",
    "meaning": "날 출",
    "onyomi": "シュツ (슈츠)",
    "kunyomi": "で・だ (데·다)",
    "group": "action_adj",
    "strokes": 5,
    "tip": "山(산) 두 개를 겹친 모양! 出る(나가다), 出す(내다), 出口(출구)로 확장.",
    "examples": [
      {
        "word": "出る",
        "reading": "でる",
        "meaning": "나가다"
      },
      {
        "word": "出口",
        "reading": "でぐち",
        "meaning": "출구"
      },
      {
        "word": "出す",
        "reading": "だす",
        "meaning": "내다·제출"
      }
    ],
    "quizReadPrompt": "出口",
    "quizReadAnswer": "でぐち",
    "quizReadDistractors": [
      "いりぐち",
      "でくち",
      "しゅっこう"
    ],
    "quizWritePrompt": "でぐち [출구]",
    "quizWriteAnswer": "出口",
    "quizWriteDistractors": [
      "入口",
      "山口",
      "田口"
    ]
  },
  {
    "id": "n5_k071",
    "kanji": "入",
    "meaning": "들 입",
    "onyomi": "ニュウ (뉴-)",
    "kunyomi": "はい・い (하이·이)",
    "group": "action_adj",
    "strokes": 2,
    "tip": "人(사람)과 비슷하지만 위쪽 오른쪽 획이 위로 살짝 삐져나와 겹칩니다.",
    "examples": [
      {
        "word": "入る",
        "reading": "はいる",
        "meaning": "들어가다"
      },
      {
        "word": "入口",
        "reading": "いりぐち",
        "meaning": "입구"
      },
      {
        "word": "入れる",
        "reading": "いれる",
        "meaning": "넣다"
      }
    ],
    "quizReadPrompt": "入る",
    "quizReadAnswer": "はいる",
    "quizReadDistractors": [
      "でる",
      "いれる",
      "かえる"
    ],
    "quizWritePrompt": "はいる [들어가다]",
    "quizWriteAnswer": "入る",
    "quizWriteDistractors": [
      "出る",
      "人る",
      "八る"
    ]
  },
  {
    "id": "n5_k072",
    "kanji": "立",
    "meaning": "설 립",
    "onyomi": "リツ (리츠)",
    "kunyomi": "た (타)",
    "group": "action_adj",
    "strokes": 5,
    "tip": "두 발로 똑바로 땅 위에 서 있는 사람 모습입니다.",
    "examples": [
      {
        "word": "立つ",
        "reading": "たつ",
        "meaning": "서다"
      },
      {
        "word": "国立",
        "reading": "こくりつ",
        "meaning": "국립"
      }
    ],
    "quizReadPrompt": "立つ",
    "quizReadAnswer": "たつ",
    "quizReadDistractors": [
      "すわる",
      "まつ",
      "うつ"
    ],
    "quizWritePrompt": "たつ [서다]",
    "quizWriteAnswer": "立つ",
    "quizWriteDistractors": [
      "待つ",
      "座る",
      "出つ"
    ]
  },
  {
    "id": "n5_k073",
    "kanji": "休",
    "meaning": "쉴 휴",
    "onyomi": "キュウ (큐-)",
    "kunyomi": "やす (야스)",
    "group": "action_adj",
    "strokes": 6,
    "tip": "사람(亻)이 나무(木) 옆에 기대어 쉰다(休) = 정말 쉬운 회의문자!",
    "examples": [
      {
        "word": "休む",
        "reading": "やすむ",
        "meaning": "쉬다"
      },
      {
        "word": "休み",
        "reading": "やすみ",
        "meaning": "휴일"
      },
      {
        "word": "夏休み",
        "reading": "なつやすみ",
        "meaning": "여름방학"
      }
    ],
    "quizReadPrompt": "夏休み",
    "quizReadAnswer": "なつやすみ",
    "quizReadDistractors": [
      "ふゆやすみ",
      "はるやすみ",
      "なつきゅうみ"
    ],
    "quizWritePrompt": "やすみ [휴일]",
    "quizWriteAnswer": "休み",
    "quizWriteDistractors": [
      "体み",
      "木み",
      "本み"
    ]
  },
  {
    "id": "n5_k074",
    "kanji": "見",
    "meaning": "볼 견",
    "onyomi": "ケン (켄)",
    "kunyomi": "み (미)",
    "group": "action_adj",
    "strokes": 7,
    "tip": "目(눈)에 다리(儿)가 달린 글자! 貝(조개 패)와 아래 모양을 구분하세요.",
    "examples": [
      {
        "word": "見る",
        "reading": "みる",
        "meaning": "보다"
      },
      {
        "word": "見せる",
        "reading": "みせる",
        "meaning": "보여주다"
      },
      {
        "word": "花見",
        "reading": "はなみ",
        "meaning": "꽃구경"
      }
    ],
    "quizReadPrompt": "見る",
    "quizReadAnswer": "みる",
    "quizReadDistractors": [
      "きく",
      "よむ",
      "かう"
    ],
    "quizWritePrompt": "みる [보다]",
    "quizWriteAnswer": "見る",
    "quizWriteDistractors": [
      "貝る",
      "耳る",
      "目る"
    ]
  },
  {
    "id": "n5_k075",
    "kanji": "聞",
    "meaning": "들을 문",
    "onyomi": "ブン・モン (붕·몽)",
    "kunyomi": "き (키)",
    "group": "action_adj",
    "strokes": 14,
    "tip": "문(門) 사이에 귀(耳)를 대고 소리를 듣는다(聞)! 新聞(신문)에도 쓰임.",
    "examples": [
      {
        "word": "聞く",
        "reading": "きく",
        "meaning": "듣다·묻다"
      },
      {
        "word": "新聞",
        "reading": "しんぶん",
        "meaning": "신문"
      }
    ],
    "quizReadPrompt": "新聞",
    "quizReadAnswer": "しんぶん",
    "quizReadDistractors": [
      "しんきく",
      "しんもん",
      "あたらきく"
    ],
    "quizWritePrompt": "しんぶん [신문]",
    "quizWriteAnswer": "新聞",
    "quizWriteDistractors": [
      "新間",
      "新問",
      "新見"
    ]
  },
  {
    "id": "n5_k076",
    "kanji": "読",
    "meaning": "읽을 독",
    "onyomi": "ドク (도쿠)",
    "kunyomi": "よ (요)",
    "group": "action_adj",
    "strokes": 14,
    "tip": "말씀 언(言) + 팔 매(売). 소리 내어 읽다(読む)!",
    "examples": [
      {
        "word": "読む",
        "reading": "よむ",
        "meaning": "읽다"
      },
      {
        "word": "読書",
        "reading": "どくしょ",
        "meaning": "독서"
      }
    ],
    "quizReadPrompt": "読む",
    "quizReadAnswer": "よむ",
    "quizReadDistractors": [
      "かく",
      "きく",
      "いう"
    ],
    "quizWritePrompt": "よむ [읽다]",
    "quizWriteAnswer": "読む",
    "quizWriteDistractors": [
      "書く",
      "話む",
      "語む"
    ]
  },
  {
    "id": "n5_k077",
    "kanji": "書",
    "meaning": "쓸 서",
    "onyomi": "ショ (쇼)",
    "kunyomi": "か (카)",
    "group": "action_adj",
    "strokes": 10,
    "tip": "위쪽이 붓을 쥔 손, 아래가 종이(日). 辞書(사전)·図書館(도서관) 단골!",
    "examples": [
      {
        "word": "書く",
        "reading": "かく",
        "meaning": "쓰다"
      },
      {
        "word": "辞書",
        "reading": "じしょ",
        "meaning": "사전"
      },
      {
        "word": "図書館",
        "reading": "としょかん",
        "meaning": "도서관"
      }
    ],
    "quizReadPrompt": "辞書",
    "quizReadAnswer": "じしょ",
    "quizReadDistractors": [
      "じかく",
      "じじょ",
      "じしゅ"
    ],
    "quizWritePrompt": "じしょ [사전]",
    "quizWriteAnswer": "辞書",
    "quizWriteDistractors": [
      "図書",
      "語書",
      "読署"
    ]
  },
  {
    "id": "n5_k078",
    "kanji": "話",
    "meaning": "말씀 화",
    "onyomi": "ワ (와)",
    "kunyomi": "はな・はなし (하나·하나시)",
    "group": "action_adj",
    "strokes": 13,
    "tip": "言(말씀 언) + 舌(혀 설). 電話(전화), 話す(이야기하다)!",
    "examples": [
      {
        "word": "話す",
        "reading": "はなす",
        "meaning": "말하다"
      },
      {
        "word": "電話",
        "reading": "でんわ",
        "meaning": "전화"
      },
      {
        "word": "話",
        "reading": "はなし",
        "meaning": "이야기"
      }
    ],
    "quizReadPrompt": "電話",
    "quizReadAnswer": "でんわ",
    "quizReadDistractors": [
      "でんご",
      "てんわ",
      "でんはな"
    ],
    "quizWritePrompt": "でんわ [전화]",
    "quizWriteAnswer": "電話",
    "quizWriteDistractors": [
      "電語",
      "電車",
      "電気"
    ]
  },
  {
    "id": "n5_k079",
    "kanji": "食",
    "meaning": "밥 식",
    "onyomi": "ショク (쇼쿠)",
    "kunyomi": "た (타)",
    "group": "action_adj",
    "strokes": 9,
    "tip": "食べる(먹다), 食事(식사), 食堂(식당)에 모두 쓰이는 필수 한자!",
    "examples": [
      {
        "word": "食べる",
        "reading": "たべる",
        "meaning": "먹다"
      },
      {
        "word": "食べ物",
        "reading": "たべもの",
        "meaning": "음식"
      },
      {
        "word": "食事",
        "reading": "しょくじ",
        "meaning": "식사"
      }
    ],
    "quizReadPrompt": "食べ物",
    "quizReadAnswer": "たべもの",
    "quizReadDistractors": [
      "のみもの",
      "しょくぶつ",
      "たべぶつ"
    ],
    "quizWritePrompt": "たべもの [음식]",
    "quizWriteAnswer": "食べ物",
    "quizWriteDistractors": [
      "飲み物",
      "買い物",
      "食の物"
    ]
  },
  {
    "id": "n5_k080",
    "kanji": "飲",
    "meaning": "마실 음",
    "onyomi": "イン (잉)",
    "kunyomi": "の (노)",
    "group": "action_adj",
    "strokes": 12,
    "tip": "식(飠) + 하품 흠(欠). 입을 벌리고 물을 마시는 모습입니다.",
    "examples": [
      {
        "word": "飲む",
        "reading": "のむ",
        "meaning": "마시다"
      },
      {
        "word": "飲み物",
        "reading": "のみもの",
        "meaning": "음료"
      }
    ],
    "quizReadPrompt": "飲み物",
    "quizReadAnswer": "のみもの",
    "quizReadDistractors": [
      "たべもの",
      "いんぶつ",
      "のぶつ"
    ],
    "quizWritePrompt": "のみもの [음료]",
    "quizWriteAnswer": "飲み物",
    "quizWriteDistractors": [
      "食べ物",
      "買い物",
      "読物"
    ]
  },
  {
    "id": "n5_k081",
    "kanji": "買",
    "meaning": "살 매",
    "onyomi": "バイ (바이)",
    "kunyomi": "か (카)",
    "group": "action_adj",
    "strokes": 12,
    "tip": "그물 망(罒) 아래 조개·돈(貝). 買う(사다) / 買い物(쇼핑)!",
    "examples": [
      {
        "word": "買う",
        "reading": "かう",
        "meaning": "사다"
      },
      {
        "word": "買い物",
        "reading": "かいもの",
        "meaning": "쇼핑"
      }
    ],
    "quizReadPrompt": "買い物",
    "quizReadAnswer": "かいもの",
    "quizReadDistractors": [
      "かもの",
      "ばいぶつ",
      "あうもの"
    ],
    "quizWritePrompt": "かう [사다]",
    "quizWriteAnswer": "買う",
    "quizWriteDistractors": [
      "売う",
      "見う",
      "貝う"
    ]
  },
  {
    "id": "n5_k082",
    "kanji": "大",
    "meaning": "큰 대",
    "onyomi": "ダイ・タイ (다이·타이)",
    "kunyomi": "おお (오-)",
    "group": "action_adj",
    "strokes": 3,
    "tip": "犬(개 견)과 太(굵을 태)는 점이 1개씩 있지만 大(큰 대)는 점이 없습니다.",
    "examples": [
      {
        "word": "大きい",
        "reading": "おおきい",
        "meaning": "크다"
      },
      {
        "word": "大学",
        "reading": "だいがく",
        "meaning": "대학교"
      },
      {
        "word": "大変",
        "reading": "たいへん",
        "meaning": "힘듦·큰일"
      }
    ],
    "quizReadPrompt": "大学",
    "quizReadAnswer": "だいがく",
    "quizReadDistractors": [
      "たいがく",
      "おおがく",
      "だいがっ"
    ],
    "quizWritePrompt": "だいがく [대학교]",
    "quizWriteAnswer": "大学",
    "quizWriteDistractors": [
      "犬学",
      "太学",
      "中学"
    ]
  },
  {
    "id": "n5_k083",
    "kanji": "小",
    "meaning": "작을 소",
    "onyomi": "ショウ (쇼-)",
    "kunyomi": "ちい・こ (치-·코)",
    "group": "action_adj",
    "strokes": 3,
    "tip": "小学校(초등학교), 小さい(작다). 가운데 갈고리를 먼저 씁니다.",
    "examples": [
      {
        "word": "小さい",
        "reading": "ちいさい",
        "meaning": "작다"
      },
      {
        "word": "小学校",
        "reading": "しょうがっこう",
        "meaning": "초등학교"
      }
    ],
    "quizReadPrompt": "小さい",
    "quizReadAnswer": "ちいさい",
    "quizReadDistractors": [
      "おおきい",
      "ちさい",
      "しょうさい"
    ],
    "quizWritePrompt": "ちいさい [작다]",
    "quizWriteAnswer": "小さい",
    "quizWriteDistractors": [
      "大きい",
      "少さい",
      "川さい"
    ]
  },
  {
    "id": "n5_k084",
    "kanji": "高",
    "meaning": "높을 고",
    "onyomi": "コウ (코-)",
    "kunyomi": "たか (타카)",
    "group": "action_adj",
    "strokes": 10,
    "tip": "'키·산이 높다'와 '가격이 비싸다' 두 가지 뜻을 모두 가집니다.",
    "examples": [
      {
        "word": "高い",
        "reading": "たかい",
        "meaning": "높다·비싸다"
      },
      {
        "word": "高校",
        "reading": "こうこう",
        "meaning": "고등학교"
      }
    ],
    "quizReadPrompt": "高い",
    "quizReadAnswer": "たかい",
    "quizReadDistractors": [
      "やすい",
      "ひくい",
      "ながい"
    ],
    "quizWritePrompt": "たかい [비싸다 / 높다]",
    "quizWriteAnswer": "高い",
    "quizWriteDistractors": [
      "安い",
      "長い",
      "店い"
    ]
  },
  {
    "id": "n5_k085",
    "kanji": "安",
    "meaning": "편안할 안",
    "onyomi": "アン (앙)",
    "kunyomi": "やす (야스)",
    "group": "action_adj",
    "strokes": 6,
    "tip": "집(宀) 아래 여자(女)가 편안히 있다! 安い(싸다), 安心(안심)!",
    "examples": [
      {
        "word": "安い",
        "reading": "やすい",
        "meaning": "싸다"
      },
      {
        "word": "安心",
        "reading": "あんしん",
        "meaning": "안심"
      },
      {
        "word": "安全",
        "reading": "あんぜん",
        "meaning": "안전"
      }
    ],
    "quizReadPrompt": "安い",
    "quizReadAnswer": "やすい",
    "quizReadDistractors": [
      "たかい",
      "あぶない",
      "やすいの"
    ],
    "quizWritePrompt": "やすい [싸다]",
    "quizWriteAnswer": "安い",
    "quizWriteDistractors": [
      "高い",
      "字い",
      "店い"
    ]
  },
  {
    "id": "n5_k086",
    "kanji": "新",
    "meaning": "새 신",
    "onyomi": "シン (싱)",
    "kunyomi": "あたら (아타라)",
    "group": "action_adj",
    "strokes": 13,
    "tip": "新しい(새롭다)의 읽기가 'あたらしい'로 4글자인 점 주의!",
    "examples": [
      {
        "word": "新しい",
        "reading": "あたらしい",
        "meaning": "새롭다"
      },
      {
        "word": "新聞",
        "reading": "しんぶん",
        "meaning": "신문"
      }
    ],
    "quizReadPrompt": "新しい",
    "quizReadAnswer": "あたらしい",
    "quizReadDistractors": [
      "ふるい",
      "しんしい",
      "あたるしい"
    ],
    "quizWritePrompt": "あたらしい [새롭다]",
    "quizWriteAnswer": "新しい",
    "quizWriteDistractors": [
      "古い",
      "親しい",
      "聞しい"
    ]
  },
  {
    "id": "n5_k087",
    "kanji": "学",
    "meaning": "배울 학",
    "onyomi": "ガク (가쿠)",
    "kunyomi": "まな (마나)",
    "group": "life_school",
    "strokes": 8,
    "tip": "学生(학생), 学校(학교), 大学(대학) — 무조건 1순위 한자!",
    "examples": [
      {
        "word": "学校",
        "reading": "がっこう",
        "meaning": "학교"
      },
      {
        "word": "学生",
        "reading": "がくせい",
        "meaning": "학생"
      },
      {
        "word": "大学",
        "reading": "だいがく",
        "meaning": "대학교"
      }
    ],
    "quizReadPrompt": "学校",
    "quizReadAnswer": "がっこう",
    "quizReadDistractors": [
      "がくこう",
      "かくこう",
      "がっごう"
    ],
    "quizWritePrompt": "がっこう [학교]",
    "quizWriteAnswer": "学校",
    "quizWriteDistractors": [
      "学枝",
      "字校",
      "学生"
    ]
  },
  {
    "id": "n5_k088",
    "kanji": "校",
    "meaning": "학교 교",
    "onyomi": "コウ (코-)",
    "kunyomi": "—",
    "group": "life_school",
    "strokes": 10,
    "tip": "木(나무) + 交(사귈 교). 学校(がっこう)는 촉음 っ가 들어갑니다.",
    "examples": [
      {
        "word": "学校",
        "reading": "がっこう",
        "meaning": "학교"
      },
      {
        "word": "高校",
        "reading": "こうこう",
        "meaning": "고등학교"
      }
    ],
    "quizReadPrompt": "高校",
    "quizReadAnswer": "こうこう",
    "quizReadDistractors": [
      "たかこう",
      "こうきょう",
      "がっこう"
    ],
    "quizWritePrompt": "こうこう [고등학교]",
    "quizWriteAnswer": "高校",
    "quizWriteDistractors": [
      "高枝",
      "学校",
      "高国"
    ]
  },
  {
    "id": "n5_k089",
    "kanji": "本",
    "meaning": "근본 본 / 책",
    "onyomi": "ホン (홍)",
    "kunyomi": "もと (모토)",
    "group": "life_school",
    "strokes": 5,
    "tip": "木(나무) 아래 가로획을 그어 '뿌리·근본'을 뜻합니다. 日本(にほん)!",
    "examples": [
      {
        "word": "本",
        "reading": "ほん",
        "meaning": "책"
      },
      {
        "word": "日本",
        "reading": "にほん",
        "meaning": "일본"
      },
      {
        "word": "本屋",
        "reading": "ほんや",
        "meaning": "서점"
      }
    ],
    "quizReadPrompt": "本屋",
    "quizReadAnswer": "ほんや",
    "quizReadDistractors": [
      "きや",
      "ぽんや",
      "ぼんや"
    ],
    "quizWritePrompt": "にほん [일본]",
    "quizWriteAnswer": "日本",
    "quizWriteDistractors": [
      "目本",
      "日木",
      "白本"
    ]
  },
  {
    "id": "n5_k090",
    "kanji": "文",
    "meaning": "글월 문",
    "onyomi": "ブン・モン (붕·몽)",
    "kunyomi": "ふみ (참고)",
    "group": "life_school",
    "strokes": 4,
    "tip": "作文(작문), 文化(문화), 文字(문자)에 쓰입니다.",
    "examples": [
      {
        "word": "作文",
        "reading": "さくぶん",
        "meaning": "작문"
      },
      {
        "word": "文化",
        "reading": "ぶんか",
        "meaning": "문화"
      }
    ],
    "quizReadPrompt": "作文",
    "quizReadAnswer": "さくぶん",
    "quizReadDistractors": [
      "さっぶん",
      "さくもん",
      "つくりぶん"
    ],
    "quizWritePrompt": "ぶんか [문화]",
    "quizWriteAnswer": "文化",
    "quizWriteDistractors": [
      "父化",
      "字化",
      "語化"
    ]
  },
  {
    "id": "n5_k091",
    "kanji": "字",
    "meaning": "글자 자",
    "onyomi": "ジ (지)",
    "kunyomi": "あざ (참고)",
    "group": "life_school",
    "strokes": 6,
    "tip": "집(宀) 아래 아이(子)가 글자를 배운다! 漢字(한자)·文字(문자)!",
    "examples": [
      {
        "word": "漢字",
        "reading": "かんじ",
        "meaning": "한자"
      },
      {
        "word": "文字",
        "reading": "もじ",
        "meaning": "문자"
      },
      {
        "word": "字",
        "reading": "じ",
        "meaning": "글자"
      }
    ],
    "quizReadPrompt": "漢字",
    "quizReadAnswer": "かんじ",
    "quizReadDistractors": [
      "かんし",
      "かんち",
      "かんしゅ"
    ],
    "quizWritePrompt": "かんじ [한자]",
    "quizWriteAnswer": "漢字",
    "quizWriteDistractors": [
      "漢子",
      "文字",
      "漢安"
    ]
  },
  {
    "id": "n5_k092",
    "kanji": "語",
    "meaning": "말씀 어",
    "onyomi": "ゴ (고)",
    "kunyomi": "かた (카타)",
    "group": "life_school",
    "strokes": 14,
    "tip": "言(언) + 吾(나 오). 日本語(일본어), 韓国語(한국어), 英語(영어)!",
    "examples": [
      {
        "word": "日本語",
        "reading": "にほんご",
        "meaning": "일본어"
      },
      {
        "word": "韓国語",
        "reading": "かんこくご",
        "meaning": "한국어"
      },
      {
        "word": "英語",
        "reading": "えいご",
        "meaning": "영어"
      }
    ],
    "quizReadPrompt": "英語",
    "quizReadAnswer": "えいご",
    "quizReadDistractors": [
      "えいぐ",
      "えご",
      "えいわ"
    ],
    "quizWritePrompt": "にほんご [일본어]",
    "quizWriteAnswer": "日本語",
    "quizWriteDistractors": [
      "日本話",
      "日本読",
      "日本字"
    ]
  },
  {
    "id": "n5_k093",
    "kanji": "電",
    "meaning": "번개 전",
    "onyomi": "デン (뎅)",
    "kunyomi": "—",
    "group": "life_school",
    "strokes": 13,
    "tip": "雨(비 우) 아래 번개가 치는 모양! 電車(전철), 電話(전화), 電気(전기)!",
    "examples": [
      {
        "word": "電車",
        "reading": "でんしゃ",
        "meaning": "전철"
      },
      {
        "word": "電話",
        "reading": "でんわ",
        "meaning": "전화"
      },
      {
        "word": "電気",
        "reading": "でんき",
        "meaning": "전기·불"
      }
    ],
    "quizReadPrompt": "電車",
    "quizReadAnswer": "でんしゃ",
    "quizReadDistractors": [
      "てんしゃ",
      "でんくるま",
      "でんじゃ"
    ],
    "quizWritePrompt": "でんしゃ [전철]",
    "quizWriteAnswer": "電車",
    "quizWriteDistractors": [
      "雨車",
      "電東",
      "電気"
    ]
  },
  {
    "id": "n5_k094",
    "kanji": "車",
    "meaning": "수레 차",
    "onyomi": "シャ (샤)",
    "kunyomi": "くるま (쿠루마)",
    "group": "life_school",
    "strokes": 7,
    "tip": "東(동녘 동)과 비슷하니 위쪽 모양을 비교해 보세요! 電車(でんしゃ).",
    "examples": [
      {
        "word": "車",
        "reading": "くるま",
        "meaning": "자동차"
      },
      {
        "word": "電車",
        "reading": "でんしゃ",
        "meaning": "전철"
      },
      {
        "word": "自転車",
        "reading": "じてんしゃ",
        "meaning": "자전거"
      }
    ],
    "quizReadPrompt": "自転車",
    "quizReadAnswer": "じてんしゃ",
    "quizReadDistractors": [
      "じてんくるま",
      "じでんしゃ",
      "してんしゃ"
    ],
    "quizWritePrompt": "くるま [자동차]",
    "quizWriteAnswer": "車",
    "quizWriteDistractors": [
      "東",
      "電",
      "円"
    ]
  },
  {
    "id": "n5_k095",
    "kanji": "駅",
    "meaning": "역 역",
    "onyomi": "エキ (에키)",
    "kunyomi": "—",
    "group": "life_school",
    "strokes": 14,
    "tip": "말 마(馬) 변이 왼쪽에 붙어 있습니다. 옛날에 말을 갈아타던 곳!",
    "examples": [
      {
        "word": "駅",
        "reading": "えき",
        "meaning": "역"
      },
      {
        "word": "駅前",
        "reading": "えきまえ",
        "meaning": "역 앞"
      },
      {
        "word": "東京駅",
        "reading": "とうきょうえき",
        "meaning": "도쿄역"
      }
    ],
    "quizReadPrompt": "駅前",
    "quizReadAnswer": "えきまえ",
    "quizReadDistractors": [
      "えきぜん",
      "まええき",
      "えくまえ"
    ],
    "quizWritePrompt": "えきまえ [역 앞]",
    "quizWriteAnswer": "駅前",
    "quizWriteDistractors": [
      "駅後",
      "駆前",
      "東前"
    ]
  },
  {
    "id": "n5_k096",
    "kanji": "国",
    "meaning": "나라 국",
    "onyomi": "コク (코쿠)",
    "kunyomi": "くに (쿠니)",
    "group": "life_school",
    "strokes": 8,
    "tip": "큰 네모(囗) 안에 보물 옥(玉). 外国(외국), 中国(중국), 韓国(한국)!",
    "examples": [
      {
        "word": "国",
        "reading": "くに",
        "meaning": "나라"
      },
      {
        "word": "外国",
        "reading": "がいこく",
        "meaning": "외국"
      },
      {
        "word": "中国",
        "reading": "ちゅうごく",
        "meaning": "중국"
      }
    ],
    "quizReadPrompt": "国",
    "quizReadAnswer": "くに",
    "quizReadDistractors": [
      "まち",
      "いえ",
      "みせ"
    ],
    "quizWritePrompt": "くに [나라]",
    "quizWriteAnswer": "国",
    "quizWriteDistractors": [
      "円",
      "口",
      "図"
    ]
  },
  {
    "id": "n5_k097",
    "kanji": "店",
    "meaning": "가게 점",
    "onyomi": "テン (텡)",
    "kunyomi": "みせ (미세)",
    "group": "life_school",
    "strokes": 8,
    "tip": "집 엄(广) 아래 점 점(占). 喫茶店(카페), 店(가게)!",
    "examples": [
      {
        "word": "店",
        "reading": "みせ",
        "meaning": "가게"
      },
      {
        "word": "喫茶店",
        "reading": "きっさてん",
        "meaning": "카페·찻집"
      },
      {
        "word": "店員",
        "reading": "てんいん",
        "meaning": "점원"
      }
    ],
    "quizReadPrompt": "店員",
    "quizReadAnswer": "てんいん",
    "quizReadDistractors": [
      "みせいん",
      "でんいん",
      "てんえん"
    ],
    "quizWritePrompt": "てんいん [점원]",
    "quizWriteAnswer": "店員",
    "quizWriteDistractors": [
      "広員",
      "度員",
      "駅員"
    ]
  },
  {
    "id": "n5_k098",
    "kanji": "道",
    "meaning": "길 도",
    "onyomi": "ドウ (도-)",
    "kunyomi": "みち (미치)",
    "group": "life_school",
    "strokes": 12,
    "tip": "머리 수(首) + 책받침(辶). 北海道(홋카이도)와 道(길)에 필수!",
    "examples": [
      {
        "word": "道",
        "reading": "みち",
        "meaning": "길"
      },
      {
        "word": "北海道",
        "reading": "ほっかいどう",
        "meaning": "홋카이도"
      }
    ],
    "quizReadPrompt": "道",
    "quizReadAnswer": "みち",
    "quizReadDistractors": [
      "えき",
      "かど",
      "はし"
    ],
    "quizWritePrompt": "みち [길]",
    "quizWriteAnswer": "道",
    "quizWriteDistractors": [
      "週",
      "過",
      "通"
    ]
  },
  {
    "id": "n5_k099",
    "kanji": "社",
    "meaning": "모일 사 / 회사",
    "onyomi": "シャ (샤)",
    "kunyomi": "やしろ (참고)",
    "group": "life_school",
    "strokes": 7,
    "tip": "会社(회사), 会社員(회사원), 社長(사장)에 빠지지 않는 한자!",
    "examples": [
      {
        "word": "会社",
        "reading": "かいしゃ",
        "meaning": "회사"
      },
      {
        "word": "会社員",
        "reading": "かいしゃいん",
        "meaning": "회사원"
      }
    ],
    "quizReadPrompt": "会社員",
    "quizReadAnswer": "かいしゃいん",
    "quizReadDistractors": [
      "かいしゃじん",
      "かいじゃいん",
      "えしゃいん"
    ],
    "quizWritePrompt": "かいしゃ [회사]",
    "quizWriteAnswer": "会社",
    "quizWriteDistractors": [
      "今社",
      "入社",
      "会土"
    ]
  },
  {
    "id": "n5_k100",
    "kanji": "長",
    "meaning": "길 장",
    "onyomi": "チョウ (쵸-)",
    "kunyomi": "なが (나가)",
    "group": "life_school",
    "strokes": 8,
    "tip": "長い(길다), 社長(사장)으로 N5 독해에서 아주 자주 등장합니다.",
    "examples": [
      {
        "word": "長い",
        "reading": "ながい",
        "meaning": "길다"
      },
      {
        "word": "社長",
        "reading": "しゃちょう",
        "meaning": "사장"
      }
    ],
    "quizReadPrompt": "長い",
    "quizReadAnswer": "ながい",
    "quizReadDistractors": [
      "みじかい",
      "たかい",
      "ひくい"
    ],
    "quizWritePrompt": "しゃちょう [사장]",
    "quizWriteAnswer": "社長",
    "quizWriteDistractors": [
      "社員",
      "会長",
      "社高"
    ]
  }
];

// [자동 등록] 기존 N5_CATALOG 묶음 객체에 n5_kanji 카테고리를 새로 연결
if (typeof N5_CATALOG !== "undefined") {
  N5_CATALOG.n5_kanji = {
    label: "N5 기초 한자",
    items: N5_KANJI_DATA
  };
}
