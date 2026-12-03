// smp-roadmap.js — 유니코드 Plane 1(SMP) 공식 로드맵 데이터 & 평면표·탐험탭 연동 모듈
(() => {
  const OFFICIAL_SMP_URL = "https://www.unicode.org/roadmaps/smp/";

  // Plane 1 (U+10000 ~ U+1FFFF) 16개 4K 구역별 로드맵 데이터
  // status: "allocated" (거의 할당 완료) | "partial" (할당 + 주요 예약 공존) | "reserved" (구역 전체가 대형 로드맵 예약)
  const SMP_ZONES = [
    {
      id: "10XXX", start: 0x10000, end: 0x10FFF, status: "allocated",
      title: "고대 지중해 · 근동 · 중앙아시아 알파벳",
      allocatedSummary: "선문자 A/B, 고대 이탈리아, 고트, 우가리트, 고대 페르시아, 아람, 페니키아, 메로에, 카로슈티, 아베스타, 고대 튀르크/헝가리 등",
      reservations: [
        { range: "107C0~107FF", start: 0x107C0, end: 0x107FF, koName: "추가 에게해·고대 유럽 문자 후보", enName: "Aegean / Ancient European (Tentative)", stage: "예약", desc: "선문자 A/B와 키프로스 문자 계열의 추가 고대 지중해 비문 문자를 위해 비워둔 구역입니다." }
      ]
    },
    {
      id: "11XXX", start: 0x11000, end: 0x11FFF, status: "partial",
      title: "브라흐미 · 남아시아 · 동남아 고대/소수 문자",
      allocatedSummary: "브라흐미, 차크마, 그란타, 실담(범자), 샤라다, 아홈, 카위, 자나바자르, 소욤보 등",
      reservations: [
        { range: "11500~1157F", start: 0x11500, end: 0x1157F, koName: "란자나 문자 (Lantsa)", enName: "Ranjana (Lantsa)", stage: "제안 진행", desc: "네팔과 티베트 불교 사찰 현판·경전에 쓰이는 화려한 장식 서체로, 브라흐미 계열의 대표 대기 문자입니다." },
        { range: "11D60~11EFF", start: 0x11D60, end: 0x11EFF, koName: "피유 · 팔라바 · 카담바 등 고대 인도계", enName: "Pyu, Pallava, Kadamba & Indic", stage: "예약", desc: "고대 미얀마의 피유 문자와 동남아 문자의 뿌리가 된 남인도 팔라바 비문 문자 등이 대기 중입니다." }
      ]
    },
    {
      id: "12XXX", start: 0x12000, end: 0x12FFF, status: "partial",
      title: "쐐기문자 · 원시 쐐기문자 · 원시 엘람 문자",
      allocatedSummary: "수메르·아카드 쐐기문자(12000~1254F), 키프로스-미노아 문자(12F90~12FFF)",
      reservations: [
        { range: "12550~12DFF", start: 0x12550, end: 0x12DFF, koName: "원시 쐐기문자 (Proto-Cuneiform)", enName: "Proto-Cuneiform", stage: "연구·제안", desc: "기원전 3300년경 우루크 유적 점토판에 새겨진 인류 최古급 그림 회계 문자로, 약 2,000여 종의 기호 정리가 진행 중입니다." },
        { range: "12E00~12F8F", start: 0x12E00, end: 0x12F8F, koName: "원시 엘람 문자 (미해독)", enName: "Proto-Elamite", stage: "예약", desc: "고대 이란 수사 지역에서 발견된 미해독 문자로, 수메르와 동시대에 존재했으나 해독이 완료되지 않아 예약 구역으로 남아 있습니다." }
      ]
    },
    {
      id: "13XXX", start: 0x13000, end: 0x13FFF, status: "allocated",
      title: "이집트 상형문자 (기본 · 서식 · 확장-A)",
      allocatedSummary: "이집트 상형문자 1,071자(13000~1342F), 조합 제어 문자(13430~1345F), 확장-A(13460~143FF)",
      reservations: []
    },
    {
      id: "14XXX", start: 0x14000, end: 0x14FFF, status: "partial",
      title: "이집트 확장-A · 아나톨리아 · 인더스 문자 예약",
      allocatedSummary: "이집트 상형문자 확장-A 후반(14000~143FF), 아나톨리아 상형문자(14400~1467F)",
      reservations: [
        { range: "14680~148FF", start: 0x14680, end: 0x148FF, koName: "이집트 신관문자 · 민중문자 후보", enName: "Egyptian Hieratic / Demotic", stage: "예약", desc: "파피루스에 붓으로 빠르게 흘려 쓰던 고대 이집트 필기체(히에라틱·데모틱)를 위한 예비 공간입니다." },
        { range: "14900~14BFF", start: 0x14900, end: 0x14BFF, koName: "인더스 문명 문자 (미해독)", enName: "Indus Script", stage: "연구 중", desc: "하라파·모헨조다로 인장에 새겨진 4,000년 전 미해독 문자입니다. 기호 목록 합의가 끝나면 등재될 핵심 후보입니다." }
      ]
    },
    {
      id: "15XXX", start: 0x15000, end: 0x15FFF, status: "reserved",
      title: "🌟 초대형 상형문자 예약 구역 (이집트-B · 마야 · 아즈텍)",
      allocatedSummary: "현재 할당된 문자 없음 (통째로 미래 대형 상형문자용으로 비워둔 로드맵 핵심 구역)",
      reservations: [
        { range: "15000~151FF", start: 0x15000, end: 0x151FF, koName: "이집트 상형문자 확장-B", enName: "Egyptian Hieroglyphs Extended-B", stage: "예약", desc: "프톨레마이오스 왕조 시대까지 쓰인 초희귀 이집트 상형문자 추가분을 위해 확보해 둔 구역입니다." },
        { range: "15500~159FF", start: 0x15500, end: 0x159FF, koName: "마야 상형문자 (Mayan Hieroglyphs)", enName: "Mayan Hieroglyphs", stage: "학술 연구 중", desc: "글자 블록 하나 안에 여러 상형문자가 2차원으로 겹쳐 조립되는 복잡한 구조와 1,000자 이상의 방대한 목록 때문에 신중한 표준화 작업이 진행 중입니다. (마야 숫자만 U+1D2E0에 먼저 등재됨)" },
        { range: "15C00~15FFF", start: 0x15C00, end: 0x15FFF, koName: "아즈텍 그림문자 (Aztec Pictograms)", enName: "Aztec Pictograms", stage: "예약", desc: "중남미 나와틀어 코덱스(고문서)에 그려진 아즈텍 표의·그림문자를 위해 예약된 구역입니다." }
      ]
    },
    {
      id: "16XXX", start: 0x16000, end: 0x16FFF, status: "partial",
      title: "아프리카 · 동남아 창제 문자 & 롱고롱고 예약",
      allocatedSummary: "바뭄 고대 상형문자 보충(16800~16A3F), 므로, 바사 바, 파하우 몽, 먀오, 표의 기호 등",
      reservations: [
        { range: "16200~163FF", start: 0x16200, end: 0x163FF, koName: "블리스 심볼 (Blissymbols)", enName: "Blissymbols", stage: "제안 진행", desc: "언어 장벽을 넘어 소통하기 위해 만들어진 기하학적 국제 표의문자 체계입니다." },
        { range: "16400~165FF", start: 0x16400, end: 0x165FF, koName: "롱고롱고 문자 (이스터섬 미해독)", enName: "Rongorongo", stage: "예약", desc: "남태평양 이스터섬(라파누이)의 나무판에 좌우교대서법(부스트로페돈)으로 새겨진 신비의 미해독 문자입니다." },
        { range: "16600~167FF", start: 0x16600, end: 0x167FF, koName: "미크마크 상형문자 등 아메리카 원주민 문자", enName: "Mi'kmaq & Indigenous Scripts", stage: "예약", desc: "캐나다 동부 미크마크 부족의 상형문자 등 아메리카 지역 역사 문자를 위한 예비 구역입니다." }
      ]
    },
    {
      id: "17XXX", start: 0x17000, end: 0x17FFF, status: "allocated",
      title: "서하 문자 (Tangut · 전반부)",
      allocatedSummary: "서하(탕구트) 표의문자 6,000여 자 중 전반부 (17000~17FFF)",
      reservations: []
    },
    {
      id: "18XXX", start: 0x18000, end: 0x18FFF, status: "partial",
      title: "서하 문자 후반 · 거란 소자 & 여진 문자 예약",
      allocatedSummary: "서하 문자 후반(18000~187FF), 서하 부수(18800~18AFF), 거란 소자(18B00~18CFF), 서하 보충(18D00~18D7F)",
      reservations: [
        { range: "18E00~18FFF", start: 0x18E00, end: 0x18FFF, koName: "여진 문자 (Jurchen · 전반부)", enName: "Jurchen", stage: "제안 진행", desc: "금나라를 세운 여진족이 한자와 거란 문자를 참고해 만든 독자적 표의문자로, 19000번대 초반까지 이어져 예약되어 있습니다." }
      ]
    },
    {
      id: "19XXX", start: 0x19000, end: 0x19FFF, status: "reserved",
      title: "🌟 동아시아 역사·소수 표의문자 예약 (거란 대자 · 수이 · 여진)",
      allocatedSummary: "현재 할당된 문자 없음 (동아시아 거대 표의문자군을 위해 통째로 예약된 구역)",
      reservations: [
        { range: "19000~191FF", start: 0x19000, end: 0x191FF, koName: "여진 문자 후반 · 부수", enName: "Jurchen (Continued) & Radicals", stage: "제안 진행", desc: "18E00번대에서 이어지는 금나라 여진 문자의 나머지 글자와 부수 영역입니다." },
        { range: "19200~19BFF", start: 0x19200, end: 0x19BFF, koName: "거란 대자 (Khitan Large Script)", enName: "Khitan Large Script", stage: "연구 중", desc: "요나라 태조 야율아보기가 920년에 창제한 거란 대자입니다. 이미 등재된 거란 소자보다 글자 수가 훨씬 많아 연구가 계속되고 있습니다." },
        { range: "19C00~19FFF", start: 0x19C00, end: 0x19FFF, koName: "수이 문자 (Shuishu · 水書)", enName: "Shuishu", stage: "제안 진행", desc: "중국 구이저우성 수이족의 점술과 역법 서적에 쓰이는 상형문자로, 갑골문을 닮은 독특한 형태가 특징입니다." }
      ]
    },
    {
      id: "1AXXX", start: 0x1A000, end: 0x1AFFF, status: "partial",
      title: "나시 동바 · 거바 문자 예약 & 확장 가나",
      allocatedSummary: "가나 확장-B (1AFF0~1AFFF)만 할당, 앞쪽 대부분은 상형문자 예약 구역",
      reservations: [
        { range: "1A000~1A7FF", start: 0x1A000, end: 0x1A7FF, koName: "나시 동바 문자 (Naxi Dongba · 東巴文)", enName: "Naxi Dongba", stage: "제안 진행", desc: "중국 윈난성 리장의 나시족이 오늘날까지 쓰는 세계 유일의 '살아있는 상형문자'입니다. 1,400여 자의 그림문자가 등재를 기다리고 있습니다." },
        { range: "1A800~1AAFF", start: 0x1A800, end: 0x1AAFF, koName: "나시 거바 음절문자 (Naxi Geba)", enName: "Naxi Geba", stage: "예약", desc: "동바 문자와 함께 쓰이는 나시족의 독자적 표음 음절문자입니다." }
      ]
    },
    {
      id: "1BXXX", start: 0x1B000, end: 0x1BFFF, status: "partial",
      title: "고대 가나 · 여서(女書) · 속기 문자",
      allocatedSummary: "가나 보충/확장(1B000~1B16F), 여성 전용 문자 여서(1B170~1B2FF), 듀플로이 속기(1BC00~1BC9F)",
      reservations: [
        { range: "1B300~1BBFF", start: 0x1B300, end: 0x1BBFF, koName: "동아시아 추가 표의·음절문자 예약", enName: "East Asian Historical (Reserved)", stage: "예약", desc: "여서 이후 추가될 동아시아 역사 문자군과 희귀 음절문자를 위해 확보된 공간입니다." },
        { range: "1BD00~1BFFF", start: 0x1BD00, end: 0x1BFFF, koName: "피트먼 · 그레그 속기 후보", enName: "Pitman / Gregg Shorthand", stage: "예약", desc: "듀플로이 속기 뒤에 이어질 서양 고전 속기 체계들이 로드맵에 올라 있습니다." }
      ]
    },
    {
      id: "1CXXX", start: 0x1C000, end: 0x1CFFF, status: "partial",
      title: "레거시 컴퓨팅 보충 & 특수 표기법 예약",
      allocatedSummary: "레거시 컴퓨팅 기호 보충(1CC00~1CEBF, 고전 PC·게임기 그래픽 문자)",
      reservations: [
        { range: "1C000~1CBFF", start: 0x1C000, end: 0x1CBFF, koName: "특수 속기 · 미분류 기보법 예비 구역", enName: "Shorthand & Notational Systems", stage: "예약", desc: "대규모 특수 표기법이나 추가 속기 문자를 수용하기 위해 비워둔 구역입니다." }
      ]
    },
    {
      id: "1DXXX", start: 0x1D000, end: 0x1DFFF, status: "allocated",
      title: "악보 · 마야 숫자 · 태현경 · 수학 서체 · 수화 기보",
      allocatedSummary: "비잔틴/서양/고대그리스 악보, 마야·칵토빅 숫자, 태현경, 산가지, 수학 특수 알파벳, 서튼 수화 기보법",
      reservations: [
        { range: "1DAB0~1DFFF", start: 0x1DAB0, end: 0x1DFFF, koName: "무용 기보법(라바노테이션) 등 추가 기보", enName: "Movement / Dance Notation", stage: "예약", desc: "수화 기보법(Sutton SignWriting) 뒤에 무용 동작을 기록하는 라바노테이션 등 움직임 기보법이 예약되어 있습니다." }
      ]
    },
    {
      id: "1EXXX", start: 0x1E000, end: 0x1EFFF, status: "partial",
      title: "근현대 창제 · 아프리카 · 소수 알파벳",
      allocatedSummary: "글라골 보충, 키릴 확장-D, 토토, 완초, 멘데 키카쿠이, 아들람, 시야크 숫자, 아랍 수학 기호 등",
      reservations: [
        { range: "1E300~1E7DF", start: 0x1E300, end: 0x1E7DF, koName: "크펠레 · 로마 등 서아프리카 문자 후보", enName: "Kpelle, Loma & African Scripts", stage: "연구 중", desc: "라이베리아·기니 지역에서 20세기에 창제된 크펠레(Kpelle)·로마(Loma) 음절문자 등이 대기 중입니다." }
      ]
    },
    {
      id: "1FXXX", start: 0x1F000, end: 0x1FFFF, status: "allocated",
      title: "게임 패 · 이모지 · 픽토그램 · 레거시 컴퓨팅",
      allocatedSummary: "마작, 도미노, 트럼프, 이모지 전역, 연금술 기호, 확장 화살표-C, 체스·장기, 레거시 컴퓨팅",
      reservations: [
        { range: "1FC00~1FFFF", start: 0x1FC00, end: 0x1FFFF, koName: "차세대 이모지 · 픽토그램 확장 공간", enName: "Future Symbols & Emoji", stage: "예약", desc: "매년 유니코드 신규 버전마다 추가되는 최신 이모지와 특수 기호를 위한 여유 구역입니다." }
      ]
    }
  ];

  const ZONE_BY_ID = new Map(SMP_ZONES.map((z) => [z.id, z]));

  function getZone(id) {
    return ZONE_BY_ID.get(id) || null;
  }

  function findZoneForCP(cp) {
    if (cp < 0x10000 || cp > 0x1FFFF) return null;
    for (let i = 0; i < SMP_ZONES.length; i++) {
      const z = SMP_ZONES[i];
      if (cp >= z.start && cp <= z.end) return z;
    }
    return null;
  }

  function findReservation(cp) {
    const z = findZoneForCP(cp);
    if (!z || !z.reservations.length) return null;
    for (const r of z.reservations) {
      if (cp >= r.start && cp <= r.end) return { ...r, zoneId: z.id };
    }
    return null;
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatCode(cp) {
    return `U+${cp.toString(16).toUpperCase().padStart(4, "0")}`;
  }

  function jumpToInspect(cp) {
    const input = document.getElementById("char-input");
    const btn = document.getElementById("btn-inspect");
    if (!input || !btn) return;
    input.value = formatCode(cp);
    btn.click();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function jumpToPlaneZone(zoneId) {
    const blockTabBtn = document.querySelector('.tab-btn[data-tab="block"]');
    if (blockTabBtn) blockTabBtn.click();

    setTimeout(() => {
      const planeModeBtn = document.querySelector('#block-mode-switch .mode-btn[data-mode="plane"]');
      if (planeModeBtn && !planeModeBtn.classList.contains("active")) planeModeBtn.click();

      const cell = document.querySelector(`#plane-table-body .plane-cell[data-range-id="${zoneId}"]`);
      if (cell) {
        cell.click();
        cell.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
      }
    }, 40);
  }

  function openRoadmapTab(focusZoneId = null) {
    const labBtn = document.querySelector('.tab-btn[data-tab="lab"]');
    if (labBtn) labBtn.click();

    setTimeout(() => {
      const rmBtn = document.querySelector('.ax-subtab-btn[data-sub="roadmap"]');
      if (rmBtn) rmBtn.click();

      if (focusZoneId) {
        setTimeout(() => {
          const card = document.querySelector(`.rm-zone-card[data-zone-id="${focusZoneId}"]`);
          if (card) {
            card.scrollIntoView({ behavior: "smooth", block: "center" });
            card.classList.add("rm-pulse");
            setTimeout(() => card.classList.remove("rm-pulse"), 1400);
          }
        }, 80);
      }
    }, 40);
  }

  // 전역 API 공개 (app.js 평면표·캔버스에서 바로 호출)
  window.SMP_ROADMAP = {
    OFFICIAL_URL: OFFICIAL_SMP_URL,
    ZONES: SMP_ZONES,
    getZone,
    findZoneForCP,
    findReservation,
    openRoadmapTab,
    jumpToPlaneZone
  };

  // --- 스타일 주입 ---
  function injectStyles() {
    if (document.getElementById("smp-roadmap-styles")) return;
    const style = document.createElement("style");
    style.id = "smp-roadmap-styles";
    style.textContent = `
      /* 4개 서브탭 균형 배치 (탐험·퀴즈 탭) */
      .ax-subtabs.has-roadmap {
        grid-template-columns: repeat(4, 1fr) !important;
        gap: 4px !important;
      }
      .ax-subtabs.has-roadmap .ax-subtab-btn {
        font-size: 0.72rem !important;
        padding: 8px 3px !important;
        word-break: keep-all;
      }

      /* SMP 로드맵 대시보드 */
      .rm-intro {
        font-size: 0.8rem;
        color: var(--text-muted);
        line-height: 1.5;
        margin: 0 0 10px;
      }
      .rm-minimap {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 5px;
        margin-bottom: 12px;
      }
      .rm-mini-cell {
        padding: 7px 4px;
        border-radius: 9px;
        border: 1px solid var(--border);
        background: var(--surface-2);
        text-align: center;
        cursor: pointer;
        transition: transform 0.1s, border-color 0.15s;
      }
      .rm-mini-cell:hover { transform: translateY(-1px); border-color: var(--accent); }
      .rm-mini-cell code {
        display: block;
        font-size: 0.76rem;
        font-weight: 800;
      }
      .rm-mini-cell span {
        display: block;
        font-size: 0.64rem;
        margin-top: 2px;
        color: var(--text-muted);
      }
      .rm-mini-cell.st-allocated {
        border-color: rgba(52, 211, 153, 0.35);
      }
      .rm-mini-cell.st-allocated code { color: #34d399; }
      .rm-mini-cell.st-partial {
        border-color: rgba(96, 165, 250, 0.45);
        background: rgba(96, 165, 250, 0.08);
      }
      .rm-mini-cell.st-partial code { color: #60a5fa; }
      .rm-mini-cell.st-reserved {
        border: 1px dashed #a78bfa;
        background: rgba(139, 92, 246, 0.14);
      }
      .rm-mini-cell.st-reserved code { color: #c4b5fd; }

      .rm-search-row {
        margin-bottom: 10px;
      }
      .rm-zone-list {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .rm-zone-card {
        padding: 12px 13px;
        border-radius: 12px;
        border: 1px solid var(--border);
        background: var(--surface-2);
        transition: box-shadow 0.25s;
      }
      .rm-zone-card.st-reserved {
        border: 1px dashed rgba(167, 139, 250, 0.75);
        background: rgba(139, 92, 246, 0.08);
      }
      .rm-zone-card.rm-pulse {
        box-shadow: 0 0 0 2px #a78bfa;
      }
      .rm-zone-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 6px;
        margin-bottom: 6px;
      }
      .rm-zone-code {
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 0.84rem;
        font-weight: 800;
        color: var(--accent);
      }
      .rm-zone-card.st-reserved .rm-zone-code { color: #c4b5fd; }
      .rm-zone-title {
        font-size: 0.88rem;
        font-weight: 800;
        margin: 0 0 5px;
      }
      .rm-zone-alloc {
        font-size: 0.77rem;
        color: var(--text-muted);
        line-height: 1.45;
        margin: 0 0 8px;
      }
      .rm-res-list {
        display: flex;
        flex-direction: column;
        gap: 7px;
        margin-bottom: 9px;
      }
      .rm-res-item {
        padding: 9px 10px;
        border-radius: 10px;
        border: 1px dashed rgba(167, 139, 250, 0.65);
        background: var(--surface);
      }
      .rm-res-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 5px;
        margin-bottom: 4px;
      }
      .rm-res-name {
        font-size: 0.82rem;
        font-weight: 800;
        color: #c4b5fd;
      }
      .rm-res-range {
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 0.71rem;
        color: var(--text-muted);
      }
      .rm-res-desc {
        font-size: 0.76rem;
        color: var(--text-muted);
        line-height: 1.48;
        margin: 0 0 6px;
      }
      .rm-res-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .rm-mini-btn {
        padding: 4px 8px;
        border-radius: 7px;
        border: 1px solid var(--border);
        background: var(--surface-2);
        color: var(--text);
        font-size: 0.72rem;
        font-weight: 700;
        cursor: pointer;
      }
      .rm-mini-btn:hover { border-color: var(--accent); color: var(--accent); }
    `;
    document.head.appendChild(style);
  }

  // --- 🌍 탐험·퀴즈 탭에 4번째 서브탭(🗺️ 로드맵) 장착 ---
  let rmFilter = "all";
  let rmQuery = "";

  function renderRoadmapList() {
    const container = document.getElementById("rm-zone-list");
    if (!container) return;

    const q = rmQuery.trim().toLowerCase();
    const filtered = SMP_ZONES.filter((z) => {
      if (rmFilter === "reserved" && z.status !== "reserved" && !z.reservations.length) return false;
      if (rmFilter === "reservedOnly" && z.status !== "reserved") return false;
      if (rmFilter === "allocated" && z.status === "reserved") return false;

      if (q) {
        const hay = [
          z.id, z.title, z.allocatedSummary,
          ...z.reservations.map((r) => `${r.range} ${r.koName} ${r.enName} ${r.desc}`)
        ].join(" ").toLowerCase();
        return hay.includes(q);
      }
      return true;
    });

    if (!filtered.length) {
      container.innerHTML = `<div class="empty-state">조건에 맞는 SMP 로드맵 구역이 없습니다.</div>`;
      return;
    }

    container.innerHTML = "";
    filtered.forEach((z) => {
      const card = document.createElement("div");
      card.className = `rm-zone-card st-${z.status}`;
      card.dataset.zoneId = z.id;

      const statusBadge = z.status === "reserved"
        ? `<span class="badge" style="border-color:rgba(167,139,250,0.6);color:#c4b5fd;background:rgba(139,92,246,0.16);">🗺️ 전체 예약</span>`
        : z.status === "partial"
          ? `<span class="badge" style="border-color:rgba(96,165,250,0.5);color:#60a5fa;">⚡ 할당 + 예약</span>`
          : `<span class="badge badge-living">🟢 할당 중심</span>`;

      const resHTML = z.reservations.length
        ? `<div class="rm-res-list">
            ${z.reservations.map((r) => `
              <div class="rm-res-item">
                <div class="rm-res-top">
                  <span class="rm-res-name">🗺️ ${escapeHTML(r.koName)}</span>
                  <span class="rm-res-range">U+${escapeHTML(r.range)} · ${escapeHTML(r.stage)}</span>
                </div>
                <p class="rm-res-desc">${escapeHTML(r.desc)}</p>
                <div class="rm-res-actions">
                  <button type="button" class="rm-mini-btn" data-inspect-cp="${r.start}">🔬 ${formatCode(r.start)} 구경하기</button>
                </div>
              </div>
            `).join("")}
          </div>`
        : "";

      card.innerHTML = `
        <div class="rm-zone-head">
          <span class="rm-zone-code">${escapeHTML(z.id)} (${formatCode(z.start)}~${formatCode(z.end)})</span>
          ${statusBadge}
        </div>
        <div class="rm-zone-title">${escapeHTML(z.title)}</div>
        <p class="rm-zone-alloc">${escapeHTML(z.allocatedSummary)}</p>
        ${resHTML}
        <div class="rm-res-actions">
          <button type="button" class="rm-mini-btn" data-plane-zone="${escapeHTML(z.id)}">🧩 평면표에서 ${escapeHTML(z.id)} 열기</button>
        </div>
      `;

      card.querySelectorAll("[data-inspect-cp]").forEach((btn) => {
        btn.addEventListener("click", () => jumpToInspect(parseInt(btn.dataset.inspectCp, 10)));
      });
      card.querySelectorAll("[data-plane-zone]").forEach((btn) => {
        btn.addEventListener("click", () => jumpToPlaneZone(btn.dataset.planeZone));
      });

      container.appendChild(card);
    });
  }

  function mountRoadmapSubtab() {
    const labSection = document.getElementById("tab-lab");
    if (!labSection || document.getElementById("ax-sub-roadmap")) return false;

    const subtabs = labSection.querySelector(".ax-subtabs");
    const card = labSection.querySelector(".card");
    if (!subtabs || !card) return false;

    injectStyles();
    subtabs.classList.add("has-roadmap");

    const rmBtn = document.createElement("button");
    rmBtn.type = "button";
    rmBtn.className = "ax-subtab-btn";
    rmBtn.dataset.sub = "roadmap";
    rmBtn.textContent = "🗺️ 로드맵";
    subtabs.appendChild(rmBtn);

    const panel = document.createElement("div");
    panel.id = "ax-sub-roadmap";
    panel.className = "hidden";
    panel.innerHTML = `
      <div class="card-title">
        <span>🗺️ Plane 1 (SMP) 유니코드 로드맵</span>
        <a class="btn btn-sm" href="${OFFICIAL_SMP_URL}" target="_blank" rel="noopener">공식 원문 ↗</a>
      </div>
      <p class="rm-intro">
        고대·미해독·미래 문자들이 대기 중인 다국어 보충 평면(<code>U+10000~U+1FFFF</code>)의 배정 현황과 예약 로드맵입니다. 보라색 점선 칸이 등재 대기 구역입니다.
      </p>

      <div class="rm-minimap" id="rm-minimap">
        ${SMP_ZONES.map((z) => {
          const shortTag = z.status === "reserved" ? "예약 구역" : z.status === "partial" ? "일부 예약" : "할당 완료";
          return `<button type="button" class="rm-mini-cell st-${z.status}" data-mini-zone="${z.id}"><code>${z.id}</code><span>${shortTag}</span></button>`;
        }).join("")}
      </div>

      <div class="ax-filter-row" id="rm-filters">
        <button type="button" class="ax-chip active" data-rmfilter="all">전체 (16)</button>
        <button type="button" class="ax-chip" data-rmfilter="reserved">🗺️ 예약 포함</button>
        <button type="button" class="ax-chip" data-rmfilter="reservedOnly">🟣 통째 예약 (15·19)</button>
      </div>

      <div class="rm-search-row">
        <input id="rm-search-input" class="ax-input" type="text" placeholder="로드맵 검색 (예: 마야, 인더스, 롱고롱고, 여진, 동바, 아즈텍)" />
      </div>

      <div id="rm-zone-list" class="rm-zone-list"></div>
    `;

    card.appendChild(panel);

    // 4번째 서브탭 전환 연동
    rmBtn.addEventListener("click", () => {
      subtabs.querySelectorAll(".ax-subtab-btn").forEach((b) => b.classList.remove("active"));
      rmBtn.classList.add("active");
      document.getElementById("ax-sub-map")?.classList.add("hidden");
      document.getElementById("ax-sub-xray")?.classList.add("hidden");
      document.getElementById("ax-sub-quiz")?.classList.add("hidden");
      panel.classList.remove("hidden");
    });

    // 기존 3개 서브탭 클릭 시 로드맵 패널 숨김
    subtabs.querySelectorAll('.ax-subtab-btn:not([data-sub="roadmap"])').forEach((btn) => {
      btn.addEventListener("click", () => {
        panel.classList.add("hidden");
        rmBtn.classList.remove("active");
      });
    });

    // 미니맵 클릭 시 해당 구역 카드로 스크롤
    panel.querySelectorAll("[data-mini-zone]").forEach((btn) => {
      btn.addEventListener("click", () => {
        rmFilter = "all";
        rmQuery = "";
        const searchEl = document.getElementById("rm-search-input");
        if (searchEl) searchEl.value = "";
        panel.querySelectorAll("#rm-filters .ax-chip").forEach((c) => {
          c.classList.toggle("active", c.dataset.rmfilter === "all");
        });
        renderRoadmapList();

        const target = panel.querySelector(`.rm-zone-card[data-zone-id="${btn.dataset.miniZone}"]`);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "center" });
          target.classList.add("rm-pulse");
          setTimeout(() => target.classList.remove("rm-pulse"), 1400);
        }
      });
    });

    panel.querySelectorAll("#rm-filters .ax-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        panel.querySelectorAll("#rm-filters .ax-chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        rmFilter = chip.dataset.rmfilter;
        renderRoadmapList();
      });
    });

    document.getElementById("rm-search-input")?.addEventListener("input", (e) => {
      rmQuery = e.target.value || "";
      renderRoadmapList();
    });

    renderRoadmapList();
    return true;
  }

  function init() {
    if (mountRoadmapSubtab()) return;
    // atlas-extras.js가 #tab-lab을 생성할 때까지 대기
    let tries = 0;
    const timer = setInterval(() => {
      tries++;
      if (mountRoadmapSubtab() || tries > 30) clearInterval(timer);
    }, 100);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
