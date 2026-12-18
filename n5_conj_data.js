/**
 * ============================================================
 * KanaStep v2.9 - JLPT N5 동사·형용사 활용 규칙표 & 변환 드릴 (45종)
 * - 활용 규칙 카드 5종 (1그룹 음편 / 2그룹 / 3그룹 / い형용사 / な형용사·명사)
 * - 핵심 변환 연습 45개 (1그룹 25 · 2그룹 10 · 3그룹 2 · い형용사 5 · な·명사 3)
 * - 각 항목마다 て형/연결형 · ない형/부정 · ます형/과거 4지선다 퀴즈 문항 탑재
 * ============================================================
 */

// 활용 규칙표 데이터 (배열: 규칙 카드 5장 묶음)
const N5_CONJ_RULES = [
  {
    "id": "rule_v1",
    "group": "v1",
    "title": "동사 1그룹 (五段·う단) 규칙",
    "badge": "핵심 음편 4종",
    "summary": "어미가 う·つ·る·む·ぶ·ぬ·く·ぐ·す로 끝나는 동사입니다. て·た형에서 소리가 부드럽게 바뀌는(음편) 규칙이 N5 최빈출입니다.",
    "rows": [
      {
        "pattern": "う・つ・る",
        "te": "って / った",
        "masu": "い단 + ます",
        "nai": "あ단 + ない (う→わない)",
        "ex": "買う → 買って / 買わない"
      },
      {
        "pattern": "む・ぶ・ぬ",
        "te": "んで / んだ",
        "masu": "み・び・に + ます",
        "nai": "ま・ば・な + ない",
        "ex": "飲む → 飲んで / 飲まない"
      },
      {
        "pattern": "く / ぐ",
        "te": "いて / いで",
        "masu": "き・ぎ + ます",
        "nai": "か・が + ない",
        "ex": "書く→書いて, 泳ぐ→泳いで"
      },
      {
        "pattern": "す",
        "te": "して / した",
        "masu": "し + ます",
        "nai": "さ + ない",
        "ex": "話す → 話して / 話さない"
      },
      {
        "pattern": "⚠️ 예외 2개",
        "te": "行く → 行って",
        "masu": "行きます / あります",
        "nai": "ある → ない",
        "ex": "帰る·走る·入る·切る·要る도 1그룹!"
      }
    ]
  },
  {
    "id": "rule_v2",
    "group": "v2",
    "title": "동사 2그룹 (一段·る동사) 규칙",
    "badge": "가장 쉬움",
    "summary": "대부분 い단/え단 + る로 끝납니다. 뒤의 る만 똑 떼어 내고 ます・て・た・ない를 그대로 붙이면 끝납니다!",
    "rows": [
      {
        "pattern": "〜える / 〜いる",
        "te": "る → て / た",
        "masu": "る → ます",
        "nai": "る → ない",
        "ex": "食べる → 食べて / 食べない"
      },
      {
        "pattern": "⚠️ 헷갈림 주의",
        "te": "見る→見て, 起きる→起きて",
        "masu": "借ります (빌리다)",
        "nai": "借りない",
        "ex": "貸す(1그룹) vs 借りる(2그룹)"
      }
    ]
  },
  {
    "id": "rule_v3",
    "group": "v3",
    "title": "동사 3그룹 (불규칙 동사) 규칙",
    "badge": "딱 2개 암기",
    "summary": "규칙 없이 모양과 발음이 바뀌는 동사는 する(하다)와 来る(오다) 단 2개뿐입니다. 통째로 외워 두세요!",
    "rows": [
      {
        "pattern": "する (하다)",
        "te": "して / した",
        "masu": "します",
        "nai": "しない",
        "ex": "勉強する → 勉強して"
      },
      {
        "pattern": "来る (くる, 오다)",
        "te": "来て(きて) / 来た(きた)",
        "masu": "来ます(きます)",
        "nai": "来ない(こない!)",
        "ex": "발음 き/こ 변화 주의!"
      }
    ]
  },
  {
    "id": "rule_i_adj",
    "group": "adj_i",
    "title": "い형용사 4단 활용 규칙",
    "badge": "いい 예외!",
    "summary": "맨 끝의 い를 빼고 く(부정·연결) 또는 かった(과거)를 붙입니다. 정중형은 뒤에 です를 붙입니다.",
    "rows": [
      {
        "pattern": "현재 긍정",
        "te": "〜いです",
        "masu": "현재 부정: 〜くないです",
        "nai": "연결: 〜くて",
        "ex": "高い → 高くないです"
      },
      {
        "pattern": "과거 긍정",
        "te": "〜かったです",
        "masu": "과거 부정: 〜くなかったです",
        "nai": "변화: 〜くなる",
        "ex": "暑い → 暑かった / 暑くなかった"
      },
      {
        "pattern": "⚠️ 예외: いい",
        "te": "よくて / よかった",
        "masu": "よくないです",
        "nai": "よくなかったです",
        "ex": "いくない(X) → よくない(O)!"
      }
    ]
  },
  {
    "id": "rule_na_noun",
    "group": "adj_na",
    "title": "な형용사 & 명사 4단 활용 규칙",
    "badge": "동일 규칙",
    "summary": "な형용사와 명사는 똑같이 활용됩니다. 명사를 꾸밀 때만 な형용사는 〜な, 명사는 〜の를 씁니다.",
    "rows": [
      {
        "pattern": "현재 긍정/부정",
        "te": "〜です",
        "masu": "〜じゃないです",
        "nai": "연결: 〜で",
        "ex": "静かです / 静かじゃないです"
      },
      {
        "pattern": "과거 긍정/부정",
        "te": "〜でした",
        "masu": "〜じゃなかったです",
        "nai": "격식: ではありません",
        "ex": "雨でした / 雨じゃなかったです"
      },
      {
        "pattern": "명사 꾸밈",
        "te": "静かな 部屋",
        "masu": "雨の 日",
        "nai": "な vs の 구분!",
        "ex": "きれい(な형용사!) → きれいな 花"
      }
    ]
  }
];

