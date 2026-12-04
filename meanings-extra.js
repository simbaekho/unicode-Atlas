// meanings-extra.js — Unicode Atlas 흥미로운 유니코드 140자 확장 사전
(() => {
  window.CHAR_MEANINGS = window.CHAR_MEANINGS || {};

  const EXTRA_MEANINGS = {
    // --- 천문 · 우주 · 기상 · 물리 · 과학 ---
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
    "2600": {
      en: "BLACK SUN WITH RAYS",
      ko: "맑은 태양 (원조 기상 기호)",
      short: "원조 태양",
      reading: "Sunny / Clear",
      meaning: "스마트폰 컬러 이모지가 나오기 전인 1993년 유니코드 1.1부터 있던 맑음 기상 기호입니다. 지금도 단색 기호나 기상 표기에서 깔끔하게 쓰입니다."
    },
    "2601": {
      en: "CLOUD",
      ko: "구름 기호 (원조 기상 기호)",
      short: "원조 구름",
      reading: "Cloudy",
      meaning: "유니코드 1.1부터 등록된 흐림·구름 기호입니다. 일기예보뿐만 아니라 현대에는 '클라우드 컴퓨팅'을 상징하는 아이콘으로도 널리 쓰입니다."
    },
    "2602": {
      en: "UMBRELLA",
      ko: "우산 기호 (원조 강수 기호)",
      short: "원조 우산",
      reading: "Rain / Umbrella",
      meaning: "일본 기상청 일기예보 아이콘에서 유래해 유니코드 초기부터 수록된 '비 오는 날' 상징 기호입니다."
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
      ko: "옹스트롬 (파장 단위)",
      short: "옹스트롬",
      reading: "Ångström (10⁻¹⁰ m)",
      meaning: "100억 분의 1미터(0.1 nm)를 뜻하는 길이 단위입니다. 스웨덴 물리학자 안데르스 옹스트롬의 이름에서 왔으며, 천체 분광학과 원자 크기 표기에 널리 쓰입니다."
    },
    "210F": {
      en: "PLANCK CONSTANT OVER TWO PI",
      ko: "디랙 상수 (환산 플랑크 상수)",
      short: "디랙 상수",
      reading: "h-bar (ℏ = h/2π)",
      meaning: "양자역학의 심장 같은 상수입니다. 플랑크 상수 h를 2π로 나눈 값으로, 불확정성 원리와 슈뢰딩거 방정식에 빠지지 않고 등장합니다."
    },
    "2103": {
      en: "DEGREE CELSIUS",
      ko: "섭씨 온도 기호 (단일 문자)",
      short: "섭씨 온도",
      reading: "Celsius (°C)",
      meaning: "도(°)와 C 두 글자가 아니라 단 1개의 유니코드에 묶여 있는 섭씨 기호입니다. 스웨덴 천문학자 안데르스 셀시우스가 고안한 온도 체계에서 유래했습니다."
    },
    "2126": {
      en: "OHM SIGN",
      ko: "옴 기호 (전기저항 단위)",
      short: "옴 기호",
      reading: "Ohm (Ω)",
      meaning: "그리스 대문자 오메가(Ω)와 모양은 같지만 전기저항 단위 전용으로 별도 배정된 코드포인트입니다. 독일 물리학자 게오르크 옴의 이름에서 왔습니다."
    },
    "269B": {
      en: "ATOM SYMBOL",
      ko: "원자 기호 (Atom)",
      short: "원자 기호",
      reading: "Atom",
      meaning: "중심의 원자핵 주위를 전자들이 타원 궤도로 도는 러더퍼드 원자 모형을 도식화한 기호로, 과학과 원자력의 대표 아이콘입니다."
    },
    "2622": {
      en: "RADIOACTIVE SIGN",
      ko: "방사능 경고 기호 (트레포일)",
      short: "방사능 경고",
      reading: "Radioactive",
      meaning: "1946년 UC 버클리 방사선 연구소에서 '중심 원자에서 사방으로 퍼져 나가는 방사선'을 형상화해 만든 국제 방사능 경고 마크입니다."
    },
    "2623": {
      en: "BIOHAZARD SIGN",
      ko: "생물학적 위험 기호 (바이오하자드)",
      short: "바이오하자드",
      reading: "Biohazard",
      meaning: "1966년 엔지니어 찰스 볼드윈이 '단번에 기억나면서도 기존 어떤 문양과도 겹치지 않는' 조건으로 수많은 실험을 거쳐 탄생시킨 경고 마크입니다."
    },
    "267B": {
      en: "BLACK UNIVERSAL RECYCLING SYMBOL",
      ko: "국제 재활용 기호 (뫼비우스 고리)",
      short: "재활용 마크",
      reading: "Recycling",
      meaning: "1970년 제1회 지구의 날 공모전에서 23세 대학생 게리 앤더슨이 뫼비우스의 띠에서 영감을 받아 디자인한 세계적인 순환 상징입니다."
    },
    "26A1": {
      en: "HIGH VOLTAGE SIGN",
      ko: "고압 전기 기호 (번개)",
      short: "고압 전기",
      reading: "High Voltage",
      meaning: "원래 전기 설비의 감전·고압 위험을 알리기 위해 만들어진 번개 모양 경고 기호로, 오늘날에는 고속 충전이나 번개 표시로도 널리 쓰입니다."
    },
    "2620": {
      en: "SKULL AND CROSSBONES",
      ko: "해골과 교차 뼈 (독극물·해적)",
      short: "해골 경고",
      reading: "Poison / Jolly Roger",
      meaning: "18세기 해적선 깃발(졸리 로저)과 19세기 약병의 독극물 경고 표시에서 유래한 죽음과 위험의 대표 기호입니다."
    },

    // --- 철학 · 논리 · 수학 ---
    "2234": {
      en: "THEREFORE",
      ko: "그러므로 (논리 결론 기호)",
      short: "그러므로",
      reading: "Therefore",
      meaning: "1659년 스위스 수학자 요한 란이 처음 쓴 결론 기호입니다. 논리학·철학·수학 증명에서 앞선 전제로부터 결론이 도출됨을 간결하게 표시합니다."
    },
    "2235": {
      en: "BECAUSE",
      ko: "왜냐하면 (논리 근거 기호)",
      short: "왜냐하면",
      reading: "Because",
      meaning: "결론 기호(∴)를 위아래로 뒤집은 모양으로, 바로 뒤에 이어지는 내용이 앞 명제의 이유·근거임을 나타냅니다."
    },
    "2200": {
      en: "FOR ALL",
      ko: "전칭 양화사 (모든 것에 대해)",
      short: "전칭 양화사",
      reading: "For all (All)",
      meaning: "영단어 'All'의 A를 거꾸로 뒤집어 만든 술어논리 기호입니다. 1935년 논리학자 게르하르트 겐첸이 도입해 현대 논리학과 수학의 핵심 기호가 되었습니다."
    },
    "2203": {
      en: "THERE EXISTS",
      ko: "존재 양화사 (존재한다)",
      short: "존재 양화사",
      reading: "There exists",
      meaning: "영단어 'Exists'의 E를 좌우 반전시켜 만든 논리 기호입니다. 주세페 페아노가 1897년 처음 사용해 '조건을 만족하는 대상이 적어도 하나 존재함'을 나타냅니다."
    },
    "2205": {
      en: "EMPTY SET",
      ko: "공집합 (Empty Set)",
      short: "공집합",
      reading: "Empty set / Null",
      meaning: "원소가 하나도 없는 집합을 뜻합니다. 1939년 프랑스 수학자 집단 부르바키의 앙드레 베유가 노르웨이어 알파벳 Ø에서 착안해 도입했습니다."
    },
    "221E": {
      en: "INFINITY",
      ko: "무한대 (Infinity)",
      short: "무한대",
      reading: "Infinity",
      meaning: "1655년 영국 수학자 존 월리스가 처음 사용한 기호입니다. 끝없이 이어지는 곡선(렘니스케이트)이자 고대 로마 숫자 1,000(ↀ)의 변형이라는 설이 유력합니다."
    },
    "220E": {
      en: "END OF PROOF",
      ko: "증명 끝 (Q.E.D. 툼스톤)",
      short: "증명 끝",
      reading: "Q.E.D. / Halmos",
      meaning: "수학자 폴 할모스가 잡지 기사 끝의 네모 마크에서 영감을 받아 'Q.E.D.(증명 끝)' 대신 쓰기 시작한 기호입니다. 별명이 '할모스의 묘비(Tombstone)'입니다."
    },
    "2135": {
      en: "ALEF SYMBOL",
      ko: "알레프 (초한기수)",
      short: "알레프 기수",
      reading: "Aleph (무한의 크기)",
      meaning: "히브리 알파벳 첫 글자에서 가져온 수학 기호입니다. 게오르크 칸토어가 '무한에도 크고 작은 등급이 있다'는 초한기수(ℵ₀, ℵ₁...)를 표기할 때 도입했습니다."
    },
    "2207": {
      en: "NABLA",
      ko: "나블라 연산자 (벡터 미분)",
      short: "나블라",
      reading: "Nabla / Del (∇)",
      meaning: "물리학·유체역학·전자기학의 기울기(grad)·발산(div)·회전(curl)을 표현하는 핵심 연산자입니다. 고대 히브리 하프 '네벨(Nebel)'을 닮아 나블라라 불립니다."
    },
    "2202": {
      en: "PARTIAL DIFFERENTIAL",
      ko: "편미분 기호 (라운드 d)",
      short: "편미분",
      reading: "Partial / Del (∂)",
      meaning: "여러 변수가 얽힌 다변수 함수에서 딱 한 변수만 변화시켜 미분할 때 쓰는 구부러진 d 기호입니다. 기상 역학·열역학·천체물리 방정식의 단골 손님입니다."
    },
    "222B": {
      en: "INTEGRAL",
      ko: "적분 기호 (인테그랄)",
      short: "적분 기호",
      reading: "Integral (Summa)",
      meaning: "1675년 독일 수학자 고트프리트 라이프니츠가 '합계'를 뜻하는 라틴어 'Summa'의 첫 글자 S를 위아래로 길게 늘여 만든 적분 기호입니다."
    },
    "222E": {
      en: "CONTOUR INTEGRAL",
      ko: "폐곡선 선적분 기호",
      short: "폐곡선 적분",
      reading: "Contour Integral",
      meaning: "적분 기호 가운데 동그라미를 얹어 '닫힌 고리(폐곡선)를 한 바퀴 돌며 적분한다'는 뜻입니다. 전자기학의 맥스웰 방정식에서 가장 빛나는 기호입니다."
    },
    "221A": {
      en: "SQUARE ROOT",
      ko: "제곱근 기호 (루트)",
      short: "제곱근",
      reading: "Root / Radix",
      meaning: "'뿌리'를 뜻하는 라틴어 'Radix'의 소문자 r을 빠르게 흘려 쓰던 모양에서 유래해 1525년 크리스토프 루돌프의 수학책에 처음 등장했습니다."
    },
    "2248": {
      en: "ALMOST EQUAL TO",
      ko: "근사 기호 (약·거의 같음)",
      short: "근사 기호",
      reading: "Approximately",
      meaning: "물결표 두 개를 겹쳐 '정확히 똑같지는 않지만 거의 같다'는 뜻을 담습니다. 1892년 영국 수학자 앨프리드 그린힐이 처음 사용했습니다."
    },
    "2261": {
      en: "IDENTICAL TO",
      ko: "항등 · 합동 기호",
      short: "항등·합동",
      reading: "Identical / Congruent",
      meaning: "등호(=)에 선을 하나 더 얹어 '언제나 같다(항등식)', '정의한다', 또는 정수론에서 '나머지가 같다(모듈러 합동)'를 나타냅니다."
    },
    "03C0": {
      en: "GREEK SMALL LETTER PI",
      ko: "원주율 파이 (그리스 문자 π)",
      short: "원주율 파이",
      reading: "Pi (3.14159...)",
      meaning: "그리스어로 '둘레(Periphery)'를 뜻하는 단어의 첫 글자에서 따왔습니다. 1706년 윌리엄 존스가 처음 썼고, 오일러가 널리 쓰면서 세계 표준이 되었습니다."
    },
    "03C6": {
      en: "GREEK SMALL LETTER PHI",
      ko: "황금비 파이 (그리스 문자 φ)",
      short: "황금비 파이",
      reading: "Phi (1.618...)",
      meaning: "파르테논 신전을 조각한 고대 그리스 조각가 페이디아스(Phidias)의 첫 글자에서 이름을 딴 황금비(1.618...) 기호입니다."
    },
    "03BB": {
      en: "GREEK SMALL LETTER LAMDA",
      ko: "람다 (파장·익명 함수)",
      short: "람다",
      reading: "Lambda (λ)",
      meaning: "그리스 알파벳 11번째 글자입니다. 물리학·천문학에서는 빛의 파장을, 컴퓨터과학에서는 익명 함수(람다 대수)를, 대문자(Λ)는 우주상수를 뜻합니다."
    },
    "03A9": {
      en: "GREEK CAPITAL LETTER OMEGA",
      ko: "오메가 (끝·저항·밀도)",
      short: "오메가",
      reading: "Omega (Ω)",
      meaning: "그리스 알파벳 마지막 글자로 '궁극과 끝'을 상징합니다. 물리학에서는 전기저항의 단위(옴), 우주론에서는 우주의 밀도 매개변수를 나타냅니다."
    },

    // --- 옛한글 · 훈민정음 · 동아시아 문화 ---
    "119E": {
      en: "HANGUL JUNGSEONG ARAEA",
      ko: "아래아 (훈민정음 '하늘' 모음)",
      short: "아래아",
      reading: "ㆍ (천·지·인의 '천')",
      meaning: "훈민정음 창제 당시 둥근 하늘을 본떠 만든 기본 모음 '아래아'입니다. 'ㅏ'와 'ㅗ' 사이의 소리가 났으며, 지금도 제주어 표기에서 살아 숨 쉬고 있습니다."
    },
    "1140": {
      en: "HANGUL CHOSEONG PANSIOS",
      ko: "반치음 (훈민정음 옛 자음)",
      short: "반치음",
      reading: "ㅿ (유성 치경마찰음 z)",
      meaning: "삼각형 모양의 중세 한국어 자음 '반치음'입니다. 영어 'z'에 가까운 소리로, '마음(ᄆᆞᅀᆞᆷ)'이나 '가을(ᄀᆞᅀᆞᆯ)' 같은 옛 낱말에 쓰였습니다."
    },
    "114C": {
      en: "HANGUL CHOSEONG YESIEUNG",
      ko: "옛이응 (꼭지 달린 이응)",
      short: "옛이응",
      reading: "ㆁ (받침 ㅇ 소리 ŋ)",
      meaning: "소리 없는 동그라미 'ㅇ'과 구분해, 목구멍 안쪽의 비음(현대 받침 ㅇ, ng 소리)을 또렷이 적기 위해 꼭지를 달아 만든 훈민정음 자음입니다."
    },
    "1159": {
      en: "HANGUL CHOSEONG YEORINHIEUH",
      ko: "여린히읗 (훈민정음 성문 폐쇄음)",
      short: "여린히읗",
      reading: "ㆆ (여린 ㅎ / 끊는 소리)",
      meaning: "이응(ㅇ)과 히읗(ㅎ) 사이의 부드러운 목청 소리나 된소리 표기에 쓰였던 훈민정음 옛 자음입니다."
    },
    "112B": {
      en: "HANGUL CHOSEONG KAPYEOUNPIEUP",
      ko: "순경음 비읍 (가벼운 입술소리)",
      short: "순경음 비읍",
      reading: "ㅸ (부드러운 v/β 소리)",
      meaning: "'ㅂ' 아래에 'ㅇ'을 이어 써서 두 입술 사이로 바람이 스치듯 가볍게 내던 소리입니다. '새우(사ᄫᅵ)', '곱다(고ᄫᅡ)' 같은 말에서 현대 'ㅜ/ㅗ'로 변했습니다."
    },
    "302E": {
      en: "HANGUL SINGLE DOT TONE MARK",
      ko: "훈민정음 방점 1개 (거성 · 높은 소리)",
      short: "방점 거성",
      reading: "〮 (성조 표시)",
      meaning: "조선 초기 한글 글자 왼쪽에 점 하나를 찍어 '높은 소리(거성)'로 읽으라고 알려주던 성조 기호입니다. 점 2개(〯)는 낮았다 높아지는 상성을 뜻합니다."
    },
    "302F": {
      en: "HANGUL DOUBLE DOT TONE MARK",
      ko: "훈민정음 방점 2개 (상성 · 오르는 소리)",
      short: "방점 상성",
      reading: "〯 (길고 오르는 소리)",
      meaning: "중세 한국어에서 '낮게 시작해 높게 올라가는 소리'를 표시하던 쌍방점입니다. 현대 서울말에서도 상성이었던 낱말들은 흔적이 남아 길게(장음) 발음되곤 합니다."
    },
    "3005": {
      en: "IDEOGRAPHIC ITERATION MARK",
      ko: "한자 반복 부호 (노마 / 오도리지)",
      short: "한자 반복부호",
      reading: "々 (앞 한자 반복)",
      meaning: "'사람들(人々)', '때때로(時々)'처럼 같은 한자를 두 번 연달아 쓸 때 두 번째 한자를 대신하는 부호입니다. 한자 '同(같을 동)'의 초서체에서 변형되었습니다."
    },
    "3007": {
      en: "IDEOGRAPHIC NUMBER ZERO",
      ko: "한자 숫자 영 (동그라미 0)",
      short: "한자 영",
      reading: "〇 (영 / 링)",
      meaning: "도형이 아니라 정식 한자권 숫자 '0'입니다! 중국 송·원나라 시절 산가지 계산에서 빈자리를 동그라미로 비워두던 전통이 글자로 굳어졌습니다."
    },
    "3006": {
      en: "IDEOGRAPHIC CLOSING MARK",
      ko: "마감 기호 (시메)",
      short: "마감 기호",
      reading: "〆 (닫음 / 합계)",
      meaning: "일본어 문서에서 '마감(締切)', '봉함', '합계'를 줄여 쓰는 약자 기호입니다. 편지 봉투 뒤쪽에 '봉했다'는 표시로 적어두기도 합니다."
    },
    "534D": {
      en: "CJK UNIFIED IDEOGRAPH-534D",
      ko: "만자 (불교 길상·영원 상징)",
      short: "만자",
      reading: "만 (萬 / Swastika)",
      meaning: "수천 년 전부터 인도·동아시아에서 행운·태양·영원한 덕을 뜻해 온 길상 문양으로, 한국에서는 사찰을 나타내는 지도 기호로 친숙합니다."
    },
    "9F98": {
      en: "CJK UNIFIED IDEOGRAPH-9F98",
      ko: "용 세 마리 '답' (48획 거대 한자)",
      short: "48획 용 답",
      reading: "답 (용이 날아가는 모습)",
      meaning: "16획짜리 용(龍)을 세 마리나 쌓아 올려 무려 48획에 달하는 희귀 한자입니다. '용이 떼 지어 힘차게 날아오르는 모습'을 뜻합니다!"
    },
    "4DC0": {
      en: "HEXAGRAM FOR THE CREATIVE HEAVEN",
      ko: "주역 제1괘 중천건",
      short: "주역 제1괘",
      reading: "건위천 (乾爲天)",
      meaning: "양효(—) 여섯 개가 겹쳐진 주역 64괘의 첫 번째 괘입니다. '하늘의 멈추지 않는 창조성과 강건함'을 상징합니다."
    },
    "1D306": {
      en: "TETRAGRAM FOR CENTRE",
      ko: "태현경 제1수 '중(中)'",
      short: "태현경 기호",
      reading: "태현 81괘 (3진법)",
      meaning: "한나라 사상가 양웅이 주역(2진법, 64괘)을 확장해 3종류의 효로 만든 3진법 철학 기호(3⁴=81괘)의 첫 글자입니다."
    },
    "1D360": {
      en: "COUNTING ROD UNIT DIGIT ONE",
      ko: "산가지 숫자 1 (동아시아 고대 계산기)",
      short: "산가지 1",
      reading: "산목 (Counting Rod)",
      meaning: "종이와 연필이 귀하던 고대 한국·중국에서 대나무 막대(산가지)를 바닥에 늘어놓아 연립방정식과 음수까지 계산하던 천재적인 위치 기수법 기호입니다."
    },
    "262F": {
      en: "YIN YANG",
      ko: "태극 음양 기호",
      short: "태극 음양",
      reading: "Yin-Yang (음양)",
      meaning: "서로 대립하면서도 끊임없이 조화를 이루며 순환하는 음(陰)과 양(陽)의 동양 철학을 상징하는 대표 기호입니다."
    },

    // --- 고대 상형문자 · 쐐기문자 · 룬 · 세계 문자 ---
    "13080": {
      en: "EGYPTIAN HIEROGLYPH D010",
      ko: "호루스의 눈 (우자트) — 보호·치유",
      short: "호루스의 눈",
      reading: "wḏꜣt (우자트)",
      meaning: "고대 이집트에서 왕권·치유·수호의 부적으로 사랑받은 '호루스의 눈(가디너 D10)'입니다. 눈의 6개 부분 조각이 1/2~1/64 분수를 나타내는 데도 쓰였습니다."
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
      ko: "쐐기문자 '물' (물·씨앗)",
      short: "쐐기문자 물",
      reading: "a (아)",
      meaning: "유니코드 수메르·아카드 쐐기문자 블록의 첫 글자입니다. 두 줄기 물결에서 유래해 '물', '눈물', '씨앗', '후손'을 뜻하며, 지혜의 신 엔키와도 깊이 연결됩니다."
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
      ko: "선문자 B '아' (미케네 문명)",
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
    "10300": {
      en: "OLD ITALIC LETTER A",
      ko: "고대 에트루리아 문자 'A'",
      short: "에트루리아 A",
      reading: "a (라틴 알파벳의 부모)",
      meaning: "로마 제국이 생기기 전 이탈리아 반도를 지배했던 에트루리아인의 문자입니다. 그리스 문자를 받아들여 오늘날 라틴 알파벳(영어 A~Z)으로 넘겨준 결정적 다리입니다."
    },
    "10330": {
      en: "GOTHIC LETTER AHSA",
      ko: "고트 문자 '아사' (4세기 게르만)",
      short: "고트 문자",
      reading: "a (울필라 주교 창제)",
      meaning: "4세기 울필라 주교가 동게르만족인 고트족에게 성경을 번역해 주기 위해 그리스·라틴·룬 문자를 섞어 창제한 고대 알파벳입니다."
    },
    "10380": {
      en: "UGARITIC LETTER ALPA",
      ko: "우가리트 쐐기 알파벳 '알파'",
      short: "우가리트 A",
      reading: "ʾa (세계 최古급 알파벳)",
      meaning: "겉보기엔 메소포타미아 쐐기문자 같지만, 사실은 30개 자음만으로 소리를 적던 기원전 14세기 시리아 우가리트 왕국의 초고대 알파벳입니다."
    },
    "103A0": {
      en: "OLD PERSIAN SIGN A",
      ko: "고대 페르시아 쐐기문자 '아'",
      short: "고대 페르시아",
      reading: "a (아케메네스 왕조)",
      meaning: "다리우스 대왕이 절벽에 새긴 베히스툰 비문에 쓰인 고대 페르시아 문자입니다. 메소포타미아 쐐기문자에서 영감을 받았지만 단 36자 안팎의 훨씬 간결한 체계로 재설계되었습니다."
    },
    "10A00": {
      en: "KHAROSHTHI LETTER A",
      ko: "카로슈티 문자 (실크로드 우→좌 문자)",
      short: "카로슈티",
      reading: "a (간다라·쿠샨 제국)",
      meaning: "인도 계열 문자 중 이례적으로 아랍어처럼 오른쪽에서 왼쪽으로 쓰던 고대 간다라·실크로드 불교 경전 문자입니다."
    },
    "10C00": {
      en: "OLD TURKIC LETTER ORKHON A",
      ko: "고대 튀르크 오르혼 문자 (돌궐 비문)",
      short: "돌궐 오르혼",
      reading: "a / e (중앙아시아)",
      meaning: "8세기 몽골 초원의 돌궐 제국이 거대한 돌비석에 새긴 문자입니다. 북유럽 룬 문자와 닮아 '튀르크 룬'이라 불리지만 독자적으로 쓰인 유목 제국의 유산입니다."
    },
    "10400": {
      en: "DESERET CAPITAL LETTER LONG I",
      ko: "데저렛 알파벳 (19세기 영어 개혁 문자)",
      short: "데저렛 문자",
      reading: "iː (미국 유타주)",
      meaning: "1850년대 미국 유타주에서 영어의 불규칙한 철자를 고치기 위해 소리 나는 대로 1대1 대응하도록 창제했던 38자짜리 실험적 표음 문자입니다."
    },
    "10450": {
      en: "SHAVIAN LETTER PEEP",
      ko: "쇼 알파벳 (버나드 쇼의 유언 문자)",
      short: "쇼 알파벳",
      reading: "p (Shavian)",
      meaning: "노벨문학상 수상 작가 조지 버나드 쇼가 '영어 철자가 너무 비효율적이다!'라며 유산까지 걸고 공모해 탄생시킨 매끈한 기하학적 영어 표음 문자입니다."
    },
    "11005": {
      en: "BRAHMI LETTER A",
      ko: "브라흐미 문자 '아'",
      short: "브라흐미 A",
      reading: "a (아소카 석주)",
      meaning: "기원전 3세기 인도 아소카 왕의 석주에 새겨진 고대 문자입니다. 현대 인도 데바나가리·타밀 문자뿐 아니라 태국·미얀마·티베트·크메르 문자까지 수십 개 문자의 공통 어머니입니다."
    },
    "0950": {
      en: "DEVANAGARI OM",
      ko: "산스크리트 옴 (우주의 첫 소리)",
      short: "산스크리트 옴",
      reading: "Om / Aum (옴)",
      meaning: "힌두교·불교·자이나교에서 우주의 근원적인 울림과 첫 소리를 상징하는 신성한 음절 '옴(A-U-M)'을 데바나가리 문자로 표기한 글자입니다."
    },
    "0F00": {
      en: "TIBETAN SYLLABLE OM",
      ko: "티베트 문자 '옴' (만트라 기호)",
      short: "티베트 옴",
      reading: "Om (ༀ)",
      meaning: "'옴 마니 반메 훔'의 첫 글자로, 티베트 불교 경전과 마니차(경통)에 빼놓지 않고 새겨지는 신성한 음절 기호입니다."
    },
    "1820": {
      en: "MONGOLIAN LETTER A",
      ko: "전통 몽골 문자 '아' (세로쓰기)",
      short: "전통 몽골",
      reading: "a (위구르계 세로 문자)",
      meaning: "칭기즈칸 시대에 채택되어 위에서 아래로 물 흐르듯 이어 적는 전통 몽골 문자입니다. 왼쪽에서 오른쪽으로 줄을 넘기는 세계 유일의 세로쓰기 체계입니다."
    },
    "13A0": {
      en: "CHEROKEE LETTER A",
      ko: "체로키 음절문자 '아'",
      short: "체로키 문자",
      reading: "a (세쿼야 창제)",
      meaning: "1821년 체로키 부족의 대장장이 세쿼야가 영어를 읽지 못한 상태에서 모양만 참고해 독자적으로 85개 음절문자를 창제한 놀라운 문자 체계의 첫 글자입니다."
    },
    "1403": {
      en: "CANADIAN SYLLABICS I",
      ko: "캐나다 원주민 음절문자 (회전 모음)",
      short: "이누이트 문자",
      reading: "i (이누크티투트어)",
      meaning: "삼각형 하나를 90도씩 빙글빙글 돌리는 것만으로 모음(i·u·a·e)이 바뀌는 천재적인 기하학 문자입니다! 캐나다 이누이트와 크리족이 지금도 공식 사용합니다."
    },
    "1B170": {
      en: "NUSHU CHARACTER-1B170",
      ko: "여서(女書) — 여성 전용 문자",
      short: "여서(女書)",
      reading: "후난성 장융현",
      meaning: "중국 후난성 일부 지역의 여성들만 부채와 자수 천에 적어 몰래 전수했던 세계 유일의 여성 전용 문자입니다. 버드나무 잎처럼 가늘고 우아한 필체가 특징입니다."
    },
    "2C00": {
      en: "GLAGOLITIC CAPITAL LETTER AZU",
      ko: "글라골 문자 '아즈' (키릴의 선배)",
      short: "글라골 문자",
      reading: "a (키릴로스 창제)",
      meaning: "9세기 성 키릴로스 형제가 슬라브어를 적기 위해 최초로 만든 문자입니다. 훗날 제자들이 더 쓰기 쉽게 바꾼 것이 지금의 러시아 키릴 문자입니다."
    },
    "0416": {
      en: "CYRILLIC CAPITAL LETTER ZHE",
      ko: "키릴 문자 '제' (딱정벌레 모양)",
      short: "키릴 제",
      reading: "zh (러시아어 Ж)",
      meaning: "벌레나 눈송이를 닮은 독특한 대칭 모양으로 유명한 키릴 문자입니다. 러시아어에서 딱정벌레를 뜻하는 단어 '주크(жук)'의 첫 글자이기도 합니다!"
    },
    "042F": {
      en: "CYRILLIC CAPITAL LETTER YA",
      ko: "키릴 문자 '야' (거울 반전 R)",
      short: "키릴 야",
      reading: "ya (나 / I)",
      meaning: "로마자 R을 거울에 비춘 것처럼 좌우 반전된 모양입니다. 러시아어에서는 이 글자 한 자만으로 '나(I)'라는 1인칭 대명사가 됩니다."
    },
    "10D0": {
      en: "GEORGIAN LETTER AN",
      ko: "조지아 문자 '안' (유네스코 유산)",
      short: "조지아 문자",
      reading: "a (므헤드룰리체)",
      meaning: "코카서스 산맥의 조지아에서 쓰는 둥글고 우아한 곡선 문자입니다. 대소문자 구분 없이 고유의 아름다움을 간직해 유네스코 인류무형문화유산에 등재되었습니다."
    },
    "0531": {
      en: "ARMENIAN CAPITAL LETTER AYB",
      ko: "아르메니아 문자 '아이브'",
      short: "아르메니아 A",
      reading: "a (405년 창제)",
      meaning: "서기 405년 학자 메스로프 마슈토츠가 창제해 1,600년 넘게 원형을 유지하고 있는 아르메니아 고유의 알파벳 첫 글자입니다."
    },
    "1200": {
      en: "ETHIOPIC SYLLABLE HA",
      ko: "에티오피아 그으즈 문자 '하'",
      short: "그으즈 문자",
      reading: "ha (아프리카 고유 문자)",
      meaning: "사하라 이남 아프리카에서 고대부터 오늘날까지 단절 없이 이어져 온 대표 고유 문자 체계(아부기다)의 첫 글자입니다."
    },
    "05D0": {
      en: "HEBREW LETTER ALEF",
      ko: "히브리 문자 '알레프'",
      short: "히브리 알레프",
      reading: "ʾ (묵음 / 숫자 1)",
      meaning: "오른쪽에서 왼쪽으로 쓰는 히브리어 알파벳의 첫 글자이자 숫자 1을 뜻합니다. 훗날 수학자 칸토어가 '무한의 크기(ℵ)'를 적는 기호로 빌려 갔습니다."
    },
    "0627": {
      en: "ARABIC LETTER ALEF",
      ko: "아랍 문자 '알리프'",
      short: "아랍 알리프",
      reading: "ā (수직선 첫 글자)",
      meaning: "곧게 선 한 획으로 이루어진 아랍 알파벳의 첫 글자입니다. 단어의 앞·중간·끝 위치에 따라 주변 글자와 이어지거나 홀로 서며 형태가 변합니다."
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
      ko: "룬 문자 페후 — 풍요·재산",
      short: "룬 페후",
      reading: "f (Fehu)",
      meaning: "북유럽 고대 룬(엘더 푸타르크)의 첫 번째 글자입니다. '가축'과 '재산·풍요'를 뜻하며, 위로 뻗은 두 가지가 소의 뿔을 닮았습니다."
    },
    "16A8": {
      en: "RUNIC LETTER ANSUZ A",
      ko: "룬 문자 안수즈 — 지혜·신",
      short: "룬 안수즈",
      reading: "a (Ansuz)",
      meaning: "북유럽 신화의 주신 오딘과 신들의 숨결, 언어, 지혜, 영감을 상징하는 룬 문자입니다."
    },
    "16CA": {
      en: "RUNIC LETTER SOWILO S",
      ko: "룬 문자 소윌로 — 태양",
      short: "룬 소윌로",
      reading: "s (Sowilo)",
      meaning: "번개처럼 강렬한 빛줄기 모양으로 '태양', '빛', '승리', '생명력'을 뜻하는 고대 게르만 룬 문자입니다."
    },
    "16CF": {
      en: "RUNIC LETTER TIWAZ TIR TYR T",
      ko: "룬 문자 티와즈 — 정의·용기",
      short: "룬 티와즈",
      reading: "t (Tiwaz)",
      meaning: "하늘을 가리키는 창 끝 모양으로, 북유럽의 전쟁·정의·서약의 신 티르(Tyr, 영어 Tuesday의 어원)를 상징하는 룬 문자입니다."
    },
    "16D2": {
      en: "RUNIC LETTER BERKANAN BEORC BJARKAN B",
      ko: "룬 문자 베르카나 (블루투스 로고 원형)",
      short: "룬 베르카나",
      reading: "b (Berkanan)",
      meaning: "'자작나무'와 '탄생·성장'을 뜻합니다. 덴마크 왕 하랄 블루투스(Harald Bluetooth)의 이니셜 H(ᚼ)와 B(ᛒ)를 합친 것이 오늘날 블루투스 로고의 기원입니다!"
    },
    "00FE": {
      en: "LATIN SMALL LETTER THORN",
      ko: "쏜 ('Ye Olde'의 정체)",
      short: "아이슬란드 쏜",
      reading: "th (무성 치간마찰음)",
      meaning: "룬 문자 ᚦ에서 유래해 고대 영어와 현대 아이슬란드어에 쓰이는 글자입니다. 옛 인쇄기에 þ 활자가 없어 닮은 'y'로 대신 찍던 것이 'Ye Olde Shoppe' 표현의 유래입니다."
    },
    "00DF": {
      en: "LATIN SMALL LETTER SHARP S",
      ko: "에스체트 (독일어 쌍 s)",
      short: "에스체트",
      reading: "ss (Eszett)",
      meaning: "독일어 특유의 'ss' 발음을 나타내는 합자입니다. 옛 필기체의 긴 에스(ſ)와 z(또는 s)를 이어 쓰면서 지금의 독특한 모양으로 굳어졌습니다."
    },
    "1E9E": {
      en: "LATIN CAPITAL LETTER SHARP S",
      ko: "대문자 에스체트 (2017년 공식화)",
      short: "대문자 에스체트",
      reading: "SS (Capital ß)",
      meaning: "수백 년간 소문자(ß)만 있던 독일어 에스체트에 여권·지도 표기를 위해 2008년 유니코드에 등재되고, 2017년 독일 정서법으로 공식 인정된 희귀 대문자입니다."
    },
    "0131": {
      en: "LATIN SMALL LETTER DOTLESS I",
      ko: "점 없는 i (IT 버그의 전설)",
      short: "점 없는 i",
      reading: "ı (튀르키예어 '으')",
      meaning: "튀르키예어에는 점 없는 'ı/I'와 점 있는 'i/İ'가 완전히 다른 글자입니다. 이 때문에 영문 소문자 변환 코드가 튀르키예어 환경에서 치명적인 서버 버그를 일으키곤 합니다!"
    },
    "00C6": {
      en: "LATIN CAPITAL LETTER AE",
      ko: "애쉬 (A와 E의 합자)",
      short: "합자 애쉬",
      reading: "æ (북유럽·발음기호)",
      meaning: "A와 E를 한 몸으로 붙인 글자입니다. 덴마크·노르웨이·아이슬란드어 정식 알파벳이며, 영어 발음기호에서는 'cat'의 '애' 소리를 적을 때 쓰입니다."
    },
    "0259": {
      en: "LATIN SMALL LETTER SCHWA",
      ko: "슈와 (영어 최다 등장 발음)",
      short: "발음기호 슈와",
      reading: "ə (힘 뺀 '어' 소리)",
      meaning: "소문자 e를 180도 뒤집어 놓은 국제음성기호(IPA)입니다. 'about', 'banana'처럼 영어에서 강세 없는 모음에 가장 흔하게 나타나는 게으른 '어' 소리입니다."
    },
    "014A": {
      en: "LATIN CAPITAL LETTER ENG",
      ko: "엥 (한국어 받침 ㅇ 발음기호)",
      short: "알파벳 엥",
      reading: "ŋ (ng 소리)",
      meaning: "알파벳 n에 g의 꼬리를 달아 만든 글자입니다. 사미어·서아프리카 언어의 정식 알파벳이자, 음성학에서 한국어 '강'의 받침 ㅇ(ng) 소리를 표기합니다."
    },
    "FDFD": {
      en: "ARABIC LIGATURE BISMILLAH AR-RAHMAN AR-RAHEEM",
      ko: "비스밀라 (유니코드 최장 단일 글자)",
      short: "최장 글자 비스밀라",
      reading: "비스밀라히르 라흐마니르 라힘",
      meaning: "'자비롭고 자애로우신 신의 이름으로'라는 아랍어 문장 전체가 단 1개의 유니코드 코드포인트에 들어 있습니다. 유니코드에서 가로 폭이 가장 긴 단일 글자로 유명합니다!"
    },

    // --- 문장부호 · 타이포그래피 · IT · 생활 · 게임 · 연금술 TMI ---
    "203D": {
      en: "INTERROBANG",
      ko: "인터로뱅 (물음표 + 느낌표 합체)",
      short: "인터로뱅",
      reading: "Interrobang (?!)",
      meaning: "1962년 미국 광고계 임원 마틴 스펙터가 '뭐라고?!' 같은 놀란 질문을 한 글자로 쓰기 위해 물음표(?)와 느낌표(!)를 겹쳐 발명한 기호입니다."
    },
    "2E2E": {
      en: "REVERSED QUESTION MARK",
      ko: "반어법 물음표 (아이러니 마크)",
      short: "반어법 물음표",
      reading: "Irony / Percontation",
      meaning: "1580년대 영국 인쇄업자 헨리 덴햄이 반어법이나 수사적 의문문을 표시하려고 만든 뒤집힌 물음표입니다. '참 잘했네⸮'처럼 비꼬는 뉘앙스를 담습니다."
    },
    "00A1": {
      en: "INVERTED EXCLAMATION MARK",
      ko: "거꾸로 느낌표 (스페인어 문장 시작)",
      short: "거꾸로 느낌표",
      reading: "스페인어 ¡...!",
      meaning: "스페인어에서는 감탄문이 길어질 때 독자가 처음부터 감탄 억양으로 읽을 수 있도록 문장 맨 앞에 거꾸로 된 느낌표(¡)를 먼저 찍어 예고해 줍니다."
    },
    "00BF": {
      en: "INVERTED QUESTION MARK",
      ko: "거꾸로 물음표 (스페인어 의문 예고)",
      short: "거꾸로 물음표",
      reading: "스페인어 ¿...?",
      meaning: "스페인어 의문문 맨 앞에 찍어 '지금부터 질문입니다!'라고 미리 알려주는 배려 깊은 문장부호입니다."
    },
    "00B6": {
      en: "PILCROW SIGN",
      ko: "필크로 (문단 시작 기호)",
      short: "필크로",
      reading: "Pilcrow / Paragraph",
      meaning: "중세 필사본에서 새 문단이 시작됨을 알리던 기호(원래 라틴어 'Capitulum'의 C에 줄을 그은 모양)입니다. 지금도 워드프로세서의 '조판 부호 보기'에서 만날 수 있습니다."
    },
    "00A7": {
      en: "SECTION SIGN",
      ko: "절 기호 (법률 조항 · 마인크래프트)",
      short: "절 기호",
      reading: "Section (§)",
      meaning: "두 개의 S를 위아래로 겹친 법률 문서의 '조항·절' 기호입니다. 게이머들 사이에서는 마인크래프트 채팅에 색깔을 넣는 서식 코드(§a, §l 등)로도 유명합니다!"
    },
    "2020": {
      en: "DAGGER",
      ko: "단검표 (각주 · 별세 표시)",
      short: "단검표",
      reading: "Dagger / Obelus",
      meaning: "별표(*) 다음 두 번째 각주를 달 때 쓰는 단검 모양 기호입니다. 서양 백과사전이나 학술지에서는 인물 이름 옆에 붙여 '고인(사망)'을 나타내기도 합니다."
    },
    "2042": {
      en: "ASTERISM",
      ko: "아스테리즘 (별 세 개 장면 전환)",
      short: "아스테리즘",
      reading: "Asterism (성군)",
      meaning: "천문학의 '성군(작은 별자리)'에서 이름을 딴 고전 타이포그래피 기호입니다. 소설이나 책에서 장면을 우아하게 전환할 때 가운데 정렬로 띄워 사용합니다."
    },
    "2766": {
      en: "FLORAL HEART",
      ko: "알두스 잎사귀 (플뢰롱 장식)",
      short: "알두스 잎사귀",
      reading: "Fleuron / Hedera",
      meaning: "고대 그리스·로마 비문과 르네상스 시대 베네치아 인쇄가 알두스 마누티우스가 책 문단 구분용으로 애용한 담쟁이덩굴 잎 모양의 유서 깊은 문장부호입니다."
    },
    "261E": {
      en: "WHITE RIGHT POINTING INDEX",
      ko: "마니큘 (중세 필사본 손가락 표시)",
      short: "마니큘",
      reading: "Manicule (작은 손)",
      meaning: "중세 수도사들이 양피지 책 여백에 '여기 진짜 중요함!'이라고 손가락을 그려 넣던 전통에서 유래해, 19세기 인쇄 활자를 거쳐 유니코드까지 살아남았습니다."
    },
    "0026": {
      en: "AMPERSAND",
      ko: "앰퍼샌드 ('Et'의 합자)",
      short: "앰퍼샌드",
      reading: "And per se and",
      meaning: "라틴어로 '그리고'를 뜻하는 'Et'를 흘려 합친 글자입니다. 옛 영어 학교에서 알파벳 Z 뒤에 'and, per se, and(&)'라고 외우던 것이 줄어 앰퍼샌드가 되었습니다."
    },
    "0040": {
      en: "COMMERCIAL AT",
      ko: "골뱅이 기호 (이메일의 상징)",
      short: "골뱅이",
      reading: "At / 단가 기호",
      meaning: "원래 상인들이 '개당 얼마(at)'를 적던 회계 기호였으나, 1971년 레이 톰린슨이 최초의 이메일을 보낼 때 사용자와 컴퓨터를 가르는 구분자로 고르며 인터넷의 상징이 되었습니다."
    },
    "0023": {
      en: "NUMBER SIGN",
      ko: "옥토소프 (우물정 · 해시태그)",
      short: "옥토소프",
      reading: "Octothorpe / Hash",
      meaning: "무게 단위 파운드(lb)를 빠르게 휘갈겨 쓰던 데서 유래했습니다. 1960년대 벨 연구소에서 전화기 버튼에 추가하며 '여덟 개의 끝'이라는 뜻의 '옥토소프'라 이름 붙였습니다."
    },
    "203B": {
      en: "REFERENCE MARK",
      ko: "참고표 (당구장 표시)",
      short: "당구장표",
      reading: "참고 / 고메지루시",
      meaning: "한국에서는 '당구장 표시'로 친숙하지만 원래 동아시아 문서의 참고·주의 기호입니다. 일본어 이름 '고메지루시(米印)'처럼 한자 쌀 미(米)자에서 유래했습니다."
    },
    "20A9": {
      en: "WON SIGN",
      ko: "대한민국 원화 기호",
      short: "원화 기호",
      reading: "KRW (원)",
      meaning: "알파벳 W에 가로줄을 그어 만든 대한민국 화폐 기호입니다. 구형 한국어 윈도우 환경에서는 백슬래시(\\)와 자리를 겹쳐 쓰던 독특한 IT 역사도 갖고 있습니다."
    },
    "20BF": {
      en: "BITCOIN SIGN",
      ko: "비트코인 통화 기호",
      short: "비트코인",
      reading: "BTC (2017년 등재)",
      meaning: "달러($) 기호처럼 알파벳 B에 세로줄 두 개를 세운 암호화폐 비트코인의 기호로, 2017년 유니코드 10.0 통화 기호 블록에 정식 등재되었습니다."
    },
    "2318": {
      en: "PLACE OF INTEREST SIGN",
      ko: "커맨드 키 기호 (북유럽 명소 표지)",
      short: "커맨드 키",
      reading: "Command / 보웬 매듭",
      meaning: "맥(Mac) 키보드 아이콘으로 유명하지만, 원래 스웨덴·핀란드 등에서 유적지·관광 명소를 알리는 도로 표지판(성 한네스 방패) 기호를 디자이너 수잔 케어가 차용한 것입니다."
    },
    "2325": {
      en: "OPTION KEY",
      ko: "옵션 키 기호 (기차 선로 분기점)",
      short: "옵션 키",
      reading: "Option / Alt",
      meaning: "직진하는 길에서 다른 선로로 갈라져 나가는 철도 분기 스위치를 형상화한 기호입니다. 기본 입력 외에 '다른 선택지(Option)'로 전환한다는 뜻이 담겨 있습니다."
    },
    "232B": {
      en: "ERASE TO THE LEFT",
      ko: "백스페이스 기호 (왼쪽 지우기)",
      short: "백스페이스",
      reading: "Backspace (ISO 9995)",
      meaning: "왼쪽을 향한 오각형 안에 X를 그려 넣어 '커서 왼쪽 글자를 지운다'는 뜻을 직관적으로 표현한 국제 키보드 표준 기호입니다."
    },
    "23CE": {
      en: "RETURN SYMBOL",
      ko: "리턴 · 엔터 키 기호",
      short: "엔터 기호",
      reading: "Return / Enter",
      meaning: "타자기에서 한 줄을 다 치고 종이 받침(캐리지)을 다음 줄 왼쪽 끝으로 밀어 올리던 동작(줄바꿈 + 복귀)을 그대로 화살표로 그린 기호입니다."
    },
    "23FB": {
      en: "POWER SYMBOL",
      ko: "전원 기호 (이진수 1과 0의 만남)",
      short: "전원 기호",
      reading: "Power (IEC 5009)",
      meaning: "컴퓨터의 켜짐(1)을 뜻하는 수직 막대와 꺼짐(0)을 뜻하는 동그라미를 겹쳐 만든 대기 전원 기호입니다. 2016년 유니코드 9.0에 공식 등재되었습니다."
    },
    "2422": {
      en: "BLANK SYMBOL",
      ko: "공백 가시화 기호 (천공카드 유산)",
      short: "공백 기호",
      reading: "Blank (b + 빗금)",
      meaning: "1960년대 천공카드와 코딩 용지에 '여기에 스페이스 한 칸이 들어갑니다'라고 손으로 적던 소문자 b에 빗금을 그은 기호입니다."
    },
    "FFFD": {
      en: "REPLACEMENT CHARACTER",
      ko: "대체 문자 (인코딩 깨짐 마크)",
      short: "대체 문자",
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
      ko: "우편 기호 얼굴",
      short: "우편 얼굴",
      reading: "유빈 마크 얼굴",
      meaning: "일본 우체국 기호 '〒' 아래에 둥근 얼굴과 눈 두 개를 그려 넣은 귀여운 마스코트 기호입니다. 1990년대 인쇄 표준을 그대로 옮겨 오다 유니코드에 살아남았습니다."
    },
    "2695": {
      en: "STAFF OF AESCULAPIUS",
      ko: "아스클레피오스의 지팡이 (진짜 의학 상징)",
      short: "의학 지팡이",
      reading: "Aesculapius",
      meaning: "지팡이에 뱀 '한 마리'가 감겨 있는 그리스 의술의 신 아스클레피오스의 상징입니다. 세계보건기구(WHO) 로고에 쓰이는 정통 의학 기호입니다."
    },
    "2624": {
      en: "CADUCEUS",
      ko: "카두케우스 (헤르메스의 지팡이)",
      short: "카두케우스",
      reading: "Caduceus",
      meaning: "날개와 뱀 '두 마리'가 감긴 전령·상업·여행의 신 헤르메스의 지팡이입니다. 아스클레피오스의 지팡이(⚕)와 닮아 의료 기호로 자주 혼동되곤 합니다."
    },
    "262E": {
      en: "PEACE SYMBOL",
      ko: "평화 기호 (수기 신호 N + D)",
      short: "평화 기호",
      reading: "Nuclear Disarmament",
      meaning: "1958년 영국 디자이너 제럴드 홀텀이 반핵 운동을 위해 만든 기호입니다. 해군 수기(깃발) 신호로 'N'(양팔 아래 대각선)과 'D'(한 팔 위·아래)를 겹쳐 놓은 모양입니다!"
    },
    "267E": {
      en: "PERMANENT PAPER SIGN",
      ko: "영구 보존 종이 기호 (중성지 마크)",
      short: "영구 종이",
      reading: "Acid-Free Paper",
      meaning: "무한대(∞) 기호에 동그라미를 두른 모양으로, 수백 년이 지나도 누렇게 바스러지지 않는 산성 없는 '영구 보존 종이(ISO 9706)'로 인쇄된 책의 판권란에 들어갑니다."
    },
    "2618": {
      en: "SHAMROCK",
      ko: "세잎클로버 (아일랜드 샴록)",
      short: "세잎클로버",
      reading: "Shamrock",
      meaning: "네잎클로버가 '행운'이라면 세잎클로버의 꽃말은 '행복'입니다. 아일랜드의 수호성인 성 패트릭의 상징이자 국가 대표 문양입니다."
    },
    "269C": {
      en: "FLEUR-DE-LIS",
      ko: "플뢰르 드 리스 (백합 문장)",
      short: "백합 문장",
      reading: "Fleur-de-lis",
      meaning: "프랑스 왕실의 전통 문장이자 나침반의 북쪽(N) 장식, 그리고 전 세계 스카우트 연맹의 상징으로 쓰이는 우아한 붓꽃·백합 문양입니다."
    },
    "260E": {
      en: "BLACK TELEPHONE",
      ko: "고전 전화기 기호 (유니코드 1.1)",
      short: "고전 전화기",
      reading: "Telephone",
      meaning: "스마트폰이 존재하지 않던 시절, 명함과 안내판에 전화번호를 적기 위해 1993년 유니코드 초기부터 수록된 수화기 달린 클래식 전화기입니다."
    },
    "2615": {
      en: "HOT BEVERAGE",
      ko: "따뜻한 차 · 커피 기호",
      short: "따뜻한 차",
      reading: "Hot Beverage",
      meaning: "모락모락 김이 피어오르는 찻잔 모양으로, 원래 일본 휴대전화 그림문자와 도로 휴게소 안내 표지판에서 유래해 유니코드 4.0에 들어왔습니다."
    },
    "266B": {
      en: "BEAMED EIGHTH NOTES",
      ko: "8분음표 묶음 (음악 기호)",
      short: "8분음표",
      reading: "Music / Eighth Notes",
      meaning: "두 개의 8분음표를 빔(가로줄)으로 이어 경쾌한 리듬감을 표현한 기호로, 즐거운 기분이나 노래를 나타낼 때 전 세계에서 가장 사랑받는 문자입니다."
    },
    "2654": {
      en: "WHITE CHESS KING",
      ko: "체스 백 킹 (왕)",
      short: "체스 킹",
      reading: "Chess King",
      meaning: "체스판에서 가장 중요한 왕(King) 기물입니다. 유니코드 1.1부터 백·흑 체스 12종이 전부 들어 있어 텍스트만으로도 체스 기보를 그릴 수 있습니다."
    },
    "265E": {
      en: "BLACK CHESS KNIGHT",
      ko: "체스 흑 나이트 (기사)",
      short: "체스 나이트",
      reading: "Chess Knight",
      meaning: "다른 기물을 뛰어넘어 L자 형태로 날아오르는 체스 나이트 기호입니다. 말 머리 실루엣이 깔끔해 장식용 문자로도 인기가 높습니다."
    },
    "2680": {
      en: "DIE FACE-1",
      ko: "주사위 1 눈 (보드게임 기호)",
      short: "주사위 1",
      reading: "Die Face-1 (⚀~⚅)",
      meaning: "U+2680부터 U+2685까지 주사위 1~6의 모든 면이 순서대로 수록되어 있습니다. 1 눈은 전통적으로 가장 크게 강조해 그려집니다."
    },
    "1F004": {
      en: "MAHJONG TILE RED DRAGON",
      ko: "마작 홍중(紅中) 패",
      short: "마작 홍중",
      reading: "Red Dragon (中)",
      meaning: "마작 삼원패(백·발·중) 중 붉은 '가운데 중(中)'이 새겨진 패입니다. 유니코드 5.1부터 마작 패 44종 전체가 정식 문자로 수록되어 있습니다."
    },
    "1F0A1": {
      en: "PLAYING CARD ACE OF SPADES",
      ko: "트럼프 스페이드 에이스",
      short: "스페이드 A",
      reading: "Ace of Spades",
      meaning: "트럼프 52장 카드 전체와 뒷면, 조커까지 유니코드에 들어 있습니다. 그중 스페이드 A는 옛 영국 인지세 도장을 찍던 전통 때문에 가장 화려하게 그려집니다."
    },
    "1F700": {
      en: "ALCHEMICAL SYMBOL FOR QUINTESSENCE",
      ko: "연금술 제5원소 (에테르·정수)",
      short: "제5원소",
      reading: "Quintessence",
      meaning: "고대 그리스·중세 연금술에서 흙·물·공기·불의 지상 4원소를 넘어 천상계를 채운다고 믿었던 순수한 제5원소 '에테르(Aether)'를 뜻하는 기호입니다."
    },
    "1F701": {
      en: "ALCHEMICAL SYMBOL FOR AIR",
      ko: "연금술 4원소 '공기'",
      short: "연금술 공기",
      reading: "Air (바람·공기)",
      meaning: "위로 솟는 불(🜂) 삼각형에 가로선을 하나 그어 '올라가되 불보다 덜 가벼운 기체·공기'를 표현한 고전 연금술 기호입니다."
    },
    "1F702": {
      en: "ALCHEMICAL SYMBOL FOR FIRE",
      ko: "연금술 4원소 '불'",
      short: "연금술 불",
      reading: "Fire (불꽃)",
      meaning: "타오르는 불꽃처럼 위를 향해 뾰족하게 솟은 정삼각형으로, 연금술 4원소 중 열기와 변환의 에너지 '불'을 상징합니다."
    },
    "1F703": {
      en: "ALCHEMICAL SYMBOL FOR EARTH",
      ko: "연금술 4원소 '흙'",
      short: "연금술 흙",
      reading: "Earth (대지)",
      meaning: "아래로 향하는 물(🜄) 삼각형에 가로선을 그어 '가장 무겁고 단단하게 가라앉은 대지'를 표현한 연금술 기호입니다."
    },
    "1F704": {
      en: "ALCHEMICAL SYMBOL FOR WATER",
      ko: "연금술 4원소 '물'",
      short: "연금술 물",
      reading: "Water (물)",
      meaning: "위에서 아래로 흘러내리는 성질을 역삼각형으로 표현한 연금술 4원소 '물' 기호입니다. 불(🜂)과 합치면 다윗의 별 모양이 됩니다."
    }
  };

  // 기존 meanings.js에 등록된 항목은 보존하면서 새 항목만 안전하게 추가
  for (const [hex, entry] of Object.entries(EXTRA_MEANINGS)) {
    if (!window.CHAR_MEANINGS[hex]) {
      window.CHAR_MEANINGS[hex] = entry;
    }
  }
})();
