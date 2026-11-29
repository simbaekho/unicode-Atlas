// data.js — 유니코드 문자군 백과사전, 세계지도 좌표, Noto 폰트 및 공식 PDF 매핑
window.UNICODE_DATA = {
  BLOCKS: [
    // --- 제어 및 라틴/유럽 ---
    {
      start: 0x0000, end: 0x001F,
      name: "C0 Controls", koName: "C0 제어 문자", pdf: "U0000", font: "Noto Sans",
      status: "control", era: "1963년 ASCII 표준 ~ 현재", region: "전 세계 (컴퓨터 통신)",
      lat: null, lng: null, radius: null,
      desc: "초기 전신타자기와 컴퓨터 통신에서 줄바꿈, 벨 소리, 전송 확인/거부(ACK/NAK) 등을 지시하던 눈에 보이지 않는 제어 신호입니다."
    },
    {
      start: 0x0020, end: 0x007F,
      name: "Basic Latin", koName: "로마자 기본 (ASCII)", pdf: "U0000", font: "Noto Sans",
      status: "living", era: "기원전 7세기 ~ 현재", region: "유럽 발상 → 전 세계 공용",
      lat: 41.9028, lng: 12.4964, radius: 1400000,
      desc: "고대 로마 제국에서 발전해 오늘날 전 세계에서 가장 널리 쓰이는 알파벳과 기본 숫자·기호 묶음입니다."
    },
    {
      start: 0x0080, end: 0x00FF,
      name: "Latin-1 Supplement", koName: "로마자 보충 (Latin-1)", pdf: "U0080", font: "Noto Sans",
      status: "living", era: "근대 인쇄술 ~ 현재", region: "서유럽 및 아메리카",
      lat: 48.8566, lng: 2.3522, radius: 1300000,
      desc: "프랑스어·독일어·스페인어 등 서유럽 언어의 악센트 문자와 통화 기호, 소프트 하이픈(U+00AD) 등이 포함되어 있습니다."
    },
    {
      start: 0x0370, end: 0x03FF,
      name: "Greek and Coptic", koName: "그리스 문자 및 콥트 문자", pdf: "U0370", font: "Noto Sans",
      status: "living", era: "기원전 8세기 ~ 현재", region: "그리스·키프로스 (과학·수학 공용)",
      lat: 37.9838, lng: 23.7275, radius: 550000,
      desc: "페니키아 문자에 모음을 도입해 탄생한 문자입니다. 오늘날에도 천문학·물리학·수학 기호(α, β, Ω 등)의 근간으로 쓰입니다."
    },
    {
      start: 0x0400, end: 0x04FF,
      name: "Cyrillic", koName: "키릴 문자", pdf: "U0400", font: "Noto Sans",
      status: "living", era: "서기 9세기 ~ 현재", region: "동유럽 · 러시아 · 중앙아시아",
      lat: 55.7558, lng: 37.6173, radius: 2200000,
      desc: "제1차 불가리아 제국에서 그리스 문자를 바탕으로 창제되어 러시아어·우크라이나어·몽골어·카자흐어 등에 쓰입니다."
    },
    {
      start: 0x0530, end: 0x058F,
      name: "Armenian", koName: "아르메니아 문자", pdf: "U0530", font: "Noto Sans Armenian",
      status: "living", era: "서기 405년 ~ 현재", region: "아르메니아 · 캅카스",
      lat: 40.1792, lng: 44.4991, radius: 300000,
      desc: "성 메스로프 마슈토츠가 405년에 창제한 독자적 알파벳으로, 1,600년 넘게 큰 변형 없이 현용되고 있습니다."
    },
    {
      start: 0x10A0, end: 0x10FF,
      name: "Georgian", koName: "조지아 문자", pdf: "U10A0", font: "Noto Sans Georgian",
      status: "living", era: "서기 5세기 ~ 현재", region: "조지아 (캅카스)",
      lat: 41.7151, lng: 44.8271, radius: 320000,
      desc: "둥글고 우아한 곡선이 특징인 조지아의 고유 문자로, 유네스코 인류무형문화유산에도 등재되어 있습니다."
    },
    {
      start: 0x1680, end: 0x169F,
      name: "Ogham", koName: "오검 문자", pdf: "U1680", font: "Noto Sans Ogham",
      status: "extinct", era: "서기 4세기 ~ 9세기 (중세 초기)", region: "아일랜드 · 웨일스 · 스코틀랜드",
      lat: 53.1424, lng: -7.6921, radius: 420000,
      desc: "돌기둥 모서리나 나뭇가지에 선을 그어 새겼던 고대 아일랜드어 문자입니다. '켈트 나무 문자'라고도 불립니다."
    },
    {
      start: 0x16A0, end: 0x16FF,
      name: "Runic", koName: "룬 문자", pdf: "U16A0", font: "Noto Sans Runic",
      status: "extinct", era: "서기 2세기 ~ 15세기 (게르만·바이킹 시대)", region: "스칸디나비아 · 북유럽",
      lat: 59.3293, lng: 18.0686, radius: 950000,
      desc: "나무와 돌에 칼로 새기기 좋도록 직선 위주로 설계된 고대 게르만·바이킹 문자입니다. 주술과 비석 기록에 쓰였습니다."
    },
    {
      start: 0x2C00, end: 0x2C5F,
      name: "Glagolitic", koName: "글라골 문자", pdf: "U2C00", font: "Noto Sans Glagolitic",
      status: "extinct", era: "서기 863년 ~ 19세기 (슬라브 초기)", region: "발칸반도 · 크로아티아 · 모라비아",
      lat: 45.8150, lng: 15.9819, radius: 500000,
      desc: "키릴 문자보다 먼저 만들어진 가장 오래된 슬라브 문자입니다. 동그라미와 십자가를 조합한 독특한 기하학적 형태를 띱니다."
    },
    {
      start: 0x2C80, end: 0x2CFF,
      name: "Coptic", koName: "콥트 문자", pdf: "U2C80", font: "Noto Sans Coptic",
      status: "extinct", era: "서기 2세기 ~ 17세기 (현재 전례용)", region: "이집트",
      lat: 30.0444, lng: 31.2357, radius: 500000,
      desc: "고대 이집트어의 마지막 단계를 그리스 문자와 민중문자(데모틱)로 표기한 문자입니다. 콥트 정교회 예배에서 명맥을 잇습니다."
    },

    // --- 중동 및 아프리카 ---
    {
      start: 0x0590, end: 0x05FF,
      name: "Hebrew", koName: "히브리 문자", pdf: "U0590", font: "Noto Sans Hebrew",
      status: "living", era: "기원전 5세기 ~ 현재", region: "이스라엘 및 전 세계 유대인 공동체",
      lat: 31.7683, lng: 35.2137, radius: 320000,
      desc: "오른쪽에서 왼쪽으로 쓰는 자음 중심(아브자드) 문자입니다. 사멸했던 구어 히브리어가 19~20세기에 현대어로 부활했습니다."
    },
    {
      start: 0x0600, end: 0x06FF,
      name: "Arabic", koName: "아랍 문자", pdf: "U0600", font: "Noto Sans Arabic",
      status: "living", era: "서기 4세기 ~ 현재", region: "중동 · 북아프리카 · 서아시아",
      lat: 24.7136, lng: 46.6753, radius: 2200000,
      desc: "오른쪽에서 왼쪽으로 이어 쓰는 필기체 성격의 문자로, 아랍어뿐 아니라 페르시아어·우르두어 등에도 널리 사용됩니다."
    },
    {
      start: 0x0700, end: 0x074F,
      name: "Syriac", koName: "시리아 문자", pdf: "U0700", font: "Noto Sans Syriac",
      status: "living", era: "서기 1세기 ~ 현재", region: "메소포타미아 · 시리아 · 이라크 북부",
      lat: 36.3489, lng: 43.1577, radius: 480000,
      desc: "아람 문자에서 갈라져 나와 고대 실크로드를 따라 중앙아시아·몽골 문자의 기원이 된 역사적인 문자입니다."
    },
    {
      start: 0x0780, end: 0x07BF,
      name: "Thaana", koName: "타나 문자", pdf: "U0780", font: "Noto Sans Thaana",
      status: "living", era: "16세기 ~ 현재", region: "몰디브",
      lat: 4.1755, lng: 73.5093, radius: 350000,
      desc: "인도양의 섬나라 몰디브에서 디베히어를 적는 문자입니다. 아랍 숫자와 옛 몰디브 숫자 모양에서 자음을 따온 독특한 기원을 가집니다."
    },
    {
      start: 0x07C0, end: 0x07FF,
      name: "NKo", koName: "응코 문자", pdf: "U07C0", font: "Noto Sans NKo",
      status: "living", era: "1949년 ~ 현재", region: "서아프리카 (기니·말리·코트디부아르)",
      lat: 10.3833, lng: -9.3000, radius: 750000,
      desc: "1949년 술레마나 칸테가 서아프리카 만딩어군을 기록하기 위해 발명한 현대 창제 문자로, 오른쪽에서 왼쪽으로 씁니다."
    },
    {
      start: 0x1200, end: 0x137F,
      name: "Ethiopic", koName: "에티오피아 문자 (그으즈)", pdf: "U1200", font: "Noto Sans Ethiopic",
      status: "living", era: "서기 4세기 ~ 현재", region: "에티오피아 · 에리트레아",
      lat: 9.1450, lng: 40.4897, radius: 750000,
      desc: "아프리카 대륙에서 독자적으로 발전해 지금까지 활발히 쓰이는 아부기다 문자로, 암하라어와 티그리냐어를 표기합니다."
    },
    {
      start: 0x2D30, end: 0x2D7F,
      name: "Tifinagh", koName: "티피나그 문자", pdf: "U2D30", font: "Noto Sans Tifinagh",
      status: "living", era: "기원전 3세기 ~ 현재", region: "북아프리카 (모로코·사하라 지역)",
      lat: 31.7917, lng: -7.0926, radius: 950000,
      desc: "북아프리카 베르베르인(아마지그)이 사용하는 기하학적 문자로, 모로코의 공용 문자 중 하나입니다."
    },

    // --- 남아시아 및 동남아시아 ---
    {
      start: 0x0900, end: 0x097F,
      name: "Devanagari", koName: "데바나가리 문자", pdf: "U0900", font: "Noto Sans Devanagari",
      status: "living", era: "서기 7세기 ~ 현재", region: "인도 북부 · 네팔",
      lat: 27.7172, lng: 85.3240, radius: 1100000,
      desc: "글자 머리 위를 가로지르는 직선(시로레카)이 특징인 문자입니다. 힌디어, 네팔어, 산스크리트어를 표기하는 데 쓰입니다."
    },
    {
      start: 0x0980, end: 0x09FF,
      name: "Bengali", koName: "벵골 문자", pdf: "U0980", font: "Noto Sans Bengali",
      status: "living", era: "서기 11세기 ~ 현재", region: "방글라데시 · 인도 서벵골/아삼",
      lat: 23.6850, lng: 90.3563, radius: 550000,
      desc: "전 세계에서 다섯 손가락 안에 꼽히는 사용 인구를 가진 문자군으로, 방글라데시와 인도 동부에서 사용됩니다."
    },
    {
      start: 0x0B80, end: 0x0BFF,
      name: "Tamil", koName: "타밀 문자", pdf: "U0B80", font: "Noto Sans Tamil",
      status: "living", era: "기원전 3세기 ~ 현재", region: "인도 남부(타밀나두) · 스리랑카 · 싱가포르",
      lat: 11.1271, lng: 78.6569, radius: 550000,
      desc: "드라비다어족의 대표 문자 중 하나로, 야자나무 잎에 철필로 긁어 쓰던 전통 때문에 둥근 고리 형태가 발달했습니다."
    },
    {
      start: 0x0C00, end: 0x0C7F,
      name: "Telugu", koName: "텔루구 문자", pdf: "U0C00", font: "Noto Sans Telugu",
      status: "living", era: "서기 6세기 ~ 현재", region: "인도 남동부 (안드라프라데시 · 텔랑가나)",
      lat: 15.9129, lng: 79.7400, radius: 550000,
      desc: "둥글고 귀여운 곡선 때문에 '동양의 이탈리아어'라 불리는 텔루구어 문자입니다. U+0C04 같은 결합 부호는 유니코드 11.0에 추가되었습니다."
    },
    {
      start: 0x0C80, end: 0x0CFF,
      name: "Kannada", koName: "칸나다 문자", pdf: "U0C80", font: "Noto Sans Kannada",
      status: "living", era: "서기 5세기 ~ 현재", region: "인도 남서부 (카르나타카)",
      lat: 15.3173, lng: 75.7139, radius: 480000,
      desc: "텔루구 문자와 쌍둥이처럼 닮은 브라흐미 계열 남인도 문자로, 인도 IT 중심지 벵갈루루 지역의 공용 문자입니다."
    },
    {
      start: 0x0D00, end: 0x0D7F,
      name: "Malayalam", koName: "말라얄람 문자", pdf: "U0D00", font: "Noto Sans Malayalam",
      status: "living", era: "서기 9세기 ~ 현재", region: "인도 남서부 (케랄라)",
      lat: 10.8505, lng: 76.2711, radius: 380000,
      desc: "동글동글한 원형 루프가 인상적인 남인도 케랄라 주의 문자입니다."
    },
    {
      start: 0x0D80, end: 0x0DFF,
      name: "Sinhala", koName: "싱할라 문자", pdf: "U0D80", font: "Noto Sans Sinhala",
      status: "living", era: "서기 8세기 ~ 현재", region: "스리랑카",
      lat: 7.8731, lng: 80.7718, radius: 300000,
      desc: "스리랑카의 다수 민족인 싱할라인의 문자로, 둥글고 부드러운 곡선이 돋보입니다."
    },
    {
      start: 0x0E00, end: 0x0E7F,
      name: "Thai", koName: "태국 문자", pdf: "U0E00", font: "Noto Sans Thai",
      status: "living", era: "1283년 ~ 현재", region: "태국",
      lat: 15.8700, lng: 100.9925, radius: 650000,
      desc: "수코타이 왕국의 람캄행 대왕이 1283년에 제정한 문자로, 띄어쓰기 없이 이어 쓰며 위아래에 모음과 성조 부호를 붙입니다."
    },
    {
      start: 0x0E80, end: 0x0EFF,
      name: "Lao", koName: "라오 문자", pdf: "U0E80", font: "Noto Sans Lao",
      status: "living", era: "14세기 ~ 현재", region: "라오스",
      lat: 19.8563, lng: 102.4955, radius: 480000,
      desc: "태국 문자와 같은 뿌리를 공유하지만, 글자 획이 더 부드럽고 둥글며 현대 라오어 발음에 맞게 정돈되어 있습니다."
    },
    {
      start: 0x0F00, end: 0x0FFF,
      name: "Tibetan", koName: "티베트 문자", pdf: "U0F00", font: "Noto Serif Tibetan",
      status: "living", era: "서기 7세기 ~ 현재", region: "티베트 · 부탄 · 히말라야 고원",
      lat: 29.6500, lng: 91.1000, radius: 950000,
      desc: "토번 왕국의 톤미 삼보타가 인도 문자를 참고해 만든 문자로, 자음을 세로로 겹쳐 쌓는 독특한 표기법을 가집니다."
    },
    {
      start: 0x1000, end: 0x109F,
      name: "Myanmar", koName: "미얀마 문자 (버마 문자)", pdf: "U1000", font: "Noto Sans Myanmar",
      status: "living", era: "서기 11세기 ~ 현재", region: "미얀마",
      lat: 21.9162, lng: 95.9560, radius: 650000,
      desc: "야자잎이 찢어지지 않게 직선 대신 원형으로 깎아 쓰면서 탄생한, 동글동글한 비눗방울 같은 외형이 매력적인 문자입니다."
    },
    {
      start: 0x1B80, end: 0x1BBF,
      name: "Sundanese", koName: "순다 문자", pdf: "U1B80", font: "Noto Sans Sundanese",
      status: "living", era: "14세기 ~ 현재", region: "인도네시아 서자바 (반둥 일대)",
      lat: -6.9175, lng: 107.6191, radius: 380000,
      desc: "인도네시아 자바섬 서부의 순다어를 적는 전통 문자로, 고대 팔라바 문자와 카위 문자에서 발전했습니다."
    },
    {
      start: 0x1CC0, end: 0x1CCF,
      name: "Sundanese Supplement", koName: "순다 문자 보충", pdf: "U1CC0", font: "Noto Sans Sundanese",
      status: "extinct", era: "14세기 ~ 18세기 (고문헌 장식 부호)", region: "인도네시아 서자바",
      lat: -6.9175, lng: 107.6191, radius: 380000,
      desc: "고대 순다어 야자잎 필사본(론타르)에서 문단의 시작·끝을 장식하거나 운율을 구분할 때 쓰던 특수 문장부호(빈두) 8자 묶음입니다."
    },

    // --- 동아시아 및 중앙아시아 ---
    {
      start: 0x1100, end: 0x11FF,
      name: "Hangul Jamo", koName: "한글 자모 (옛한글 포함)", pdf: "U1100", font: "Noto Sans KR",
      status: "living", era: "1443년 ~ 현재", region: "대한민국 · 한반도",
      lat: 36.5, lng: 127.8, radius: 420000,
      desc: "세종대왕이 1443년 창제한 한글의 초성·중성·종성 자모입니다. 아래아(ㆍ), 반치음(ㅿ) 등 중세 국어 옛한글 자모까지 포함합니다."
    },
    {
      start: 0x3130, end: 0x318F,
      name: "Hangul Compatibility Jamo", koName: "한글 호환 자모", pdf: "U3130", font: "Noto Sans KR",
      status: "living", era: "1443년 ~ 현재", region: "대한민국 · 한반도",
      lat: 36.5, lng: 127.8, radius: 420000,
      desc: "초성과 종성 구분 없이 단독으로 쓰는 한글 자모(ㄱ, ㄴ, ㅏ 등)와 유명한 투명 공백 문자인 한글 채움 문자(U+3164)가 들어 있습니다."
    },
    {
      start: 0xAC00, end: 0xD7AF,
      name: "Hangul Syllables", koName: "한글 음절 (완성형 11,172자)", pdf: "UAC00", font: "Noto Sans KR",
      status: "living", era: "1443년 ~ 현재", region: "대한민국 · 한반도",
      lat: 36.5, lng: 127.8, radius: 420000,
      desc: "현대 한글의 초성 19개 × 중성 21개 × 종성 28개 조합으로 이루어진 11,172개의 모든 음절('가'~'힣')입니다. 발음 기관의 모양을 본뜬 과학적 문자입니다."
    },
    {
      start: 0x3040, end: 0x309F,
      name: "Hiragana", koName: "히라가나", pdf: "U3040", font: "Noto Sans JP",
      status: "living", era: "서기 9세기 ~ 현재", region: "일본",
      lat: 36.2048, lng: 138.2529, radius: 650000,
      desc: "헤이안 시대 한자의 초서체를 간략화하여 만든 일본의 음절 문자로, 부드러운 곡선이 특징입니다."
    },
    {
      start: 0x30A0, end: 0x30FF,
      name: "Katakana", koName: "가타카나", pdf: "U30A0", font: "Noto Sans JP",
      status: "living", era: "서기 9세기 ~ 현재", region: "일본",
      lat: 36.2048, lng: 138.2529, radius: 650000,
      desc: "한자의 일부분을 따서 만든 직선형 일본 음절 문자로, 현대에는 주로 외래어·의성어·강조 표기에 쓰입니다."
    },
    {
      start: 0x4E00, end: 0x9FFF,
      name: "CJK Unified Ideographs", koName: "한중일 통합 한자", pdf: "U4E00", font: "Noto Sans KR",
      status: "living", era: "기원전 13세기(갑골문) ~ 현재", region: "중국 · 한국 · 일본 · 대만 · 베트남(역사적)",
      lat: 34.5, lng: 113.5, radius: 1800000,
      desc: "은나라 갑골문에서 출발해 3천 년 넘게 이어져 온 대표적인 표의(표어) 문자입니다. 기본 블록에만 20,992자가 수록되어 있습니다."
    },
    {
      start: 0x1800, end: 0x18AF,
      name: "Mongolian", koName: "전통 몽골 문자", pdf: "U1800", font: "Noto Sans Mongolian",
      status: "living", era: "1204년 ~ 현재", region: "몽골 · 중국 내몽골 자치구",
      lat: 46.8625, lng: 103.8467, radius: 1000000,
      desc: "칭기즈 칸 시대에 위구르 문자를 받아들여 만든 문자로, 세계에서 드물게 위에서 아래로 내려쓰며 왼쪽에서 오른쪽으로 줄을 바꿉니다."
    },
    {
      start: 0x17000, end: 0x187FF,
      name: "Tangut", koName: "서하 문자 (탕구트 문자)", pdf: "U17000", font: "Noto Serif Tangut",
      status: "extinct", era: "1036년 ~ 16세기 (서하 왕조)", region: "중국 북서부 (닝샤 · 간쑤 일대)",
      lat: 38.4872, lng: 106.2309, radius: 600000,
      desc: "서하 제국 황제 이원호의 명으로 창제된 초고난도 표의문자입니다. 한자와 비슷해 보이지만 완전히 독자적인 6,000여 자의 복잡한 획으로 이루어져 있습니다."
    },

    // --- 아메리카 원주민 ---
    {
      start: 0x13A0, end: 0x13FF,
      name: "Cherokee", koName: "체로키 문자", pdf: "U13A0", font: "Noto Sans Cherokee",
      status: "living", era: "1821년 ~ 현재", region: "미국 오클라호마 · 노스캐롤라이나",
      lat: 35.9154, lng: -94.9700, radius: 650000,
      desc: "체로키족의 세쿼야가 영어를 읽지 못한 상태에서 로마자 외형만 빌려 독자적으로 창제한 85자 음절 문자입니다."
    },
    {
      start: 0x1400, end: 0x167F,
      name: "Unified Canadian Aboriginal Syllabics", koName: "캐나다 원주민 음절 문자", pdf: "U1400", font: "Noto Sans Canadian Aboriginal",
      status: "living", era: "1840년 ~ 현재", region: "캐나다 북부 (이누이트·크리족)",
      lat: 64.2823, lng: -95.0000, radius: 1500000,
      desc: "삼각형·반원 같은 기하학적 도형을 회전시켜 모음 소리를 구분하는 천재적인 구조의 문자로, 이누이트어(이눅티투트어) 등에 쓰입니다."
    },

    // --- 고대 문명 · 사멸 상형/쐐기 문자 (SMP) ---
    {
      start: 0x10000, end: 0x1007F,
      name: "Linear B Syllabary", koName: "선문자 B 음절 문자", pdf: "U10000", font: "Noto Sans Linear B",
      status: "extinct", era: "기원전 1450년 ~ 1200년 (미케네 문명)", region: "그리스 본토 · 크레타섬",
      lat: 35.2401, lng: 24.8093, radius: 420000,
      desc: "청동기 시대 미케네 그리스어를 점토판에 기록했던 문자입니다. 1952년 건축가 마이클 벤트리스가 해독에 성공하며 전설이 되었습니다."
    },
    {
      start: 0x10080, end: 0x100FF,
      name: "Linear B Ideograms", koName: "선문자 B 표의문자", pdf: "U10080", font: "Noto Sans Linear B",
      status: "extinct", era: "기원전 1450년 ~ 1200년 (미케네 문명)", region: "그리스 크노소스 · 필로스 · 미케네",
      lat: 37.7308, lng: 22.7561, radius: 420000,
      desc: "미케네 궁전의 창고 장부에 사람, 말, 전차, 올리브유, 포도주, 청동 삼발이 등의 품목과 수량을 적던 상형 표의문자입니다."
    },
    {
      start: 0x10330, end: 0x1034F,
      name: "Gothic", koName: "고트 문자", pdf: "U10330", font: "Noto Sans Gothic",
      status: "extinct", era: "서기 4세기 ~ 6세기 (민족 대이동 시대)", region: "동유럽 흑해 연안 · 이탈리아 · 이베리아",
      lat: 44.4268, lng: 26.1025, radius: 850000,
      desc: "주교 울필라스가 성경을 고트어로 번역하기 위해 그리스 문자와 룬 문자를 결합해 만든 고대 동게르만 문자입니다."
    },
    {
      start: 0x103A0, end: 0x103DF,
      name: "Old Persian", koName: "고대 페르시아 쐐기문자", pdf: "U103A0", font: "Noto Sans Old Persian",
      status: "extinct", era: "기원전 525년 ~ 330년 (아케메네스 제국)", region: "이란 (페르세폴리스 · 베히스툰)",
      lat: 29.9352, lng: 52.8916, radius: 800000,
      desc: "다리우스 대왕의 베히스툰 비문에 새겨진 단순화된 쐐기문자로, 바빌로니아 쐐기문자 해독의 결정적 열쇠(로제타석 역할)가 되었습니다."
    },
    {
      start: 0x10900, end: 0x1091F,
      name: "Phoenician", koName: "페니키아 문자", pdf: "U10900", font: "Noto Sans Phoenician",
      status: "extinct", era: "기원전 1050년 ~ 기원전 150년", region: "레바논 · 지중해 연안(카르타고 포함)",
      lat: 33.8547, lng: 35.8623, radius: 600000,
      desc: "해상 무역 민족 페니키아인이 쓰던 22개 자음 문자로, 그리스·라틴·히브리·아랍·인도 문자까지 인류 대부분 표음문자의 조상입니다."
    },
    {
      start: 0x10C00, end: 0x10C4F,
      name: "Old Turkic", koName: "고대 튀르크 문자 (돌궐 문자)", pdf: "U10C00", font: "Noto Sans Old Turkic",
      status: "extinct", era: "서기 8세기 ~ 10세기 (돌궐 · 위구르 제국)", region: "몽골 오르혼 계곡 · 중앙아시아",
      lat: 47.5583, lng: 102.8389, radius: 950000,
      desc: "유럽 룬 문자와 닮아 '오르혼 룬'이라 불리는 유목민의 문자입니다. 퀼테긴 비석 등 중앙아시아 초원의 역사를 생생히 전합니다."
    },
    {
      start: 0x12000, end: 0x123FF,
      name: "Cuneiform", koName: "수메르·아카드 쐐기문자", pdf: "U12000", font: "Noto Sans Cuneiform",
      status: "extinct", era: "기원전 3200년 ~ 서기 75년 (메소포타미아)", region: "이라크 티그리스·유프라테스강 유역",
      lat: 31.3222, lng: 45.6361, radius: 750000,
      desc: "인류 최초의 문자 체계 중 하나입니다. 젖은 점토판에 갈대 펜 끝을 꾹꾹 눌러 쐐기(못) 모양으로 새겨 길가메시 서사시와 함무라비 법전을 남겼습니다."
    },
    {
      start: 0x13000, end: 0x1342F,
      name: "Egyptian Hieroglyphs", koName: "이집트 상형문자 (신성문자)", pdf: "U13000", font: "Noto Sans Egyptian Hieroglyphs",
      status: "extinct", era: "기원전 3200년 ~ 서기 394년 (고대 이집트)", region: "이집트 나일강 유역 (테베 · 멤피스)",
      lat: 25.6872, lng: 32.6396, radius: 680000,
      desc: "신전 벽화, 오벨리스크, '사자의 서' 파피루스에 기록된 신성한 그림 문자입니다. 가디너 분류법 기준 1,071자가 수록되어 있으며 표음·표의·한정사가 어우러집니다."
    },
    {
      start: 0x14400, end: 0x1467F,
      name: "Anatolian Hieroglyphs", koName: "아나톨리아 상형문자 (루위 상형문자)", pdf: "U14400", font: "Noto Sans Anatolian Hieroglyphs",
      status: "extinct", era: "기원전 1400년 ~ 기원전 700년 (히타이트 제국)", region: "튀르키예 아나톨리아 · 시리아 북부",
      lat: 39.9208, lng: 34.6150, radius: 550000,
      desc: "철기 제국 히타이트의 왕실 인장과 거대 석비에 새겨진 그림 문자입니다. 이집트 상형문자와는 별개로 독자 발전했습니다."
    },

    // --- 투명 문자 · 천문/기상/연금술 · 특수 기호 ---
    {
      start: 0x2000, end: 0x206F,
      name: "General Punctuation", koName: "일반 구두점 & 투명 서식 문자", pdf: "U2000", font: "Noto Sans",
      status: "control", era: "현대 디지털 출판 ~ 현재", region: "전 세계 (유니코드 표준)",
      lat: null, lng: null, radius: null,
      desc: "각종 공백, 말줄임표와 함께 폭 없는 공백(ZWSP, U+200B), 방향 제어 문자 등 화면에 안 보이는 서식 문자들이 모여 있습니다."
    },
    {
      start: 0x2190, end: 0x21FF,
      name: "Arrows", koName: "기본 화살표", pdf: "U2190", font: "Noto Sans Symbols",
      status: "symbol", era: "현대 수학 · 공학", region: "전 세계 공용",
      lat: null, lng: null, radius: null,
      desc: "방향, 매핑, 논리 함축, 화학 반응 등을 나타내는 기본 화살표 기호 모음입니다."
    },
    {
      start: 0x2200, end: 0x22FF,
      name: "Mathematical Operators", koName: "수학 연산자", pdf: "U2200", font: "Noto Sans Math",
      status: "symbol", era: "근대 수학 ~ 현재", region: "전 세계 (학술 공용)",
      lat: null, lng: null, radius: null,
      desc: "적분(∫), 편미분(∂), 나블라(∇), 무한대(∞), 집합 및 논리 기호 등 수학·물리학·논리학의 핵심 연산자입니다."
    },
    {
      start: 0x2600, end: 0x26FF,
      name: "Miscellaneous Symbols", koName: "기타 기호 (천문 · 기상 · 체스)", pdf: "U2600", font: "Noto Sans Symbols",
      status: "symbol", era: "고대 천문학 ~ 현대 기상·출판", region: "전 세계 공용",
      lat: null, lng: null, radius: null,
      desc: "태양·달·행성 기호(☉, ☿, ♃, ♄), 혜성(☄), 날씨·기상 기호(☁, ☂, ☃, ⚡), 별자리, 체스 말 등 다채로운 전통 상징 기호입니다."
    },
    {
      start: 0x2B00, end: 0x2BFF,
      name: "Miscellaneous Symbols and Arrows", koName: "기타 기호 및 화살표 확장", pdf: "U2B00", font: "Noto Sans Symbols 2",
      status: "symbol", era: "유니코드 4.0 ~ 14.0", region: "전 세계 공용",
      lat: null, lng: null, radius: null,
      desc: "일반 폰트에서 자주 네모 박스(□)로 깨지는 확장 화살표(U+2B93 등), 천문 소행성·왜행성 기호, 별 모양 기호들이 모여 있습니다."
    },
    {
      start: 0x1F300, end: 0x1F5FF,
      name: "Miscellaneous Symbols and Pictographs", koName: "이모지 · 그림 문자 (자연/기상/우주)", pdf: "U1F300", font: "Noto Sans Symbols 2",
      status: "symbol", era: "2010년(유니코드 6.0) ~ 현재", region: "전 세계 디지털 소통",
      lat: null, lng: null, radius: null,
      desc: "은하, 달 위상, 태풍, 안개, 날씨, 동식물 등 현대의 디지털 상형문자라 불리는 대표 이모지 블록입니다."
    },
    {
      start: 0x1F700, end: 0x1F77F,
      name: "Alchemical Symbols", koName: "연금술 및 천문 확장 기호", pdf: "U1F700", font: "Noto Sans Symbols 2",
      status: "symbol", era: "중세 ~ 18세기 연금술 · 현대 천문학", region: "유럽 · 중동 연금술 전통",
      lat: 50.0755, lng: 14.4378, radius: 1100000,
      desc: "4원소(불·물·공기·흙), 금·은·수은 같은 물질 기호와 증류 기구, 그리고 명왕성·에리스·세드나 등 최신 천체 기호가 수록되어 있습니다."
    }
  ],

  // 공식 PDF 차트 연결용 추가 블록 범위 (지도 핀이 없는 블록도 PDF 링크를 정확히 생성)
  EXTRA_PDF_BLOCKS: [
    [0x0100, 0x017F, "Latin Extended-A", "U0100"],
    [0x0180, 0x024F, "Latin Extended-B", "U0180"],
    [0x0250, 0x02AF, "IPA Extensions", "U0250"],
    [0x0300, 0x036F, "Combining Diacritical Marks", "U0300"],
    [0x0A00, 0x0A7F, "Gurmukhi", "U0A00"],
    [0x0A80, 0x0AFF, "Gujarati", "U0A80"],
    [0x0B00, 0x0B7F, "Oriya", "U0B00"],
    [0x1780, 0x17FF, "Khmer", "U1780"],
    [0x1E00, 0x1EFF, "Latin Extended Additional", "U1E00"],
    [0x2100, 0x214F, "Letterlike Symbols", "U2100"],
    [0x2300, 0x23FF, "Miscellaneous Technical", "U2300"],
    [0x2500, 0x257F, "Box Drawing", "U2500"],
    [0x25A0, 0x25FF, "Geometric Shapes", "U25A0"],
    [0x2700, 0x27BF, "Dingbats", "U2700"],
    [0x2800, 0x28FF, "Braille Patterns", "U2800"],
    [0x3000, 0x303F, "CJK Symbols and Punctuation", "U3000"],
    [0x3100, 0x312F, "Bopomofo", "U3100"],
    [0x3200, 0x32FF, "Enclosed CJK Letters and Months", "U3200"],
    [0xA000, 0xA48F, "Yi Syllables", "UA000"],
    [0xFE00, 0xFE0F, "Variation Selectors", "UFE00"],
    [0xFF00, 0xFFEF, "Halfwidth and Fullwidth Forms", "UFF00"],
    [0x10400, 0x1044F, "Deseret", "U10400"],
    [0x10450, 0x1047F, "Shavian", "U10450"],
    [0x1F000, 0x1F02F, "Mahjong Tiles", "U1F000"],
    [0x1F600, 0x1F64F, "Emoticons", "U1F600"],
    [0x1F680, 0x1F6FF, "Transport and Map Symbols", "U1F680"],
    [0x1F900, 0x1F9FF, "Supplemental Symbols and Pictographs", "U1F900"]
  ],

  // 상단 빠른 테스트 프리셋
  PRESETS: [
    { label: "𓋹 앙크", value: "U+132F9" },
    { label: "𓇼 별(상형)", value: "U+131FC" },
    { label: "𒀭 신/하늘(쐐기)", value: "U+1202D" },
    { label: "U+2B93 화살표", value: "U+2B93" },
    { label: "U+0C04 텔루구", value: "U+0C04" },
    { label: "U+1CC4 순다", value: "U+1CC4" },
    { label: "👻 소프트하이픈", value: "U+00AD" },
    { label: "🔍 숨은문자 테스트", value: "\u00AD 제미니야" }
  ],

  // 랜덤 유니코드 뽑기 풀
  RANDOM_POOLS: {
    hieroglyphs: [
      0x132F9, 0x13351, 0x132F4, 0x131FC, 0x131F3, 0x131EF, 0x13080, 0x13153,
      0x131A3, 0x132B5, 0x13216, 0x13250, 0x130E8, 0x13000, 0x131CB, 0x133CC,
      0x1202D, 0x12000, 0x12197, 0x10080, 0x10081, 0x10082, 0x10083, 0x14400, 0x1442B
    ],
    ancient: [
      [0x13000, 0x133FF], [0x12000, 0x12250], [0x10080, 0x100FA],
      [0x16A0, 0x16EA], [0x1681, 0x169A], [0x10900, 0x10915],
      [0x103A0, 0x103C3], [0x10C00, 0x10C48], [0x17000, 0x17300]
    ],
    astro: [
      0x2600, 0x2601, 0x2602, 0x2603, 0x2604, 0x2605, 0x2607, 0x2609,
      0x260A, 0x260B, 0x260C, 0x260D, 0x263D, 0x263E, 0x263F, 0x2640,
      0x2641, 0x2642, 0x2643, 0x2644, 0x2645, 0x2646, 0x2647, 0x26A1,
      0x1F701, 0x1F702, 0x1F703, 0x1F704, 0x1F70A, 0x1F71A, 0x1F774, 0x1F775, 0x1F776
    ],
    world: [
      0x0C04, 0x1CC4, 0xAC00, 0xD55C, 0x0950, 0x0F00, 0x1000, 0x1200,
      0x13A0, 0x1403, 0x1820, 0x1B83, 0x2D30, 0x05D0, 0x0633, 0x0E01
    ],
    invisible: [
      0x0000, 0x0007, 0x0015, 0x00AD, 0x200B, 0x200C, 0x200D, 0x200E,
      0x200F, 0x202E, 0x2060, 0x3164, 0xFEFF
    ],
    symbols: [
      0x2B93, 0x2B50, 0x2B95, 0x2BC8, 0x2625, 0x269B, 0x221E, 0x2207, 0x222B, 0x21AF
    ]
  }
};
