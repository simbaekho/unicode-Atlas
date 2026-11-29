// planes-extra.js — Plane 1(SMP) 대폭 확장 + Plane 2(SIP) · Plane 3(TIP) · Plane 14(SSP) · Plane 15-16(PUA) 확장팩
(() => {
  const DATA = window.UNICODE_DATA;
  const MEANINGS = window.CHAR_MEANINGS || {};
  if (!DATA) return;

  const EXTRA_BLOCKS = [
    // =========================================================
    // Plane 1 (SMP): 고대 · 역사 문자군 (전용 Noto 폰트 + 세계지도)
    // =========================================================
    {
      start: 0x10100, end: 0x1013F,
      name: "Aegean Numbers", koName: "에게해 숫자", pdf: "U10100", font: "Noto Sans Linear B",
      status: "extinct", era: "기원전 1800년 ~ 1200년 (미노아·미케네)", region: "그리스 크레타 · 에게해 연안",
      lat: 35.2979, lng: 25.1632, radius: 420000,
      desc: "선문자 A와 선문자 B 점토판에서 수량·무게·부피를 기록하던 청동기 시대 지중해의 십진법 숫자 및 도량형 기호입니다."
    },
    {
      start: 0x10280, end: 0x1029F,
      name: "Lycian", koName: "리키아 문자", pdf: "U10280", font: "Noto Sans Lycian",
      status: "extinct", era: "기원전 5세기 ~ 기원전 4세기", region: "튀르키예 남서부 (안탈리아 일대)",
      lat: 36.2644, lng: 29.4139, radius: 300000,
      desc: "고대 아나톨리아 리키아 지역의 암벽 무덤과 비석에 새겨진 인도유럽어족 문자로, 그리스 알파벳의 영향을 받았습니다."
    },
    {
      start: 0x102A0, end: 0x102DF,
      name: "Carian", koName: "카리아 문자", pdf: "U102A0", font: "Noto Sans Carian",
      status: "extinct", era: "기원전 7세기 ~ 기원전 3세기", region: "튀르키예 서남부 · 이집트 용병 유적",
      lat: 37.2153, lng: 28.3636, radius: 320000,
      desc: "그리스 문자와 비슷하게 생겼지만 음가가 완전히 달라 오랫동안 해독이 지연되었던 고대 카리아 용병들의 문자입니다."
    },
    {
      start: 0x10300, end: 0x1032F,
      name: "Old Italic", koName: "고대 이탈리아 문자 (에트루리아)", pdf: "U10300", font: "Noto Sans Old Italic",
      status: "extinct", era: "기원전 8세기 ~ 서기 1세기", region: "이탈리아 반도 (토스카나 일대)",
      lat: 43.3188, lng: 11.3308, radius: 480000,
      desc: "로마 제국 이전 이탈리아 반도를 지배했던 에트루리아인들이 쓰던 문자입니다. 오늘날 라틴(로마) 알파벳의 직계 조상입니다."
    },
    {
      start: 0x10380, end: 0x1039F,
      name: "Ugaritic", koName: "우가리트 쐐기문자", pdf: "U10380", font: "Noto Sans Ugaritic",
      status: "extinct", era: "기원전 14세기 ~ 기원전 12세기", region: "시리아 지중해 연안 (우가리트)",
      lat: 35.6019, lng: 35.7825, radius: 320000,
      desc: "겉모습은 수메르 쐐기문자처럼 점토판에 눌러 썼지만, 실체는 단 30글자로 이루어진 인류 최초급 자음 알파벳(아브자드)입니다."
    },
    {
      start: 0x10400, end: 0x1044F,
      name: "Deseret", koName: "데저렛 문자", pdf: "U10400", font: "Noto Sans Deseret",
      status: "extinct", era: "1854년 ~ 1877년 (19세기 미국)", region: "미국 유타주 (솔트레이크시티)",
      lat: 40.7608, lng: -111.8910, radius: 520000,
      desc: "영어 철자의 불규칙함을 없애기 위해 19세기 중반 미국 유타에서 고안된 표음 알파벳입니다. 대소문자 모양이 똑같고 크기만 다릅니다."
    },
    {
      start: 0x10450, end: 0x1047F,
      name: "Shavian", koName: "쇼 알파벳 (Shavian)", pdf: "U10450", font: "Noto Sans Shavian",
      status: "living", era: "1960년 ~ 현재 (소수 애호가 사용)", region: "영국 · 영어권",
      lat: 51.5072, lng: -0.1276, radius: 480000,
      desc: "극작가 조지 버나드 쇼의 유언으로 영어 발음을 1:1로 적기 위해 창제된 48자 표음 문자입니다. 유성음·무성음이 서로 상하 대칭을 이룹니다."
    },
    {
      start: 0x10480, end: 0x104AF,
      name: "Osmanya", koName: "오스마냐 문자", pdf: "U10480", font: "Noto Sans Osmanya",
      status: "extinct", era: "1920년 ~ 1972년", region: "소말리아 (아프리카의 뿔)",
      lat: 5.1521, lng: 46.1996, radius: 600000,
      desc: "소말리아어를 표기하기 위해 오스만 유수프 케나디드가 창제한 독자적 알파벳으로, 1972년 라틴 문자 공용화 이전까지 널리 쓰였습니다."
    },
    {
      start: 0x104B0, end: 0x104FF,
      name: "Osage", koName: "오세이지 문자", pdf: "U104B0", font: "Noto Sans Osage",
      status: "living", era: "2006년 ~ 현재", region: "미국 오클라호마주",
      lat: 36.6676, lng: -96.3372, radius: 420000,
      desc: "북미 오세이지 부족의 언어를 되살리기 위해 2006년에 창제되어 현재 교육·도로 표지판·디지털 기기에서 활발히 쓰이는 현대 문자입니다."
    },
    {
      start: 0x10600, end: 0x1077F,
      name: "Linear A", koName: "선문자 A (미해독)", pdf: "U10600", font: "Noto Sans Linear A",
      status: "extinct", era: "기원전 1800년 ~ 1450년 (미노아 문명)", region: "그리스 크레타섬 (크노소스 궁전)",
      lat: 35.2979, lng: 25.1632, radius: 380000,
      desc: "고대 크레타섬 미노아 문명이 남긴 신비의 문자입니다. 후계자인 선문자 B는 해독되었지만 선문자 A의 언어는 아직까지 미해독 상태입니다."
    },
    {
      start: 0x10800, end: 0x1083F,
      name: "Cypriot Syllabary", koName: "키프로스 음절문자", pdf: "U10800", font: "Noto Sans Cypriot",
      status: "extinct", era: "기원전 11세기 ~ 기원전 4세기", region: "키프로스섬",
      lat: 35.1264, lng: 33.4299, radius: 260000,
      desc: "그리스 알파벳이 도입된 뒤에도 키프로스섬에서 수백 년간 그리스어를 적는 데 고수했던 독자적 음절문자입니다."
    },
    {
      start: 0x10840, end: 0x1085F,
      name: "Imperial Aramaic", koName: "제국 아람 문자", pdf: "U10840", font: "Noto Sans Imperial Aramaic",
      status: "extinct", era: "기원전 8세기 ~ 기원전 2세기", region: "메소포타미아 · 레반트 · 페르시아 제국",
      lat: 33.5138, lng: 36.2765, radius: 950000,
      desc: "아케메네스 페르시아 제국의 국제 공용어였던 아람어를 적던 문자입니다. 히브리·아랍·시리아·몽골·인도 문자에 막대한 영향을 주었습니다."
    },
    {
      start: 0x10860, end: 0x1087F,
      name: "Palmyrene", koName: "팔미라 문자", pdf: "U10860", font: "Noto Sans Palmyrene",
      status: "extinct", era: "기원전 1세기 ~ 서기 3세기", region: "시리아 사막 오아시스 (팔미라)",
      lat: 34.5506, lng: 38.2686, radius: 320000,
      desc: "실크로드의 화려한 대상 도시 팔미라 왕국에서 쓰이던 우아하고 장식적인 아람계 문자입니다."
    },
    {
      start: 0x10880, end: 0x108AF,
      name: "Nabataean", koName: "나바테아 문자", pdf: "U10880", font: "Noto Sans Nabataean",
      status: "extinct", era: "기원전 2세기 ~ 서기 4세기", region: "요르단 페트라 · 시나이 반도",
      lat: 30.3285, lng: 35.4444, radius: 450000,
      desc: "붉은 바위 도시 페트라를 세운 나바테아 왕국의 문자입니다. 글자를 서로 흘려 이어 쓰기 시작하면서 현대 아랍 문자의 직접 조상이 되었습니다."
    },
    {
      start: 0x10920, end: 0x1093F,
      name: "Lydian", koName: "리디아 문자", pdf: "U10920", font: "Noto Sans Lydian",
      status: "extinct", era: "기원전 7세기 ~ 기원전 4세기", region: "튀르키예 서부 (사르디스)",
      lat: 38.4883, lng: 28.0403, radius: 320000,
      desc: "인류 최초로 금화·은화를 주조한 리디아 왕국의 문자로, 보통 오른쪽에서 왼쪽으로 씁니다."
    },
    {
      start: 0x10980, end: 0x1099F,
      name: "Meroitic Hieroglyphs", koName: "메로에 상형문자", pdf: "U10980", font: "Noto Sans Meroitic",
      status: "extinct", era: "기원전 3세기 ~ 서기 4세기 (쿠시 왕국)", region: "수단 나일강 상류 (메로에)",
      lat: 16.9383, lng: 33.7486, radius: 520000,
      desc: "이집트 남쪽 '검은 파라오' 쿠시 왕국에서 이집트 상형문자를 본떠 만든 23자 표음 문자입니다. 발음은 읽을 수 있지만 언어 뜻은 대부분 미해독입니다."
    },
    {
      start: 0x10A00, end: 0x10A5F,
      name: "Kharoshthi", koName: "카로슈티 문자", pdf: "U10A00", font: "Noto Sans Kharoshthi",
      status: "extinct", era: "기원전 3세기 ~ 서기 4세기 (간다라·쿠샨)", region: "파키스탄 · 아프가니스탄 · 실크로드",
      lat: 33.7463, lng: 72.7874, radius: 750000,
      desc: "간다라 불교 미술과 함께 번성했던 고대 인도 북서부의 문자로, 여타 인도 문자와 달리 오른쪽에서 왼쪽으로 씁니다."
    },
    {
      start: 0x10A60, end: 0x10A7F,
      name: "Old South Arabian", koName: "고대 남아라비아 문자 (무스나드)", pdf: "U10A60", font: "Noto Sans Old South Arabian",
      status: "extinct", era: "기원전 9세기 ~ 서기 6세기 (시바 왕국)", region: "예멘 · 아라비아 반도 남부",
      lat: 15.4667, lng: 45.3167, radius: 550000,
      desc: "기하학적이고 대칭미가 빼어난 고대 시바(사바) 왕국의 비문 문자로, 에티오피아 문자의 조상이 되었습니다."
    },
    {
      start: 0x10B00, end: 0x10B3F,
      name: "Avestan", koName: "아베스타 문자", pdf: "U10B00", font: "Noto Sans Avestan",
      status: "extinct", era: "서기 4세기 ~ 현재 (조로아스터교 경전)", region: "이란 · 중앙아시아",
      lat: 32.4279, lng: 53.6880, radius: 850000,
      desc: "사산 왕조 페르시아 시대에 조로아스터교 경전 《아베스타》의 미세한 발음을 한 치 오차 없이 보존하기 위해 개발된 정밀 표음문자입니다."
    },
    {
      start: 0x10C80, end: 0x10CFF,
      name: "Old Hungarian", koName: "고대 헝가리 문자 (로바시)", pdf: "U10C80", font: "Noto Sans Old Hungarian",
      status: "living", era: "서기 10세기 ~ 현재 (전통·부흥 사용)", region: "헝가리 · 트란실바니아",
      lat: 47.1625, lng: 19.5033, radius: 480000,
      desc: "나무 막대에 칼로 새겨 쓰던 '헝가리 룬 문자(로바시)'입니다. 오늘날에도 헝가리 곳곳의 마을 환영 표지판에서 만나볼 수 있습니다."
    },
    {
      start: 0x11000, end: 0x1107F,
      name: "Brahmi", koName: "브라흐미 문자", pdf: "U11000", font: "Noto Sans Brahmi",
      status: "extinct", era: "기원전 3세기 ~ 서기 5세기 (아소카 대왕)", region: "인도 아대륙 전역",
      lat: 25.5941, lng: 85.1376, radius: 1300000,
      desc: "마우리아 제국 아소카 대왕의 석주 비문으로 유명한 문자입니다. 데바나가리·텔루구·태국·티베트·미얀마·순다 등 아시아 수백 개 문자의 위대한 어머니입니다."
    },
    {
      start: 0x11100, end: 0x1114F,
      name: "Chakma", koName: "차크마 문자", pdf: "U11100", font: "Noto Sans Chakma",
      status: "living", era: "중세 ~ 현재", region: "방글라데시 치타공 구릉 · 인도 북동부",
      lat: 22.6533, lng: 92.1789, radius: 360000,
      desc: "방글라데시 남동부와 인도 북동부의 차크마족이 사용하는 브라흐미 계열의 곡선형 문자입니다."
    },
    {
      start: 0x11300, end: 0x1137F,
      name: "Grantha", koName: "그란타 문자", pdf: "U11300", font: "Noto Sans Grantha",
      status: "living", era: "서기 6세기 ~ 현재 (남인도 산스크리트)", region: "인도 남부 (타밀나두 · 케랄라)",
      lat: 11.9416, lng: 79.8083, radius: 450000,
      desc: "남인도에서 산스크리트어 경전을 적기 위해 발전한 문자로, 말라얄람 문자와 동남아 여러 문자에 큰 영향을 주었습니다."
    },
    {
      start: 0x11580, end: 0x115FF,
      name: "Siddham", koName: "실담 문자 (범자)", pdf: "U11580", font: "Noto Sans Siddham",
      status: "living", era: "서기 6세기 ~ 현재 (동아시아 불교 의식)", region: "인도 발상 → 한국·중국·일본 사찰",
      lat: 24.6951, lng: 84.9914, radius: 1200000,
      desc: "동아시아 불교에서 '옴 마니 반메 훔' 같은 진언(범자)을 붓글씨로 쓸 때 전해 내려온 고대 인도 서체입니다. 한국 고대 사찰의 범종과 탑에서도 자주 보입니다."
    },
    {
      start: 0x12400, end: 0x1247F,
      name: "Cuneiform Numbers and Punctuation", koName: "쐐기문자 숫자 및 구두점", pdf: "U12400", font: "Noto Sans Cuneiform",
      status: "extinct", era: "기원전 3200년 ~ 서기 1세기", region: "이라크 메소포타미아",
      lat: 31.3222, lng: 45.6361, radius: 700000,
      desc: "오늘날 시계(60분·60초)와 원의 각도(360도)의 기원이 된 고대 바빌로니아·수메르의 60진법 쐐기 숫자 체계입니다."
    },
    {
      start: 0x16800, end: 0x16A3F,
      name: "Bamum Supplement", koName: "바뭄 고대 상형문자 보충", pdf: "U16800", font: "Noto Sans Bamum",
      status: "extinct", era: "1896년 ~ 1910년 (바뭄 왕국 초기)", region: "카메룬 서부 (품반)",
      lat: 5.7261, lng: 10.9016, radius: 380000,
      desc: "카메룬 바뭄 왕국의 은조야 왕이 1896년에 처음 창제했던 500여 자의 그림·상형문자 단계 글자들입니다."
    },
    {
      start: 0x1B170, end: 0x1B2FF,
      name: "Nushu", koName: "여서 (女書, 여성 전용 문자)", pdf: "U1B170", font: "Noto Sans Nushu",
      status: "extinct", era: "19세기 이전 ~ 2004년 (현재 문화 보존)", region: "중국 후난성 장융현",
      lat: 25.2725, lng: 111.3444, radius: 320000,
      desc: "과거 교육을 받기 어려웠던 중국 후난성 여성들이 부채와 손수건에 노래·편지를 적어 서로 비밀리에 주고받던 세계 유일의 여성 전용 음절문자입니다."
    },
    {
      start: 0x1D2E0, end: 0x1D2FF,
      name: "Mayan Numerals", koName: "마야 숫자 (20진법)", pdf: "U1D2E0", font: "Noto Sans Mayan Numerals",
      status: "extinct", era: "기원전 1세기 ~ 16세기 (마야 문명)", region: "멕시코 유카탄 · 과테말라",
      lat: 20.6843, lng: -88.5678, radius: 680000,
      desc: "조개껍데기(0), 점(1), 막대(5) 단 3가지 요소로 천문 달력과 거대한 숫자를 계산했던 마야 문명의 20진법 숫자입니다."
    },
    {
      start: 0x1D300, end: 0x1D35F,
      name: "Tai Xuan Jing Symbols", koName: "태현경 81괘 기호", pdf: "U1D300", font: "Noto Sans Symbols 2",
      status: "symbol", era: "서기 1세기 (전한 양웅) ~ 현재", region: "중국 · 동아시아 철학",
      lat: 34.2658, lng: 108.9541, radius: 950000,
      desc: "주역의 2진법(음·양)을 3진법(천·지·인)으로 확장한 한나라 사상가 양웅의 《태현경》 81개 괘 기호입니다."
    },
    {
      start: 0x1D360, end: 0x1D37F,
      name: "Counting Rod Numerals", koName: "산가지 숫자 (산목)", pdf: "U1D360", font: "Noto Sans Symbols 2",
      status: "extinct", era: "전국시대 ~ 조선시대 (동아시아 수학)", region: "한국 · 중국 · 일본",
      lat: 35.8, lng: 121.5, radius: 1300000,
      desc: "대나무 막대(산가지)를 가로·세로로 배열해 방정식과 천문 역법을 계산하던 동아시아 전통 수학 기호입니다."
    },
    {
      start: 0x1E900, end: 0x1E95F,
      name: "Adlam", koName: "아들람 문자", pdf: "U1E900", font: "Noto Sans Adlam",
      status: "living", era: "1989년 ~ 현재", region: "서아프리카 (기니 · 세네갈 · 나이지리아)",
      lat: 11.3170, lng: -12.2833, radius: 950000,
      desc: "1989년 기니의 10대 형제(이브라히마·압둘라예 배리)가 모국어 풀라어를 적기 위해 창제한 문자로, 현재 서아프리카 전역에서 폭발적으로 쓰이고 있습니다."
    },

    // =========================================================
    // Plane 1 (SMP): 음악 · 수학 · 게임 · 확장 화살표 · 이모지
    // =========================================================
    {
      start: 0x1D000, end: 0x1D0FF,
      name: "Byzantine Musical Symbols", koName: "비잔틴 성가 악보 기호", pdf: "U1D000", font: "Noto Music",
      status: "living", era: "중세 비잔틴 ~ 현재 (정교회 성가)", region: "그리스 · 동지중해",
      lat: 41.0082, lng: 28.9784, radius: 700000,
      desc: "동방 정교회 성가의 음정 변화와 장식음을 표기하는 전통 네우마(Neume) 기보법 기호입니다."
    },
    {
      start: 0x1D100, end: 0x1D1FF,
      name: "Musical Symbols", koName: "서양 음악 악보 기호", pdf: "U1D100", font: "Noto Music",
      status: "symbol", era: "근대 오선보 ~ 현재", region: "전 세계 공용",
      lat: null, lng: null, radius: null,
      desc: "높은음자리표(𝄞), 낮은음자리표(𝄢), 음표, 쉼표, 셈여림표(𝆏, 𝆑) 등 오선보 악보의 모든 기호가 모여 있습니다."
    },
    {
      start: 0x1D400, end: 0x1D7FF,
      name: "Mathematical Alphanumeric Symbols", koName: "수학용 특수 알파벳·숫자", pdf: "U1D400", font: "Noto Sans Math",
      status: "symbol", era: "현대 수학 · 물리학 논문", region: "전 세계 (학술 공용)",
      lat: null, lng: null, radius: null,
      desc: "수식에서 벡터·행렬·군(Group)·집합을 구분하기 위한 볼드(𝐀), 필기체(𝒜), 프락투어(𝔄), 칠판 볼드체(𝔸, 𝔹) 등 1,000여 자가 수록되어 있습니다."
    },
    {
      start: 0x1F000, end: 0x1F02F,
      name: "Mahjong Tiles", koName: "마작 패 기호", pdf: "U1F000", font: "Noto Sans Symbols 2",
      status: "symbol", era: "청나라 ~ 현재", region: "중국 · 동아시아 발상 → 전 세계",
      lat: 31.2304, lng: 121.4737, radius: 1100000,
      desc: "동남서북(🀀🀁🀂🀃), 백발중, 만·통·삭수 패와 화패까지 마작의 모든 패가 유니코드 기호로 들어 있습니다."
    },
    {
      start: 0x1F030, end: 0x1F09F,
      name: "Domino Tiles", koName: "도미노 패 기호", pdf: "U1F030", font: "Noto Sans Symbols 2",
      status: "symbol", era: "송나라 ~ 현재", region: "전 세계 공용",
      lat: null, lng: null, radius: null,
      desc: "가로·세로 방향의 0~6 눈금 조합 100종이 전부 수록된 도미노 블록입니다."
    },
    {
      start: 0x1F0A0, end: 0x1F0FF,
      name: "Playing Cards", koName: "트럼프·타로 카드 기호", pdf: "U1F0A0", font: "Noto Sans Symbols 2",
      status: "symbol", era: "14세기 유럽 ~ 현재", region: "전 세계 공용",
      lat: null, lng: null, radius: null,
      desc: "스페이드 에이스(🂡)부터 조커(🃏), 타로 카드의 기사·트럼프 패까지 82종의 카드가 기호로 등록되어 있습니다."
    },
    {
      start: 0x1F600, end: 0x1F64F,
      name: "Emoticons", koName: "이모지 — 표정 (이모티콘)", pdf: "U1F600", font: "Noto Sans Symbols 2",
      status: "symbol", era: "2010년 ~ 현재", region: "전 세계 디지털 소통",
      lat: null, lng: null, radius: null,
      desc: "전 세계 스마트폰 대화에서 감정을 전하는 웃는 얼굴, 우는 얼굴, 고양이 표정 등 대표 이모지 블록입니다."
    },
    {
      start: 0x1F680, end: 0x1F6FF,
      name: "Transport and Map Symbols", koName: "이모지 — 교통 · 우주 · 지도", pdf: "U1F680", font: "Noto Sans Symbols 2",
      status: "symbol", era: "2010년 ~ 현재", region: "전 세계 디지털 소통",
      lat: null, lng: null, radius: null,
      desc: "로켓(🚀), 비행기, 기차, 선박, 지도 표지판 등 이동과 여행에 관련된 그림 문자 모음입니다."
    },
    {
      start: 0x1F780, end: 0x1F7FF,
      name: "Geometric Shapes Extended", koName: "확장 기하학 도형 · 별", pdf: "U1F780", font: "Noto Sans Symbols 2",
      status: "symbol", era: "유니코드 7.0 ~ 12.0", region: "전 세계 공용",
      lat: null, lng: null, radius: null,
      desc: "다양한 굵기의 삼각형·사각형·원·4~12각 별 모양과 컬러 원/사각형 기호들이 수록되어 있습니다."
    },
    {
      start: 0x1F800, end: 0x1F8FF,
      name: "Supplemental Arrows-C", koName: "화살표 보충 C (초확장)", pdf: "U1F800", font: "Noto Sans Symbols 2",
      status: "symbol", era: "유니코드 7.0 ~ 13.0", region: "전 세계 공용",
      lat: null, lng: null, radius: null,
      desc: "Wingdings·Webdings 호환 화살표와 굵고 장식적인 특수 화살표들이 모여 있어 일반 폰트에서 자주 깨지는 영역입니다."
    },
    {
      start: 0x1F900, end: 0x1F9FF,
      name: "Supplemental Symbols and Pictographs", koName: "이모지 보충 (동물·음식·과학)", pdf: "U1F900", font: "Noto Sans Symbols 2",
      status: "symbol", era: "2015년 ~ 현재", region: "전 세계 디지털 소통",
      lat: null, lng: null, radius: null,
      desc: "유니코드 8.0 이후 추가된 곰, 로봇, 망원경, DNA, 다양한 음식과 제스처 이모지 블록입니다."
    },
    {
      start: 0x1FA00, end: 0x1FA6F,
      name: "Chess Symbols", koName: "확장 체스 · 장기 기호", pdf: "U1FA00", font: "Noto Sans Symbols 2",
      status: "symbol", era: "유니코드 11.0 ~ 12.0", region: "전 세계 보드게임",
      lat: null, lng: null, radius: null,
      desc: "변형 체스(페어리 체스)의 회전된 말들과 동아시아 중국 장기(샹치) 기물 기호가 수록되어 있습니다."
    },
    {
      start: 0x1FA70, end: 0x1FAFF,
      name: "Symbols and Pictographs Extended-A", koName: "최신 이모지 확장-A", pdf: "U1FA70", font: "Noto Sans Symbols 2",
      status: "symbol", era: "2019년(유니코드 12.0) ~ 현재", region: "전 세계 디지털 소통",
      lat: null, lng: null, radius: null,
      desc: "토성 모양 행성(🪐), 플라밍고, 해파리, 오로라 등 비교적 최근에 합류한 최신 세대 이모지 영역입니다."
    },

    // =========================================================
    // Plane 2 (SIP): 보조 표의문자 평면 (초희귀 확장 한자 B~F, I)
    // =========================================================
    {
      start: 0x20000, end: 0x2A6DF,
      name: "CJK Unified Ideographs Extension B", koName: "한중일 확장 한자 B (Plane 2)", pdf: "U20000", font: "Noto Sans KR",
      status: "living", era: "고대 한자·강희자전 ~ 현재", region: "중국 · 한국 · 일본 · 대만 · 베트남(쯔놈)",
      lat: 34.5, lng: 113.5, radius: 1800000,
      desc: "단일 블록에만 무려 42,720자의 희귀 한자와 베트남 옛 문자(쯔놈)가 담긴 거대 영역입니다. 캔버스에서 깨질 경우 아래 공식 PDF(U20000.pdf)가 가장 정확합니다."
    },
    {
      start: 0x2A700, end: 0x2B73F,
      name: "CJK Unified Ideographs Extension C", koName: "한중일 확장 한자 C (Plane 2)", pdf: "U2A700", font: "Noto Sans KR",
      status: "living", era: "고문헌 · 인명 · 지명 한자", region: "동아시아 전역",
      lat: 35.0, lng: 116.0, radius: 1700000,
      desc: "유니코드 5.2에 추가된 4,154자의 희귀·역사 한자 묶음입니다."
    },
    {
      start: 0x2B740, end: 0x2B81F,
      name: "CJK Unified Ideographs Extension D", koName: "한중일 확장 한자 D (Plane 2)", pdf: "U2B740", font: "Noto Sans KR",
      status: "living", era: "유니코드 6.0 ~ 현재", region: "동아시아 전역",
      lat: 35.0, lng: 116.0, radius: 1700000,
      desc: "인명·지명 및 학술 문헌에 시급히 필요했던 222자의 추가 한자 영역입니다."
    },
    {
      start: 0x2B820, end: 0x2CEAF,
      name: "CJK Unified Ideographs Extension E", koName: "한중일 확장 한자 E (Plane 2)", pdf: "U2B820", font: "Noto Sans KR",
      status: "living", era: "유니코드 8.0 ~ 현재", region: "동아시아 전역",
      lat: 35.0, lng: 116.0, radius: 1700000,
      desc: "5,762자의 고문헌·방언·사전용 확장 한자가 수록된 Plane 2 영역입니다."
    },
    {
      start: 0x2CEB0, end: 0x2EBEF,
      name: "CJK Unified Ideographs Extension F", koName: "한중일 확장 한자 F (Plane 2)", pdf: "U2CEB0", font: "Noto Sans KR",
      status: "living", era: "유니코드 10.0 ~ 현재", region: "동아시아 전역",
      lat: 35.0, lng: 116.0, radius: 1700000,
      desc: "7,473자의 확장 한자와 중국 소수민족 좡족의 방괴장자(古壯字)가 포함된 영역입니다."
    },
    {
      start: 0x2EBF0, end: 0x2EE5F,
      name: "CJK Unified Ideographs Extension I", koName: "한중일 확장 한자 I (Plane 2)", pdf: "U2EBF0", font: "Noto Sans KR",
      status: "living", era: "2023년(유니코드 15.1) ~ 현재", region: "중국 국가표준(GB 18030)",
      lat: 39.9042, lng: 116.4074, radius: 1400000,
      desc: "유니코드 15.1에서 Plane 2의 빈 자리에 긴급 편입된 622자의 호적·지명용 최신 확장 한자입니다."
    },
    {
      start: 0x2F800, end: 0x2FA1F,
      name: "CJK Compatibility Ideographs Supplement", koName: "한중일 호환 한자 보충 (Plane 2)", pdf: "U2F800", font: "Noto Sans KR",
      status: "living", era: "대만 CNS 11643 호환", region: "대만 · 동아시아",
      lat: 23.6978, lng: 120.9605, radius: 450000,
      desc: "기존 대만 문자 표준(CNS 11643)과의 1:1 변환 호환성을 유지하기 위해 배정된 542자 영역입니다."
    },

    // =========================================================
    // Plane 3 (TIP): 3차 표의문자 평면 (확장 한자 G · H)
    // =========================================================
    {
      start: 0x30000, end: 0x3134F,
      name: "CJK Unified Ideographs Extension G", koName: "한중일 확장 한자 G (Plane 3)", pdf: "U30000", font: "Noto Sans KR",
      status: "living", era: "2020년(유니코드 13.0) ~ 현재", region: "동아시아 전역 (산시성 '뱡' 포함)",
      lat: 34.2658, lng: 108.9541, radius: 1500000,
      desc: "Plane 3 시대를 처음 연 4,939자 확장 한자입니다. 58획짜리 유명한 '뱡뱡면' 한자(U+30EDE)가 바로 여기에 들어 있습니다!"
    },
    {
      start: 0x31350, end: 0x323AF,
      name: "CJK Unified Ideographs Extension H", koName: "한중일 확장 한자 H (Plane 3)", pdf: "U31350", font: "Noto Sans KR",
      status: "living", era: "2022년(유니코드 15.0) ~ 현재", region: "동아시아 전역",
      lat: 35.0, lng: 116.0, radius: 1600000,
      desc: "4,192자의 희귀 한자가 수록된 Plane 3의 두 번째 대형 블록입니다. (64획 '테이토' 등 초고획 한자 포함)"
    },

    // =========================================================
    // Plane 14 (SSP) & Plane 15–16 (PUA): 특수 목적 & 사용자 자유 영역
    // =========================================================
    {
      start: 0xE0000, end: 0xE007F,
      name: "Tags", koName: "태그 문자 (Plane 14 · 투명)", pdf: "UE0000", font: "Noto Sans",
      status: "control", era: "유니코드 3.1 ~ 현재 (깃발 이모지 조합)", region: "전 세계 (유니코드 표준)",
      lat: null, lng: null, radius: null,
      desc: "화면에는 전혀 보이지 않는 128개의 투명 ASCII 거울 문자입니다. 검은 깃발(🏴) 뒤에 이 태그를 숨겨 붙여 잉글랜드·스코틀랜드·웨일스 깃발 이모지를 만듭니다!"
    },
    {
      start: 0xE0100, end: 0xE01EF,
      name: "Variation Selectors Supplement", koName: "이체자 선택기 보충 (Plane 14 · 투명)", pdf: "UE0100", font: "Noto Sans",
      status: "control", era: "유니코드 4.0 ~ 현재", region: "동아시아 (한자 미세 자형 구분)",
      lat: null, lng: null, radius: null,
      desc: "같은 한자라도 점 하나나 삐침 모양이 다른 이체자(IVS)를 지정하기 위해 글자 바로 뒤에 투명하게 붙이는 240개의 서식 제어 문자입니다."
    },
    {
      start: 0xF0000, end: 0xFFFFF,
      name: "Supplementary Private Use Area-A", koName: "보조 사용자 자유 영역-A (Plane 15)", pdf: "UF0000", font: "Noto Sans",
      status: "control", era: "유니코드 2.0 ~ 현재", region: "개발자 · 폰트 제작자 자유 할당",
      lat: null, lng: null, radius: null,
      desc: "공식 글자가 배정되지 않은 65,534칸의 빈 도화지입니다. 게임 아이콘 폰트, 커스텀 기호, 창작 인공문자(클링온·엘프어 등) 제작에 자유롭게 쓰입니다."
    },
    {
      start: 0x100000, end: 0x10FFFF,
      name: "Supplementary Private Use Area-B", koName: "보조 사용자 자유 영역-B (Plane 16)", pdf: "U100000", font: "Noto Sans",
      status: "control", era: "유니코드 2.0 ~ 현재", region: "유니코드 끝자락 (자유 할당)",
      lat: null, lng: null, radius: null,
      desc: "유니코드 우주의 가장 끝 평면(Plane 16)입니다. 마지막 코드포인트 U+10FFFF까지 사용자 정의 폰트를 위해 열려 있습니다."
    }
  ];

  // 추가 공식 PDF 매핑 (세부 블록도 404 없이 열리도록 보강)
  const MORE_PDF_BLOCKS = [
    [0x10140, 0x1018F, "Ancient Greek Numbers", "U10140"],
    [0x10190, 0x101CF, "Ancient Symbols", "U10190"],
    [0x101D0, 0x101FF, "Phaistos Disc", "U101D0"],
    [0x10350, 0x1037F, "Old Permic", "U10350"],
    [0x10500, 0x1052F, "Elbasan", "U10500"],
    [0x10530, 0x1056F, "Caucasian Albanian", "U10530"],
    [0x108E0, 0x108FF, "Hatran", "U108E0"],
    [0x109A0, 0x109FF, "Meroitic Cursive", "U109A0"],
    [0x10A80, 0x10A9F, "Old North Arabian", "U10A80"],
    [0x10AC0, 0x10AFF, "Manichaean", "U10AC0"],
    [0x10B40, 0x10B5F, "Inscriptional Parthian", "U10B40"],
    [0x10B60, 0x10B7F, "Inscriptional Pahlavi", "U10B60"],
    [0x11080, 0x110CF, "Kaithi", "U11080"],
    [0x11180, 0x111DF, "Sharada", "U11180"],
    [0x11480, 0x114DF, "Tirhuta", "U11480"],
    [0x11600, 0x1165F, "Modi", "U11600"],
    [0x11680, 0x116CF, "Takri", "U11680"],
    [0x12480, 0x1254F, "Early Dynastic Cuneiform", "U12480"],
    [0x13430, 0x1345F, "Egyptian Hieroglyph Format Controls", "U13430"],
    [0x16A40, 0x16A6F, "Mro", "U16A40"],
    [0x16AD0, 0x16AFF, "Bassa Vah", "U16AD0"],
    [0x16B00, 0x16B8F, "Pahawh Hmong", "U16B00"],
    [0x16F00, 0x16F9F, "Miao", "U16F00"],
    [0x18800, 0x18AFF, "Tangut Components", "U18800"],
    [0x18B00, 0x18CFF, "Khitan Small Script", "U18B00"],
    [0x1B000, 0x1B0FF, "Kana Supplement", "U1B000"],
    [0x1BC00, 0x1BC9F, "Duployan", "U1BC00"],
    [0x1D200, 0x1D24F, "Ancient Greek Musical Notation", "U1D200"],
    [0x1E800, 0x1E8DF, "Mende Kikakui", "U1E800"],
    [0x1F100, 0x1F1FF, "Enclosed Alphanumeric Supplement", "U1F100"],
    [0x1F200, 0x1F2FF, "Enclosed Ideographic Supplement", "U1F200"]
  ];

  // 블록 중복 방지 병합 후 코드포인트 순서(Plane 0 -> 1 -> 2 -> 3 -> 14 -> 16)로 자동 정렬
  const existingStarts = new Set(DATA.BLOCKS.map((b) => b.start));
  for (const b of EXTRA_BLOCKS) {
    if (!existingStarts.has(b.start)) {
      DATA.BLOCKS.push(b);
      existingStarts.add(b.start);
    }
  }
  DATA.BLOCKS.sort((a, b) => a.start - b.start);

  DATA.EXTRA_PDF_BLOCKS.push(...MORE_PDF_BLOCKS);

  // Plane 1 · 2 · 3 · 14 대표 희귀 문자 뜻 사전 보강
  Object.assign(MEANINGS, {
    "10380": {
      en: "UGARITIC LETTER ALPA",
      ko: "우가리트 문자 '알파' (황소)",
      reading: "ʾa (아)",
      meaning: "쐐기 모양으로 점토판에 새겼지만 실체는 알파벳인 우가리트 문자의 첫 글자입니다. 페니키아 '알레프', 그리스 '알파(α)'와 같은 뿌리입니다."
    },
    "10600": {
      en: "LINEAR A SIGN AB001",
      ko: "선문자 A — 미해독 기호 AB001",
      reading: "da? (추정 음가)",
      meaning: "크레타섬 미노아 문명이 남긴 미해독 선문자 A의 첫 기호입니다. 후대 선문자 B의 'da' 글자와 모양이 닮아 있으나 정확한 언어는 수수께끼입니다."
    },
    "11005": {
      en: "BRAHMI LETTER A",
      ko: "브라흐미 문자 '아(A)'",
      reading: "a (아)",
      meaning: "아소카 대왕의 석주 비문에 새겨진 고대 인도 브라흐미 문자의 첫 모음입니다. 오늘날 수많은 남아시아·동남아 문자의 원형입니다."
    },
    "11580": {
      en: "SIDDHAM LETTER A",
      ko: "실담 문자 '아(A)' — 우주 근원의 소리",
      reading: "a (아)",
      meaning: "불교 밀교에서 모든 소리의 근원이자 공(空)을 상징하는 신성한 범자(아자관의 '아')입니다."
    },
    "1B170": {
      en: "NUSHU CHARACTER-1B170",
      ko: "여서(女書) — 첫 번째 수록 문자",
      reading: "여성 전용 음절문자",
      meaning: "가늘고 날렵한 버드나무 잎 같은 획이 특징인 중국 후난성 여성 전용 문자 '여서' 블록의 첫 글자입니다."
    },
    "1D11E": {
      en: "MUSICAL SYMBOL G CLEF",
      ko: "높은음자리표 (G Clef)",
      reading: "사음자리표 (솔)",
      meaning: "오선보의 둘째 줄이 '솔(G)' 음임을 알려주는 서양 음악의 가장 상징적인 기호입니다. 본래 알파벳 'G'를 장식적으로 흘려 쓰다 탄생했습니다."
    },
    "1D2E0": {
      en: "MAYAN NUMERAL ZERO",
      ko: "마야 숫자 0 (조개껍데기)",
      reading: "0 (Zero)",
      meaning: "인도 수학과는 독립적으로 아메리카 대륙에서 '0'의 개념을 발명한 마야 문명의 숫자 0입니다. 텅 빈 조개껍데기를 본뜬 상형 기호입니다."
    },
    "1F0A1": {
      en: "PLAYING CARD ACE OF SPADES",
      ko: "스페이드 에이스 (트럼프 카드)",
      reading: "Ace of Spades",
      meaning: "Plane 1 트럼프 카드 블록에 수록된 스페이드 에이스 기호입니다. Noto Sans Symbols 2로 선명하게 렌더링됩니다."
    },
    "20000": {
      en: "CJK UNIFIED IDEOGRAPH-20000",
      ko: "확장 한자 B 첫 글자 (Plane 2 시작)",
      reading: "하(hē / 고자)",
      meaning: "42,720자가 모인 거대한 Plane 2(보조 표의문자 평면)의 첫 번째 한자입니다. 아래 공식 PDF(U20000.pdf)에서 원본 자형을 확인할 수 있습니다."
    },
    "30EDE": {
      en: "CJK UNIFIED IDEOGRAPH-30EDE",
      ko: "뱡 (Biáng) — 58획 뱡뱡면 한자!",
      reading: "biáng (뱡)",
      meaning: "중국 산시성 시안의 명물 '뱡뱡면'을 적기 위해 만들어진 무려 58획짜리 초고획 한자입니다. 2020년 유니코드 13.0(Plane 3 확장 G)에 정식 등재되었습니다."
    },
    "E0041": {
      en: "TAG LATIN CAPITAL LETTER A",
      ko: "Plane 14 투명 태그 'A'",
      reading: "TAG-A (보이지 않음)",
      meaning: "영문 대문자 'A'에 대응하지만 화면에는 보이지 않는 Plane 14 태그 문자입니다. 지역 깃발 이모지 조합이나 숨은 데이터 마킹에 쓰입니다."
    }
  });

  // 상단 프리셋 & 랜덤 뽑기에 Plane 1~3 스타 문자 추가
  DATA.PRESETS.push(
    { label: "𝋠 마야 0", value: "U+1D2E0" },
    { label: "𝄞 높은음자리표", value: "U+1D11E" },
    { label: "𰻞 58획 뱡(P3)", value: "U+30EDE" },
    { label: "👻 P14 태그", value: "U+E0041" }
  );

  DATA.RANDOM_POOLS.ancient.push(
    [0x10380, 0x1039D], [0x10600, 0x10736], [0x10980, 0x1099F],
    [0x11005, 0x11037], [0x11580, 0x115AE], [0x1B170, 0x1B250],
    [0x1D2E0, 0x1D2F3], [0x1E900, 0x1E921]
  );
  DATA.RANDOM_POOLS.symbols.push(
    0x1D11E, 0x1D122, 0x1D2E0, 0x1D306, 0x1F004, 0x1F0A1, 0x1F804, 0x1FA00
  );
  DATA.RANDOM_POOLS.invisible.push(0xE0041, 0xE0100);
})();