// 동사·형용사·명사 변환 연습 데이터 45종
const N5_CONJ_DATA = [
  {
    "id": "n5_c01",
    "kind": "verb",
    "group": "v1",
    "groupLabel": "1그룹 동사",
    "base": "買う",
    "reading": "かう",
    "meaning": "사다",
    "forms": [
      {
        "label": "ます형",
        "text": "買います",
        "reading": "かいます"
      },
      {
        "label": "て형",
        "text": "買って",
        "reading": "かって"
      },
      {
        "label": "た형 (과거)",
        "text": "買った",
        "reading": "かった"
      },
      {
        "label": "ない형 (부정)",
        "text": "買わない",
        "reading": "かわない"
      }
    ],
    "tip": "う로 끝나는 1그룹 동사: て형은 って, ない형은 う→わ로 바꿔 買わない가 됩니다.",
    "quizTePrompt": "買う (かう) → て형",
    "quizTeAnswer": "買って",
    "quizTeDistractors": [
      "買いて",
      "買んで",
      "買して"
    ],
    "quizNaiPrompt": "買う (かう) → ない형",
    "quizNaiAnswer": "買わない",
    "quizNaiDistractors": [
      "買あない",
      "買いない",
      "買ない"
    ],
    "quizAltPrompt": "買う (かう) → ます형",
    "quizAltAnswer": "買います",
    "quizAltDistractors": [
      "買えます",
      "買うます",
      "買るます"
    ]
  },
  {
    "id": "n5_c02",
    "kind": "verb",
    "group": "v1",
    "groupLabel": "1그룹 동사",
    "base": "会う",
    "reading": "あう",
    "meaning": "만나다",
    "forms": [
      {
        "label": "ます형",
        "text": "会います",
        "reading": "あいます"
      },
      {
        "label": "て형",
        "text": "会って",
        "reading": "あって"
      },
      {
        "label": "た형 (과거)",
        "text": "会った",
        "reading": "あった"
      },
      {
        "label": "ない형 (부정)",
        "text": "会わない",
        "reading": "あわない"
      }
    ],
    "tip": "う→って, う→わない! '会あない'가 아닌 '会わない(わ)'로 바뀌는 점에 주의하세요.",
    "quizTePrompt": "会う (あう) → て형",
    "quizTeAnswer": "会って",
    "quizTeDistractors": [
      "会いて",
      "会んで",
      "会して"
    ],
    "quizNaiPrompt": "会う (あう) → ない형",
    "quizNaiAnswer": "会わない",
    "quizNaiDistractors": [
      "会あない",
      "会いない",
      "会ない"
    ],
    "quizAltPrompt": "会う (あう) → ます형",
    "quizAltAnswer": "会います",
    "quizAltDistractors": [
      "会えます",
      "会うます",
      "会るます"
    ]
  },
  {
    "id": "n5_c03",
    "kind": "verb",
    "group": "v1",
    "groupLabel": "1그룹 동사",
    "base": "待つ",
    "reading": "まつ",
    "meaning": "기다리다",
    "forms": [
      {
        "label": "ます형",
        "text": "待ちます",
        "reading": "まちます"
      },
      {
        "label": "て형",
        "text": "待って",
        "reading": "まって"
      },
      {
        "label": "た형 (과거)",
        "text": "待った",
        "reading": "まった"
      },
      {
        "label": "ない형 (부정)",
        "text": "待たない",
        "reading": "またない"
      }
    ],
    "tip": "つ로 끝나는 1그룹: て형은 って(まって), ない형은 つ→た로 待たない!",
    "quizTePrompt": "待つ (まつ) → て형",
    "quizTeAnswer": "待って",
    "quizTeDistractors": [
      "待いて",
      "待んで",
      "待して"
    ],
    "quizNaiPrompt": "待つ (まつ) → ない형",
    "quizNaiAnswer": "待たない",
    "quizNaiDistractors": [
      "待ない",
      "待てない",
      "待わない"
    ],
    "quizAltPrompt": "待つ (まつ) → ます형",
    "quizAltAnswer": "待ちます",
    "quizAltDistractors": [
      "待てます",
      "待うます",
      "待ます"
    ]
  },
  {
    "id": "n5_c04",
    "kind": "verb",
    "group": "v1",
    "groupLabel": "1그룹 동사",
    "base": "立つ",
    "reading": "たつ",
    "meaning": "서다",
    "forms": [
      {
        "label": "ます형",
        "text": "立ちます",
        "reading": "たちます"
      },
      {
        "label": "て형",
        "text": "立って",
        "reading": "たって"
      },
      {
        "label": "た형 (과거)",
        "text": "立った",
        "reading": "たった"
      },
      {
        "label": "ない형 (부정)",
        "text": "立たない",
        "reading": "たたない"
      }
    ],
    "tip": "う·つ·る 촉음편 규칙! 立つ → 立って / 立った / 立たない.",
    "quizTePrompt": "立つ (たつ) → て형",
    "quizTeAnswer": "立って",
    "quizTeDistractors": [
      "立いて",
      "立して",
      "立んで"
    ],
    "quizNaiPrompt": "立つ (たつ) → ない형",
    "quizNaiAnswer": "立たない",
    "quizNaiDistractors": [
      "立いない",
      "立ない",
      "立わない"
    ],
    "quizAltPrompt": "立つ (たつ) → ます형",
    "quizAltAnswer": "立ちます",
    "quizAltDistractors": [
      "立ます",
      "立うます",
      "立せます"
    ]
  },
  {
    "id": "n5_c05",
    "kind": "verb",
    "group": "v1",
    "groupLabel": "1그룹 동사",
    "base": "乗る",
    "reading": "のる",
    "meaning": "타다",
    "forms": [
      {
        "label": "ます형",
        "text": "乗ります",
        "reading": "のります"
      },
      {
        "label": "て형",
        "text": "乗って",
        "reading": "のって"
      },
      {
        "label": "た형 (과거)",
        "text": "乗った",
        "reading": "のった"
      },
      {
        "label": "ない형 (부정)",
        "text": "乗らない",
        "reading": "のらない"
      }
    ],
    "tip": "の(오단) + る이므로 1그룹 동사입니다. 乗って(촉음편)!",
    "quizTePrompt": "乗る (のる) → て형",
    "quizTeAnswer": "乗って",
    "quizTeDistractors": [
      "乗て",
      "乗いて",
      "乗んで"
    ],
    "quizNaiPrompt": "乗る (のる) → ない형",
    "quizNaiAnswer": "乗らない",
    "quizNaiDistractors": [
      "乗ない",
      "乗いない",
      "乗わない"
    ],
    "quizAltPrompt": "乗る (のる) → ます형",
    "quizAltAnswer": "乗ります",
    "quizAltDistractors": [
      "乗ます",
      "乗えます",
      "乗れます"
    ]
  },
  {
    "id": "n5_c06",
    "kind": "verb",
    "group": "v1",
    "groupLabel": "1그룹 동사",
    "base": "帰る",
    "reading": "かえる",
    "meaning": "돌아가다",
    "forms": [
      {
        "label": "ます형",
        "text": "帰ります",
        "reading": "かえります"
      },
      {
        "label": "て형",
        "text": "帰って",
        "reading": "かえって"
      },
      {
        "label": "た형 (과거)",
        "text": "帰った",
        "reading": "かえった"
      },
      {
        "label": "ない형 (부정)",
        "text": "帰らない",
        "reading": "かえらない"
      }
    ],
    "tip": "⚠️ 겉모습은 え단+る(2그룹) 같지만 대표적인 예외 1그룹 동사입니다! 帰って / 帰らない.",
    "quizTePrompt": "帰る (かえる) → て형",
    "quizTeAnswer": "帰って",
    "quizTeDistractors": [
      "帰て",
      "帰いて",
      "帰んで"
    ],
    "quizNaiPrompt": "帰る (かえる) → ない형",
    "quizNaiAnswer": "帰らない",
    "quizNaiDistractors": [
      "帰ない",
      "帰いない",
      "帰わない"
    ],
    "quizAltPrompt": "帰る (かえる) → ます형",
    "quizAltAnswer": "帰ります",
    "quizAltDistractors": [
      "帰ます",
      "帰えます",
      "帰います"
    ]
  },
  {
    "id": "n5_c07",
    "kind": "verb",
    "group": "v1",
    "groupLabel": "1그룹 동사",
    "base": "走る",
    "reading": "はしる",
    "meaning": "달리다",
    "forms": [
      {
        "label": "ます형",
        "text": "走ります",
        "reading": "はしります"
      },
      {
        "label": "て형",
        "text": "走って",
        "reading": "はしって"
      },
      {
        "label": "た형 (과거)",
        "text": "走った",
        "reading": "はしった"
      },
      {
        "label": "ない형 (부정)",
        "text": "走らない",
        "reading": "はしらない"
      }
    ],
    "tip": "⚠️ い단+る지만 예외 1그룹 동사! '走て(X)'가 아니라 '走って(O)'입니다.",
    "quizTePrompt": "走る (はしる) → て형",
    "quizTeAnswer": "走って",
    "quizTeDistractors": [
      "走て",
      "走いて",
      "走んで"
    ],
    "quizNaiPrompt": "走る (はしる) → ない형",
    "quizNaiAnswer": "走らない",
    "quizNaiDistractors": [
      "走ない",
      "走いない",
      "走わない"
    ],
    "quizAltPrompt": "走る (はしる) → ます형",
    "quizAltAnswer": "走ります",
    "quizAltDistractors": [
      "走ます",
      "走えます",
      "走います"
    ]
  },
  {
    "id": "n5_c08",
    "kind": "verb",
    "group": "v1",
    "groupLabel": "1그룹 동사",
    "base": "入る",
    "reading": "はいる",
    "meaning": "들어가다",
    "forms": [
      {
        "label": "ます형",
        "text": "入ります",
        "reading": "はいります"
      },
      {
        "label": "て형",
        "text": "入って",
        "reading": "はいって"
      },
      {
        "label": "た형 (과거)",
        "text": "入った",
        "reading": "はいった"
      },
      {
        "label": "ない형 (부정)",
        "text": "入らない",
        "reading": "はいらない"
      }
    ],
    "tip": "⚠️ い단+る 예외 1그룹 동사! N5 시험에 정말 자주 출제됩니다.",
    "quizTePrompt": "入る (はいる) → て형",
    "quizTeAnswer": "入って",
    "quizTeDistractors": [
      "入て",
      "入いて",
      "入して"
    ],
    "quizNaiPrompt": "入る (はいる) → ない형",
    "quizNaiAnswer": "入らない",
    "quizNaiDistractors": [
      "入ない",
      "入いない",
      "入わない"
    ],
    "quizAltPrompt": "入る (はいる) → ます형",
    "quizAltAnswer": "入ります",
    "quizAltDistractors": [
      "入ます",
      "入えます",
      "入います"
    ]
  },
  {
    "id": "n5_c09",
    "kind": "verb",
    "group": "v1",
    "groupLabel": "1그룹 동사",
    "base": "切る",
    "reading": "きる",
    "meaning": "자르다",
    "forms": [
      {
        "label": "ます형",
        "text": "切ります",
        "reading": "きります"
      },
      {
        "label": "て형",
        "text": "切って",
        "reading": "きって"
      },
      {
        "label": "た형 (과거)",
        "text": "切った",
        "reading": "きった"
      },
      {
        "label": "ない형 (부정)",
        "text": "切らない",
        "reading": "きらない"
      }
    ],
    "tip": "⚠️ 切る(자르다=1그룹, 切って) vs 着る(입다=2그룹, 着て)! 한자와 활용으로 구분하세요.",
    "quizTePrompt": "切る (きる·자르다) → て형",
    "quizTeAnswer": "切って",
    "quizTeDistractors": [
      "切て",
      "切いて",
      "切んで"
    ],
    "quizNaiPrompt": "切る (きる·자르다) → ない형",
    "quizNaiAnswer": "切らない",
    "quizNaiDistractors": [
      "切ない",
      "切いない",
      "切わない"
    ],
    "quizAltPrompt": "切る (きる·자르다) → ます형",
    "quizAltAnswer": "切ります",
    "quizAltDistractors": [
      "切ます",
      "切えます",
      "切います"
    ]
  },
  {
    "id": "n5_c10",
    "kind": "verb",
    "group": "v1",
    "groupLabel": "1그룹 동사",
    "base": "要る",
    "reading": "いる",
    "meaning": "필요하다",
    "forms": [
      {
        "label": "ます형",
        "text": "要ります",
        "reading": "いります"
      },
      {
        "label": "て형",
        "text": "要って",
        "reading": "いって"
      },
      {
        "label": "た형 (과거)",
        "text": "要った",
        "reading": "いった"
      },
      {
        "label": "ない형 (부정)",
        "text": "要らない",
        "reading": "いらない"
      }
    ],
    "tip": "⚠️ 要る(필요하다=1그룹, 要って) vs 居る(있다=2그룹, いて)! 초빈출 함정.",
    "quizTePrompt": "要る (いる·필요하다) → て형",
    "quizTeAnswer": "要って",
    "quizTeDistractors": [
      "要て",
      "要いて",
      "要んで"
    ],
    "quizNaiPrompt": "要る (いる·필요하다) → ない형",
    "quizNaiAnswer": "要らない",
    "quizNaiDistractors": [
      "要ない",
      "要いない",
      "要わない"
    ],
    "quizAltPrompt": "要る (いる·필요하다) → ます형",
    "quizAltAnswer": "要ります",
    "quizAltDistractors": [
      "要ます",
      "要えます",
      "要います"
    ]
  },
  {
    "id": "n5_c11",
    "kind": "verb",
    "group": "v1",
    "groupLabel": "1그룹 동사",
    "base": "ある",
    "reading": "ある",
    "meaning": "있다 (사물)",
    "forms": [
      {
        "label": "ます형",
        "text": "あります",
        "reading": "あります"
      },
      {
        "label": "て형",
        "text": "あって",
        "reading": "あって"
      },
      {
        "label": "た형 (과거)",
        "text": "あった",
        "reading": "あった"
      },
      {
        "label": "ない형 (부정)",
        "text": "ない",
        "reading": "ない"
      }
    ],
    "tip": "⚠️ ある의 보통 부정형은 'あらない'가 아니라 그냥 'ない'입니다!",
    "quizTePrompt": "ある (ある) → て형",
    "quizTeAnswer": "あって",
    "quizTeDistractors": [
      "あて",
      "あいて",
      "あんで"
    ],
    "quizNaiPrompt": "ある (ある) → ない형",
    "quizNaiAnswer": "ない",
    "quizNaiDistractors": [
      "あらない",
      "あない",
      "あわない"
    ],
    "quizAltPrompt": "ある (ある) → ます형",
    "quizAltAnswer": "あります",
    "quizAltDistractors": [
      "あます",
      "あえます",
      "あいます"
    ]
  },
  {
    "id": "n5_c12",
    "kind": "verb",
    "group": "v1",
    "groupLabel": "1그룹 동사",
    "base": "飲む",
    "reading": "のむ",
    "meaning": "마시다",
    "forms": [
      {
        "label": "ます형",
        "text": "飲みます",
        "reading": "のみます"
      },
      {
        "label": "て형",
        "text": "飲んで",
        "reading": "のんで"
      },
      {
        "label": "た형 (과거)",
        "text": "飲んだ",
        "reading": "のんだ"
      },
      {
        "label": "ない형 (부정)",
        "text": "飲まない",
        "reading": "のまない"
      }
    ],
    "tip": "む·ぶ·ぬ 발음편: 탁점(゛)이 붙어 飲んで(のんで) / 飲んだ(のんだ)!",
    "quizTePrompt": "飲む (のむ) → て형",
    "quizTeAnswer": "飲んで",
    "quizTeDistractors": [
      "飲って",
      "飲いて",
      "飲て"
    ],
    "quizNaiPrompt": "飲む (のむ) → ない형",
    "quizNaiAnswer": "飲まない",
    "quizNaiDistractors": [
      "飲ない",
      "飲わない",
      "飲いない"
    ],
    "quizAltPrompt": "飲む (のむ) → ます형",
    "quizAltAnswer": "飲みます",
    "quizAltDistractors": [
      "飲えます",
      "飲ます",
      "飲めます"
    ]
  },
  {
    "id": "n5_c13",
    "kind": "verb",
    "group": "v1",
    "groupLabel": "1그룹 동사",
    "base": "読む",
    "reading": "よむ",
    "meaning": "읽다",
    "forms": [
      {
        "label": "ます형",
        "text": "読みます",
        "reading": "よみます"
      },
      {
        "label": "て형",
        "text": "読んで",
        "reading": "よんで"
      },
      {
        "label": "た형 (과거)",
        "text": "読んだ",
        "reading": "よんだ"
      },
      {
        "label": "ない형 (부정)",
        "text": "読まない",
        "reading": "よまない"
      }
    ],
    "tip": "む로 끝나므로 んで / んだ! '読って(X)' 실수에 주의하세요.",
    "quizTePrompt": "読む (よむ) → て형",
    "quizTeAnswer": "読んで",
    "quizTeDistractors": [
      "読って",
      "読いて",
      "読して"
    ],
    "quizNaiPrompt": "読む (よむ) → ない형",
    "quizNaiAnswer": "読まない",
    "quizNaiDistractors": [
      "読ない",
      "読わない",
      "読いない"
    ],
    "quizAltPrompt": "読む (よむ) → ます형",
    "quizAltAnswer": "読みます",
    "quizAltDistractors": [
      "読ます",
      "読えます",
      "読めます"
    ]
  },
  {
    "id": "n5_c14",
    "kind": "verb",
    "group": "v1",
    "groupLabel": "1그룹 동사",
    "base": "休む",
    "reading": "やすむ",
    "meaning": "쉬다",
    "forms": [
      {
        "label": "ます형",
        "text": "休みます",
        "reading": "やすみます"
      },
      {
        "label": "て형",
        "text": "休んで",
        "reading": "やすんで"
      },
      {
        "label": "た형 (과거)",
        "text": "休んだ",
        "reading": "やすんだ"
      },
      {
        "label": "ない형 (부정)",
        "text": "休まない",
        "reading": "やすまない"
      }
    ],
    "tip": "休む → 休んで / 休んだ / 休まない. む→み(ます), む→ま(ない).",
    "quizTePrompt": "休む (やすむ) → て형",
    "quizTeAnswer": "休んで",
    "quizTeDistractors": [
      "休って",
      "休いて",
      "休して"
    ],
    "quizNaiPrompt": "休む (やすむ) → ない형",
    "quizNaiAnswer": "休まない",
    "quizNaiDistractors": [
      "休ない",
      "休わない",
      "休いない"
    ],
    "quizAltPrompt": "休む (やすむ) → ます형",
    "quizAltAnswer": "休みます",
    "quizAltDistractors": [
      "休ます",
      "休えます",
      "休めます"
    ]
  },
  {
    "id": "n5_c15",
    "kind": "verb",
    "group": "v1",
    "groupLabel": "1그룹 동사",
    "base": "遊ぶ",
    "reading": "あそぶ",
    "meaning": "놀다",
    "forms": [
      {
        "label": "ます형",
        "text": "遊びます",
        "reading": "あそびます"
      },
      {
        "label": "て형",
        "text": "遊んで",
        "reading": "あそんで"
      },
      {
        "label": "た형 (과거)",
        "text": "遊んだ",
        "reading": "あそんだ"
      },
      {
        "label": "ない형 (부정)",
        "text": "遊ばない",
        "reading": "あそばない"
      }
    ],
    "tip": "ぶ로 끝나는 1그룹: 遊んで(んで), 遊ばない(ば).",
    "quizTePrompt": "遊ぶ (あそぶ) → て형",
    "quizTeAnswer": "遊んで",
    "quizTeDistractors": [
      "遊って",
      "遊いて",
      "遊て"
    ],
    "quizNaiPrompt": "遊ぶ (あそぶ) → ない형",
    "quizNaiAnswer": "遊ばない",
    "quizNaiDistractors": [
      "遊ない",
      "遊まない",
      "遊わない"
    ],
    "quizAltPrompt": "遊ぶ (あそぶ) → ます형",
    "quizAltAnswer": "遊びます",
    "quizAltDistractors": [
      "遊ます",
      "遊えます",
      "遊べます"
    ]
  },
  {
    "id": "n5_c16",
    "kind": "verb",
    "group": "v1",
    "groupLabel": "1그룹 동사",
    "base": "呼ぶ",
    "reading": "よぶ",
    "meaning": "부르다",
    "forms": [
      {
        "label": "ます형",
        "text": "呼びます",
        "reading": "よびます"
      },
      {
        "label": "て형",
        "text": "呼んで",
        "reading": "よんで"
      },
      {
        "label": "た형 (과거)",
        "text": "呼んだ",
        "reading": "よんだ"
      },
      {
        "label": "ない형 (부정)",
        "text": "呼ばない",
        "reading": "よばない"
      }
    ],
    "tip": "ぶ→んで/んだ! む·ぶ·ぬ 세 가지는 무조건 んで로 묶어 외우세요.",
    "quizTePrompt": "呼ぶ (よぶ) → て형",
    "quizTeAnswer": "呼んで",
    "quizTeDistractors": [
      "呼って",
      "呼いて",
      "呼して"
    ],
    "quizNaiPrompt": "呼ぶ (よぶ) → ない형",
    "quizNaiAnswer": "呼ばない",
    "quizNaiDistractors": [
      "呼ない",
      "呼まない",
      "呼わない"
    ],
    "quizAltPrompt": "呼ぶ (よぶ) → ます형",
    "quizAltAnswer": "呼びます",
    "quizAltDistractors": [
      "呼ます",
      "呼えます",
      "呼べます"
    ]
  },
  {
    "id": "n5_c17",
    "kind": "verb",
    "group": "v1",
    "groupLabel": "1그룹 동사",
    "base": "死ぬ",
    "reading": "しぬ",
    "meaning": "죽다",
    "forms": [
      {
        "label": "ます형",
        "text": "死にます",
        "reading": "しにます"
      },
      {
        "label": "て형",
        "text": "死んで",
        "reading": "しんで"
      },
      {
        "label": "た형 (과거)",
        "text": "死んだ",
        "reading": "しんだ"
      },
      {
        "label": "ない형 (부정)",
        "text": "死なない",
        "reading": "しなない"
      }
    ],
    "tip": "일본어에서 유일하게 ぬ로 끝나는 1그룹 동사입니다. 死んで / 死なない.",
    "quizTePrompt": "死ぬ (しぬ) → て형",
    "quizTeAnswer": "死んで",
    "quizTeDistractors": [
      "死って",
      "死いて",
      "死して"
    ],
    "quizNaiPrompt": "死ぬ (しぬ) → ない형",
    "quizNaiAnswer": "死なない",
    "quizNaiDistractors": [
      "死ない",
      "死まない",
      "死わない"
    ],
    "quizAltPrompt": "死ぬ (しぬ) → ます형",
    "quizAltAnswer": "死にます",
    "quizAltDistractors": [
      "死ます",
      "死えます",
      "死ねます"
    ]
  },
  {
    "id": "n5_c18",
    "kind": "verb",
    "group": "v1",
    "groupLabel": "1그룹 동사",
    "base": "書く",
    "reading": "かく",
    "meaning": "쓰다",
    "forms": [
      {
        "label": "ます형",
        "text": "書きます",
        "reading": "かきます"
      },
      {
        "label": "て형",
        "text": "書いて",
        "reading": "かいて"
      },
      {
        "label": "た형 (과거)",
        "text": "書いた",
        "reading": "かいた"
      },
      {
        "label": "ない형 (부정)",
        "text": "書かない",
        "reading": "かかない"
      }
    ],
    "tip": "く로 끝나는 1그룹은 いて/いた(탁점 없음)! 書く → 書いて.",
    "quizTePrompt": "書く (かく) → て형",
    "quizTeAnswer": "書いて",
    "quizTeDistractors": [
      "書いで",
      "書って",
      "書して"
    ],
    "quizNaiPrompt": "書く (かく) → ない형",
    "quizNaiAnswer": "書かない",
    "quizNaiDistractors": [
      "書いない",
      "書ない",
      "書わない"
    ],
    "quizAltPrompt": "書く (かく) → ます형",
    "quizAltAnswer": "書きます",
    "quizAltDistractors": [
      "書けます",
      "書ます",
      "書えます"
    ]
  },
  {
    "id": "n5_c19",
    "kind": "verb",
    "group": "v1",
    "groupLabel": "1그룹 동사",
    "base": "聞く",
    "reading": "きく",
    "meaning": "듣다·묻다",
    "forms": [
      {
        "label": "ます형",
        "text": "聞きます",
        "reading": "ききます"
      },
      {
        "label": "て형",
        "text": "聞いて",
        "reading": "きいて"
      },
      {
        "label": "た형 (과거)",
        "text": "聞いた",
        "reading": "きいた"
      },
      {
        "label": "ない형 (부정)",
        "text": "聞かない",
        "reading": "きかない"
      }
    ],
    "tip": "く→いて! ぐ(いで)와 탁점 유무를 꼭 구분하세요.",
    "quizTePrompt": "聞く (きく) → て형",
    "quizTeAnswer": "聞いて",
    "quizTeDistractors": [
      "聞いで",
      "聞って",
      "聞して"
    ],
    "quizNaiPrompt": "聞く (きく) → ない형",
    "quizNaiAnswer": "聞かない",
    "quizNaiDistractors": [
      "聞いない",
      "聞ない",
      "聞わない"
    ],
    "quizAltPrompt": "聞く (きく) → ます형",
    "quizAltAnswer": "聞きます",
    "quizAltDistractors": [
      "聞けます",
      "聞ます",
      "聞えます"
    ]
  },
  {
    "id": "n5_c20",
    "kind": "verb",
    "group": "v1",
    "groupLabel": "1그룹 동사",
    "base": "歩く",
    "reading": "あるく",
    "meaning": "걷다",
    "forms": [
      {
        "label": "ます형",
        "text": "歩きます",
        "reading": "あるきます"
      },
      {
        "label": "て형",
        "text": "歩いて",
        "reading": "あるいて"
      },
      {
        "label": "た형 (과거)",
        "text": "歩いた",
        "reading": "あるいた"
      },
      {
        "label": "ない형 (부정)",
        "text": "歩かない",
        "reading": "あるかない"
      }
    ],
    "tip": "歩いて(あるいて)처럼 く가 い로 바뀝니다.",
    "quizTePrompt": "歩く (あるく) → て형",
    "quizTeAnswer": "歩いて",
    "quizTeDistractors": [
      "歩いで",
      "歩って",
      "歩して"
    ],
    "quizNaiPrompt": "歩く (あるく) → ない형",
    "quizNaiAnswer": "歩かない",
    "quizNaiDistractors": [
      "歩いない",
      "歩ない",
      "歩わない"
    ],
    "quizAltPrompt": "歩く (あるく) → ます형",
    "quizAltAnswer": "歩きます",
    "quizAltDistractors": [
      "歩けます",
      "歩ます",
      "歩えます"
    ]
  },
  {
    "id": "n5_c21",
    "kind": "verb",
    "group": "v1",
    "groupLabel": "1그룹 동사",
    "base": "行く",
    "reading": "いく",
    "meaning": "가다",
    "forms": [
      {
        "label": "ます형",
        "text": "行きます",
        "reading": "いきます"
      },
      {
        "label": "て형",
        "text": "行って",
        "reading": "いって"
      },
      {
        "label": "た형 (과거)",
        "text": "行った",
        "reading": "いった"
      },
      {
        "label": "ない형 (부정)",
        "text": "行かない",
        "reading": "いかない"
      }
    ],
    "tip": "🚨 N5 초특급 예외! く로 끝나지만 '行いて(X)'가 아니라 촉음편 '行って / 行った(O)'!",
    "quizTePrompt": "行く (いく) → て형",
    "quizTeAnswer": "行って",
    "quizTeDistractors": [
      "行いて",
      "行いで",
      "行んで"
    ],
    "quizNaiPrompt": "行く (いく) → ない형",
    "quizNaiAnswer": "行かない",
    "quizNaiDistractors": [
      "行いない",
      "行ない",
      "行わない"
    ],
    "quizAltPrompt": "行く (いく) → ます형",
    "quizAltAnswer": "行きます",
    "quizAltDistractors": [
      "行けます",
      "行ます",
      "行えます"
    ]
  },
  {
    "id": "n5_c22",
    "kind": "verb",
    "group": "v1",
    "groupLabel": "1그룹 동사",
    "base": "泳ぐ",
    "reading": "およぐ",
    "meaning": "수영하다",
    "forms": [
      {
        "label": "ます형",
        "text": "泳ぎます",
        "reading": "およぎます"
      },
      {
        "label": "て형",
        "text": "泳いで",
        "reading": "およいで"
      },
      {
        "label": "た형 (과거)",
        "text": "泳いだ",
        "reading": "およいだ"
      },
      {
        "label": "ない형 (부정)",
        "text": "泳がない",
        "reading": "およがない"
      }
    ],
    "tip": "ぐ로 끝나므로 탁점이 그대로 남아 いで/いだ! 泳ぐ → 泳いで.",
    "quizTePrompt": "泳ぐ (およぐ) → て형",
    "quizTeAnswer": "泳いで",
    "quizTeDistractors": [
      "泳いて",
      "泳って",
      "泳んで"
    ],
    "quizNaiPrompt": "泳ぐ (およぐ) → ない형",
    "quizNaiAnswer": "泳がない",
    "quizNaiDistractors": [
      "泳いない",
      "泳ない",
      "泳わない"
    ],
    "quizAltPrompt": "泳ぐ (およぐ) → ます형",
    "quizAltAnswer": "泳ぎます",
    "quizAltDistractors": [
      "泳げます",
      "泳きます",
      "泳ます"
    ]
  },
  {
    "id": "n5_c23",
    "kind": "verb",
    "group": "v1",
    "groupLabel": "1그룹 동사",
    "base": "急ぐ",
    "reading": "いそぐ",
    "meaning": "서두르다",
    "forms": [
      {
        "label": "ます형",
        "text": "急ぎます",
        "reading": "いそぎます"
      },
      {
        "label": "て형",
        "text": "急いで",
        "reading": "いそいで"
      },
      {
        "label": "た형 (과거)",
        "text": "急いだ",
        "reading": "いそいだ"
      },
      {
        "label": "ない형 (부정)",
        "text": "急がない",
        "reading": "いそがない"
      }
    ],
    "tip": "急いで(いそいで)! '急いて(X)'와 구분하세요.",
    "quizTePrompt": "急ぐ (いそぐ) → て형",
    "quizTeAnswer": "急いで",
    "quizTeDistractors": [
      "急いて",
      "急って",
      "急んで"
    ],
    "quizNaiPrompt": "急ぐ (いそぐ) → ない형",
    "quizNaiAnswer": "急がない",
    "quizNaiDistractors": [
      "急いない",
      "急ない",
      "急わない"
    ],
    "quizAltPrompt": "急ぐ (いそぐ) → ます형",
    "quizAltAnswer": "急ぎます",
    "quizAltDistractors": [
      "急げます",
      "急きます",
      "急ます"
    ]
  },
  {
    "id": "n5_c24",
    "kind": "verb",
    "group": "v1",
    "groupLabel": "1그룹 동사",
    "base": "話す",
    "reading": "はなす",
    "meaning": "말하다",
    "forms": [
      {
        "label": "ます형",
        "text": "話します",
        "reading": "はなします"
      },
      {
        "label": "て형",
        "text": "話して",
        "reading": "はなして"
      },
      {
        "label": "た형 (과거)",
        "text": "話した",
        "reading": "はなした"
      },
      {
        "label": "ない형 (부정)",
        "text": "話さない",
        "reading": "はなさない"
      }
    ],
    "tip": "す로 끝나는 1그룹: して/した! '話いて(X)'가 아닙니다.",
    "quizTePrompt": "話す (はなす) → て형",
    "quizTeAnswer": "話して",
    "quizTeDistractors": [
      "話いて",
      "話って",
      "話んで"
    ],
    "quizNaiPrompt": "話す (はなす) → ない형",
    "quizNaiAnswer": "話さない",
    "quizNaiDistractors": [
      "話しない",
      "話ない",
      "話わない"
    ],
    "quizAltPrompt": "話す (はなす) → ます형",
    "quizAltAnswer": "話します",
    "quizAltDistractors": [
      "話せます",
      "話ます",
      "話えます"
    ]
  },
  {
    "id": "n5_c25",
    "kind": "verb",
    "group": "v1",
    "groupLabel": "1그룹 동사",
    "base": "貸す",
    "reading": "かす",
    "meaning": "빌려주다",
    "forms": [
      {
        "label": "ます형",
        "text": "貸します",
        "reading": "かします"
      },
      {
        "label": "て형",
        "text": "貸して",
        "reading": "かして"
      },
      {
        "label": "た형 (과거)",
        "text": "貸した",
        "reading": "かした"
      },
      {
        "label": "ない형 (부정)",
        "text": "貸さない",
        "reading": "かさない"
      }
    ],
    "tip": "貸す(1그룹, 貸して) vs 借りる(2그룹, 借りて) 쌍으로 암기하세요!",
    "quizTePrompt": "貸す (かす) → て형",
    "quizTeAnswer": "貸して",
    "quizTeDistractors": [
      "貸いて",
      "貸って",
      "貸んで"
    ],
    "quizNaiPrompt": "貸す (かす) → ない형",
    "quizNaiAnswer": "貸さない",
    "quizNaiDistractors": [
      "貸しない",
      "貸ない",
      "貸わない"
    ],
    "quizAltPrompt": "貸す (かす) → ます형",
    "quizAltAnswer": "貸します",
    "quizAltDistractors": [
      "貸せます",
      "貸ます",
      "貸えます"
    ]
  },
  {
    "id": "n5_c26",
    "kind": "verb",
    "group": "v2",
    "groupLabel": "2그룹 동사",
    "base": "食べる",
    "reading": "たべる",
    "meaning": "먹다",
    "forms": [
      {
        "label": "ます형",
        "text": "食べます",
        "reading": "たべます"
      },
      {
        "label": "て형",
        "text": "食べて",
        "reading": "たべて"
      },
      {
        "label": "た형 (과거)",
        "text": "食べた",
        "reading": "たべた"
      },
      {
        "label": "ない형 (부정)",
        "text": "食べない",
        "reading": "たべない"
      }
    ],
    "tip": "2그룹(え단+る): 뒤의 る만 떼고 ます·て·た·ない를 붙입니다!",
    "quizTePrompt": "食べる (たべる) → て형",
    "quizTeAnswer": "食べて",
    "quizTeDistractors": [
      "食べって",
      "食べいて",
      "食べんで"
    ],
    "quizNaiPrompt": "食べる (たべる) → ない형",
    "quizNaiAnswer": "食べない",
    "quizNaiDistractors": [
      "食べらない",
      "食べわない",
      "食べいない"
    ],
    "quizAltPrompt": "食べる (たべる) → ます형",
    "quizAltAnswer": "食べます",
    "quizAltDistractors": [
      "食べります",
      "食べうます",
      "食べいます"
    ]
  },
  {
    "id": "n5_c27",
    "kind": "verb",
    "group": "v2",
    "groupLabel": "2그룹 동사",
    "base": "見る",
    "reading": "みる",
    "meaning": "보다",
    "forms": [
      {
        "label": "ます형",
        "text": "見ます",
        "reading": "みます"
      },
      {
        "label": "て형",
        "text": "見て",
        "reading": "みて"
      },
      {
        "label": "た형 (과거)",
        "text": "見た",
        "reading": "みた"
      },
      {
        "label": "ない형 (부정)",
        "text": "見ない",
        "reading": "みない"
      }
    ],
    "tip": "2그룹(い단+る): る를 떼고 見て / 見た / 見ない.",
    "quizTePrompt": "見る (みる) → て형",
    "quizTeAnswer": "見て",
    "quizTeDistractors": [
      "見って",
      "見いて",
      "見んで"
    ],
    "quizNaiPrompt": "見る (みる) → ない형",
    "quizNaiAnswer": "見ない",
    "quizNaiDistractors": [
      "見らない",
      "見わない",
      "見いない"
    ],
    "quizAltPrompt": "見る (みる) → ます형",
    "quizAltAnswer": "見ます",
    "quizAltDistractors": [
      "見ります",
      "見います",
      "見えます"
    ]
  },
  {
    "id": "n5_c28",
    "kind": "verb",
    "group": "v2",
    "groupLabel": "2그룹 동사",
    "base": "起きる",
    "reading": "おきる",
    "meaning": "일어나다",
    "forms": [
      {
        "label": "ます형",
        "text": "起きます",
        "reading": "おきます"
      },
      {
        "label": "て형",
        "text": "起きて",
        "reading": "おきて"
      },
      {
        "label": "た형 (과거)",
        "text": "起きた",
        "reading": "おきた"
      },
      {
        "label": "ない형 (부정)",
        "text": "起きない",
        "reading": "おきない"
      }
    ],
    "tip": "2그룹(い단+る): 起きます / 起きて / 起きた / 起きない.",
    "quizTePrompt": "起きる (おきる) → て형",
    "quizTeAnswer": "起きて",
    "quizTeDistractors": [
      "起きって",
      "起きいて",
      "起きんで"
    ],
    "quizNaiPrompt": "起きる (おきる) → ない형",
    "quizNaiAnswer": "起きない",
    "quizNaiDistractors": [
      "起きらない",
      "起きわない",
      "起きいない"
    ],
    "quizAltPrompt": "起きる (おきる) → ます형",
    "quizAltAnswer": "起きます",
    "quizAltDistractors": [
      "起きります",
      "起きえます",
      "起きいます"
    ]
  },
  {
    "id": "n5_c29",
    "kind": "verb",
    "group": "v2",
    "groupLabel": "2그룹 동사",
    "base": "寝る",
    "reading": "ねる",
    "meaning": "자다",
    "forms": [
      {
        "label": "ます형",
        "text": "寝ます",
        "reading": "ねます"
      },
      {
        "label": "て형",
        "text": "寝て",
        "reading": "ねて"
      },
      {
        "label": "た형 (과거)",
        "text": "寝た",
        "reading": "ねた"
      },
      {
        "label": "ない형 (부정)",
        "text": "寝ない",
        "reading": "ねない"
      }
    ],
    "tip": "2그룹(え단+る): 寝て / 寝た / 寝ない.",
    "quizTePrompt": "寝る (ねる) → て형",
    "quizTeAnswer": "寝て",
    "quizTeDistractors": [
      "寝って",
      "寝いて",
      "寝んで"
    ],
    "quizNaiPrompt": "寝る (ねる) → ない형",
    "quizNaiAnswer": "寝ない",
    "quizNaiDistractors": [
      "寝らない",
      "寝わない",
      "寝いない"
    ],
    "quizAltPrompt": "寝る (ねる) → ます형",
    "quizAltAnswer": "寝ます",
    "quizAltDistractors": [
      "寝ります",
      "寝います",
      "寝えます"
    ]
  },
  {
    "id": "n5_c30",
    "kind": "verb",
    "group": "v2",
    "groupLabel": "2그룹 동사",
    "base": "教える",
    "reading": "おしえる",
    "meaning": "가르치다",
    "forms": [
      {
        "label": "ます형",
        "text": "教えます",
        "reading": "おしえます"
      },
      {
        "label": "て형",
        "text": "教えて",
        "reading": "おしえて"
      },
      {
        "label": "た형 (과거)",
        "text": "教えた",
        "reading": "おしえた"
      },
      {
        "label": "ない형 (부정)",
        "text": "教えない",
        "reading": "おしえない"
      }
    ],
    "tip": "2그룹(え단+る): '教えてください(가르쳐 주세요)'로 N5 초빈출!",
    "quizTePrompt": "教える (おしえる) → て형",
    "quizTeAnswer": "教えて",
    "quizTeDistractors": [
      "教えって",
      "教えいて",
      "教えんで"
    ],
    "quizNaiPrompt": "教える (おしえる) → ない형",
    "quizNaiAnswer": "教えない",
    "quizNaiDistractors": [
      "教えらない",
      "教えわない",
      "教えいない"
    ],
    "quizAltPrompt": "教える (おしえる) → ます형",
    "quizAltAnswer": "教えます",
    "quizAltDistractors": [
      "教えります",
      "教えいます",
      "教ええます"
    ]
  },
  {
    "id": "n5_c31",
    "kind": "verb",
    "group": "v2",
    "groupLabel": "2그룹 동사",
    "base": "借りる",
    "reading": "かりる",
    "meaning": "빌리다",
    "forms": [
      {
        "label": "ます형",
        "text": "借ります",
        "reading": "かります"
      },
      {
        "label": "て형",
        "text": "借りて",
        "reading": "かりて"
      },
      {
        "label": "た형 (과거)",
        "text": "借りた",
        "reading": "かりた"
      },
      {
        "label": "ない형 (부정)",
        "text": "借りない",
        "reading": "かりない"
      }
    ],
    "tip": "⚠️ 겉모습이 走る·入る와 비슷하지만 借りる는 2그룹 동사! '借って(X)' → '借りて(O)'.",
    "quizTePrompt": "借りる (かりる) → て형",
    "quizTeAnswer": "借りて",
    "quizTeDistractors": [
      "借りって",
      "借って",
      "借りいて"
    ],
    "quizNaiPrompt": "借りる (かりる) → ない형",
    "quizNaiAnswer": "借りない",
    "quizNaiDistractors": [
      "借りらない",
      "借らない",
      "借りわない"
    ],
    "quizAltPrompt": "借りる (かりる) → ます형",
    "quizAltAnswer": "借ります",
    "quizAltDistractors": [
      "借りります",
      "借りえます",
      "借りいます"
    ]
  },
  {
    "id": "n5_c32",
    "kind": "verb",
    "group": "v2",
    "groupLabel": "2그룹 동사",
    "base": "開ける",
    "reading": "あける",
    "meaning": "열다",
    "forms": [
      {
        "label": "ます형",
        "text": "開けます",
        "reading": "あけます"
      },
      {
        "label": "て형",
        "text": "開けて",
        "reading": "あけて"
      },
      {
        "label": "た형 (과거)",
        "text": "開けた",
        "reading": "あけた"
      },
      {
        "label": "ない형 (부정)",
        "text": "開けない",
        "reading": "あけない"
      }
    ],
    "tip": "2그룹(え단+る): 窓を開けてください(창문을 열어 주세요).",
    "quizTePrompt": "開ける (あける) → て형",
    "quizTeAnswer": "開けて",
    "quizTeDistractors": [
      "開けって",
      "開けいて",
      "開けんで"
    ],
    "quizNaiPrompt": "開ける (あける) → ない형",
    "quizNaiAnswer": "開けない",
    "quizNaiDistractors": [
      "開けらない",
      "開けわない",
      "開けいない"
    ],
    "quizAltPrompt": "開ける (あける) → ます형",
    "quizAltAnswer": "開けます",
    "quizAltDistractors": [
      "開けります",
      "開けいます",
      "開けえます"
    ]
  },
  {
    "id": "n5_c33",
    "kind": "verb",
    "group": "v2",
    "groupLabel": "2그룹 동사",
    "base": "閉める",
    "reading": "しめる",
    "meaning": "닫다",
    "forms": [
      {
        "label": "ます형",
        "text": "閉めます",
        "reading": "しめます"
      },
      {
        "label": "て형",
        "text": "閉めて",
        "reading": "しめて"
      },
      {
        "label": "た형 (과거)",
        "text": "閉めた",
        "reading": "しめた"
      },
      {
        "label": "ない형 (부정)",
        "text": "閉めない",
        "reading": "しめない"
      }
    ],
    "tip": "2그룹(え단+る): 開ける(열다)의 반의어입니다.",
    "quizTePrompt": "閉める (しめる) → て형",
    "quizTeAnswer": "閉めて",
    "quizTeDistractors": [
      "閉めって",
      "閉めいて",
      "閉めんで"
    ],
    "quizNaiPrompt": "閉める (しめる) → ない형",
    "quizNaiAnswer": "閉めない",
    "quizNaiDistractors": [
      "閉めらない",
      "閉めわない",
      "閉めいない"
    ],
    "quizAltPrompt": "閉める (しめる) → ます형",
    "quizAltAnswer": "閉めます",
    "quizAltDistractors": [
      "閉めります",
      "閉めいます",
      "閉めえます"
    ]
  },
  {
    "id": "n5_c34",
    "kind": "verb",
    "group": "v2",
    "groupLabel": "2그룹 동사",
    "base": "忘れる",
    "reading": "わすれる",
    "meaning": "잊다",
    "forms": [
      {
        "label": "ます형",
        "text": "忘れます",
        "reading": "わすれます"
      },
      {
        "label": "て형",
        "text": "忘れて",
        "reading": "わすれて"
      },
      {
        "label": "た형 (과거)",
        "text": "忘れた",
        "reading": "わすれた"
      },
      {
        "label": "ない형 (부정)",
        "text": "忘れない",
        "reading": "わすれない"
      }
    ],
    "tip": "2그룹(え단+る): 忘れないでください(잊지 말아 주세요).",
    "quizTePrompt": "忘れる (わすれる) → て형",
    "quizTeAnswer": "忘れて",
    "quizTeDistractors": [
      "忘れって",
      "忘れいて",
      "忘れんで"
    ],
    "quizNaiPrompt": "忘れる (わすれる) → ない형",
    "quizNaiAnswer": "忘れない",
    "quizNaiDistractors": [
      "忘れらない",
      "忘れわない",
      "忘れいない"
    ],
    "quizAltPrompt": "忘れる (わすれる) → ます형",
    "quizAltAnswer": "忘れます",
    "quizAltDistractors": [
      "忘れります",
      "忘れいます",
      "忘れえます"
    ]
  },
  {
    "id": "n5_c35",
    "kind": "verb",
    "group": "v2",
    "groupLabel": "2그룹 동사",
    "base": "覚える",
    "reading": "おぼえる",
    "meaning": "외우다",
    "forms": [
      {
        "label": "ます형",
        "text": "覚えます",
        "reading": "おぼえます"
      },
      {
        "label": "て형",
        "text": "覚えて",
        "reading": "おぼえて"
      },
      {
        "label": "た형 (과거)",
        "text": "覚えた",
        "reading": "おぼえた"
      },
      {
        "label": "ない형 (부정)",
        "text": "覚えない",
        "reading": "おぼえない"
      }
    ],
    "tip": "2그룹(え단+る): 覚えてください / 覚えました.",
    "quizTePrompt": "覚える (おぼえる) → て형",
    "quizTeAnswer": "覚えて",
    "quizTeDistractors": [
      "覚えって",
      "覚えいて",
      "覚えんで"
    ],
    "quizNaiPrompt": "覚える (おぼえる) → ない형",
    "quizNaiAnswer": "覚えない",
    "quizNaiDistractors": [
      "覚えらない",
      "覚えわない",
      "覚えいない"
    ],
    "quizAltPrompt": "覚える (おぼえる) → ます형",
    "quizAltAnswer": "覚えます",
    "quizAltDistractors": [
      "覚えります",
      "覚えいます",
      "覚ええます"
    ]
  },
  {
    "id": "n5_c36",
    "kind": "verb",
    "group": "v3",
    "groupLabel": "3그룹 불규칙",
    "base": "する",
    "reading": "する",
    "meaning": "하다",
    "forms": [
      {
        "label": "ます형",
        "text": "します",
        "reading": "します"
      },
      {
        "label": "て형",
        "text": "して",
        "reading": "して"
      },
      {
        "label": "た형 (과거)",
        "text": "した",
        "reading": "した"
      },
      {
        "label": "ない형 (부정)",
        "text": "しない",
        "reading": "しない"
      }
    ],
    "tip": "3그룹 불규칙 동사! 勉強する·散歩する·掃除する도 뒤의 する만 똑같이 변합니다.",
    "quizTePrompt": "する (する) → て형",
    "quizTeAnswer": "して",
    "quizTeDistractors": [
      "すって",
      "すいて",
      "すんで"
    ],
    "quizNaiPrompt": "する (する) → ない형",
    "quizNaiAnswer": "しない",
    "quizNaiDistractors": [
      "すらない",
      "すない",
      "すわない"
    ],
    "quizAltPrompt": "する (する) → ます형",
    "quizAltAnswer": "します",
    "quizAltDistractors": [
      "すります",
      "すえます",
      "しります"
    ]
  },
  {
    "id": "n5_c37",
    "kind": "verb",
    "group": "v3",
    "groupLabel": "3그룹 불규칙",
    "base": "来る",
    "reading": "くる",
    "meaning": "오다",
    "forms": [
      {
        "label": "ます형",
        "text": "来ます",
        "reading": "きます"
      },
      {
        "label": "て형",
        "text": "来て",
        "reading": "きて"
      },
      {
        "label": "た형 (과거)",
        "text": "来た",
        "reading": "きた"
      },
      {
        "label": "ない형 (부정)",
        "text": "来ない",
        "reading": "こない"
      }
    ],
    "tip": "3그룹 불규칙! 한자는 来지만 발음이 く(사전) → き(ます/て/た) → こ(ない)로 바뀝니다!",
    "quizTePrompt": "来る (くる) → て형",
    "quizTeAnswer": "来て",
    "quizTeDistractors": [
      "来って",
      "来いて",
      "来んで"
    ],
    "quizNaiPrompt": "来る (くる) → ない형",
    "quizNaiAnswer": "来ない",
    "quizNaiDistractors": [
      "来らない",
      "来いない",
      "来わない"
    ],
    "quizAltPrompt": "来る (くる) → ます형",
    "quizAltAnswer": "来ます",
    "quizAltDistractors": [
      "来ります",
      "来えます",
      "来れます"
    ]
  },
  {
    "id": "n5_c38",
    "kind": "adj_noun",
    "group": "adj_i",
    "groupLabel": "い형용사",
    "base": "高い",
    "reading": "たかい",
    "meaning": "비싸다·높다",
    "forms": [
      {
        "label": "현재 긍정",
        "text": "高いです",
        "reading": "たかいです"
      },
      {
        "label": "현재 부정",
        "text": "高くないです",
        "reading": "たかくないです"
      },
      {
        "label": "과거 긍정",
        "text": "高かったです",
        "reading": "たかかったです"
      },
      {
        "label": "과거 부정",
        "text": "高くなかったです",
        "reading": "たかくなかったです"
      },
      {
        "label": "연결(〜くて/で)",
        "text": "高くて",
        "reading": "たかくて"
      }
    ],
    "tip": "い형용사 기본형: い를 빼고 く(부정/연결), かった(과거)!",
    "quizTePrompt": "高い (たかい) → 연결형(〜くて/で)",
    "quizTeAnswer": "高くて",
    "quizTeDistractors": [
      "高いて",
      "高いで",
      "高って"
    ],
    "quizNaiPrompt": "高い (たかい) → 현재 부정(정중)",
    "quizNaiAnswer": "高くないです",
    "quizNaiDistractors": [
      "高じゃないです",
      "高らないです",
      "高いないです"
    ],
    "quizAltPrompt": "高い (たかい) → 과거 긍정(정중)",
    "quizAltAnswer": "高かったです",
    "quizAltDistractors": [
      "高でした",
      "高いでした",
      "高くてでした"
    ]
  },
  {
    "id": "n5_c39",
    "kind": "adj_noun",
    "group": "adj_i",
    "groupLabel": "い형용사",
    "base": "安い",
    "reading": "やすい",
    "meaning": "싸다",
    "forms": [
      {
        "label": "현재 긍정",
        "text": "安いです",
        "reading": "やすいです"
      },
      {
        "label": "현재 부정",
        "text": "安くないです",
        "reading": "やすくないです"
      },
      {
        "label": "과거 긍정",
        "text": "安かったです",
        "reading": "やすかったです"
      },
      {
        "label": "과거 부정",
        "text": "安くなかったです",
        "reading": "やすくなかったです"
      },
      {
        "label": "연결(〜くて/で)",
        "text": "安くて",
        "reading": "やすくて"
      }
    ],
    "tip": "安くて美味しい(싸고 맛있다)처럼 연결할 때 〜くて를 씁니다.",
    "quizTePrompt": "安い (やすい) → 연결형(〜くて/で)",
    "quizTeAnswer": "安くて",
    "quizTeDistractors": [
      "安いて",
      "安いって",
      "安で"
    ],
    "quizNaiPrompt": "安い (やすい) → 현재 부정(정중)",
    "quizNaiAnswer": "安くないです",
    "quizNaiDistractors": [
      "安じゃないです",
      "安いないです",
      "安かないです"
    ],
    "quizAltPrompt": "安い (やすい) → 과거 긍정(정중)",
    "quizAltAnswer": "安かったです",
    "quizAltDistractors": [
      "安でした",
      "安いでした",
      "安かったで"
    ]
  },
  {
    "id": "n5_c40",
    "kind": "adj_noun",
    "group": "adj_i",
    "groupLabel": "い형용사",
    "base": "暑い",
    "reading": "あつい",
    "meaning": "덥다",
    "forms": [
      {
        "label": "현재 긍정",
        "text": "暑いです",
        "reading": "あついです"
      },
      {
        "label": "현재 부정",
        "text": "暑くないです",
        "reading": "あつくないです"
      },
      {
        "label": "과거 긍정",
        "text": "暑かったです",
        "reading": "あつかったです"
      },
      {
        "label": "과거 부정",
        "text": "暑くなかったです",
        "reading": "あつくなかったです"
      },
      {
        "label": "연결(〜くて/で)",
        "text": "暑くて",
        "reading": "あつくて"
      }
    ],
    "tip": "과거 부정은 〜くなかったです! (暑くありませんでした도 같은 뜻)",
    "quizTePrompt": "暑い (あつい) → 연결형(〜くて/で)",
    "quizTeAnswer": "暑くて",
    "quizTeDistractors": [
      "暑いて",
      "暑で",
      "暑って"
    ],
    "quizNaiPrompt": "暑い (あつい) → 현재 부정(정중)",
    "quizNaiAnswer": "暑くないです",
    "quizNaiDistractors": [
      "暑じゃないです",
      "暑いないです",
      "暑かないです"
    ],
    "quizAltPrompt": "暑い (あつい) → 과거 긍정(정중)",
    "quizAltAnswer": "暑かったです",
    "quizAltDistractors": [
      "暑でした",
      "暑いでした",
      "暑くてです"
    ]
  },
  {
    "id": "n5_c41",
    "kind": "adj_noun",
    "group": "adj_i",
    "groupLabel": "い형용사",
    "base": "面白い",
    "reading": "おもしろい",
    "meaning": "재미있다",
    "forms": [
      {
        "label": "현재 긍정",
        "text": "面白いです",
        "reading": "おもしろいです"
      },
      {
        "label": "현재 부정",
        "text": "面白くないです",
        "reading": "おもしろくないです"
      },
      {
        "label": "과거 긍정",
        "text": "面白かったです",
        "reading": "おもしろかったです"
      },
      {
        "label": "과거 부정",
        "text": "面白くなかったです",
        "reading": "おもしろくなかったです"
      },
      {
        "label": "연결(〜くて/で)",
        "text": "面白くて",
        "reading": "おもしろくて"
      }
    ],
    "tip": "부정형: 面白くないです / 과거: 面白かったです.",
    "quizTePrompt": "面白い (おもしろい) → 연결형(〜くて/で)",
    "quizTeAnswer": "面白くて",
    "quizTeDistractors": [
      "面白いて",
      "面白で",
      "面白って"
    ],
    "quizNaiPrompt": "面白い (おもしろい) → 현재 부정(정중)",
    "quizNaiAnswer": "面白くないです",
    "quizNaiDistractors": [
      "面白じゃないです",
      "面白いないです",
      "面白かないです"
    ],
    "quizAltPrompt": "面白い (おもしろい) → 과거 긍정(정중)",
    "quizAltAnswer": "面白かったです",
    "quizAltDistractors": [
      "面白でした",
      "面白いでした",
      "面白くてでした"
    ]
  },
  {
    "id": "n5_c42",
    "kind": "adj_noun",
    "group": "adj_i",
    "groupLabel": "い형용사",
    "base": "いい",
    "reading": "いい",
    "meaning": "좋다 (⚠️예외!)",
    "forms": [
      {
        "label": "현재 긍정",
        "text": "いいです",
        "reading": "いいです"
      },
      {
        "label": "현재 부정",
        "text": "よくないです",
        "reading": "よくないです"
      },
      {
        "label": "과거 긍정",
        "text": "よかったです",
        "reading": "よかったです"
      },
      {
        "label": "과거 부정",
        "text": "よくなかったです",
        "reading": "よくなかったです"
      },
      {
        "label": "연결(〜くて/で)",
        "text": "よくて",
        "reading": "よくて"
      }
    ],
    "tip": "🚨 N5 초특급 예외! 현재 긍정만 'いい'고, 나머지 활용은 모두 'よ(良い)'로 바뀝니다!",
    "quizTePrompt": "いい (いい) → 연결형(〜くて/で)",
    "quizTeAnswer": "よくて",
    "quizTeDistractors": [
      "いいて",
      "いって",
      "よいて"
    ],
    "quizNaiPrompt": "いい (いい) → 현재 부정(정중)",
    "quizNaiAnswer": "よくないです",
    "quizNaiDistractors": [
      "いくないです",
      "いじゃないです",
      "いらないです"
    ],
    "quizAltPrompt": "いい (いい) → 과거 긍정(정중)",
    "quizAltAnswer": "よかったです",
    "quizAltDistractors": [
      "いかったです",
      "いいでした",
      "いでした"
    ]
  },
  {
    "id": "n5_c43",
    "kind": "adj_noun",
    "group": "adj_na",
    "groupLabel": "な형용사",
    "base": "静か",
    "reading": "しずか",
    "meaning": "조용하다",
    "forms": [
      {
        "label": "현재 긍정",
        "text": "静かです",
        "reading": "しずかです"
      },
      {
        "label": "현재 부정",
        "text": "静かじゃないです",
        "reading": "しずかじゃないです"
      },
      {
        "label": "과거 긍정",
        "text": "静かでした",
        "reading": "しずかでした"
      },
      {
        "label": "과거 부정",
        "text": "静かじゃなかったです",
        "reading": "しずかじゃなかったです"
      },
      {
        "label": "연결(〜くて/で)",
        "text": "静かで",
        "reading": "しずかで"
      }
    ],
    "tip": "な형용사는 명사 수식 때 '静かな 部屋', 연결은 '静かで'!",
    "quizTePrompt": "静か (しずか) → 연결형(〜くて/で)",
    "quizTeAnswer": "静かで",
    "quizTeDistractors": [
      "静かくて",
      "静かなて",
      "静かって"
    ],
    "quizNaiPrompt": "静か (しずか) → 현재 부정(정중)",
    "quizNaiAnswer": "静かじゃないです",
    "quizNaiDistractors": [
      "静かくないです",
      "静かないです",
      "静からしいです"
    ],
    "quizAltPrompt": "静か (しずか) → 과거 긍정(정중)",
    "quizAltAnswer": "静かでした",
    "quizAltDistractors": [
      "静かかったです",
      "静かですした",
      "静かくてでした"
    ]
  },
  {
    "id": "n5_c44",
    "kind": "adj_noun",
    "group": "adj_na",
    "groupLabel": "な형용사",
    "base": "元気",
    "reading": "げんき",
    "meaning": "건강하다",
    "forms": [
      {
        "label": "현재 긍정",
        "text": "元気です",
        "reading": "げんきです"
      },
      {
        "label": "현재 부정",
        "text": "元気じゃないです",
        "reading": "げんきじゃないです"
      },
      {
        "label": "과거 긍정",
        "text": "元気でした",
        "reading": "げんきでした"
      },
      {
        "label": "과거 부정",
        "text": "元気じゃなかったです",
        "reading": "げんきじゃなかったです"
      },
      {
        "label": "연결(〜くて/で)",
        "text": "元気で",
        "reading": "げんきで"
      }
    ],
    "tip": "な형용사는 명사와 똑같이 です / じゃないです / でした / じゃなかったです!",
    "quizTePrompt": "元気 (げんき) → 연결형(〜くて/で)",
    "quizTeAnswer": "元気で",
    "quizTeDistractors": [
      "元気くて",
      "元気って",
      "元気なて"
    ],
    "quizNaiPrompt": "元気 (げんき) → 현재 부정(정중)",
    "quizNaiAnswer": "元気じゃないです",
    "quizNaiDistractors": [
      "元気くないです",
      "元気ないです",
      "元気わいです"
    ],
    "quizAltPrompt": "元気 (げんき) → 과거 긍정(정중)",
    "quizAltAnswer": "元気でした",
    "quizAltDistractors": [
      "元気かったです",
      "元気くでした",
      "元気いでした"
    ]
  },
  {
    "id": "n5_c45",
    "kind": "adj_noun",
    "group": "adj_na",
    "groupLabel": "명사",
    "base": "雨",
    "reading": "あめ",
    "meaning": "비 (명사)",
    "forms": [
      {
        "label": "현재 긍정",
        "text": "雨です",
        "reading": "あめです"
      },
      {
        "label": "현재 부정",
        "text": "雨じゃないです",
        "reading": "あめじゃないです"
      },
      {
        "label": "과거 긍정",
        "text": "雨でした",
        "reading": "あめでした"
      },
      {
        "label": "과거 부정",
        "text": "雨じゃなかったです",
        "reading": "あめじゃなかったです"
      },
      {
        "label": "연결(〜くて/で)",
        "text": "雨で",
        "reading": "あめで"
      }
    ],
    "tip": "명사도 な형용사와 동일하게 활용합니다. (과거 부정: 雨じゃなかったです)",
    "quizTePrompt": "雨 (あめ) → 연결형(〜くて/で)",
    "quizTeAnswer": "雨で",
    "quizTeDistractors": [
      "雨くて",
      "雨って",
      "雨なて"
    ],
    "quizNaiPrompt": "雨 (あめ) → 현재 부정(정중)",
    "quizNaiAnswer": "雨じゃないです",
    "quizNaiDistractors": [
      "雨くないです",
      "雨ないです",
      "雨わないです"
    ],
    "quizAltPrompt": "雨 (あめ) → 과거 긍정(정중)",
    "quizAltAnswer": "雨でした",
    "quizAltDistractors": [
      "雨かったです",
      "雨くでした",
      "雨くてでした"
    ]
  }
];

// [자동 등록] 기존 N5_CATALOG 묶음 객체에 n5_conj 카테고리를 연결
if (typeof N5_CATALOG !== "undefined") {
  N5_CATALOG.n5_conj = {
    label: "N5 동사·형용사 활용",
    items: N5_CONJ_DATA
  };
}
