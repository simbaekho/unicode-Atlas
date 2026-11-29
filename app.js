// app.js — Unicode Atlas 핵심 엔진
(() => {
  const { BLOCKS, EXTRA_PDF_BLOCKS, PRESETS, RANDOM_POOLS } = window.UNICODE_DATA;
  const MEANINGS = window.CHAR_MEANINGS || {};

  // --- 상태 변수 ---
  const PAGE_SIZE = 64;
  let currentCP = 0x132F9; // 첫 화면: 𓋹 이집트 앙크
  let showGuides = true;
  let pdfPreviewOpen = false;
  let currentTab = "inspect";
  let currentBlockIdx = 0;
  let currentBlockPage = 0;
  let filterMeaningOnly = false;
  let activeFontName = "Noto Sans";

  const loadedFonts = new Set(["Noto Sans KR"]);
  let bookmarks = loadStorage("unicode_pro_bookmarks", []);
  let recentList = loadStorage("unicode_pro_recent", []);

  // Leaflet 지도 객체
  let map = null;
  let tileLayer = null;
  let mapCircle = null;
  let mapMarker = null;

  // --- 주요 투명/제어 문자 짧은 라벨 ---
  const INVISIBLE_LABELS = {
    0x0000: "NUL", 0x0007: "BEL", 0x0008: "BS", 0x0009: "TAB",
    0x000A: "LF",  0x000D: "CR",  0x0015: "NAK", 0x001B: "ESC",
    0x0020: "SP",  0x007F: "DEL", 0x00A0: "NBSP", 0x00AD: "SHY",
    0x034F: "CGJ", 0x180E: "MVS", 0x200B: "ZWSP", 0x200C: "ZWNJ",
    0x200D: "ZWJ", 0x200E: "LRM", 0x200F: "RLM",  0x202A: "LRE",
    0x202B: "RLE", 0x202C: "PDF", 0x202D: "LRO",  0x202E: "RLO",
    0x2060: "WJ",  0x3000: "IDSP", 0x3164: "HF",  0xFEFF: "BOM",
    0xFFA0: "HWHF"
  };

  // 한글 음절 자동 분해용 테이블
  const CHOSEONG = ["ㄱ","ㄲ","ㄴ","ㄷ","ㄸ","ㄹ","ㅁ","ㅂ","ㅃ","ㅅ","ㅆ","ㅇ","ㅈ","ㅉ","ㅊ","ㅋ","ㅌ","ㅍ","ㅎ"];
  const JUNGSEONG = ["ㅏ","ㅐ","ㅑ","ㅒ","ㅓ","ㅔ","ㅕ","ㅖ","ㅗ","ㅘ","ㅙ","ㅚ","ㅛ","ㅜ","ㅝ","ㅞ","ㅟ","ㅠ","ㅡ","ㅢ","ㅣ"];
  const JONGSEONG = ["","ㄱ","ㄲ","ㄳ","ㄴ","ㄵ","ㄶ","ㄷ","ㄹ","ㄺ","ㄻ","ㄼ","ㄽ","ㄾ","ㄿ","ㅀ","ㅁ","ㅂ","ㅄ","ㅅ","ㅆ","ㅇ","ㅈ","ㅊ","ㅋ","ㅌ","ㅍ","ㅎ"];

  // --- 유틸리티 ---
  const $ = (id) => document.getElementById(id);

  function loadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveStorage(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
  }

  function formatHex(cp) {
    return cp.toString(16).toUpperCase().padStart(4, "0");
  }

  function formatCode(cp) {
    return `U+${formatHex(cp)}`;
  }

  function safeChar(cp) {
    try { return String.fromCodePoint(cp); } catch { return ""; }
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function isControlOrInvisible(cp) {
    if (cp <= 0x001F || (cp >= 0x007F && cp <= 0x009F)) return true;
    if (cp in INVISIBLE_LABELS && cp !== 0x0020 && cp !== 0x3000) return true;
    if ((cp >= 0x2000 && cp <= 0x200F) || (cp >= 0x2028 && cp <= 0x202F) || (cp >= 0x2060 && cp <= 0x206F)) return true;
    if (cp >= 0xFE00 && cp <= 0xFE0F) return true;
    return false;
  }

  function getInvisibleTag(cp) {
    if (INVISIBLE_LABELS[cp]) return INVISIBLE_LABELS[cp];
    if (cp <= 0x001F) return `C0·${formatHex(cp).slice(-2)}`;
    if (cp >= 0x0080 && cp <= 0x009F) return `C1·${formatHex(cp).slice(-2)}`;
    if (cp >= 0xFE00 && cp <= 0xFE0F) return `VS${cp - 0xFE00 + 1}`;
    return "FMT";
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = $("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2000);
  }

  async function copyText(text, label = "복사했습니다!") {
    try {
      await navigator.clipboard.writeText(text);
      showToast(label);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast(label);
    }
  }

  // --- 블록 및 PDF 조회 ---
  function findBlock(cp) {
    for (let i = 0; i < BLOCKS.length; i++) {
      const b = BLOCKS[i];
      if (cp >= b.start && cp <= b.end) return { block: b, index: i };
    }
    return { block: null, index: -1 };
  }

  function findPdfInfo(cp, block) {
    if (block && block.pdf) {
      return {
        pdfCode: block.pdf,
        blockName: block.name,
        url: `https://www.unicode.org/charts/PDF/${block.pdf}.pdf`
      };
    }
    for (const [start, end, name, pdf] of EXTRA_PDF_BLOCKS) {
      if (cp >= start && cp <= end) {
        return {
          pdfCode: pdf,
          blockName: name,
          url: `https://www.unicode.org/charts/PDF/${pdf}.pdf`
        };
      }
    }
    // 매핑되지 않은 영역은 256단위 페이지 추정 폴백
    const base = (cp & ~0xFF).toString(16).toUpperCase().padStart(4, "0");
    return {
      pdfCode: `U${base}`,
      blockName: "유니코드 공식 차트",
      url: `https://www.unicode.org/charts/PDF/U${base}.pdf`
    };
  }

  // --- Google Noto 웹폰트 동적 로딩 ---
  async function loadNotoFont(fontName, sampleChar) {
    if (!fontName) return "Noto Sans";
    const cleanName = fontName.trim();
    if (!loadedFonts.has(cleanName)) {
      const encoded = cleanName.replace(/\s+/g, "+");
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = `https://fonts.googleapis.com/css2?family=${encoded}&display=swap`;
      document.head.appendChild(link);
      loadedFonts.add(cleanName);
    }

    if (document.fonts && document.fonts.load) {
      try {
        await Promise.race([
          document.fonts.load(`64px "${cleanName}"`, sampleChar || "A"),
          new Promise((resolve) => setTimeout(resolve, 2600))
        ]);
      } catch {}
    }
    return cleanName;
  }

  // --- 토푸(네모 박스 깨짐) 자동 감지기 ---
  function detectTofu(cp, fontName) {
    if (isControlOrInvisible(cp) || cp === 0x0020 || cp === 0x3000) return false;
    const ch = safeChar(cp);
    if (!ch) return true;

    try {
      const size = 64;
      const c = document.createElement("canvas");
      c.width = size;
      c.height = size;
      const ctx = c.getContext("2d", { willReadFrequently: true });
      const fontSpec = `44px "${fontName}", "Noto Sans", sans-serif`;

      const renderAlpha = (str) => {
        ctx.clearRect(0, 0, size, size);
        ctx.font = fontSpec;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = "#000000";
        ctx.fillText(str, size / 2, size / 2);
        const data = ctx.getImageData(0, 0, size, size).data;
        const alpha = new Uint8Array(size * size);
        let nonZero = 0;
        for (let i = 0; i < alpha.length; i++) {
          alpha[i] = data[i * 4 + 3];
          if (alpha[i] > 15) nonZero++;
        }
        return { alpha, nonZero };
      };

      const target = renderAlpha(ch);
      if (target.nonZero === 0) return true; // 아예 그려진 픽셀 없음

      // 미할당 코드포인트(U+10FFFD, U+0378)의 토푸 모양과 픽셀 비교
      const ref1 = renderAlpha(String.fromCodePoint(0x10FFFD));
      const ref2 = renderAlpha(String.fromCodePoint(0x0378));

      const isSame = (a, b) => {
        if (Math.abs(a.nonZero - b.nonZero) > 8) return false;
        let diff = 0;
        for (let i = 0; i < a.alpha.length; i++) {
          if (Math.abs(a.alpha[i] - b.alpha[i]) > 25) diff++;
          if (diff > 12) return false;
        }
        return true;
      };

      return isSame(target, ref1) || isSame(target, ref2);
    } catch {
      return false;
    }
  }

  // --- 캔버스 렌더링 (화면용 & 투명 PNG 다운로드 공용) ---
  function drawGlyphCanvas(canvas, cp, fontName, { transparent = false, guides = true } = {}) {
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    const isDark = document.documentElement.getAttribute("data-theme") !== "light";

    ctx.clearRect(0, 0, w, h);

    if (!transparent) {
      ctx.fillStyle = isDark ? "#0f172a" : "#ffffff";
      ctx.fillRect(0, 0, w, h);
    }

    // UnicodePad 스타일 기준선 가이드
    if (guides && !transparent) {
      ctx.save();
      ctx.strokeStyle = isDark ? "rgba(148, 163, 184, 0.14)" : "rgba(15, 23, 42, 0.08)";
      ctx.lineWidth = 1;
      for (let i = 1; i < 8; i++) {
        const pos = (w / 8) * i;
        ctx.beginPath(); ctx.moveTo(pos, 0); ctx.lineTo(pos, h); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, pos); ctx.lineTo(w, pos); ctx.stroke();
      }
      // 빨간 중심선 & 베이스라인
      ctx.strokeStyle = "rgba(248, 113, 113, 0.45)";
      ctx.setLineDash([6, 6]);
      ctx.beginPath(); ctx.moveTo(w / 2, 0); ctx.lineTo(w / 2, h); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, h / 2); ctx.lineTo(w, h / 2); ctx.stroke();
      ctx.strokeStyle = "rgba(96, 165, 250, 0.45)";
      ctx.beginPath(); ctx.moveTo(0, h * 0.76); ctx.lineTo(w, h * 0.76); ctx.stroke();
      ctx.restore();
    }

    const fgColor = transparent ? "#111827" : (isDark ? "#f8fafc" : "#0f172a");

    // 보이지 않는 투명·제어 문자 시각화
    if (isControlOrInvisible(cp)) {
      const tag = getInvisibleTag(cp);
      ctx.save();
      ctx.strokeStyle = "#f87171";
      ctx.lineWidth = 4;
      ctx.setLineDash([12, 8]);
      ctx.strokeRect(72, 95, w - 144, h - 190);
      ctx.setLineDash([]);

      ctx.fillStyle = "#f87171";
      ctx.font = "800 54px ui-monospace, Menlo, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(tag, w / 2, h / 2 - 14);

      ctx.fillStyle = isDark ? "#94a3b8" : "#475569";
      ctx.font = "600 24px ui-monospace, Menlo, monospace";
      ctx.fillText(formatCode(cp), w / 2, h / 2 + 44);
      ctx.restore();
      return;
    }

    // 일반·희귀·상형문자 렌더링
    const ch = safeChar(cp);
    ctx.save();
    ctx.fillStyle = fgColor;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    // 글자가 크거나 넓을 때 넘치지 않도록 자동 축소
    let fontSize = 210;
    ctx.font = `${fontSize}px "${fontName}", "Noto Sans", "Apple Color Emoji", "Segoe UI Emoji", sans-serif`;
    const metrics = ctx.measureText(ch);
    if (metrics.width > w * 0.78) {
      fontSize = Math.max(72, Math.floor(fontSize * ((w * 0.78) / metrics.width)));
      ctx.font = `${fontSize}px "${fontName}", "Noto Sans", "Apple Color Emoji", "Segoe UI Emoji", sans-serif`;
    }
    ctx.fillText(ch, w / 2, h / 2 + 8);
    ctx.restore();
  }

  // --- 세계지도 (Leaflet + OpenStreetMap) 초기화 및 업데이트 ---
  function initMap() {
    if (typeof L === "undefined") return;
    map = L.map("world-map", {
      center: [25, 30],
      zoom: 2,
      minZoom: 1,
      maxZoom: 8,
      attributionControl: false,
      zoomControl: true
    });
    updateMapTiles();
  }

  function updateMapTiles() {
    if (!map) return;
    const isDark = document.documentElement.getAttribute("data-theme") !== "light";
    if (!tileLayer) {
      tileLayer = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 18,
        attribution: "&copy; OpenStreetMap"
      }).addTo(map);
    }
    const pane = map.getPane("tilePane");
    if (pane) {
      pane.style.filter = isDark
        ? "invert(100%) hue-rotate(180deg) brightness(90%) contrast(88%) saturate(70%)"
        : "none";
    }
  }

  function updateMapLocation(block) {
    const overlay = $("map-global-overlay");
    if (!map) return;

    if (mapCircle) { map.removeLayer(mapCircle); mapCircle = null; }
    if (mapMarker) { map.removeLayer(mapMarker); mapMarker = null; }

    if (block && block.lat !== null && block.lng !== null) {
      overlay.classList.add("hidden");
      const color = block.status === "extinct" ? "#fbbf24" : "#34d399";

      mapCircle = L.circle([block.lat, block.lng], {
        radius: block.radius || 500000,
        color,
        fillColor: color,
        fillOpacity: 0.24,
        weight: 2
      }).addTo(map);

      mapMarker = L.circleMarker([block.lat, block.lng], {
        radius: 7,
        color: "#ffffff",
        weight: 2,
        fillColor: color,
        fillOpacity: 1
      })
        .bindPopup(`<strong>${escapeHTML(block.koName)}</strong><br/>${escapeHTML(block.region)}`)
        .addTo(map);

      setTimeout(() => {
        map.invalidateSize();
        map.fitBounds(mapCircle.getBounds(), { padding: [28, 28], maxZoom: 5 });
      }, 60);
    } else {
      overlay.textContent = block && block.status === "control"
        ? "💻 특정 지역이 아닌 전 세계 컴퓨터·통신 표준에서 쓰이는 제어/서식 문자입니다."
        : "🌍 특정 국가에 국한되지 않고 전 세계 공용(학술·천문·디지털)으로 쓰이는 기호입니다.";
      overlay.classList.remove("hidden");
      setTimeout(() => {
        map.invalidateSize();
        map.setView([20, 15], 1);
      }, 60);
    }
  }

  // --- 한글 완성형 자동 분석기 ---
  function analyzeHangulSyllable(cp) {
    if (cp < 0xAC00 || cp > 0xD7A3) return null;
    const idx = cp - 0xAC00;
    const cho = CHOSEONG[Math.floor(idx / 588)];
    const jung = JUNGSEONG[Math.floor((idx % 588) / 28)];
    const jong = JONGSEONG[idx % 28];
    const parts = jong ? `${cho} + ${jung} + ${jong}` : `${cho} + ${jung} (받침 없음)`;
    return {
      title: `한글 음절 '${safeChar(cp)}'`,
      reading: parts,
      meaning: `현대 한글 완성형 11,172자 중 ${idx + 1}번째 음절입니다. 초성 '${cho}', 중성 '${jung}'${jong ? `, 종성 '${jong}'` : "(받침 없음)"}이 결합된 소리글자입니다.`
    };
  }

  // --- 개발자 인코딩 치트시트 ---
  function renderDevCodes(cp) {
    const ch = safeChar(cp);
    const hex = formatHex(cp);
    const utf8Bytes = Array.from(new TextEncoder().encode(ch))
      .map((b) => b.toString(16).toUpperCase().padStart(2, "0"))
      .join(" ");

    const utf16Units = [];
    for (let i = 0; i < ch.length; i++) {
      utf16Units.push(ch.charCodeAt(i).toString(16).toUpperCase().padStart(4, "0"));
    }

    const pyCode = cp <= 0xFFFF ? `\\u${hex}` : `\\U${cp.toString(16).toUpperCase().padStart(8, "0")}`;
    const items = [
      ["10진수 (DEC)", `${cp}`],
      ["UTF-8 (Hex)", utf8Bytes],
      ["UTF-16 (Hex)", utf16Units.join(" ")],
      ["HTML 엔티티", `&#x${hex};`],
      ["CSS 이스케이프", `\\${hex}`],
      ["JS / TS", `\\u{${hex}}`],
      ["Python", pyCode],
      ["URL 인코딩", encodeURIComponent(ch)]
    ];

    const container = $("dev-codes");
    container.innerHTML = "";
    for (const [label, val] of items) {
      const el = document.createElement("div");
      el.className = "dev-item";
      el.innerHTML = `<span>${escapeHTML(label)}</span><code>${escapeHTML(val)}</code>`;
      el.addEventListener("click", () => copyText(val, `${label} 복사됨!`));
      container.appendChild(el);
    }
  }

  // --- 메인 문자 분석 함수 ---
  async function inspectCodePoint(cp, { pushHistory = true, updateHash = true } = {}) {
    if (Number.isNaN(cp) || cp < 0 || cp > 0x10FFFF) {
      showToast("유효한 유니코드 범위(U+0000 ~ U+10FFFF)가 아닙니다.");
      return;
    }

    currentCP = cp;
    const hex = formatHex(cp);
    const codeStr = formatCode(cp);
    const ch = safeChar(cp);
    const { block, index } = findBlock(cp);
    const meaningEntry = MEANINGS[hex];
    const hangulInfo = analyzeHangulSyllable(cp);

    if (updateHash && location.hash !== `#${codeStr}`) {
      history.replaceState(null, "", `#${codeStr}`);
    }

    // 1. 상단 코드 및 이름 표시
    $("char-code-display").textContent = codeStr;
    if (meaningEntry) {
      $("char-name-display").textContent = meaningEntry.ko;
      $("char-en-name").textContent = meaningEntry.en;
    } else if (hangulInfo) {
      $("char-name-display").textContent = hangulInfo.title;
      $("char-en-name").textContent = `HANGUL SYLLABLE (${hangulInfo.reading})`;
    } else if (isControlOrInvisible(cp)) {
      $("char-name-display").textContent = `제어 · 투명 문자 (${getInvisibleTag(cp)})`;
      $("char-en-name").textContent = block ? block.name : "Control / Format Character";
    } else {
      $("char-name-display").textContent = block ? `${block.koName} 문자` : `유니코드 문자 ${codeStr}`;
      $("char-en-name").textContent = block ? `${block.name} (${codeStr})` : codeStr;
    }

    // 2. Noto 웹폰트 동적 로딩 & 캔버스 렌더링
    const targetFont = block && block.font ? block.font : "Noto Sans";
    activeFontName = targetFont;
    $("font-status-badge").textContent = `⏳ ${targetFont} 로딩...`;
    $("font-status-badge").className = "badge";

    await loadNotoFont(targetFont, ch);
    drawGlyphCanvas($("glyph-canvas"), cp, targetFont, { transparent: false, guides: showGuides });

    // 3. 토푸(깨짐) 감지
    const isTofu = detectTofu(cp, targetFont);
    const tofuBox = $("tofu-warning");
    if (isTofu) {
      $("font-status-badge").textContent = `⚠️ 폰트 미지원 (토푸 감지)`;
      $("font-status-badge").className = "badge badge-extinct";
      tofuBox.innerHTML = `이 기기와 <strong>${escapeHTML(targetFont)}</strong> 웹폰트에서 글리프가 누락되었거나 미할당 코드입니다. 아래 <strong>공식 PDF 차트</strong>에서 100% 원본 모양을 확인해 보세요!`;
      tofuBox.classList.remove("hidden");
    } else {
      $("font-status-badge").textContent = isControlOrInvisible(cp)
        ? `👻 투명·제어 시각화`
        : `✅ ${targetFont} 적용`;
      $("font-status-badge").className = isControlOrInvisible(cp) ? "badge badge-control" : "badge badge-living";
      tofuBox.classList.add("hidden");
    }

    // 4. 상형·표의문자 뜻 & 외부 사전 링크
    if (meaningEntry) {
      $("meaning-reading-badge").textContent = meaningEntry.reading || "사전 등재";
      $("meaning-reading-badge").className = "badge badge-living";
      $("meaning-text").textContent = meaningEntry.meaning;
    } else if (hangulInfo) {
      $("meaning-reading-badge").textContent = hangulInfo.reading;
      $("meaning-reading-badge").className = "badge badge-living";
      $("meaning-text").textContent = hangulInfo.meaning;
    } else {
      $("meaning-reading-badge").textContent = "자동 안내";
      $("meaning-reading-badge").className = "badge";
      $("meaning-text").textContent = block
        ? `이 글자는 '${block.koName}' 영역에 속합니다. 개별 상세 뜻이 사전에 아직 등록되지 않은 문자이므로, 아래 외부 사전이나 공식 PDF 차트에서 정확한 명칭과 뜻을 바로 확인하실 수 있습니다.`
        : `내장 사전에 개별 뜻이 등록되지 않은 유니코드(${codeStr})입니다. 아래 외부 사전 버튼으로 정밀 정보를 조회해 보세요.`;
    }

    const extLinks = $("external-links");
    const wikiUrl = `https://en.wiktionary.org/wiki/${encodeURIComponent(ch)}`;
    const cpUrl = `https://codepoints.net/${codeStr}`;
    const pngUrl = `https://www.fileformat.info/info/unicode/char/${hex.toLowerCase()}/index.htm`;
    extLinks.innerHTML = `
      <a class="btn btn-sm" href="${cpUrl}" target="_blank" rel="noopener">🔎 Codepoints 상세</a>
      <a class="btn btn-sm" href="${pngUrl}" target="_blank" rel="noopener">🖼️ FileFormat (PNG)</a>
      ${!isControlOrInvisible(cp) ? `<a class="btn btn-sm" href="${wikiUrl}" target="_blank" rel="noopener">📚 위키낱말사전</a>` : ""}
    `;

    // 5. 문자군 역사·지역 설명 & 세계지도 업데이트
    if (block) {
      $("script-title").textContent = `🗺️ ${block.koName}`;
      $("script-era").textContent = block.era;
      $("script-region").textContent = block.region;
      $("script-desc").textContent = block.desc;

      const badge = $("script-status-badge");
      if (block.status === "living") {
        badge.textContent = "🟢 현용 문자";
        badge.className = "badge badge-living";
      } else if (block.status === "extinct") {
        badge.textContent = "🏺 사멸·고대 문자";
        badge.className = "badge badge-extinct";
      } else if (block.status === "control") {
        badge.textContent = "⚙️ 제어·서식";
        badge.className = "badge badge-control";
      } else {
        badge.textContent = "✨ 상징·기호";
        badge.className = "badge badge-symbol";
      }

      $("btn-jump-block-tab").classList.remove("hidden");
      $("btn-jump-block-tab").textContent = `🧩 '${block.koName}' 전체를 깨짐 없이 모아보기 →`;
      currentBlockIdx = index;
      currentBlockPage = Math.floor((cp - block.start) / PAGE_SIZE);
    } else {
      $("script-title").textContent = "🗺️ 기타 유니코드 영역";
      $("script-era").textContent = "유니코드 표준 수록";
      $("script-region").textContent = "전 세계 / 미분류 블록";
      $("script-desc").textContent = "백과사전에 개별 지역 정보가 등록되지 않은 확장 유니코드 영역입니다. 공식 PDF 차트에서 블록 전체 구조를 확인할 수 있습니다.";
      $("script-status-badge").textContent = "유니코드";
      $("script-status-badge").className = "badge";
      $("btn-jump-block-tab").classList.add("hidden");
    }
    updateMapLocation(block);

    // 6. 공식 PDF 차트 연결
    const pdfInfo = findPdfInfo(cp, block);
    $("pdf-block-label").textContent = `${pdfInfo.pdfCode}.pdf`;
    $("btn-open-pdf").href = pdfInfo.url;
    if (pdfPreviewOpen) {
      $("pdf-iframe").src = `https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(pdfInfo.url)}`;
    } else {
      $("pdf-iframe").src = "";
    }

    // 7. 개발자 코드 & 북마크 버튼 & 최근 기록
    renderDevCodes(cp);
    updateBookmarkButton();
    if (pushHistory) addToRecent(cp);
  }

  // --- 입력 문자열 파싱 ---
  function handleUserInput(rawText) {
    const text = rawText ?? $("char-input").value;
    if (!text) return;

    const trimmed = text.trim();
    // 코드포인트 형식 감지: U+2B93, 0x1CC4, \u00AD, &#x132F9;
    const codeMatch = trimmed.match(/^(?:U\+|0x|\\u\{?|&#x)([0-9A-Fa-f]{1,6})\}?;?$/i);
    if (codeMatch) {
      $("string-strip-card").classList.add("hidden");
      const parsed = parseInt(codeMatch[1], 16);
      inspectCodePoint(parsed);
      return;
    }

    // 문자열 분해 (서로게이트 페어 안전 분리)
    const chars = Array.from(text);
    if (chars.length === 1) {
      $("string-strip-card").classList.add("hidden");
      inspectCodePoint(chars[0].codePointAt(0));
    } else {
      renderStringStrip(chars);
      inspectCodePoint(chars[0].codePointAt(0));
    }
  }

  function renderStringStrip(chars) {
    $("string-strip-card").classList.remove("hidden");
    $("string-count").textContent = chars.length;
    const strip = $("string-strip");
    strip.innerHTML = "";

    chars.forEach((ch, idx) => {
      const cp = ch.codePointAt(0);
      const pill = document.createElement("button");
      pill.type = "button";
      pill.className = `char-pill${idx === 0 ? " active" : ""}`;
      const displayGlyph = isControlOrInvisible(cp) ? `[${getInvisibleTag(cp)}]` : (cp === 0x0020 ? "␣" : ch);
      pill.innerHTML = `
        <span class="glyph">${escapeHTML(displayGlyph)}</span>
        <span class="code">${formatCode(cp)}</span>
      `;
      pill.addEventListener("click", () => {
        strip.querySelectorAll(".char-pill").forEach((el) => el.classList.remove("active"));
        pill.classList.add("active");
        inspectCodePoint(cp);
      });
      strip.appendChild(pill);
    });
  }

  // --- 랜덤 유니코드 뽑기 (슬롯 연출 포함) ---
  function pickRandomCodePoint(category) {
    const poolKeys = Object.keys(RANDOM_POOLS);
    const chosenCat = category === "all"
      ? poolKeys[Math.floor(Math.random() * poolKeys.length)]
      : category;
    const pool = RANDOM_POOLS[chosenCat] || RANDOM_POOLS.hieroglyphs;
    const item = pool[Math.floor(Math.random() * pool.length)];

    if (Array.isArray(item)) {
      const [min, max] = item;
      return min + Math.floor(Math.random() * (max - min + 1));
    }
    return item;
  }

  function triggerRandomDraw() {
    const cat = $("random-category").value;
    const btn = $("btn-random");
    btn.disabled = true;
    $("string-strip-card").classList.add("hidden");

    let ticks = 0;
    const spin = setInterval(() => {
      const previewCP = pickRandomCodePoint(cat);
      $("char-code-display").textContent = formatCode(previewCP);
      $("char-name-display").textContent = "🎲 유니코드 탐험 중...";
      ticks++;
      if (ticks >= 5) {
        clearInterval(spin);
        const winner = pickRandomCodePoint(cat);
        $("char-input").value = formatCode(winner);
        switchTab("inspect");
        inspectCodePoint(winner);
        btn.disabled = false;
      }
    }, 50);
  }

  // --- 블록(문자군) 전체 깨짐 방지 뷰어 ---
  function initBlockSelector() {
    const sel = $("block-selector");
    sel.innerHTML = "";
    BLOCKS.forEach((b, idx) => {
      const opt = document.createElement("option");
      opt.value = idx;
      const icon = b.status === "extinct" ? "🏺" : b.status === "living" ? "🟢" : b.status === "control" ? "👻" : "✨";
      opt.textContent = `${icon} ${b.koName} (${formatCode(b.start)}~${formatCode(b.end)})`;
      sel.appendChild(opt);
    });

    sel.addEventListener("change", () => {
      currentBlockIdx = parseInt(sel.value, 10);
      currentBlockPage = 0;
      filterMeaningOnly = false;
      renderBlockGallery();
    });
  }

  async function renderBlockGallery() {
    const block = BLOCKS[currentBlockIdx];
    if (!block) return;

    $("block-selector").value = String(currentBlockIdx);
    const fontName = block.font || "Noto Sans";
    $("block-font-badge").textContent = `⏳ ${fontName} 로딩...`;

    await loadNotoFont(fontName, safeChar(block.start));
    $("block-font-badge").textContent = `✅ ${fontName}`;

    // 해당 블록 내 사전 뜻 등록 개수 집계
    const meaningCPs = [];
    for (const key of Object.keys(MEANINGS)) {
      const cp = parseInt(key, 16);
      if (cp >= block.start && cp <= block.end) meaningCPs.push(cp);
    }
    meaningCPs.sort((a, b) => a - b);

    // 메타 정보 & ★ 뜻 있는 문자만 보기 필터 버튼
    const metaEl = $("block-gallery-meta");
    const totalCount = block.end - block.start + 1;
    metaEl.innerHTML = `
      <div><strong>${escapeHTML(block.era)}</strong> · ${escapeHTML(block.region)}</div>
      <div style="margin-top:6px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:6px;">
        <span>총 ${totalCount.toLocaleString()}칸${meaningCPs.length ? ` (★ 뜻 등록 ${meaningCPs.length}자)` : ""}</span>
        ${meaningCPs.length ? `<button id="btn-filter-meaning" class="btn btn-sm" type="button">${filterMeaningOnly ? "📋 전체 보기" : "★ 뜻 있는 문자만 보기"}</button>` : ""}
      </div>
    `;
    const filterBtn = $("btn-filter-meaning");
    if (filterBtn) {
      filterBtn.addEventListener("click", () => {
        filterMeaningOnly = !filterMeaningOnly;
        currentBlockPage = 0;
        renderBlockGallery();
      });
    }

    // 표시할 코드포인트 슬라이스 계산
    let cpList = [];
    let totalPages = 1;
    if (filterMeaningOnly && meaningCPs.length) {
      totalPages = Math.max(1, Math.ceil(meaningCPs.length / PAGE_SIZE));
      currentBlockPage = Math.min(currentBlockPage, totalPages - 1);
      cpList = meaningCPs.slice(currentBlockPage * PAGE_SIZE, (currentBlockPage + 1) * PAGE_SIZE);
    } else {
      totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));
      currentBlockPage = Math.min(currentBlockPage, totalPages - 1);
      const startCP = block.start + currentBlockPage * PAGE_SIZE;
      const endCP = Math.min(block.end, startCP + PAGE_SIZE - 1);
      for (let cp = startCP; cp <= endCP; cp++) cpList.push(cp);
    }

    // 타일 그리드 렌더링 (전용 Noto 폰트 일괄 적용!)
    const grid = $("block-grid");
    grid.innerHTML = "";
    grid.style.fontFamily = `"${fontName}", "Noto Sans", sans-serif`;

    for (const cp of cpList) {
      const hex = formatHex(cp);
      const tile = document.createElement("button");
      tile.type = "button";
      tile.className = `block-tile${cp === currentCP ? " current" : ""}`;

      const hasMeaning = Boolean(MEANINGS[hex]);
      const display = isControlOrInvisible(cp) ? getInvisibleTag(cp) : safeChar(cp);
      const glyphStyle = isControlOrInvisible(cp) ? 'style="font-size:0.85rem; color:var(--danger); font-family:monospace;"' : "";

      tile.innerHTML = `
        ${hasMeaning ? '<span class="meaning-dot" title="상세 뜻 있음">★</span>' : ""}
        <span class="tile-glyph" ${glyphStyle}>${escapeHTML(display)}</span>
        <span class="tile-code">${hex}</span>
      `;
      tile.addEventListener("click", () => {
        $("char-input").value = formatCode(cp);
        $("string-strip-card").classList.add("hidden");
        switchTab("inspect");
        inspectCodePoint(cp);
      });
      grid.appendChild(tile);
    }

    // 페이지네이션 바 (상단·하단)
    const renderPager = (container) => {
      if (totalPages <= 1) {
        container.innerHTML = "";
        return;
      }
      container.innerHTML = `
        <button class="btn btn-sm" data-dir="-1" ${currentBlockPage === 0 ? "disabled" : ""}>◀ 이전 페이지</button>
        <span>${currentBlockPage + 1} / ${totalPages} 페이지</span>
        <button class="btn btn-sm" data-dir="1" ${currentBlockPage >= totalPages - 1 ? "disabled" : ""}>다음 페이지 ▶</button>
      `;
      container.querySelectorAll("button").forEach((btn) => {
        btn.addEventListener("click", () => {
          currentBlockPage += parseInt(btn.dataset.dir, 10);
          renderBlockGallery();
          $("tab-block").scrollIntoView({ behavior: "smooth", block: "start" });
        });
      });
    };

    renderPager($("block-pagination-top"));
    renderPager($("block-pagination-bottom"));
  }

  // --- 내 도감 & 최근 기록 ---
  function updateBookmarkButton() {
    const exists = bookmarks.some((b) => b.cp === currentCP);
    const btn = $("btn-bookmark");
    btn.textContent = exists ? "★ 도감 저장됨" : "☆ 도감 저장";
  }

  function toggleBookmark() {
    const idx = bookmarks.findIndex((b) => b.cp === currentCP);
    if (idx >= 0) {
      bookmarks.splice(idx, 1);
      showToast("도감에서 삭제했습니다.");
    } else {
      const hex = formatHex(currentCP);
      const { block } = findBlock(currentCP);
      const label = MEANINGS[hex]?.ko || (block ? block.koName : formatCode(currentCP));
      bookmarks.unshift({
        cp: currentCP,
        label,
        font: block?.font || "Noto Sans",
        savedAt: Date.now()
      });
      showToast("내 도감에 저장했습니다! ⭐");
    }
    saveStorage("unicode_pro_bookmarks", bookmarks);
    updateBookmarkButton();
    if (currentTab === "saved") renderSavedTab();
  }

  function addToRecent(cp) {
    recentList = recentList.filter((item) => item.cp !== cp);
    const hex = formatHex(cp);
    const { block } = findBlock(cp);
    const label = MEANINGS[hex]?.ko || (block ? block.koName : formatCode(cp));
    recentList.unshift({ cp, label, font: block?.font || "Noto Sans" });
    if (recentList.length > 24) recentList.pop();
    saveStorage("unicode_pro_recent", recentList);
  }

  function renderSavedTab() {
    const savedEl = $("saved-list");
    const recentEl = $("recent-list");

    const buildList = (container, items, isBookmark) => {
      if (!items.length) {
        container.innerHTML = `<div class="empty-state">${isBookmark ? "아직 저장한 문자가 없습니다. 마음에 드는 희귀 문자를 ☆ 도감 저장해 보세요!" : "최근 탐험 기록이 없습니다."}</div>`;
        return;
      }
      container.innerHTML = "";
      items.forEach((item) => {
        if (item.font) loadNotoFont(item.font, safeChar(item.cp));
        const row = document.createElement("div");
        row.className = "saved-item";
        const display = isControlOrInvisible(item.cp) ? `[${getInvisibleTag(item.cp)}]` : safeChar(item.cp);
        row.innerHTML = `
          <div class="saved-left">
            <span class="saved-glyph" style="font-family:'${escapeHTML(item.font || "Noto Sans")}', sans-serif;">${escapeHTML(display)}</span>
            <div class="saved-info">
              <strong>${escapeHTML(item.label)}</strong>
              <small>${formatCode(item.cp)}</small>
            </div>
          </div>
          ${isBookmark ? `<button class="btn btn-sm btn-del" type="button">삭제</button>` : ""}
        `;
        row.addEventListener("click", (e) => {
          if (e.target.classList.contains("btn-del")) {
            bookmarks = bookmarks.filter((b) => b.cp !== item.cp);
            saveStorage("unicode_pro_bookmarks", bookmarks);
            renderSavedTab();
            updateBookmarkButton();
            return;
          }
          $("char-input").value = formatCode(item.cp);
          switchTab("inspect");
          inspectCodePoint(item.cp);
        });
        container.appendChild(row);
      });
    };

    buildList(savedEl, bookmarks, true);
    buildList(recentEl, recentList, false);
  }

  // --- 탭 전환 & 테마 ---
  function switchTab(tabName) {
    currentTab = tabName;
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === tabName);
    });
    $("tab-inspect").classList.toggle("hidden", tabName !== "inspect");
    $("tab-block").classList.toggle("hidden", tabName !== "block");
    $("tab-saved").classList.toggle("hidden", tabName !== "saved");

    if (tabName === "inspect" && map) {
      setTimeout(() => map.invalidateSize(), 60);
    } else if (tabName === "block") {
      renderBlockGallery();
    } else if (tabName === "saved") {
      renderSavedTab();
    }
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    $("theme-toggle").textContent = theme === "light" ? "🌙 다크" : "☀️ 라이트";
    saveStorage("unicode_pro_theme", theme);
    updateMapTiles();
    drawGlyphCanvas($("glyph-canvas"), currentCP, activeFontName, { transparent: false, guides: showGuides });
  }

  // --- 초기화 ---
  function init() {
    // 저장된 테마 적용
    const savedTheme = loadStorage("unicode_pro_theme", "dark");
    document.documentElement.setAttribute("data-theme", savedTheme);
    $("theme-toggle").textContent = savedTheme === "light" ? "🌙 다크" : "☀️ 라이트";

    // 프리셋 버튼 생성
    const presetContainer = $("preset-list");
    PRESETS.forEach((p) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip";
      btn.textContent = p.label;
      btn.addEventListener("click", () => {
        $("char-input").value = p.value;
        switchTab("inspect");
        handleUserInput(p.value);
      });
      presetContainer.appendChild(btn);
    });

    // 이벤트 연결
    $("theme-toggle").addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
      applyTheme(next);
    });

    $("btn-inspect").addEventListener("click", () => {
      switchTab("inspect");
      handleUserInput();
    });

    $("char-input").addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        switchTab("inspect");
        handleUserInput();
      }
    });

    $("btn-random").addEventListener("click", triggerRandomDraw);

    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    $("btn-copy-char").addEventListener("click", () => {
      copyText(safeChar(currentCP), `${formatCode(currentCP)} 문자를 복사했습니다!`);
    });

    $("btn-download-png").addEventListener("click", () => {
      const exportCanvas = document.createElement("canvas");
      exportCanvas.width = 512;
      exportCanvas.height = 512;
      drawGlyphCanvas(exportCanvas, currentCP, activeFontName, { transparent: true, guides: false });
      const a = document.createElement("a");
      a.download = `unicode_${formatHex(currentCP)}.png`;
      a.href = exportCanvas.toDataURL("image/png");
      a.click();
      showToast("투명 배경 PNG를 저장했습니다!");
    });

    $("btn-toggle-guides").addEventListener("click", () => {
      showGuides = !showGuides;
      $("btn-toggle-guides").textContent = showGuides ? "📐 기준선 ON" : "📐 기준선 OFF";
      drawGlyphCanvas($("glyph-canvas"), currentCP, activeFontName, { transparent: false, guides: showGuides });
    });

    $("btn-bookmark").addEventListener("click", toggleBookmark);

    // 이전/다음 탐색
    const step = (delta) => {
      const next = Math.max(0, Math.min(0x10FFFF, currentCP + delta));
      $("string-strip-card").classList.add("hidden");
      $("char-input").value = formatCode(next);
      inspectCodePoint(next);
    };
    $("btn-prev-16").addEventListener("click", () => step(-16));
    $("btn-prev-1").addEventListener("click", () => step(-1));
    $("btn-next-1").addEventListener("click", () => step(1));
    $("btn-next-16").addEventListener("click", () => step(16));

    $("btn-jump-block-tab").addEventListener("click", () => {
      filterMeaningOnly = false;
      switchTab("block");
    });

    $("btn-toggle-pdf-preview").addEventListener("click", () => {
      pdfPreviewOpen = !pdfPreviewOpen;
      const box = $("pdf-preview-box");
      box.classList.toggle("hidden", !pdfPreviewOpen);
      $("btn-toggle-pdf-preview").textContent = pdfPreviewOpen ? "👁️ 웹 미리보기 닫기" : "👁️ 웹 미리보기 열기";
      if (pdfPreviewOpen) {
        const { block } = findBlock(currentCP);
        const pdfInfo = findPdfInfo(currentCP, block);
        $("pdf-iframe").src = `https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(pdfInfo.url)}`;
      } else {
        $("pdf-iframe").src = "";
      }
    });

    $("btn-clear-recent").addEventListener("click", () => {
      recentList = [];
      saveStorage("unicode_pro_recent", recentList);
      renderSavedTab();
      showToast("최근 기록을 비웠습니다.");
    });

    // URL 해시(#U+XXXX) 감지
    window.addEventListener("hashchange", () => {
      const m = location.hash.match(/^#U\+([0-9A-Fa-f]{1,6})$/i);
      if (m) inspectCodePoint(parseInt(m[1], 16), { updateHash: false });
    });

    initBlockSelector();
    initMap();

    // 초기 문자 로드 (해시가 있으면 해시 우선, 없으면 𓋹 앙크)
    const initialMatch = location.hash.match(/^#U\+([0-9A-Fa-f]{1,6})$/i);
    const startCP = initialMatch ? parseInt(initialMatch[1], 16) : 0x132F9;
    $("char-input").value = formatCode(startCP);
    inspectCodePoint(startCP, { pushHistory: false });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
