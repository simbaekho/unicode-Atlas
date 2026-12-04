// meanings-extra.js — Unicode Atlas 흥미로운 유니코드 66자 확장 사전
(() => {
  window.CHAR_MEANINGS = window.CHAR_MEANINGS || {};

  const EXTRA_MEANINGS = {
    // --- 천문 · 우주 · 기상 · 과학 ---
    "2609": {
      en: "SUN",
      ko: "태양 기호 (Sun)",
      short: "태양 기호",
      reading: "Sol / 태양질량 M☉",
      meaning: "고대부터 태양과 연금술의 '금(Au)'을 뜻하던 기호입니다. 현대 천문학에서는 태양의 질량(M☉), 반지름(R☉), 광도(L☉)를 나타내는 표준 아래첨자로 쓰입니다."
    },
    "263D": {
      en: "FIRST QUARTER MOON",
      ko: "상현달 기호 (달·은)",
      short: "상현달",
      reading: "Luna / 은(Ag)",
      meaning: "오른쪽이 차오르는 상현달 모양으로, 천문학에서는 달을, 중세 연금술에서는 달빛을 닮은 금속 '은(Ag)'을 뜻하는 기호로 사용했습니다."
    },
    "263F": {
      en: "MERCURY",
      ko: "수성 기호 (Mercury)",
      short: "수성 기호",
      reading: "수성 / 수은(Hg)",
      meaning: "전령의 신 헤르메스(메르쿠리우스)의 날개 달린 투구와 지팡이를 본뜬 기호입니다. 천문학에서는 수성, 연금술에서는 액체 금속 '수은(Hg)'을 나타냅니다."
    },
    "2640": {
      en: "FEMALE SIGN",
      ko: "금성 · 여성 기호 (Venus)",
      short: "금성 기호",
      reading: "금성 / 구리(Cu)",
      meaning: "미의 여신 비너스의 손거울을 본뜬 기호입니다. 천문학의 금성, 생물학의 암컷·여성, 그리고 연금술에서는 거울 재료였던 '구리(Cu)'를 상징합니다."
    },
    "2641": {
      en: "EARTH",
      ko: "지구 기호 (보주형)",
      short: "지구 기호",
      reading: "Terra / 지구",
      meaning: "둥근 지구 위에 십자가가 얹힌 보주(Globus cruciger) 모양의 전통 지구 기호입니다. 천문학에서는 십자선이 안에 들어간 ⊕(U+2295)와 함께 지구를 표기합니다."
    },
    "2642": {
      en: "MALE SIGN",
      ko: "화성 · 남성 기호 (Mars)",
      short: "화성 기호",
      reading: "화성 / 철(Fe)",
      meaning: "전쟁의 신 마르스의 방패와 창을 형상화한 기호입니다. 붉은 행성 화성과 생물학의 수컷·남성, 연금술의 '철(Fe)'을 뜻합니다."
    },
    "2643": {
      en: "JUPITER",
      ko: "목성 기호 (Jupiter)",
      short: "목성 기호",
      reading: "목성 / 주석(Sn)",
      meaning: "숫자 4를 닮았지만 제우스의 독수리나 번개, 또는 그리스어 '제우스(Ζεύς)'의 첫 글자 제타(Ζ)를 흘려 쓴 모양에서 유래한 목성 기호입니다."
    },
    "2644": {
      en: "SATURN",
      ko: "토성 기호 (Saturn)",
      short: "토성 기호",
      reading: "토성 / 납(Pb)",
      meaning: "시간과 농경의 신 크로노스(사투르누스)가 들고 있는 큰 낫을 본뜬 기호입니다. 연금술에서는 무겁고 어두운 금속 '납(Pb)'을 상징했습니다."
    },
    "2645": {
      en: "URANUS",
      ko: "천왕성 기호 (Uranus)",
      short: "천왕성 기호",
      reading: "천왕성 (Herschel)",
      meaning: "1781년 천왕성을 발견한 천문학자 윌리엄 허셜(Herschel)의 이니셜 'H' 가운데에 행성 원을 매달아 만든 천왕성 기호입니다."
    },
    "2646": {
      en: "NEPTUNE",
      ko: "해왕성 기호 (Neptune)",
      short: "해왕성 기호",
      reading: "해왕성 (삼지창)",
      meaning: "바다의 신 포세이돈(넵투누스)이 휘두르는 삼지창을 그대로 본뜬 해왕성 기호입니다. 수학적 계산만으로 존재를 먼저 예측해 발견한 행성으로 유명합니다."
    },
    "2647": {
      en: "PLUTO",
      ko: "명왕성 기호 (Pluto)",
      short: "명왕성 기호",
      reading: "명왕성 (P·L 합자)",
      meaning: "명왕성(Pluto)의 앞 두 글자이자, 행성 X를 평생 추적했던 천문학자 퍼시벌 로웰(Percival Lowell)의 이니셜 P와 L을 겹쳐 만든 기호입니다."
    },
    "2604": {
      en: "COMET",
      ko: "혜성 기호 (Comet)",
      short: "혜성",
      reading: "Comet",
      meaning: "밝은 핵 뒤로 길게 뻗어 나가는 꼬리를 표현한 기호입니다. '혜성(Comet)'이라는 말 자체가 그리스어로 '긴 머리카락을 가진 별(코메테스)'에서 왔습니다."
    },
    "260A": {
      en: "ASCENDING NODE",
      ko: "승교점 기호 (용의 머리)",
      short: "승교점",
      reading: "Ascending Node (Ω)",
      meaning: "천체가 기준 궤도면(황도면 등)을 남쪽에서 북쪽으로 뚫고 올라가는 교차점입니다. 고대 천문학에서는 '용의 머리(Caput Draconis)'라고 불렀습니다."
    },
    "260B": {
      en: "DESCENDING NODE",
      ko: "강교점 기호 (용의 꼬리)",
      short: "강교점",
      reading: "Descending Node",
      meaning: "천체가 궤도면을 북쪽에서 남쪽으로 내려가는 지점으로, 승교점을 뒤집어 놓은 모양입니다. 전통적으로 '용의 꼬리(Cauda Draconis)'라 부릅니다."
    },
    "260C": {
      en: "CONJUNCTION",
      ko: "합 기호 (천체 합)",
      short: "천체 합",
      reading: "Conjunction",
      meaning: "지구에서 보았을 때 두 천체가 하늘의 같은 경도에 나란히 겹치는 현상(합)을 나타내는 천문학 기호입니다."
    },
    "260D": {
      en: "OPPOSITION",
      ko: "충 기호 (천체 충)",
      short: "천체 충",
      reading: "Opposition",
      meaning: "지구를 사이에 두고 태양과 외행성이 정반대 방향(180°)에 놓이는 현상입니다. 화성·목성 같은 외행성이 가장 밝고 관측하기 좋은 시기입니다."
    },
    "2603": {
      en: "SNOWMAN",
      ko: "눈사람 (원조 기상 기호)",
      short: "원조 눈사람",
      reading: "Snowman",
      meaning: "이모지가 생기기도 훨씬 전인 1993년 유니코드 1.1부터 들어 있던 원조 눈사람입니다. 원래 일본 일기예보 기호 '눈 오는 날' 표시에서 유래했습니다."
    },
    "212B": {
      en: "ANGSTROM SIGN",
      ko: "옹스트롬 (Å, 파장 단위)",
      short: "옹스트롬 Å",
      reading: "Ångström (10⁻¹⁰ m)",
      meaning: "100억 분의 1미터(0.1 nm)를 뜻하는 길이 단위입니다. 스웨덴 물리학자 안데르스 옹스트롬의 이름에서 왔으며, 천체 분광학과 원자 크기 표기에 널리 쓰입니다."
    },
    "269B": {
      en: "ATOM SYMBOL",
      ko: "원자 기호 (Atom)",
      short: "원자 기호",
      reading: "Atom",
      meaning: "중심의 원자핵 주위를 전자들이 타원 궤도로 도는 러더퍼드 원자 모형을 도식화한 기호로, 과학과 원자력의 대표 아이콘입니다."
    },

    // --- 철학 · 논리 · 수학 ---
    "2234": {
      en: "THEREFORE",
      ko: "그러므로 (논리 결론 기호)",
      short: "그러므로 ∴",
      reading: "Therefore",
      meaning: "1659년 스위스 수학자 요한 란이 처음 쓴 결론 기호입니다. 논리학·철학·수학 증명에서 앞선 전제로부터 결론이 도출됨을 간결하게 표시합니다."
    },
    "2235": {
      en: "BECAUSE",
      ko: "왜냐하면 (논리 근거 기호)",
      short: "왜냐하면 ∵",
      reading: "Because",
      meaning: "결론 기호(∴)를 위아래로 뒤집은 모양으로, 바로 뒤에 이어지는 내용이 앞 명제의 이유·근거임을 나타냅니다."
    },
    "2200": {
      en: "FOR ALL",
      ko: "전칭 양화사 (모든 것에 대해)",
      short: "전칭 기호 ∀",
      reading: "For all (All)",
      meaning: "영단어 'All'의 A를 거꾸로 뒤집어 만든 술어논리 기호입니다. 1935년 논리학자 게르하르트 겐첸이 도입해 현대 논리학과 수학의 핵심 기호가 되었습니다."
    },
    "2203": {
      en: "THERE EXISTS",
      ko: "존재 양화사 (존재한다)",
      short: "존재 기호 ∃",
      reading: "There exists",
      meaning: "영단어 'Exists'의 E를 좌우 반전시켜 만든 논리 기호입니다. 주세페 페아노가 1897년 처음 사용해 '조건을 만족하는 대상이 적어도 하나 존재함'을 나타냅니다."
    },
    "2205": {
      en: "EMPTY SET",
      ko: "공집합 (Empty Set)",
      short: "공집합 ∅",
      reading: "Empty set / Null",
      meaning: "원소가 하나도 없는 집합을 뜻합니다. 1939년 프랑스 수학자 집단 부르바키의 앙드레 베유가 노르웨이어 알파벳 Ø에서 착안해 도입했습니다."
    },
    "221E": {
      en: "INFINITY",
      ko: "무한대 (Infinity)",
      short: "무한대 ∞",
      reading: "Infinity (∞)",
      meaning: "1655년 영국 수학자 존 월리스가 처음 사용한 기호입니다. 끝없이 이어지는 곡선(렘니스케이트)이자 고대 로마 숫자 1,000(ↀ)의 변형이라는 설이 유력합니다."
    },
    "220E": {
      en: "END OF PROOF",
      ko: "증명 끝 (Q.E.D. 툼스톤)",
      short: "증명 끝 ∎",
      reading: "Q.E.D. / Halmos",
      meaning: "수학자 폴 할모스가 잡지 기사 끝의 네모 마크에서 영감을 받아 'Q.E.D.(증명 끝)' 대신 쓰기 시작한 기호입니다. 별명이 '할모스의 묘비(Tombstone)'입니다."
    },
    "2135": {
      en: "ALEF SYMBOL",
      ko: "알레프 (초한기수 ℵ)",
      short: "알레프 ℵ",
      reading: "Aleph (무한의 크기)",
      meaning: "히브리 알파벳 첫 글자에서 가져온 수학 기호입니다. 게오르크 칸토어가 '무한에도 크고 작은 등급이 있다'는 초한기수(ℵ₀, ℵ₁...)를 표기할 때 도입했습니다."
    },
    "03BB": {
      en: "GREEK SMALL LETTER LAMDA",
      ko: "람다 (λ — 파장·함수)",
      short: "람다 λ",
      reading: "Lambda (λ)",
      meaning: "그리스 알파벳 11번째 글자입니다. 물리학·천문학에서는 빛의 파장을, 컴퓨터과학에서는 익명 함수(람다 대수)를, 대문자(Λ)는 아인슈타인의 우주상수를 뜻합니다."
    },
    "03A9": {
      en: "GREEK CAPITAL LETTER OMEGA",
      ko: "오메가 (Ω — 끝·저항)",
      short: "오메가 Ω",
      reading: "Omega (Ω)",
      meaning: "그리스 알파벳 마지막 글자로 '궁극과 끝'을 상징합니다. 물리학에서는 전기저항의 단위(옴), 우주론에서는 우주의 밀도 매개변수를 나타냅니다."
    },

    // --- 고대 상형문자 · 쐐기문자 · 룬 · 세계 문자 ---
    "13080": {
      en: "EGYPTIAN HIEROGLYPH D010",
      ko: "호루스의 눈 (우자트) — 보호·치유",
      short: "호루스의 눈",
      reading: "wḏꜣt (우자트)",
      meaning: "고대 이집트에서 왕권·치유·수호의 부적으로 사랑받은 '호루스의 눈(가디너 D10)'입니다. 눈의 6개 부분 조각이 1/2, 1/4, 1/8, 1/16, 1/32, 1/64 분수를 나타내는 데도 쓰였습니다."
    },
    "13000": {
      en: "EGYPTIAN HIEROGLYPH A001",
      ko: "앉아 있는 남자 (이집트 A001)",
      short: "앉은 남자",
      reading: "j (나 / 남성 한정사)",
      meaning: "유니코드 이집트 상형문자 블록의 맨 첫 글자(가디너 A1)입니다. 단어 끝에 붙어 '남성·사람·직업'과 관련된 뜻임을 알려주는 한정사이자 1인칭 '나'를 뜻합니다."
    },
    "13079": {
      en: "EGYPTIAN HIEROGLYPH D004",
      ko: "눈 상형문자 (보다·만들다)",
      short: "이집트 눈",
      reading: "jr (이르)",
      meaning: "단순히 신체 부위 '눈(Eye)'뿐 아니라 '보다', '행하다', '만들다'라는 뜻의 동사(ir)와 신 '오시리스(Wsir)'의 이름 철자에도 핵심으로 쓰인 상형문자입니다."
    },
    "12000": {
      en: "CUNEIFORM SIGN A",
      ko: "쐐기문자 '물' (A — 물·씨앗)",
      short: "쐐기문자 물",
      reading: "a (아)",
      meaning: "유니코드 수메르·아카드 쐐기문자 블록의 첫 글자입니다. 두 줄기 물결에서 유래해 '물', '눈물', '씨앗', '후손'을 뜻하며, 신화 속 바다와 지혜의 신과도 깊이 연결됩니다."
    },
    "12038": {
      en: "CUNEIFORM SIGN ASH",
      ko: "쐐기문자 '아쉬' (가로 쐐기·1)",
      short: "쐐기문자 1",
      reading: "aš / dili (하나)",
      meaning: "점토판에 갈대 필기구를 가로로 한 번 꾹 눌러 찍은 가장 단순한 기본 쐐기입니다. 숫자 1이나 '유일한', '홀로'라는 뜻을 나타냅니다."
    },
    "1441F": {
      en: "ANATOLIAN HIEROGLYPH A030",
      ko: "아나톨리아 상형문자 (히타이트)",
      short: "히타이트 상형",
      reading: "Laroche #30 (루위어)",
      meaning: "기원전 1400~700년경 철기 제국 히타이트와 신히타이트 왕국들이 왕실 인장과 돌비석에 새긴 루위 상형문자입니다. 이집트 상형문자와 닮았지만 완전히 독자 발전했습니다."
    },
    "10900": {
      en: "PHOENICIAN LETTER ALF",
      ko: "페니키아 알레프 (A의 직계 조상)",
      short: "페니키아 A",
      reading: "ʾālef (황소)",
      meaning: "황소의 뿔과 머리를 옆으로 눕혀 그린 글자입니다. 그리스로 건너가며 90도 돌아가 알파(Α)가 되었고, 오늘날 우리가 쓰는 로마자 대문자 'A'의 직계 조상이 되었습니다."
    },
    "10901": {
      en: "PHOENICIAN LETTER BET",
      ko: "페니키아 베트 (B의 직계 조상)",
      short: "페니키아 B",
      reading: "bēt (집)",
      meaning: "'집(방)'의 평면도에서 유래한 페니키아 문자입니다. 그리스 베타(Β)를 거쳐 알파벳 B가 되었고, 앞 글자 알레프와 합쳐 '알파벳(Alphabet)'이라는 말의 어원이 되었습니다."
    },
    "10000": {
      en: "LINEAR B SYLLABLE B008 A",
      ko: "선문자 B '아(a)' (미케네 문명)",
      short: "선문자 B",
      reading: "a (고대 그리스어)",
      meaning: "유니코드 Plane 1(SMP)의 맨 첫 자리를 차지한 문자입니다! 기원전 1450년경 크레타·미케네 점토판에 쓰였으며, 1952년 건축가 마이클 벤트리스가 해독에 성공했습니다."
    },
    "10080": {
      en: "LINEAR B IDEOGRAM B100 MAN",
      ko: "선문자 B 표의문자 '사람'",
      short: "미케네 사람",
      reading: "VIR (사람·인원)",
      meaning: "미케네 궁전의 세금·식량 배급 점토판에서 인원수를 셀 때 그려 넣던 선문자 B 표의문자입니다. 머리와 팔다리가 달린 졸라맨처럼 직관적인 모양이 매력입니다."
    },
    "103A0": {
      en: "OLD PERSIAN SIGN A",
      ko: "고대 페르시아 쐐기문자 '아'",
      short: "고대 페르시아",
      reading: "a (아케메네스 왕조)",
      meaning: "다리우스 대왕이 절벽에 새긴 베히스툰 비문에 쓰인 고대 페르시아 문자입니다. 메소포타미아 쐐기문자에서 영감을 받았지만 단 36자 안팎의 훨씬 간결한 체계로 재설계되었습니다."
    },
    "11005": {
      en: "BRAHMI LETTER A",
      ko: "브라흐미 문자 '아(a)'",
      short: "브라흐미 A",
      reading: "a (아소카 석주)",
      meaning: "기원전 3세기 인도 아소카 왕의 석주에 새겨진 고대 문자입니다. 현대 인도 데바나가리·타밀 문자뿐 아니라 태국·미얀마·티베트·크메르 문자까지 수십 개 문자의 공통 어머니입니다."
    },
    "13A0": {
      en: "CHEROKEE LETTER A",
      ko: "체로키 음절문자 '아(a)'",
      short: "체로키 문자",
      reading: "a (세쿼야 창제)",
      meaning: "1821년 체로키 부족의 대장장이 세쿼야가 영어를 읽지 못한 상태에서 모양만 참고해 독자적으로 85개 음절문자를 창제한 놀라운 문자 체계의 첫 글자입니다."
    },
    "1B170": {
      en: "NUSHU CHARACTER-1B170",
      ko: "여서(女書) — 여성 전용 문자",
      short: "여서(女書)",
      reading: "후난성 장융현",
      meaning: "중국 후난성 일부 지역의 여성들만 부채와 자수 천에 적어 몰래 전수했던 세계 유일의 여성 전용 문자입니다. 버드나무 잎처럼 가늘고 우아한 필체가 특징입니다."
    },
    "1680": {
      en: "OGHAM SPACE MARK",
      ko: "오감 문자 줄기 공백 (켈트)",
      short: "오감 줄기",
      reading: "Ogham Space",
      meaning: "공백 문자인데도 눈에 보이는 희귀 문자입니다! 고대 아일랜드 켈트족이 돌기둥 모서리(줄기 선)에 금을 그어 글자를 새겼기 때문에, 단어 사이에도 줄기 선이 이어집니다."
    },
    "16A0": {
      en: "RUNIC LETTER FEHU FEOH FE F",
      ko: "룬 문자 페후 (Fehu) — 풍요·재산",
      short: "룬 페후 ᚠ",
      reading: "f (Fehu)",
      meaning: "북유럽 고대 룬(엘더 푸타르크)의 첫 번째 글자입니다. '가축'과 '재산·풍요'를 뜻하며, 위로 뻗은 두 가지가 소의 뿔을 닮았습니다."
    },
    "16A8": {
      en: "RUNIC LETTER ANSUZ A",
      ko: "룬 문자 안수즈 (Ansuz) — 지혜·신",
      short: "룬 안수즈 ᚨ",
      reading: "a (Ansuz)",
      meaning: "북유럽 신화의 주신 오딘과 신들의 숨결, 언어, 지혜, 영감을 상징하는 룬 문자입니다."
    },
    "16CA": {
      en: "RUNIC LETTER SOWILO S",
      ko: "룬 문자 소윌로 (Sowilo) — 태양",
      short: "룬 소윌로 ᛊ",
      reading: "s (Sowilo)",
      meaning: "번개처럼 강렬한 빛줄기 모양으로 '태양', '빛', '승리', '생명력'을 뜻하는 고대 게르만 룬 문자입니다."
    },
    "16CF": {
      en: "RUNIC LETTER TIWAZ TIR TYR T",
      ko: "룬 문자 티와즈 (Tiwaz) — 정의·용기",
      short: "룬 티와즈 ᛏ",
      reading: "t (Tiwaz)",
      meaning: "하늘을 가리키는 창 끝 모양으로, 북유럽의 전쟁·정의·서약의 신 티르(Tyr, 영어 Tuesday의 어원)를 상징하는 룬 문자입니다."
    },
    "16D2": {
      en: "RUNIC LETTER BERKANAN BEORC BJARKAN B",
      ko: "룬 문자 베르카나 (블루투스 로고 원형)",
      short: "룬 베르카나 ᛒ",
      reading: "b (Berkanan)",
      meaning: "'자작나무'와 '탄생·성장'을 뜻합니다. 덴마크 왕 하랄 블루투스(Harald Bluetooth)의 이니셜 H(ᚼ)와 B(ᛒ)를 합친 것이 오늘날 블루투스 로고의 기원입니다!"
    },
    "00FE": {
      en: "LATIN SMALL LETTER THORN",
      ko: "쏜 (þ — 'Ye Olde'의 정체)",
      short: "아이슬란드 þ",
      reading: "th (무성 치간마찰음)",
      meaning: "룬 문자 ᚦ에서 유래해 고대 영어와 현대 아이슬란드어에 쓰이는 글자입니다. 옛 인쇄기에 þ 활자가 없어 닮은 'y'로 대신 찍던 것이 'Ye Olde Shoppe' 표현의 유래입니다."
    },
    "00DF": {
      en: "LATIN SMALL LETTER SHARP S",
      ko: "에스체트 (ß — 독일어 쌍 s)",
      short: "에스체트 ß",
      reading: "ss (Eszett)",
      meaning: "독일어 특유의 'ss' 발음을 나타내는 합자입니다. 옛 필기체의 긴 에스(ſ)와 z(또는 s)를 이어 쓰면서 지금의 독특한 모양으로 굳어졌습니다."
    },
    "FDFD": {
      en: "ARABIC LIGATURE BISMILLAH AR-RAHMAN AR-RAHEEM",
      ko: "비스밀라 (유니코드 최장 단일 글자)",
      short: "최장 글자 ﷽",
      reading: "비스밀라히르 라흐마니르 라힘",
      meaning: "'자비롭고 자애로우신 신의 이름으로'라는 아랍어 문장 전체가 단 1개의 유니코드 코드포인트에 들어 있습니다. 유니코드에서 가로 폭이 가장 긴 단일 글자로 유명합니다!"
    },

    // --- 문장부호 · IT · 생활 · 문화 · 연금술 TMI ---
    "203D": {
      en: "INTERROBANG",
      ko: "인터로뱅 (물음표 + 느낌표 합체)",
      short: "인터로뱅 ‽",
      reading: "Interrobang (?!)",
      meaning: "1962년 미국 광고계 임원 마틴 스펙터가 '뭐라고?!' 같은 놀란 질문을 한 글자로 쓰기 위해 물음표(?)와 느낌표(!)를 겹쳐 발명한 기호입니다."
    },
    "2E2E": {
      en: "REVERSED QUESTION MARK",
      ko: "반어법 물음표 (아이러니 마크)",
      short: "반어법 ⸮",
      reading: "Irony / Percontation",
      meaning: "1580년대 영국 인쇄업자 헨리 덴햄이 반어법이나 수사적 의문문을 표시하려고 만든 뒤집힌 물음표입니다. '참 잘했네⸮'처럼 비꼬는 뉘앙스를 담습니다."
    },
    "00B6": {
      en: "PILCROW SIGN",
      ko: "필크로 (문단 기호 ¶)",
      short: "필크로 ¶",
      reading: "Pilcrow / Paragraph",
      meaning: "중세 필사본에서 새 문단이 시작됨을 알리던 기호(원래 라틴어 'Capitulum'의 C에 줄을 그은 모양)입니다. 지금도 워드프로세서의 '조판 부호 보기'에서 만날 수 있습니다."
    },
    "203B": {
      en: "REFERENCE MARK",
      ko: "참고표 (당구장 표시 ※)",
      short: "당구장표 ※",
      reading: "참고 / 고메지루시",
      meaning: "한국에서는 '당구장 표시'로 친숙하지만 원래 동아시아 문서의 참고·주의 기호입니다. 일본어 이름 '고메지루시(米印)'처럼 한자 쌀 미(米)자에서 유래했습니다."
    },
    "2318": {
      en: "PLACE OF INTEREST SIGN",
      ko: "커맨드 키 기호 (원래 북유럽 명소 표지)",
      short: "커맨드 ⌘",
      reading: "Command / 보웬 매듭",
      meaning: "맥(Mac) 키보드 아이콘으로 유명하지만, 원래 스웨덴·핀란드 등에서 유적지·관광 명소를 알리는 도로 표지판(성 한네스 방패) 기호를 디자이너 수잔 케어가 차용한 것입니다."
    },
    "2325": {
      en: "OPTION KEY",
      ko: "옵션 키 기호 (기차 선로 분기점)",
      short: "옵션 키 ⌥",
      reading: "Option / Alt",
      meaning: "직진하는 길에서 다른 선로로 갈라져 나가는 철도 분기 스위치를 형상화한 기호입니다. 기본 입력 외에 '다른 선택지(Option)'로 전환한다는 뜻이 담겨 있습니다."
    },
    "23FB": {
      en: "POWER SYMBOL",
      ko: "전원 기호 (이진수 1과 0의 만남)",
      short: "전원 기호 ⏻",
      reading: "Power (IEC 5009)",
      meaning: "컴퓨터의 켜짐(1)을 뜻하는 수직 막대와 꺼짐(0)을 뜻하는 동그라미를 겹쳐 만든 대기 전원 기호입니다. 2016년 유니코드 9.0에 공식 등재되었습니다."
    },
    "FFFD": {
      en: "REPLACEMENT CHARACTER",
      ko: "대체 문자 (인코딩 깨짐 마크 )",
      short: "대체 문자 ",
      reading: "Replacement Char",
      meaning: "UTF-8·EUC-KR 등 문자 인코딩이 서로 맞지 않거나 데이터가 손상되어 해석할 수 없을 때, 컴퓨터가 '여기 글자가 깨졌어요!'라고 대신 끼워 넣는 기호입니다."
    },
    "200D": {
      en: "ZERO WIDTH JOINER",
      ko: "폭 없는 결합자 (이모지 합체 본드)",
      short: "이모지 본드",
      reading: "ZWJ (투명 결합)",
      meaning: "눈에 보이지 않지만 양옆 문자를 하나로 합쳐주는 마법의 본드입니다. 예를 들어 👩 + ZWJ + 🚀를 붙이면 우주비행사(👩‍🚀) 이모지 하나로 변신합니다!"
    },
    "202E": {
      en: "RIGHT-TO-LEFT OVERRIDE",
      ko: "우→좌 강제 반전 (거울 마법 문자)",
      short: "거울 반전",
      reading: "RLO (투명 제어)",
      meaning: "이 투명 문자가 들어간 뒤부터는 글자가 오른쪽에서 왼쪽으로 거꾸로 출력됩니다. 보안 분야에서는 파일 확장자를 교묘히 속이는 기법으로도 악명 높아 주의가 필요합니다."
    },
    "3020": {
      en: "POSTAL MARK FACE",
      ko: "우편 기호 얼굴 (〠)",
      short: "우편 얼굴 〠",
      reading: "유빈 마크 얼굴",
      meaning: "일본 우체국 기호 '〒' 아래에 둥근 얼굴과 눈 두 개를 그려 넣은 귀여운 마스코트 기호입니다. 1990년대 인쇄 표준을 그대로 옮겨 오다 유니코드에 살아남았습니다."
    },
    "2695": {
      en: "STAFF OF AESCULAPIUS",
      ko: "아스클레피오스의 지팡이 (진짜 의학 상징)",
      short: "의학 지팡이 ⚕",
      reading: "Aesculapius",
      meaning: "지팡이에 뱀 '한 마리'가 감겨 있는 그리스 의술의 신 아스클레피오스의 상징입니다. 세계보건기구(WHO) 로고에 쓰이는 정통 의학 기호입니다."
    },
    "2624": {
      en: "CADUCEUS",
      ko: "카두케우스 (헤르메스의 지팡이)",
      short: "카두케우스 ☤",
      reading: "Caduceus",
      meaning: "날개와 뱀 '두 마리'가 감긴 전령·상업·여행의 신 헤르메스의 지팡이입니다. 아스클레피오스의 지팡이(⚕)와 닮아 의료 기호로 자주 혼동되곤 합니다."
    },
    "1F700": {
      en: "ALCHEMICAL SYMBOL FOR QUINTESSENCE",
      ko: "연금술 제5원소 (에테르·정수)",
      short: "제5원소 🜀",
      reading: "Quintessence",
      meaning: "고대 그리스·중세 연금술에서 흙·물·공기·불의 지상 4원소를 넘어 천상계를 채운다고 믿었던 순수한 제5원소 '에테르(Aether)'를 뜻하는 기호입니다."
    },
    "1F701": {
      en: "ALCHEMICAL SYMBOL FOR AIR",
      ko: "연금술 4원소 '공기(Air)'",
      short: "연금술 공기 🜁",
      reading: "Air (바람·공기)",
      meaning: "위로 솟는 불(🜂) 삼각형에 가로선을 하나 그어 '올라가되 불보다 덜 가벼운 기체·공기'를 표현한 고전 연금술 기호입니다."
    },
    "1F702": {
      en: "ALCHEMICAL SYMBOL FOR FIRE",
      ko: "연금술 4원소 '불(Fire)'",
      short: "연금술 불 🜂",
      reading: "Fire (불꽃)",
      meaning: "타오르는 불꽃처럼 위를 향해 뾰족하게 솟은 정삼각형으로, 연금술 4원소 중 열기와 변환의 에너지 '불'을 상징합니다."
    },
    "1F703": {
      en: "ALCHEMICAL SYMBOL FOR EARTH",
      ko: "연금술 4원소 '흙(Earth)'",
      short: "연금술 흙 🜃",
      reading: "Earth (대지)",
      meaning: "아래로 향하는 물(🜄) 삼각형에 가로선을 그어 '가장 무겁고 단단하게 가라앉은 대지'를 표현한 연금술 기호입니다."
    },
    "1F704": {
      en: "ALCHEMICAL SYMBOL FOR WATER",
      ko: "연금술 4원소 '물(Water)'",
      short: "연금술 물 🜄",
      reading: "Water (물)",
      meaning: "위에서 아래로 흘러내리는 성질을 역삼각형으로 표현한 연금술 4원소 '물' 기호입니다. 불(🜂)과 합치면 다윗의 별 모양이 됩니다."
    },
    "262F": {
      en: "YIN YANG",
      ko: "태극 음양 기호 (☯)",
      short: "태극 음양 ☯",
      reading: "Yin-Yang (음양)",
      meaning: "서로 대립하면서도 끊임없이 조화를 이루며 순환하는 음(陰)과 양(陽)의 동양 철학을 상징하는 대표 기호입니다."
    },
    "4DC0": {
      en: "HEXAGRAM FOR THE CREATIVE HEAVEN",
      ko: "주역 제1괘 중천건 (䷀)",
      short: "주역 제1괘 ䷀",
      reading: "건위천 (乾爲天)",
      meaning: "양효(—) 여섯 개가 겹쳐진 주역 64괘의 첫 번째 괘입니다. '하늘의 멈추지 않는 창조성과 강건함'을 상징합니다."
    },
    "0950": {
      en: "DEVANAGARI OM",
      ko: "산스크리트 옴 (ॐ)",
      short: "산스크리트 ॐ",
      reading: "Om / Aum (옴)",
      meaning: "힌두교·불교·자이나교에서 우주의 근원적인 울림과 첫 소리를 상징하는 신성한 음절 '옴(A-U-M)'을 데바나가리 문자로 표기한 글자입니다."
    },
    "1F004": {
      en: "MAHJONG TILE RED DRAGON",
      ko: "마작 홍중(紅中) 패",
      short: "마작 홍중 🀄",
      reading: "Red Dragon (中)",
      meaning: "마작 삼원패(백·발·중) 중 붉은 '가운데 중(中)'이 새겨진 패입니다. 유니코드 5.1부터 마작 패 44종 전체가 정식 문자로 수록되어 있습니다."
    },
    "1F0A1": {
      en: "PLAYING CARD ACE OF SPADES",
      ko: "트럼프 스페이드 에이스",
      short: "스페이드 A 🂡",
      reading: "Ace of Spades",
      meaning: "트럼프 52장 카드 전체와 뒷면, 조커까지 유니코드에 들어 있습니다. 그중 스페이드 A는 옛 영국 인지세 도장을 찍던 전통 때문에 가장 화려하게 그려집니다."
    }
  };

  // 기존 meanings.js에 등록된 항목은 보존하면서 새 항목만 안전하게 추가
  for (const [hex, entry] of Object.entries(EXTRA_MEANINGS)) {
    if (!window.CHAR_MEANINGS[hex]) {
      window.CHAR_MEANINGS[hex] = entry;
    }
  }
})();
