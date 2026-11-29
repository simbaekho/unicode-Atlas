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
      desc: "
