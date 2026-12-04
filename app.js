// app.js — Unicode Atlas 핵심 엔진
// (뜻 있는 문자 랜덤 시작 + 우측 하단 아이콘 교체 버튼 + 미할당/토푸 4단계 구분 + SMP 로드맵 + 초대형 문자 Auto-Fit)
(() => {
  const { BLOCKS, EXTRA_PDF_BLOCKS, RANDOM_POOLS } = window.UNICODE_DATA;
  const MEANINGS = window.CHAR_MEANINGS || {};

  // --- 상태 변수 ---
  const PAGE_SIZE = 64;
  const PRESET_COUNT = 10;
  let currentCP = 0x132F9;
  let showGuides = true;
  let pdfPreviewOpen = false;
  let currentTab = "inspect";
  let currentBlockIdx = 0;
  let currentBlockPage = 0;
  let filterMeaningOnly = false;
  let activeFontName = "Noto Sans";
  let currentVisualStatus = "ok";
  let refreshSpinDeg = 0;

  // 블록 탐색 모드 ('list' | 'plane') 및 평면표 상태
  let blockViewMode = loadStorage("unicode_atlas_block_mode", "plane");
  let selectedPlaneRange = null;
  let rawRange = null;
  const PLANE_RANGES = [];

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
    if (cp >= 0xE0000 && cp <= 0xE01EF) return true;
    return false;
  }

  function getInvisibleTag(cp) {
    if (INVISIBLE_LABELS[cp]) return INVISIBLE_LABELS[cp];
    if (cp <= 0x001F) return `C0·${formatHex(cp).slice(-2)}`;
    if (cp >= 0x0080 && cp <= 0x009F) return `C1·${formatHex(cp).slice(-2)}`;
    if (cp >= 0xFE00 && cp <= 0xFE0F) return `VS${cp - 0xFE00 + 1}`;
    if (cp >= 0xE0000 && cp <= 0xE007F) return `TAG`;
    if (cp >= 0xE0100 && cp <= 0xE01EF) return `IVS`;
    return "FMT";
  }

  // --- 뜻 있는 문자 풀(MEANINGS) 기반 랜덤 추천 & 초기 문자 선택 ---
  function getMeaningPool({ excludeControl = false } = {}) {
    const pool = [];
    for (const [hex, entry] of Object.entries(MEANINGS)) {
      const cp = parseInt(hex, 16);
      if (Number.isNaN(cp) || !entry || !entry.ko) continue;
      if (excludeControl && isControlOrInvisible(cp)) continue;
      pool.push({ cp, hex, entry });
    }
    return pool;
  }

  function pickRandomMeaningCP({ excludeControl = true } = {}) {
    const pool = getMeaningPool({ excludeControl });
    if (!pool.length) return 0x132F9;
    return pool[Math.floor(Math.random() * pool.length)].cp;
  }

  function getShortPresetLabel(entry) {
    if (entry.short) return entry.short;
    const base = String(entry.ko || "")
      .split("—")[0]
      .replace(/\s*\([^)]*\)/g, "")
      .trim();
    if (base.length <= 11) return base;
    return `${base.slice(0, 10)}…`;
  }

  function ensurePresetRefreshButton(poolCount) {
    const presetContainer = $("preset-list");
    if (!presetContainer || !presetContainer.parentElement) return;

    let bar = $("preset-refresh-bar");
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "preset-refresh-bar";
      bar.className = "preset-refresh-bar";
      bar.innerHTML = `
        <button id="btn-preset-refresh" type="button" class="preset-refresh-icon-btn" aria-label="추천 문자 교체" title="추천 문자 새로 뽑기 (${poolCount}자 중 랜덤)">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M21 12a9 9 0 1 1-2.64-6.36"></path>
            <polyline points="21 3 21 9 15 9"></polyline>
          </svg>
        </button>
      `;
      presetContainer.parentElement.appendChild(bar);

      const btn = $("btn-preset-refresh");
      btn.addEventListener("click", () => {
        refreshSpinDeg += 360;
        const svg = btn.querySelector("svg");
        if (svg) svg.style.transform = `rotate(${refreshSpinDeg}deg)`;
        renderRandomPresets();
      });
    } else {
      const btn = $("btn-preset-refresh");
      if (btn) btn.title = `추천 문자 새로 뽑기 (${poolCount}자 중 랜덤)`;
    }
  }

  function renderRandomPresets() {
    const presetContainer = $("preset-list");
    if (!presetContainer) return;

    const pool = getMeaningPool({ excludeControl: false });
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }

    const picked = pool.slice(0, Math.min(PRESET_COUNT, pool.length));
    presetContainer.innerHTML = "";

    picked.forEach(({ cp, entry }) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip";
      btn.title = `${formatCode(cp)} · ${entry.ko}`;

      const { block } = findBlock(cp);
      const fontName = block?.font || "Noto Sans";
      const shortLabel = getShortPresetLabel(entry);

      if (isControlOrInvisible(cp)) {
        btn.innerHTML = `<span class="chip-glyph">👻</span> ${escapeHTML(shortLabel)}`;
      } else if (cp === 0xFDFD) {
        btn.innerHTML = `<span class="chip-glyph">📜</span> ${escapeHTML(shortLabel)}`;
      } else if (cp === 0x302E || cp === 0x302F) {
        // 결합 방점은 칩에서 단독 깨짐 방지를 위해 점선 원(◌)과 함께 표시
        const ch = `◌${safeChar(cp)}`;
        btn.innerHTML = `<span class="chip-glyph">${escapeHTML(ch)}</span> ${escapeHTML(shortLabel)}`;
      } else {
        const ch = safeChar(cp);
        if (block?.font) loadNotoFont(fontName, ch);
        btn.innerHTML = `<span class="chip-glyph" style="font-family:'${escapeHTML(fontName)}','Noto Sans','Apple Color Emoji',sans-serif;">${escapeHTML(ch)}</span> ${escapeHTML(shortLabel)}`;
      }

      btn.addEventListener("click", () => {
        $("char-input").value = formatCode(cp);
        $("string-strip-card").classList.add("hidden");
        switchTab("inspect");
        inspectCodePoint(cp);
      });
      presetContainer.appendChild(btn);
    });

    ensurePresetRefreshButton(pool.length);
  }

  // --- 특수 코드포인트 & UCD 기반 상태 분류기 ---
  function getSpecialKind(cp) {
    if ((cp >= 0xFDD0 && cp <= 0xFDEF) || (cp & 0xFFFF) === 0xFFFE || (cp & 0xFFFF) === 0xFFFF) {
      return "nonchar";
    }
    if (cp >= 0xD800 && cp <= 0xDFFF) return "surrogate";
    if ((cp >= 0xE000 && cp <= 0xF8FF) || (cp >= 0xF0000 && cp <= 0xFFFFD) || (cp >= 0x100000 && cp <= 0x10FFFD)) {
      return "pua";
    }
    if (isControlOrInvisible(cp)) return "control";
    return null;
  }

  function getUcdEntry(cp) {
    return typeof window.getUnicodeUCD === "function" ? window.getUnicodeUCD(cp) : null;
  }

  function classifyCodePoint(cp, fontName, tofuChecker = null) {
    const special = getSpecialKind(cp);
    if (special === "nonchar" || special === "surrogate" || special === "control") {
      return { status: special, ucd: getUcdEntry(cp) };
    }
    if (special === "pua") {
      const isTofu = tofuChecker ? tofuChecker(cp) : detectTofu(cp, fontName);
      return { status: isTofu ? "pua-empty" : "pua-rendered", ucd: getUcdEntry(cp) };
    }

    const ucd = getUcdEntry(cp);
    if (ucd && (ucd.unassigned || ucd.cat === "Cn")) {
      return { status: "unassigned", ucd };
    }

    const isTofu = tofuChecker ? tofuChecker(cp) : detectTofu(cp, fontName);
    if (isTofu) {
      return { status: ucd ? "missing-glyph" : "tofu-unknown", ucd };
    }
    return { status: "ok", ucd };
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

  // --- 평면표, 로드맵 구분 & 타일 상태 스타일 동적 주입 ---
  function injectPlaneTableStyles() {
    if (document.getElementById("plane-table-styles")) return;
    const style = document.createElement("style");
    style.id = "plane-table-styles";
    style.textContent = `
      /* 랜덤 추천 칩 & 카드 우측 하단 아이콘 전용 교체 버튼 */
      .chip .chip-glyph {
        display: inline-block;
        margin-right: 3px;
        font-size: 1em;
        line-height: 1;
        vertical-align: middle;
      }
      .preset-refresh-bar {
        display: flex;
        justify-content: flex-end;
        align-items: center;
        margin-top: 8px;
        margin-bottom: -4px;
      }
      .preset-refresh-icon-btn {
        width: 32px;
        height: 32px;
        padding: 0;
        border-radius: 50%;
        border: 1px solid var(--border);
        background: var(--surface-2);
        color: var(--accent);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: border-color 0.15s ease, background 0.15s ease, transform 0.12s ease;
      }
      .preset-refresh-icon-btn:hover {
        border-color: var(--accent);
        background: rgba(96, 165, 250, 0.16);
      }
      .preset-refresh-icon-btn:active {
        transform: scale(0.92);
      }
      .preset-refresh-icon-btn svg {
        transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
      }

      /* 초대형 문자 타일 이탈 방지 + 4단계 상태 구분 */
      .block-tile {
        display: flex !important;
        flex-direction: column !important;
        align-items: center !important;
        justify-content: space-between !important;
        overflow: hidden !important;
        min-width: 0 !important;
        position: relative !important;
      }
      .block-tile .tile-glyph {
        flex: 1 1 auto;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        white-space: nowrap;
        line-height: 1.05;
        transform-origin: center center;
        will-change: transform;
      }
      .block-tile .tile-code {
        position: relative;
        z-index: 2;
        flex-shrink: 0;
        margin-top: 2px;
      }
      .block-tile .meaning-dot { z-index: 3; }

      /* 미할당 vs 글리프 누락 vs 비문자 타일 스타일 */
      .block-tile.tile-unassigned {
        opacity: 0.48;
        border-style: dashed !important;
        background: transparent !important;
      }
      .block-tile.tile-unassigned:hover { opacity: 0.85; }
      .block-tile.tile-unassigned .tile-glyph {
        font-size: 1.15rem !important;
        color: var(--text-muted);
        font-family: ui-monospace, Menlo, monospace !important;
      }
      .block-tile.tile-missing {
        border: 1px dashed rgba(251, 191, 36, 0.72) !important;
        background: rgba(251, 191, 36, 0.08) !important;
      }
      .block-tile.tile-missing .tile-glyph {
        font-size: 1.15rem !important;
        color: #fbbf24;
        font-family: ui-monospace, Menlo, monospace !important;
      }
      .block-tile .missing-dot {
        position: absolute;
        top: 3px;
        left: 4px;
        font-size: 0.6rem;
        line-height: 1;
        color: #fbbf24;
        z-index: 3;
      }
      .block-tile.tile-nonchar {
        opacity: 0.52;
        border: 1px dashed rgba(148, 163, 184, 0.5) !important;
      }
      .block-tile.tile-nonchar .tile-glyph {
        font-size: 1.05rem !important;
        color: var(--danger);
        font-family: ui-monospace, Menlo, monospace !important;
      }
      .block-tile.tile-pua {
        border: 1px dashed rgba(96, 165, 250, 0.5) !important;
      }
      .block-tile.tile-pua .tile-glyph {
        font-size: 0.74rem !important;
        color: var(--accent);
        font-weight: 800;
        font-family: ui-monospace, Menlo, monospace !important;
      }

      /* 상세 뷰 상태 배지 & 안내 박스 */
      .badge-unassigned {
        background: rgba(148, 163, 184, 0.16) !important;
        border-color: rgba(148, 163, 184, 0.45) !important;
        color: var(--text-muted) !important;
      }
      .badge-missing {
        background: rgba(251, 191, 36, 0.16) !important;
        border-color: rgba(251, 191, 36, 0.6) !important;
        color: #fbbf24 !important;
      }
      .warning-box.info-unassigned {
        border-color: rgba(148, 163, 184, 0.45) !important;
        background: rgba(148, 163, 184, 0.1) !important;
        color: var(--text) !important;
      }
      .warning-box.info-roadmap {
        border-color: rgba(167, 139, 250, 0.6) !important;
        background: rgba(139, 92, 246, 0.12) !important;
        color: var(--text) !important;
      }
      .warning-box.info-pua {
        border-color: rgba(96, 165, 250, 0.5) !important;
        background: rgba(96, 165, 250, 0.1) !important;
        color: var(--text) !important;
      }
      .tile-legend {
        margin-top: 6px;
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        font-size: 0.72rem;
        color: var(--text-muted);
      }

      /* 평면표 스위치 & 테이블 */
      .block-mode-switch {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 6px;
        padding: 4px;
        background: var(--surface-2);
        border: 1px solid var(--border);
        border-radius: 11px;
      }
      .mode-btn {
        padding: 8px 10px;
        border: none;
        border-radius: 8px;
        background: transparent;
        color: var(--text-muted);
        font-size: 0.82rem;
        font-weight: 700;
        cursor: pointer;
        transition: background 0.15s ease, color 0.15s ease;
      }
      .mode-btn.active {
        background: linear-gradient(135deg, var(--accent), var(--accent-2));
        color: #ffffff;
      }
      .plane-scroll-hint {
        font-size: 0.72rem;
        color: var(--text-muted);
        text-align: center;
        margin-bottom: 6px;
      }
      .plane-scroll {
        overflow-x: auto;
        -webkit-overflow-scrolling: touch;
        border-radius: 12px;
        border: 1px solid var(--border);
        background: var(--surface-2);
      }
      .plane-table {
        width: 100%;
        min-width: 660px;
        border-collapse: collapse;
        text-align: center;
        font-size: 0.73rem;
        line-height: 1.35;
      }
      .plane-table th, .plane-table td {
        border: 1px solid var(--border);
        padding: 5px 4px;
      }
      .plane-title-row th {
        background: linear-gradient(135deg, #4338ca, #2563eb);
        color: #ffffff;
        font-size: 0.82rem;
        font-weight: 800;
        padding: 8px 6px;
      }
      .plane-group-row th {
        background: rgba(67, 56, 202, 0.32);
        color: var(--text);
        font-weight: 700;
      }
      .plane-head-row th {
        background: rgba(59, 130, 246, 0.18);
        color: var(--text);
        font-weight: 700;
      }
      .plane-head-row small {
        display: block;
        font-size: 0.65rem;
        color: var(--text-muted);
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      }
      .plane-sub-row th {
        background: var(--surface);
        color: var(--text-muted);
        font-size: 0.67rem;
        font-weight: 600;
        padding: 6px 4px;
      }
      .plane-cell {
        position: relative;
        cursor: pointer;
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-weight: 700;
        color: var(--warning);
        background: var(--surface);
        transition: background 0.12s ease, transform 0.08s ease;
        user-select: none;
      }
      .plane-cell:hover {
        background: rgba(96, 165, 250, 0.18);
      }
      .plane-cell.unassigned {
        color: var(--danger);
        opacity: 0.62;
        text-decoration: line-through;
      }
      .plane-cell.roadmap-reserved {
        background: repeating-linear-gradient(
          -45deg,
          rgba(139, 92, 246, 0.16),
          rgba(139, 92, 246, 0.16) 5px,
          rgba(139, 92, 246, 0.06) 5px,
          rgba(139, 92, 246, 0.06) 10px
        ) !important;
        color: #c4b5fd !important;
        border: 1px dashed rgba(167, 139, 250, 0.85) !important;
        text-decoration: none !important;
        opacity: 1 !important;
      }
      .plane-cell.roadmap-reserved small {
        display: block;
        font-family: inherit;
        font-size: 0.58rem;
        font-weight: 700;
        color: #a78bfa;
        line-height: 1.1;
      }
      .plane-cell.roadmap-partial::after {
        content: "";
        position: absolute;
        top: 3px;
        right: 3px;
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background: #a78bfa;
      }
      .plane-cell.plane-pua {
        color: var(--accent);
        font-family: inherit;
        font-size: 0.72rem;
        line-height: 1.45;
      }
      .plane-cell.plane-pua small {
        display: block;
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 0.65rem;
        color: var(--text-muted);
        margin-top: 2px;
      }
      .plane-cell.active-cell {
        background: rgba(96, 165, 250, 0.28) !important;
        color: var(--text) !important;
        outline: 2px solid var(--accent);
        outline-offset: -2px;
        opacity: 1 !important;
      }
      .plane-empty {
        background: var(--surface-2);
        color: var(--text-muted);
        font-size: 0.72rem;
      }
      .plane-legend-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 6px;
        margin-top: 7px;
        font-size: 0.72rem;
        color: var(--text-muted);
      }
      .plane-legend-items {
        display: flex;
        flex-wrap: wrap;
        gap: 9px;
        align-items: center;
      }
      .plane-legend-dot {
        display: inline-block;
        width: 8px;
        height: 8px;
        border-radius: 2px;
        margin-right: 3px;
        vertical-align: middle;
      }
      .plane-subblocks {
        margin-top: 10px;
        padding: 11px 12px;
        border-radius: 12px;
        border: 1px solid var(--border);
        background: var(--surface-2);
      }
      .plane-subblocks-title {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 6px;
        font-size: 0.8rem;
        font-weight: 700;
        margin-bottom: 8px;
      }
      .plane-subblocks-list {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .subblock-chip {
        padding: 6px 10px;
        border-radius: 9px;
        border: 1px solid var(--border);
        background: var(--surface);
        color: var(--text);
        font-size: 0.76rem;
        font-weight: 600;
        cursor: pointer;
        text-align: left;
      }
      .subblock-chip:hover { border-color: var(--accent); }
      .subblock-chip.active {
        border-color: var(--accent);
        background: rgba(96, 165, 250, 0.18);
        color: var(--accent);
      }
      .plane-roadmap-box {
        margin-top: 10px;
        padding: 10px 11px;
        border-radius: 10px;
        border: 1px dashed rgba(167, 139, 250, 0.75);
        background: rgba(139, 92, 246, 0.09);
      }
      .plane-roadmap-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 6px;
        font-size: 0.78rem;
        font-weight: 800;
        color: #c4b5fd;
        margin-bottom: 7px;
      }
      .plane-roadmap-item {
        padding: 7px 9px;
        border-radius: 8px;
        background: var(--surface);
        border: 1px solid var(--border);
        margin-bottom: 6px;
        font-size: 0.76rem;
      }
      .plane-roadmap-item:last-child { margin-bottom: 0; }
      .plane-roadmap-item-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 4px;
        margin-bottom: 3px;
      }
      .plane-roadmap-item strong { color: #c4b5fd; }
      .plane-roadmap-item code {
        font-size: 0.7rem;
        color: var(--text-muted);
      }
      .plane-roadmap-item p {
        margin: 0 0 6px;
        color: var(--text-muted);
        line-height: 1.45;
      }
    `;
    document.head.appendChild(style);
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
    const base = (cp & ~0xFF).toString(16).toUpperCase().padStart(4, "0");
    return {
      pdfCode: `U${base}`,
      blockName: "유니코드 공식 차트",
      url: `https://www.unicode.org/charts/PDF/U${base}.pdf`
    };
  }

  // --- Google Noto 웹폰트 동적 로딩 ---
  async function loadNotoFont(fontName, sampleText) {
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
          document.fonts.load(`64px "${cleanName}"`, sampleText || "A"),
          new Promise((resolve) => setTimeout(resolve, 2600))
        ]);
      } catch {}
    }
    return cleanName;
  }

  // --- 고속 배치 토푸 감지기 ---
  function createTofuChecker(fontName) {
    try {
      const size = 40;
      const c = document.createElement("canvas");
      c.width = size;
      c.height = size;
      const ctx = c.getContext("2d", { willReadFrequently: true });
      const fontSpec = `28px "${fontName}", "Noto Sans", "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`;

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

      const ref1 = renderAlpha(String.fromCodePoint(0x10FFFD));
      const ref2 = renderAlpha(String.fromCodePoint(0x0378));

      const isSame = (a, b) => {
        if (Math.abs(a.nonZero - b.nonZero) > 6) return false;
        let diff = 0;
        for (let i = 0; i < a.alpha.length; i++) {
          if (Math.abs(a.alpha[i] - b.alpha[i]) > 25) diff++;
          if (diff > 10) return false;
        }
        return true;
      };

      return (cp) => {
        if (isControlOrInvisible(cp) || cp === 0x0020 || cp === 0x3000) return false;
        const ch = safeChar(cp);
        if (!ch) return true;
        const target = renderAlpha(ch);
        if (target.nonZero === 0) return true;
        return isSame(target, ref1) || isSame(target, ref2);
      };
    } catch {
      return () => false;
    }
  }

  function detectTofu(cp, fontName) {
    return createTofuChecker(fontName)(cp);
  }

  // --- 캔버스 렌더링 (상태별 시각화 + 가로·세로 자동 맞춤) ---
  function drawGlyphCanvas(canvas, cp, fontName, { transparent = false, guides = true, status = "ok" } = {}) {
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    const isDark = document.documentElement.getAttribute("data-theme") !== "light";

    ctx.clearRect(0, 0, w, h);

    if (!transparent) {
      ctx.fillStyle = isDark ? "#0f172a" : "#ffffff";
      ctx.fillRect(0, 0, w, h);
    }

    if (guides && !transparent) {
      ctx.save();
      ctx.strokeStyle = isDark ? "rgba(148, 163, 184, 0.14)" : "rgba(15, 23, 42, 0.08)";
      ctx.lineWidth = 1;
      for (let i = 1; i < 8; i++) {
        const pos = (w / 8) * i;
        ctx.beginPath(); ctx.moveTo(pos, 0); ctx.lineTo(pos, h); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, pos); ctx.lineTo(w, pos); ctx.stroke();
      }
      ctx.strokeStyle = "rgba(248, 113, 113, 0.45)";
      ctx.setLineDash([6, 6]);
      ctx.beginPath(); ctx.moveTo(w / 2, 0); ctx.lineTo(w / 2, h); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, h / 2); ctx.lineTo(w, h / 2); ctx.stroke();
      ctx.strokeStyle = "rgba(96, 165, 250, 0.45)";
      ctx.beginPath(); ctx.moveTo(0, h * 0.76); ctx.lineTo(w, h * 0.76); ctx.stroke();
      ctx.restore();
    }

    const drawStatusCard = ({ stroke, icon, title, sub, extra = "" }) => {
      ctx.save();
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 4;
      ctx.setLineDash([12, 8]);
      ctx.strokeRect(56, 66, w - 112, h - 132);
      ctx.setLineDash([]);

      ctx.fillStyle = stroke;
      ctx.font = "800 84px ui-monospace, Menlo, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(icon, w / 2, h / 2 - 44);

      ctx.font = "800 24px ui-monospace, Menlo, monospace";
      ctx.fillText(title, w / 2, h / 2 + 26);

      ctx.fillStyle = isDark ? "#94a3b8" : "#475569";
      ctx.font = "600 20px 'Noto Sans KR', sans-serif";
      ctx.fillText(sub, w / 2, h / 2 + 64);

      if (extra) {
        ctx.fillStyle = "#c4b5fd";
        ctx.font = "700 17px 'Noto Sans KR', sans-serif";
        ctx.fillText(extra, w / 2, h / 2 + 98);
      }
      ctx.restore();
    };

    if (status === "control" || isControlOrInvisible(cp)) {
      const tag = getInvisibleTag(cp);
      drawStatusCard({
        stroke: "#f87171",
        icon: tag,
        title: formatCode(cp),
        sub: "제어 · 투명 문자"
      });
      return;
    }

    if (status === "unassigned") {
      const rm = window.SMP_ROADMAP?.findReservation(cp);
      drawStatusCard({
        stroke: rm ? "#a78bfa" : "#94a3b8",
        icon: "∅",
        title: "UNASSIGNED",
        sub: `${formatCode(cp)} · 미할당 코드`,
        extra: rm ? `🗺️ 예약: ${rm.koName.slice(0, 18)}` : ""
      });
      return;
    }

    if (status === "missing-glyph") {
      drawStatusCard({
        stroke: "#fbbf24",
        icon: "□",
        title: "NO FONT GLYPH",
        sub: `${formatCode(cp)} · 글리프 누락 (실존 문자)`,
        extra: "아래 공식 PDF 차트에서 원본 확인"
      });
      return;
    }

    if (status === "nonchar") {
      drawStatusCard({
        stroke: "#f87171",
        icon: "⊘",
        title: "NONCHARACTER",
        sub: `${formatCode(cp)} · 비문자 (영구 예약)`
      });
      return;
    }

    if (status === "surrogate") {
      drawStatusCard({
        stroke: "#94a3b8",
        icon: "⇄",
        title: "SURROGATE",
        sub: `${formatCode(cp)} · UTF-16 서로게이트`
      });
      return;
    }

    if (status === "pua-empty") {
      drawStatusCard({
        stroke: "#60a5fa",
        icon: "✎",
        title: "PRIVATE USE",
        sub: `${formatCode(cp)} · 사용자 자유 영역 (PUA)`
      });
      return;
    }

    const fgColor = transparent ? "#111827" : (isDark ? "#f8fafc" : "#0f172a");
    const ch = safeChar(cp);
    ctx.save();
    ctx.fillStyle = fgColor;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    let fontSize = 210;
    const fontStack = `"${fontName}", "Noto Sans", "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`;
    ctx.font = `${fontSize}px ${fontStack}`;

    const metrics = ctx.measureText(ch);
    const inkW = Math.max(
      metrics.width || 0,
      (metrics.actualBoundingBoxLeft || 0) + (metrics.actualBoundingBoxRight || 0)
    );
    const inkH = (metrics.actualBoundingBoxAscent || 0) + (metrics.actualBoundingBoxDescent || 0);
    const maxW = w * 0.80;
    const maxH = h * 0.78;
    const ratio = Math.min(
      inkW > maxW ? maxW / inkW : 1,
      inkH > maxH ? maxH / inkH : 1,
      1
    );

    let drawY = h / 2 + 8;
    if (ratio < 1) {
      fontSize = Math.max(36, Math.floor(fontSize * ratio));
      ctx.font = `${fontSize}px ${fontStack}`;
      const m2 = ctx.measureText(ch);
      if (m2.actualBoundingBoxAscent !== undefined && m2.actualBoundingBoxDescent !== undefined) {
        drawY = h / 2 + (m2.actualBoundingBoxAscent - m2.actualBoundingBoxDescent) / 2;
      }
    }

    ctx.fillText(ch, w / 2, drawY);
    ctx.restore();
  }

  // --- 블록 갤러리 초대형 글자 자동 축소 (Auto-Fit) ---
  function fitBlockTileGlyphs(grid, fontName) {
    const tiles = grid.querySelectorAll(".block-tile");
    if (!tiles.length) return;

    const sampleEl = grid.querySelector(".tile-glyph[data-special='0']") || tiles[0].querySelector(".tile-glyph");
    if (!sampleEl) return;

    const baseFontSize = parseFloat(window.getComputedStyle(sampleEl).fontSize) || 26;
    const measureCanvas = document.createElement("canvas");
    const mctx = measureCanvas.getContext("2d");
    const fontStack = `"${fontName}", "Noto Sans", "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`;
    mctx.font = `${baseFontSize}px ${fontStack}`;

    tiles.forEach((tile) => {
      const glyphEl = tile.querySelector(".tile-glyph");
      if (!glyphEl) return;
      glyphEl.style.transform = "";

      const ch = glyphEl.textContent || "";
      if (!ch) return;

      const tileW = tile.clientWidth || 64;
      const tileH = tile.clientHeight || 74;
      const codeEl = tile.querySelector(".tile-code");
      const codeH = codeEl ? codeEl.offsetHeight : 16;

      const maxW = Math.max(24, tileW - 10);
      const maxH = Math.max(22, tileH - codeH - 14);

      if (glyphEl.dataset.special === "1") {
        const w = glyphEl.scrollWidth || 0;
        if (w > maxW) {
          glyphEl.style.transform = `scale(${Math.max(0.45, maxW / w).toFixed(3)})`;
        }
        return;
      }

      const m = mctx.measureText(ch);
      const inkW = (m.actualBoundingBoxLeft !== undefined && m.actualBoundingBoxRight !== undefined)
        ? (m.actualBoundingBoxLeft + m.actualBoundingBoxRight)
        : (m.width || 0);
      const inkH = (m.actualBoundingBoxAscent !== undefined && m.actualBoundingBoxDescent !== undefined)
        ? (m.actualBoundingBoxAscent + m.actualBoundingBoxDescent)
        : baseFontSize;

      const measuredW = Math.max(glyphEl.scrollWidth || 0, m.width || 0, inkW);
      const measuredH = Math.max(inkH, baseFontSize * 0.85);

      const scaleX = measuredW > maxW ? maxW / measuredW : 1;
      const scaleY = measuredH > maxH ? maxH / measuredH : 1;
      const scale = Math.min(scaleX, scaleY, 1);

      if (scale < 0.96) {
        const clamped = Math.max(0.22, scale);
        let shiftY = 0;
        if (m.actualBoundingBoxAscent !== undefined && m.actualBoundingBoxDescent !== undefined) {
          const descentExcess = m.actualBoundingBoxDescent - baseFontSize * 0.25;
          if (descentExcess > 2) {
            shiftY = -Math.min(6, descentExcess * clamped * 0.45);
          }
        }
        glyphEl.style.transform = shiftY
          ? `translateY(${shiftY.toFixed(1)}px) scale(${clamped.toFixed(3)})`
          : `scale(${clamped.toFixed(3)})`;
      }
    });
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
    const roadmapRes = window.SMP_ROADMAP?.findReservation(cp) || null;

    if (updateHash && location.hash !== `#${codeStr}`) {
      history.replaceState(null, "", `#${codeStr}`);
    }

    const targetFont = block && block.font ? block.font : "Noto Sans";
    activeFontName = targetFont;
    $("char-code-display").textContent = codeStr;
    $("font-status-badge").textContent = `⏳ ${targetFont} 로딩...`;
    $("font-status-badge").className = "badge";

    await loadNotoFont(targetFont, ch);
    const { status, ucd } = classifyCodePoint(cp, targetFont);
    currentVisualStatus = status;

    if (meaningEntry) {
      $("char-name-display").textContent = meaningEntry.ko;
      $("char-en-name").textContent = meaningEntry.en;
    } else if (hangulInfo) {
      $("char-name-display").textContent = hangulInfo.title;
      $("char-en-name").textContent = `HANGUL SYLLABLE (${hangulInfo.reading})`;
    } else if (status === "unassigned") {
      $("char-name-display").textContent = roadmapRes
        ? `미할당 · ${roadmapRes.koName} 예약`
        : `미할당 코드포인트 (${codeStr})`;
      $("char-en-name").textContent = roadmapRes
        ? `SMP ROADMAP RESERVED — ${roadmapRes.enName}`
        : `UNASSIGNED CODE POINT (${codeStr})`;
    } else if (status === "nonchar") {
      $("char-name-display").textContent = `비문자 — Noncharacter (${codeStr})`;
      $("char-en-name").textContent = "PERMANENTLY RESERVED NONCHARACTER";
    } else if (status === "surrogate") {
      $("char-name-display").textContent = `UTF-16 서로게이트 (${codeStr})`;
      $("char-en-name").textContent = "UTF-16 SURROGATE CODE POINT";
    } else if (status === "pua-empty" || status === "pua-rendered") {
      $("char-name-display").textContent = `사용자 자유 영역 — PUA (${codeStr})`;
      $("char-en-name").textContent = block ? `${block.name} (${codeStr})` : `PRIVATE USE AREA (${codeStr})`;
    } else if (status === "control") {
      $("char-name-display").textContent = `제어 · 투명 문자 (${getInvisibleTag(cp)})`;
      $("char-en-name").textContent = ucd?.name || (block ? block.name : "Control / Format Character");
    } else {
      $("char-name-display").textContent = block ? `${block.koName} 문자` : `유니코드 문자 ${codeStr}`;
      $("char-en-name").textContent = ucd?.name || (block ? `${block.name} (${codeStr})` : codeStr);
    }

    drawGlyphCanvas($("glyph-canvas"), cp, targetFont, { transparent: false, guides: showGuides, status });

    const tofuBox = $("tofu-warning");
    tofuBox.className = "warning-box hidden";

    if (status === "unassigned") {
      $("font-status-badge").textContent = roadmapRes ? `🗺️ 미할당 · 로드맵 예약` : `∅ 미할당 코드 (문자 없음)`;
      $("font-status-badge").className = "badge badge-unassigned";
      tofuBox.className = roadmapRes ? "warning-box info-roadmap" : "warning-box info-unassigned";
      tofuBox.innerHTML = roadmapRes
        ? `<strong>🗺️ SMP 로드맵 예약 구역 (${escapeHTML(roadmapRes.range)})</strong><br/>아직 유니코드에 미할당된 빈 자리이며, <strong>${escapeHTML(roadmapRes.koName)}</strong> 등재를 위해 예약되어 있습니다. ${escapeHTML(roadmapRes.desc)} <button id="btn-inline-roadmap" class="btn btn-sm" type="button" style="margin-top:6px;">🗺️ SMP 로드맵에서 보기 →</button>`
        : `<strong>∅ 미할당 코드포인트입니다.</strong> 폰트가 깨진 것이 아니라 유니코드 공식 표준(UCD)에 아직 글자가 배정되지 않은 빈 자리입니다.`;
      $("btn-inline-roadmap")?.addEventListener("click", () => {
        window.SMP_ROADMAP?.openRoadmapTab(roadmapRes.zoneId);
      });
    } else if (status === "missing-glyph") {
      $("font-status-badge").textContent = `⚠️ 글리프 누락 (실존 문자)`;
      $("font-status-badge").className = "badge badge-missing";
      tofuBox.className = "warning-box";
      tofuBox.innerHTML = `<strong>⚠️ 실존 문자지만 폰트 글리프가 누락되었습니다.</strong><br/>유니코드에 정식 등재된 <code>${escapeHTML(ucd?.name || codeStr)}</code> 문자이나, 현재 기기와 <strong>${escapeHTML(targetFont)}</strong> 웹폰트에 자형이 빠져 있습니다. 아래 <strong>공식 PDF 차트</strong>에서 100% 원본 모양을 확인하세요!`;
    } else if (status === "tofu-unknown") {
      $("font-status-badge").textContent = `⚠️ 토푸 감지 (UCD 확인 중)`;
      $("font-status-badge").className = "badge badge-extinct";
      tofuBox.className = "warning-box";
      tofuBox.innerHTML = `글리프가 표시되지 않았습니다. 공식 UCD를 불러와 미할당 코드인지, 폰트 누락인지 확인하는 중입니다. 아래 <strong>공식 PDF 차트</strong>에서도 확인할 수 있습니다.`;
    } else if (status === "nonchar") {
      $("font-status-badge").textContent = `⊘ 비문자 (Noncharacter)`;
      $("font-status-badge").className = "badge badge-control";
      tofuBox.className = "warning-box info-unassigned";
      tofuBox.innerHTML = `<strong>⊘ 영구 비문자 구역입니다.</strong> 프로그램 내부 처리용으로 예약되어 앞으로도 영원히 문자가 배정되지 않습니다.`;
    } else if (status === "surrogate") {
      $("font-status-badge").textContent = `⇄ UTF-16 서로게이트`;
      $("font-status-badge").className = "badge badge-control";
      tofuBox.className = "warning-box info-unassigned";
      tofuBox.innerHTML = `<strong>⇄ UTF-16 서로게이트 코드입니다.</strong> Plane 1~16 문자를 16비트 쌍으로 인코딩하기 위한 특수 영역이라 단독 문자가 존재하지 않습니다.`;
    } else if (status === "pua-empty" || status === "pua-rendered") {
      $("font-status-badge").textContent = `✎ 사용자 자유 영역 (PUA)`;
      $("font-status-badge").className = "badge badge-symbol";
      tofuBox.className = "warning-box info-pua";
      tofuBox.innerHTML = `<strong>✎ 사용자 자유 영역(PUA)입니다.</strong> 공식 표준 글자가 없는 빈 도화지로, 커스텀 아이콘·게임 폰트·창작 인공문자 제작자가 자유롭게 배정해 씁니다.`;
    } else if (status === "control") {
      $("font-status-badge").textContent = `👻 투명·제어 시각화`;
      $("font-status-badge").className = "badge badge-control";
    } else {
      $("font-status-badge").textContent = `✅ ${targetFont} 적용`;
      $("font-status-badge").className = "badge badge-living";
    }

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
        ? `이 글자는 '${block.koName}' 영역에 속합니다. 개별 상세 뜻이 사전에 아직 등록되지 않은 문자이므로, 아래 AI 해독이나 외부 사전·공식 PDF 차트에서 정확한 명칭과 뜻을 확인해 보세요.`
        : `내장 사전에 개별 뜻이 등록되지 않은 유니코드(${codeStr})입니다. 아래 AI 해독이나 외부 사전 버튼으로 정밀 정보를 조회해 보세요.`;
    }

    const extLinks = $("external-links");
    const wikiUrl = `https://en.wiktionary.org/wiki/${encodeURIComponent(ch)}`;
    const cpUrl = `https://codepoints.net/${codeStr}`;
    const pngUrl = `https://www.fileformat.info/info/unicode/char/${hex.toLowerCase()}/index.htm`;
    extLinks.innerHTML = `
      <a class="btn btn-sm" href="${cpUrl}" target="_blank" rel="noopener">🔎 Codepoints 상세</a>
      <a class="btn btn-sm" href="${pngUrl}" target="_blank" rel="noopener">🖼️ FileFormat (PNG)</a>
      ${!isControlOrInvisible(cp) && status !== "unassigned" ? `<a class="btn btn-sm" href="${wikiUrl}" target="_blank" rel="noopener">📚 위키낱말사전</a>` : ""}
    `;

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
      rawRange = null;
      currentBlockIdx = index;
      currentBlockPage = Math.floor((cp - block.start) / PAGE_SIZE);
    } else if (roadmapRes) {
      $("script-title").textContent = `🗺️ SMP 로드맵 예약 — ${roadmapRes.koName}`;
      $("script-era").textContent = `상태: ${roadmapRes.stage} (미할당)`;
      $("script-region").textContent = `예약 범위: U+${roadmapRes.range}`;
      $("script-desc").textContent = roadmapRes.desc;
      $("script-status-badge").textContent = "🗺️ 로드맵 예약";
      $("script-status-badge").className = "badge badge-symbol";
      $("btn-jump-block-tab").classList.add("hidden");
    } else {
      $("script-title").textContent = "🗺️ 기타 유니코드 영역";
      $("script-era").textContent = "유니코드 표준 수록";
      $("script-region").textContent = "전 세계 / 미분류 블록";
      $("script-desc").textContent = "백과사전에 개별 지역 정보가 등록되지 않은 확장 유니코드 영역입니다. 공식 PDF 차트나 평면표에서 주변 문자를 탐색해 보세요.";
      $("script-status-badge").textContent = "유니코드";
      $("script-status-badge").className = "badge";
      $("btn-jump-block-tab").classList.add("hidden");
    }
    updateMapLocation(block);

    const pdfInfo = findPdfInfo(cp, block);
    $("pdf-block-label").textContent = `${pdfInfo.pdfCode}.pdf`;
    $("btn-open-pdf").href = pdfInfo.url;
    if (pdfPreviewOpen) {
      $("pdf-iframe").src = `https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(pdfInfo.url)}`;
    } else {
      $("pdf-iframe").src = "";
    }

    renderDevCodes(cp);
    updateBookmarkButton();
    if (pushHistory) addToRecent(cp);
  }

  // --- 입력 문자열 파싱 ---
  function handleUserInput(rawText) {
    const text = rawText ?? $("char-input").value;
    if (!text) return;

    const trimmed = text.trim();
    const codeMatch = trimmed.match(/^(?:U\+|0x|\\u\{?|&#x)([0-9A-Fa-f]{1,6})\}?;?$/i);
    if (codeMatch) {
      $("string-strip-card").classList.add("hidden");
      const parsed = parseInt(codeMatch[1], 16);
      inspectCodePoint(parsed);
      return;
    }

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

  // --- 랜덤 유니코드 뽑기 ---
  function pickRandomCodePoint(category) {
    if (category === "hieroglyphs") {
      return pickRandomMeaningCP({ excludeControl: true });
    }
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

  // =========================================================
  // 유니코드 평면표 (목록형 + 평면표 + SMP 로드맵 구분 표시)
  // =========================================================
  function makeRangeObj(id, label, start, end, unassigned = false) {
    const obj = { id, label, start, end, unassigned };
    PLANE_RANGES.push(obj);
    return obj;
  }

  function findPlaneRangeForCP(cp) {
    return PLANE_RANGES.find((r) => cp >= r.start && cp <= r.end) || null;
  }

  function getOverlappingBlocks(rangeObj) {
    const matches = [];
    BLOCKS.forEach((b, idx) => {
      if (b.start <= rangeObj.end && b.end >= rangeObj.start) {
        matches.push({ block: b, index: idx });
      }
    });
    return matches;
  }

  function buildPlaneTableUI() {
    injectPlaneTableStyles();
    const toolbar = document.querySelector("#tab-block .block-toolbar");
    const selector = $("block-selector");
    if (!toolbar || !selector || $("block-mode-switch")) return;

    const switcher = document.createElement("div");
    switcher.id = "block-mode-switch";
    switcher.className = "block-mode-switch";
    switcher.innerHTML = `
      <button type="button" class="mode-btn" data-mode="list">📋 목록으로 선택</button>
      <button type="button" class="mode-btn" data-mode="plane">🗺️ 평면 표로 선택</button>
    `;
    switcher.querySelectorAll(".mode-btn").forEach((btn) => {
      btn.addEventListener("click", () => setBlockViewMode(btn.dataset.mode));
    });
    toolbar.insertBefore(switcher, selector);

    const planeWrap = document.createElement("div");
    planeWrap.id = "plane-table-wrap";

    const hint = document.createElement("div");
    hint.className = "plane-scroll-hint";
    hint.textContent = "← 표를 좌우로 밀어 Plane 0 ~ 16 전체 구역과 SMP 로드맵 예약 구역을 탐색하세요 →";
    planeWrap.appendChild(hint);

    const scrollBox = document.createElement("div");
    scrollBox.className = "plane-scroll";

    const table = document.createElement("table");
    table.className = "plane-table";
    table.innerHTML = `
      <thead>
        <tr class="plane-title-row">
          <th colspan="11">유니코드 문자 집합의 문자 평면 &amp; SMP 로드맵 (눌러서 이동)</th>
        </tr>
        <tr class="plane-group-row">
          <th colspan="2">기본</th>
          <th colspan="9">보조</th>
        </tr>
        <tr class="plane-head-row">
          <th colspan="2">Plane 0<small>0000~FFFF</small></th>
          <th colspan="2">Plane 1<small>10000~1FFFF</small></th>
          <th colspan="2">Plane 2<small>20000~2FFFF</small></th>
          <th colspan="2">Plane 3<small>30000~3FFFF</small></th>
          <th>Planes 4–13<small>40000~DFFFF</small></th>
          <th>Plane 14<small>E0000~EFFFF</small></th>
          <th>Planes 15–16<small>F0000~10FFFF</small></th>
        </tr>
        <tr class="plane-sub-row">
          <th colspan="2">기본 다국어 평면<br/>BMP</th>
          <th colspan="2">보조 다국어 평면<br/>SMP · 로드맵</th>
          <th colspan="2">보조 표의문자 평면<br/>SIP</th>
          <th colspan="2">3차 표의문자 평면<br/>TIP</th>
          <th>(사용 안 함)</th>
          <th>보조 특수 목적<br/>SSP</th>
          <th>사용자 자유 영역<br/>PUA</th>
        </tr>
      </thead>
      <tbody id="plane-table-body"></tbody>
    `;

    const tbody = table.querySelector("#plane-table-body");
    const createCell = (rangeObj, customHTML = null, extraClass = "", rowSpan = 1) => {
      const td = document.createElement("td");
      const rmZone = window.SMP_ROADMAP?.getZone(rangeObj.id) || null;
      const isRmReserved = rmZone && rmZone.status === "reserved";
      const isRmPartial = rmZone && rmZone.status === "partial";

      const cls = [
        "plane-cell",
        isRmReserved ? "roadmap-reserved" : (rangeObj.unassigned ? "unassigned" : ""),
        isRmPartial ? "roadmap-partial" : "",
        extraClass
      ].filter(Boolean).join(" ");

      td.className = cls;
      td.dataset.rangeId = rangeObj.id;
      if (rowSpan > 1) td.rowSpan = rowSpan;

      if (customHTML) {
        td.innerHTML = customHTML;
      } else if (isRmReserved) {
        td.innerHTML = `${escapeHTML(rangeObj.label)}<small>예약</small>`;
      } else {
        td.textContent = rangeObj.label;
      }

      td.title = isRmReserved
        ? `${rangeObj.label} — SMP 로드맵 예약 구역: ${rmZone.title}`
        : isRmPartial
          ? `${rangeObj.label} (${formatCode(rangeObj.start)}~${formatCode(rangeObj.end)}) · SMP 로드맵 예약 포함`
          : `${rangeObj.label} (${formatCode(rangeObj.start)}~${formatCode(rangeObj.end)})`;

      td.addEventListener("click", () => selectPlaneRange(rangeObj, { autoLoad: true }));
      return td;
    };

    const p14Range = makeRangeObj("E0XXX", "E0XXX", 0xE0000, 0xE0FFF, false);
    const p15Range = makeRangeObj("PUA-A", "15: PUA-A", 0xF0000, 0xFFFFF, false);
    const p16Range = makeRangeObj("PUA-B", "16: PUA-B", 0x100000, 0x10FFFF, false);

    for (let r = 0; r < 8; r++) {
      const tr = document.createElement("tr");

      const p0L = r.toString(16).toUpperCase();
      const p0R = (r + 8).toString(16).toUpperCase();
      tr.appendChild(createCell(makeRangeObj(`${p0L}XXX`, `${p0L}XXX`, r * 0x1000, r * 0x1000 + 0xFFF)));
      tr.appendChild(createCell(makeRangeObj(`${p0R}XXX`, `${p0R}XXX`, (r + 8) * 0x1000, (r + 8) * 0x1000 + 0xFFF)));

      const p1L = `1${p0L}XXX`;
      const p1R = `1${p0R}XXX`;
      tr.appendChild(createCell(makeRangeObj(p1L, p1L, 0x10000 + r * 0x1000, 0x10000 + r * 0x1000 + 0xFFF, r === 5)));
      tr.appendChild(createCell(makeRangeObj(p1R, p1R, 0x18000 + r * 0x1000, 0x18000 + r * 0x1000 + 0xFFF, r === 1)));

      const p2L = `2${p0L}XXX`;
      const p2R = `2${p0R}XXX`;
      tr.appendChild(createCell(makeRangeObj(p2L, p2L, 0x20000 + r * 0x1000, 0x20000 + r * 0x1000 + 0xFFF, false)));
      tr.appendChild(createCell(makeRangeObj(p2R, p2R, 0x28000 + r * 0x1000, 0x28000 + r * 0x1000 + 0xFFF, false)));

      const p3L = `3${p0L}XXX`;
      const p3R = `3${p0R}XXX`;
      tr.appendChild(createCell(makeRangeObj(p3L, p3L, 0x30000 + r * 0x1000, 0x30000 + r * 0x1000 + 0xFFF, r >= 4)));
      tr.appendChild(createCell(makeRangeObj(p3R, p3R, 0x38000 + r * 0x1000, 0x38000 + r * 0x1000 + 0xFFF, true)));

      if (r === 0) {
        const empty413 = document.createElement("td");
        empty413.rowSpan = 8;
        empty413.className = "plane-empty";
        empty413.textContent = "문자 없음";
        tr.appendChild(empty413);
      }

      if (r === 0) {
        tr.appendChild(createCell(p14Range));
      } else if (r === 1) {
        const empty14 = document.createElement("td");
        empty14.rowSpan = 7;
        empty14.className = "plane-empty";
        tr.appendChild(empty14);
      }

      if (r === 0) {
        tr.appendChild(createCell(p15Range, "<strong>15: PUA-A</strong><small>F0000–FFFFF</small>", "plane-pua", 4));
      } else if (r === 4) {
        tr.appendChild(createCell(p16Range, "<strong>16: PUA-B</strong><small>100000–10FFFF</small>", "plane-pua", 4));
      }

      tbody.appendChild(tr);
    }

    scrollBox.appendChild(table);
    planeWrap.appendChild(scrollBox);

    const legendBar = document.createElement("div");
    legendBar.className = "plane-legend-bar";
    legendBar.innerHTML = `
      <div class="plane-legend-items">
        <span><i class="plane-legend-dot" style="background:var(--warning);"></i>할당 구역</span>
        <span><i class="plane-legend-dot" style="background:rgba(139,92,246,0.4);border:1px dashed #a78bfa;"></i>SMP 로드맵 예약</span>
        <span><i class="plane-legend-dot" style="background:#a78bfa;border-radius:50%;"></i>일부 예약 포함</span>
        <span><i class="plane-legend-dot" style="background:var(--danger);opacity:0.7;"></i>미할당</span>
      </div>
      ${window.SMP_ROADMAP ? `<button id="btn-plane-open-roadmap" type="button" class="btn btn-sm" style="padding:4px 9px;font-size:0.72rem;">🗺️ SMP 로드맵 전체 →</button>` : ""}
    `;
    planeWrap.appendChild(legendBar);

    const subPanel = document.createElement("div");
    subPanel.id = "plane-subblocks";
    subPanel.className = "plane-subblocks hidden";
    planeWrap.appendChild(subPanel);

    toolbar.insertBefore(planeWrap, $("block-gallery-meta"));

    $("btn-plane-open-roadmap")?.addEventListener("click", () => {
      window.SMP_ROADMAP?.openRoadmapTab(selectedPlaneRange?.id);
    });

    applyBlockViewModeUI();
  }

  function applyBlockViewModeUI() {
    const isPlane = blockViewMode === "plane";
    document.querySelectorAll("#block-mode-switch .mode-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.mode === blockViewMode);
    });
    $("block-selector")?.classList.toggle("hidden", isPlane);
    $("plane-table-wrap")?.classList.toggle("hidden", !isPlane);
  }

  function setBlockViewMode(mode) {
    blockViewMode = mode === "list" ? "list" : "plane";
    saveStorage("unicode_atlas_block_mode", blockViewMode);
    if (blockViewMode === "list" && rawRange) {
      rawRange = null;
      currentBlockPage = 0;
    }
    applyBlockViewModeUI();
    renderBlockGallery();
  }

  function highlightActivePlaneCell() {
    const activeId = selectedPlaneRange ? selectedPlaneRange.id : "";
    document.querySelectorAll("#plane-table-body .plane-cell").forEach((td) => {
      td.classList.toggle("active-cell", td.dataset.rangeId === activeId);
    });
  }

  function renderPlaneSubblocks(rangeObj, matches) {
    const panel = $("plane-subblocks");
    if (!panel || !rangeObj) return;
    panel.classList.remove("hidden");

    const rmZone = window.SMP_ROADMAP?.getZone(rangeObj.id) || null;
    const rangeLabel = `${formatCode(rangeObj.start)}~${formatCode(rangeObj.end)}`;
    const statusText = rmZone && rmZone.status === "reserved"
      ? "🗺️ SMP 로드맵 예약 구역"
      : matches.length
        ? `등록 문자군 ${matches.length}개`
        : "원시 코드 탐색 모드";

    panel.innerHTML = `
      <div class="plane-subblocks-title">
        <span>📍 구역 ${escapeHTML(rangeObj.label)} (${rangeLabel})</span>
        <span style="font-weight:400; color:var(--text-muted); font-size:0.74rem;">${statusText}</span>
      </div>
      <div class="plane-subblocks-list" id="plane-subblocks-list"></div>
      <div id="plane-roadmap-slot"></div>
    `;

    const list = $("plane-subblocks-list");
    matches.forEach(({ block, index }) => {
      const icon = block.status === "extinct" ? "🏺" : block.status === "living" ? "🟢" : block.status === "control" ? "👻" : "✨";
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = `subblock-chip${!rawRange && currentBlockIdx === index ? " active" : ""}`;
      chip.textContent = `${icon} ${block.koName}`;
      chip.addEventListener("click", () => {
        rawRange = null;
        filterMeaningOnly = false;
        currentBlockIdx = index;
        const anchor = Math.max(block.start, rangeObj.start);
        currentBlockPage = Math.floor((anchor - block.start) / PAGE_SIZE);
        renderBlockGallery();
      });
      list.appendChild(chip);
    });

    const rawChip = document.createElement("button");
    rawChip.type = "button";
    rawChip.className = `subblock-chip${rawRange && rawRange.id === rangeObj.id ? " active" : ""}`;
    rawChip.textContent = `🔢 ${rangeObj.label} 원시 코드 직접 보기`;
    rawChip.addEventListener("click", () => {
      rawRange = rangeObj;
      filterMeaningOnly = false;
      currentBlockPage = 0;
      renderBlockGallery();
    });
    list.appendChild(rawChip);

    const rmSlot = $("plane-roadmap-slot");
    if (rmSlot && rmZone && rmZone.reservations.length) {
      rmSlot.innerHTML = `
        <div class="plane-roadmap-box">
          <div class="plane-roadmap-head">
            <span>🗺️ 이 구역의 SMP 로드맵 대기·예약 문자 (${rmZone.reservations.length})</span>
            <button type="button" class="btn btn-sm" id="btn-sub-open-rm" style="padding:3px 8px;font-size:0.7rem;">전체 로드맵 ↗</button>
          </div>
          ${rmZone.reservations.map((r) => `
            <div class="plane-roadmap-item">
              <div class="plane-roadmap-item-top">
                <strong>${escapeHTML(r.koName)}</strong>
                <code>U+${escapeHTML(r.range)} · ${escapeHTML(r.stage)}</code>
              </div>
              <p>${escapeHTML(r.desc)}</p>
              <button type="button" class="btn btn-sm" data-rm-jump="${r.start}" style="padding:3px 8px;font-size:0.71rem;">🔬 ${formatCode(r.start)} 구경하기</button>
            </div>
          `).join("")}
        </div>
      `;
      $("btn-sub-open-rm")?.addEventListener("click", () => {
        window.SMP_ROADMAP?.openRoadmapTab(rmZone.id);
      });
      rmSlot.querySelectorAll("[data-rm-jump]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const cp = parseInt(btn.dataset.rmJump, 10);
          $("char-input").value = formatCode(cp);
          $("string-strip-card").classList.add("hidden");
          switchTab("inspect");
          inspectCodePoint(cp);
        });
      });
    }
  }

  function selectPlaneRange(rangeObj, { autoLoad = true } = {}) {
    selectedPlaneRange = rangeObj;
    const matches = getOverlappingBlocks(rangeObj);

    if (autoLoad) {
      filterMeaningOnly = false;
      if (matches.length > 0) {
        rawRange = null;
        const first = matches[0];
        currentBlockIdx = first.index;
        const anchorCP = Math.max(first.block.start, rangeObj.start);
        currentBlockPage = Math.floor((anchorCP - first.block.start) / PAGE_SIZE);
      } else {
        rawRange = rangeObj;
        currentBlockPage = 0;
      }
    }

    highlightActivePlaneCell();
    renderPlaneSubblocks(rangeObj, matches);
    if (autoLoad) renderBlockGallery();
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
      rawRange = null;
      currentBlockIdx = parseInt(sel.value, 10);
      currentBlockPage = 0;
      filterMeaningOnly = false;
      renderBlockGallery();
    });
  }

  async function renderBlockGallery() {
    applyBlockViewModeUI();

    const isRaw = Boolean(rawRange);
    const block = isRaw ? null : BLOCKS[currentBlockIdx];
    if (!isRaw && !block) return;

    const rangeStart = isRaw ? rawRange.start : block.start;
    const rangeEnd = isRaw ? rawRange.end : block.end;

    if (blockViewMode === "plane") {
      const anchorCP = isRaw
        ? rawRange.start
        : Math.min(block.end, block.start + currentBlockPage * PAGE_SIZE);
      const matchedPlane = isRaw ? rawRange : (findPlaneRangeForCP(anchorCP) || findPlaneRangeForCP(block.start));
      if (matchedPlane) {
        selectedPlaneRange = matchedPlane;
        highlightActivePlaneCell();
        renderPlaneSubblocks(matchedPlane, getOverlappingBlocks(matchedPlane));
      }
    }

    if (!isRaw) $("block-selector").value = String(currentBlockIdx);

    const fontName = isRaw
      ? (rangeStart >= 0x20000 && rangeStart <= 0x3FFFF ? "Noto Sans KR" : "Noto Sans")
      : (block.font || "Noto Sans");

    const meaningCPs = [];
    for (const key of Object.keys(MEANINGS)) {
      const cp = parseInt(key, 16);
      if (cp >= rangeStart && cp <= rangeEnd) meaningCPs.push(cp);
    }
    meaningCPs.sort((a, b) => a - b);

    const totalCount = rangeEnd - rangeStart + 1;
    let cpList = [];
    let totalPages = 1;
    if (!isRaw && filterMeaningOnly && meaningCPs.length) {
      totalPages = Math.max(1, Math.ceil(meaningCPs.length / PAGE_SIZE));
      currentBlockPage = Math.min(currentBlockPage, totalPages - 1);
      cpList = meaningCPs.slice(currentBlockPage * PAGE_SIZE, (currentBlockPage + 1) * PAGE_SIZE);
    } else {
      totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));
      currentBlockPage = Math.min(currentBlockPage, totalPages - 1);
      const startCP = rangeStart + currentBlockPage * PAGE_SIZE;
      const endCP = Math.min(rangeEnd, startCP + PAGE_SIZE - 1);
      for (let cp = startCP; cp <= endCP; cp++) cpList.push(cp);
    }

    const pageSample = cpList.filter((cp) => !isControlOrInvisible(cp)).map(safeChar).join("") || safeChar(rangeStart);
    $("block-font-badge").textContent = `⏳ ${fontName} 로딩...`;
    await loadNotoFont(fontName, pageSample);
    $("block-font-badge").textContent = `✅ ${fontName}`;

    const tofuChecker = createTofuChecker(fontName);
    let pageUnassignedCount = 0;
    let pageMissingCount = 0;

    const grid = $("block-grid");
    grid.innerHTML = "";
    grid.style.fontFamily = `"${fontName}", "Noto Sans", sans-serif`;

    for (const cp of cpList) {
      const hex = formatHex(cp);
      const { status, ucd } = classifyCodePoint(cp, fontName, tofuChecker);
      const tile = document.createElement("button");
      tile.type = "button";

      const extraTileClass =
        status === "unassigned" ? " tile-unassigned" :
        status === "missing-glyph" ? " tile-missing" :
        status === "nonchar" || status === "surrogate" ? " tile-nonchar" :
        status === "pua-empty" ? " tile-pua" : "";

      tile.className = `block-tile${cp === currentCP ? " current" : ""}${extraTileClass}`;

      if (status === "unassigned") pageUnassignedCount++;
      if (status === "missing-glyph") pageMissingCount++;

      const hasMeaning = Boolean(MEANINGS[hex]);
      let display = safeChar(cp);
      let isSpecialGlyph = false;
      let glyphStyle = "";

      if (status === "control") {
        display = getInvisibleTag(cp);
        isSpecialGlyph = true;
        glyphStyle = 'style="font-size:0.85rem; color:var(--danger); font-family:monospace;"';
      } else if (status === "unassigned") {
        display = "∅";
        isSpecialGlyph = true;
        tile.title = `${formatCode(cp)} — 미할당 코드 (문자 없음)`;
      } else if (status === "missing-glyph") {
        display = "□";
        isSpecialGlyph = true;
        tile.title = `${formatCode(cp)} — 글리프 누락 (실존 문자: ${ucd?.name || ""})`;
      } else if (status === "nonchar") {
        display = "⊘";
        isSpecialGlyph = true;
        tile.title = `${formatCode(cp)} — 비문자 (영구 예약)`;
      } else if (status === "surrogate") {
        display = "⇄";
        isSpecialGlyph = true;
        tile.title = `${formatCode(cp)} — UTF-16 서로게이트`;
      } else if (status === "pua-empty") {
        display = "PUA";
        isSpecialGlyph = true;
        tile.title = `${formatCode(cp)} — 사용자 자유 영역 (PUA)`;
      }

      tile.innerHTML = `
        ${status === "missing-glyph" ? '<span class="missing-dot" title="실존 문자·폰트 누락">⚠️</span>' : ""}
        ${hasMeaning ? '<span class="meaning-dot" title="상세 뜻 있음">★</span>' : ""}
        <span class="tile-glyph" data-special="${isSpecialGlyph ? "1" : "0"}" ${glyphStyle}>${escapeHTML(display)}</span>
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

    const legendNote = (pageUnassignedCount || pageMissingCount)
      ? `<div class="tile-legend">
          ${pageUnassignedCount ? `<span>∅ 미할당 ${pageUnassignedCount}칸 (문자 없음)</span>` : ""}
          ${pageMissingCount ? `<span style="color:#fbbf24;">⚠️ 글리프 누락 ${pageMissingCount}칸 (실존 문자 · PDF 확인)</span>` : ""}
        </div>`
      : "";

    const metaEl = $("block-gallery-meta");
    if (isRaw) {
      const rmZone = window.SMP_ROADMAP?.getZone(rawRange.id);
      metaEl.innerHTML = `
        <div><strong>원시 코드 탐색: ${escapeHTML(rawRange.label)}</strong> · ${formatCode(rangeStart)} ~ ${formatCode(rangeEnd)}</div>
        <div style="margin-top:4px;">총 ${totalCount.toLocaleString()}칸${rmZone?.status === "reserved" ? " (🗺️ SMP 로드맵 예약 구역)" : rawRange.unassigned ? " (⚠️ 현재 유니코드 미할당 구역)" : ""}</div>
        ${legendNote}
      `;
    } else {
      metaEl.innerHTML = `
        <div><strong>${escapeHTML(block.koName)}</strong> · ${escapeHTML(block.era)} (${escapeHTML(block.region)})</div>
        <div style="margin-top:6px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:6px;">
          <span>총 ${totalCount.toLocaleString()}칸${meaningCPs.length ? ` (★ 뜻 등록 ${meaningCPs.length}자)` : ""}</span>
          ${meaningCPs.length ? `<button id="btn-filter-meaning" class="btn btn-sm" type="button">${filterMeaningOnly ? "📋 전체 보기" : "★ 뜻 있는 문자만 보기"}</button>` : ""}
        </div>
        ${legendNote}
      `;
      const filterBtn = $("btn-filter-meaning");
      if (filterBtn) {
        filterBtn.addEventListener("click", () => {
          filterMeaningOnly = !filterMeaningOnly;
          currentBlockPage = 0;
          renderBlockGallery();
        });
      }
    }

    requestAnimationFrame(() => fitBlockTileGlyphs(grid, fontName));
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (currentTab === "block") fitBlockTileGlyphs(grid, fontName);
      });
    }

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
          $("block-pagination-top").scrollIntoView({ behavior: "smooth", block: "start" });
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
    drawGlyphCanvas($("glyph-canvas"), currentCP, activeFontName, {
      transparent: false,
      guides: showGuides,
      status: currentVisualStatus
    });
  }

  // --- 초기화 ---
  function init() {
    const savedTheme = loadStorage("unicode_pro_theme", "dark");
    document.documentElement.setAttribute("data-theme", savedTheme);
    $("theme-toggle").textContent = savedTheme === "light" ? "🌙 다크" : "☀️ 라이트";

    injectPlaneTableStyles();
    renderRandomPresets();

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
      drawGlyphCanvas(exportCanvas, currentCP, activeFontName, {
        transparent: true,
        guides: false,
        status: currentVisualStatus
      });
      const a = document.createElement("a");
      a.download = `unicode_${formatHex(currentCP)}.png`;
      a.href = exportCanvas.toDataURL("image/png");
      a.click();
      showToast("투명 배경 PNG를 저장했습니다!");
    });

    $("btn-toggle-guides").addEventListener("click", () => {
      showGuides = !showGuides;
      $("btn-toggle-guides").textContent = showGuides ? "📐 기준선 ON" : "📐 기준선 OFF";
      drawGlyphCanvas($("glyph-canvas"), currentCP, activeFontName, {
        transparent: false,
        guides: showGuides,
        status: currentVisualStatus
      });
    });

    $("btn-bookmark").addEventListener("click", toggleBookmark);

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
      rawRange = null;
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

    let resizeTimer = null;
    window.addEventListener("resize", () => {
      if (currentTab !== "block") return;
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        const grid = $("block-grid");
        const block = rawRange ? null : BLOCKS[currentBlockIdx];
        const fontName = block?.font || "Noto Sans";
        if (grid) fitBlockTileGlyphs(grid, fontName);
      }, 150);
    });

    window.addEventListener("hashchange", () => {
      const m = location.hash.match(/^#U\+([0-9A-Fa-f]{1,6})$/i);
      if (m) inspectCodePoint(parseInt(m[1], 16), { updateHash: false });
    });

    let ucdWaitTicks = 0;
    const ucdWatcher = setInterval(() => {
      ucdWaitTicks++;
      if (typeof window.getUnicodeUCD === "function" && window.getUnicodeUCD(0x0041)) {
        clearInterval(ucdWatcher);
        inspectCodePoint(currentCP, { pushHistory: false, updateHash: false });
        if (currentTab === "block") renderBlockGallery();
      } else if (ucdWaitTicks > 60) {
        clearInterval(ucdWatcher);
      }
    }, 250);

    initBlockSelector();
    buildPlaneTableUI();
    initMap();

    const initialMatch = location.hash.match(/^#U\+([0-9A-Fa-f]{1,6})$/i);
    const startCP = initialMatch
      ? parseInt(initialMatch[1], 16)
      : pickRandomMeaningCP({ excludeControl: true });

    $("char-input").value = formatCode(startCP);
    inspectCodePoint(startCP, { pushHistory: false, updateHash: Boolean(initialMatch) });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
