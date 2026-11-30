// atlas-extras.js — Unicode Atlas 올인원 확장팩
// (도감 오버플로우 수정 + 한 줄 메모/JSON 백업 + 전체 세계 문자 지도 + 투명 문자 X-Ray/은신술 + 세계 문자 퀴즈)
(() => {
  const DATA = window.UNICODE_DATA;
  const MEANINGS = window.CHAR_MEANINGS || {};
  if (!DATA) return;

  const MEMO_STORAGE = "unicode_atlas_memos";
  const BEST_STREAK_STORAGE = "unicode_atlas_quiz_best";
  const loadedFonts = new Set(["Noto Sans KR", "Noto Sans"]);

  // --- 상태 변수 ---
  let worldMap = null;
  let worldTileLayer = null;
  let worldLayerGroup = null;
  let worldFilter = "all";
  let currentLabSubtab = "map";

  let quizMode = "mixed";
  let quizStreak = 0;
  let quizTotal = 0;
  let quizCorrect = 0;
  let quizBest = loadJSON(BEST_STREAK_STORAGE, 0);
  let quizAnswered = false;
  let quizCurrent = null;

  // --- 제어/투명 문자 라벨 ---
  const XRAY_LABELS = {
    0x0000: "NUL", 0x0007: "BEL", 0x0008: "BS", 0x0009: "TAB",
    0x000A: "LF",  0x000D: "CR",  0x001B: "ESC", 0x007F: "DEL",
    0x00A0: "NBSP", 0x00AD: "SHY", 0x034F: "CGJ", 0x180E: "MVS",
    0x200B: "ZWSP", 0x200C: "ZWNJ", 0x200D: "ZWJ", 0x200E: "LRM",
    0x200F: "RLM", 0x202A: "LRE", 0x202B: "RLE", 0x202C: "PDF",
    0x202D: "LRO", 0x202E: "RLO", 0x2060: "WJ", 0x3000: "IDSP",
    0x3164: "HF", 0xFEFF: "BOM", 0xFFA0: "HWHF"
  };

  // 퀴즈·지도 대표 글자용 안전 오프셋 (결합 기호나 빈 칸 방지)
  const SAFE_SAMPLE_MAP = {
    0x0370: 0x03A9, // 그리스 Ω
    0x0400: 0x0416, // 키릴 Ж
    0x0530: 0x0531, // 아르메니아 Ա
    0x0590: 0x05D0, // 히브리 א
    0x0600: 0x0633, // 아랍 س
    0x0900: 0x0905, // 데바나가리 अ
    0x0980: 0x0985, // 벵골 অ
    0x0A00: 0x0A05, // 구르무키 ਅ
    0x0A80: 0x0A85, // 구자라트 અ
    0x0B00: 0x0B05, // 오리야 ଅ
    0x0B80: 0x0B85, // 타밀 அ
    0x0C00: 0x0C05, // 텔루구 అ
    0x0C80: 0x0C85, // 칸나다 ಅ
    0x0D00: 0x0D05, // 말라얄람 അ
    0x0D80: 0x0D85, // 싱할라 අ
    0x0E00: 0x0E01, // 태국 ก
    0x0E80: 0x0E81, // 라오 ກ
    0x0F00: 0x0F00, // 티베트 ༀ
    0x1000: 0x1000, // 미얀마 က
    0x10A0: 0x10D0, // 조지아 ა
    0x1100: 0x1100, // 한글 자모
    0x1200: 0x1200, // 에티오피아 ሀ
    0x13A0: 0x13A0, // 체로키 Ꭰ
    0x1400: 0x1403, // 캐나다 원주민 ᐃ
    0x1680: 0x1681, // 오감 ᚁ
    0x16A0: 0x16A0, // 룬 ᚠ
    0x1780: 0x1780, // 크메르 ក
    0x1800: 0x1820, // 몽골 ᠠ
    0x1B80: 0x1B83, // 순다 ᮃ
    0xAC00: 0xD55C, // 한글 '한'
    0x11000: 0x11005, // 브라흐미 𑀅
    0x11100: 0x11103, // 차크마
    0x11300: 0x11305, // 그란타
    0x11580: 0x11580  // 실담
  };

  // --- 유틸리티 ---
  const $ = (id) => document.getElementById(id);

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, val) {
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

  let toastTimer = null;
  function showToast(msg) {
    const el = $("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2300);
  }

  function copyText(text, msg = "복사했습니다!") {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(msg)).catch(() => fallbackCopy(text, msg));
    } else {
      fallbackCopy(text, msg);
    }
  }

  function fallbackCopy(text, msg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch {}
    document.body.removeChild(ta);
    showToast(msg);
  }

  async function loadNotoFont(fontName, sampleChar) {
    if (!fontName) return "Noto Sans";
    const clean = fontName.trim();
    if (!loadedFonts.has(clean)) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = `https://fonts.googleapis.com/css2?family=${clean.replace(/\s+/g, "+")}&display=swap`;
      document.head.appendChild(link);
      loadedFonts.add(clean);
    }
    if (document.fonts && document.fonts.load) {
      try {
        await Promise.race([
          document.fonts.load(`48px "${clean}"`, sampleChar || "A"),
          new Promise((r) => setTimeout(r, 2000))
        ]);
      } catch {}
    }
    return clean;
  }

  function jumpToInspect(cp) {
    const input = $("char-input");
    const btn = $("btn-inspect");
    if (!input || !btn) return;
    input.value = formatCode(cp);
    btn.click();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function jumpToBlock(blockIdx) {
    const sel = $("block-selector");
    const tabBtn = document.querySelector('.tab-btn[data-tab="block"]');
    if (sel) {
      sel.value = String(blockIdx);
      sel.dispatchEvent(new Event("change"));
    }
    if (tabBtn) tabBtn.click();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function getSafeSampleCP(block) {
    if (SAFE_SAMPLE_MAP[block.start] !== undefined) return SAFE_SAMPLE_MAP[block.start];
    for (const key of Object.keys(MEANINGS)) {
      const cp = parseInt(key, 16);
      if (cp >= block.start && cp <= block.end && !isHiddenCP(cp)) return cp;
    }
    return block.start;
  }

  function isHiddenCP(cp) {
    if (cp <= 0x001F || (cp >= 0x007F && cp <= 0x009F)) return true;
    if (cp in XRAY_LABELS) return true;
    if ((cp >= 0x2000 && cp <= 0x200F) || (cp >= 0x2028 && cp <= 0x202F) || (cp >= 0x2060 && cp <= 0x206F)) return true;
    if (cp >= 0xFE00 && cp <= 0xFE0F) return true;
    if (cp >= 0xE0000 && cp <= 0xE01EF) return true;
    return false;
  }

  function getXRayLabel(cp) {
    if (XRAY_LABELS[cp]) return XRAY_LABELS[cp];
    if (cp <= 0x001F) return `C0·${formatHex(cp).slice(-2)}`;
    if (cp >= 0x0080 && cp <= 0x009F) return `C1·${formatHex(cp).slice(-2)}`;
    if (cp >= 0xFE00 && cp <= 0xFE0F) return `VS${cp - 0xFE00 + 1}`;
    if (cp >= 0xE0020 && cp <= 0xE007E) return `TAG '${String.fromCharCode(cp - 0xE0000)}'`;
    if (cp >= 0xE0000 && cp <= 0xE007F) return "TAG";
    if (cp >= 0xE0100 && cp <= 0xE01EF) return `IVS${cp - 0xE0100 + 17}`;
    return "FMT";
  }

  // --- CSS 스타일 주입 ---
  function injectStyles() {
    if ($("ax-styles")) return;
    const style = document.createElement("style");
    style.id = "ax-styles";
    style.textContent = `
      /* 4개 메인 탭 균형 배치 */
      .tab-bar {
        display: grid !important;
        grid-template-columns: repeat(4, 1fr) !important;
        gap: 5px !important;
      }
      .tab-bar .tab-btn {
        padding: 9px 4px !important;
        font-size: 0.74rem !important;
        line-height: 1.25 !important;
        word-break: keep-all;
      }

      /* 🩹 도감 & 최근 기록 글씨 튀어나옴 완벽 수정 */
      #tab-saved .saved-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        flex-wrap: wrap;
      }
      #tab-saved .saved-left {
        display: flex;
        align-items: center;
        gap: 12px;
        min-width: 0;
        flex: 1;
      }
      #tab-saved .saved-glyph {
        width: 52px !important;
        min-width: 52px !important;
        height: 44px !important;
        flex-shrink: 0 !important;
        display: inline-flex !important;
        align-items: center !important;
        justify-content: center !important;
        overflow: hidden !important;
        text-align: center !important;
        line-height: 1.1 !important;
        border-radius: 10px;
        background: var(--surface-2);
        border: 1px solid var(--border);
        font-size: 1.4rem !important;
        padding: 2px;
        box-sizing: border-box;
      }
      #tab-saved .saved-glyph.ax-tag-badge {
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace !important;
        font-size: 0.68rem !important;
        font-weight: 800 !important;
        color: var(--danger) !important;
        border: 1px dashed rgba(248, 113, 113, 0.7) !important;
        background: rgba(248, 113, 113, 0.1) !important;
        letter-spacing: -0.02em;
        white-space: nowrap;
      }
      #tab-saved .saved-glyph.ax-wide-glyph {
        font-size: 1.05rem !important;
      }
      #tab-saved .saved-info {
        min-width: 0;
        flex: 1;
      }
      #tab-saved .saved-info strong {
        display: block;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .ax-memo-preview {
        margin-top: 3px;
        font-size: 0.75rem;
        color: var(--accent);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .ax-saved-actions {
        display: flex;
        align-items: center;
        gap: 5px;
        flex-shrink: 0;
      }
      .ax-memo-editor {
        width: 100%;
        display: flex;
        gap: 6px;
        margin-top: 8px;
        padding-top: 8px;
        border-top: 1px dashed var(--border);
      }
      .ax-memo-editor input {
        flex: 1;
        min-width: 0;
        padding: 7px 10px;
        border-radius: 8px;
        border: 1px solid var(--border);
        background: var(--surface-2);
        font-size: 0.8rem;
      }
      .ax-backup-bar {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-bottom: 12px;
        padding-bottom: 10px;
        border-bottom: 1px solid var(--border);
      }

      /* 🧪 탐험 & 퀴즈 연구실 공통 */
      .ax-subtabs {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 6px;
        padding: 4px;
        margin-bottom: 14px;
        border-radius: 12px;
        background: var(--surface-2);
        border: 1px solid var(--border);
      }
      .ax-subtab-btn {
        padding: 8px 6px;
        border: none;
        border-radius: 9px;
        background: transparent;
        color: var(--text-muted);
        font-size: 0.78rem;
        font-weight: 700;
        cursor: pointer;
      }
      .ax-subtab-btn.active {
        background: linear-gradient(135deg, var(--accent), var(--accent-2));
        color: #ffffff;
      }

      /* 🌍 전체 세계 문자 지도 */
      .ax-filter-row {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
        margin-bottom: 10px;
      }
      .ax-chip {
        padding: 5px 10px;
        border-radius: 999px;
        border: 1px solid var(--border);
        background: var(--surface-2);
        color: var(--text-muted);
        font-size: 0.76rem;
        font-weight: 700;
        cursor: pointer;
      }
      .ax-chip.active {
        border-color: var(--accent);
        background: rgba(96, 165, 250, 0.2);
        color: var(--accent);
      }
      #ax-world-map {
        width: 100%;
        height: 360px;
        border-radius: 12px;
        border: 1px solid var(--border);
        z-index: 1;
      }
      .ax-map-card {
        margin-top: 12px;
        padding: 13px;
        border-radius: 12px;
        background: var(--surface-2);
        border: 1px solid var(--border);
      }
      .ax-map-card-top {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-bottom: 8px;
      }
      .ax-map-glyph {
        width: 56px;
        height: 56px;
        flex-shrink: 0;
        border-radius: 12px;
        background: var(--surface);
        border: 1px solid var(--border);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 2rem;
      }

      /* 🕵️ X-Ray & 은신술 */
      .ax-textarea {
        width: 100%;
        min-height: 82px;
        padding: 10px 12px;
        border-radius: 10px;
        border: 1px solid var(--border);
        background: var(--surface-2);
        font-size: 0.88rem;
        resize: vertical;
        box-sizing: border-box;
        font-family: inherit;
      }
      .ax-input {
        width: 100%;
        padding: 9px 11px;
        border-radius: 10px;
        border: 1px solid var(--border);
        background: var(--surface-2);
        font-size: 0.85rem;
        box-sizing: border-box;
      }
      .ax-xray-output {
        margin-top: 10px;
        padding: 12px;
        border-radius: 10px;
        background: var(--surface-2);
        border: 1px solid var(--border);
        line-height: 1.9;
        font-size: 0.92rem;
        word-break: break-all;
      }
      .ax-xray-pill {
        display: inline-block;
        margin: 1px 3px;
        padding: 1px 6px;
        border-radius: 6px;
        border: 1px dashed rgba(248, 113, 113, 0.8);
        background: rgba(248, 113, 113, 0.14);
        color: var(--danger);
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 0.72rem;
        font-weight: 700;
        cursor: pointer;
        vertical-align: middle;
      }
      .ax-secret-box {
        margin-top: 10px;
        padding: 11px 12px;
        border-radius: 10px;
        background: rgba(52, 211, 153, 0.12);
        border: 1px solid rgba(52, 211, 153, 0.45);
        font-size: 0.85rem;
      }
      .ax-field-label {
        display: block;
        font-size: 0.76rem;
        color: var(--text-muted);
        margin: 10px 0 4px;
      }

      /* 🎯 세계 문자 퀴즈 */
      .ax-quiz-stats {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 8px;
        margin-bottom: 12px;
      }
      .ax-stat-box {
        padding: 8px;
        border-radius: 10px;
        background: var(--surface-2);
        border: 1px solid var(--border);
        text-align: center;
      }
      .ax-stat-box span {
        display: block;
        font-size: 0.7rem;
        color: var(--text-muted);
      }
      .ax-stat-box strong {
        font-size: 1rem;
      }
      .ax-quiz-stage {
        padding: 20px 14px;
        border-radius: 14px;
        background: var(--surface-2);
        border: 1px solid var(--border);
        text-align: center;
        margin-bottom: 12px;
      }
      .ax-quiz-glyph {
        font-size: 4.5rem;
        line-height: 1.25;
        min-height: 92px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .ax-quiz-q {
        font-size: 0.88rem;
        color: var(--text-muted);
        margin-top: 6px;
      }
      .ax-quiz-options {
        display: grid;
        grid-template-columns: 1fr;
        gap: 8px;
      }
      .ax-opt-btn {
        width: 100%;
        padding: 12px 14px;
        border-radius: 11px;
        border: 1px solid var(--border);
        background: var(--surface-2);
        color: var(--text);
        font-size: 0.88rem;
        font-weight: 700;
        text-align: left;
        cursor: pointer;
        transition: border-color 0.15s, background 0.15s;
      }
      .ax-opt-btn:hover:not(:disabled) { border-color: var(--accent); }
      .ax-opt-btn.correct {
        border-color: #34d399;
        background: rgba(52, 211, 153, 0.2);
        color: #34d399;
      }
      .ax-opt-btn.wrong {
        border-color: #f87171;
        background: rgba(248, 113, 113, 0.2);
        color: #f87171;
      }
      .ax-quiz-explain {
        margin-top: 12px;
        padding: 12px;
        border-radius: 11px;
        background: var(--surface-2);
        border: 1px solid var(--border);
        font-size: 0.83rem;
        line-height: 1.55;
      }
    `;
    document.head.appendChild(style);
  }

  // =========================================================
  // 1. 내 도감 & 최근 기록: 오버플로우 수정 + 한 줄 메모 + JSON 백업
  // =========================================================
  function enhanceSavedLists() {
    const memos = loadJSON(MEMO_STORAGE, {});

    const processContainer = (containerId, isBookmarkList) => {
      const container = $(containerId);
      if (!container) return;

      container.querySelectorAll(".saved-item").forEach((row) => {
        if (row.dataset.axDone === "1") return;
        row.dataset.axDone = "1";

        const glyphEl = row.querySelector(".saved-glyph");
        if (glyphEl) {
          const rawText = (glyphEl.textContent || "").trim();
          const tagMatch = rawText.match(/^\[(.+)\]$/);
          if (tagMatch) {
            glyphEl.textContent = tagMatch[1];
            glyphEl.classList.add("ax-tag-badge");
          } else if (glyphEl.scrollWidth > 46) {
            glyphEl.classList.add("ax-wide-glyph");
          }
        }

        if (!isBookmarkList) return;

        const codeText = (row.querySelector(".saved-info small")?.textContent || "").trim();
        if (!codeText) return;

        // 기존 메모 표시
        const infoEl = row.querySelector(".saved-info");
        if (infoEl && memos[codeText]) {
          const memoDiv = document.createElement("div");
          memoDiv.className = "ax-memo-preview";
          memoDiv.textContent = `📝 ${memos[codeText]}`;
          infoEl.appendChild(memoDiv);
        }

        // 삭제 버튼 옆에 메모 버튼 묶기
        const delBtn = row.querySelector(".btn-del");
        const actionsWrap = document.createElement("div");
        actionsWrap.className = "ax-saved-actions";

        const memoBtn = document.createElement("button");
        memoBtn.type = "button";
        memoBtn.className = "btn btn-sm";
        memoBtn.textContent = memos[codeText] ? "📝 수정" : "📝 메모";
        memoBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          toggleMemoEditor(row, codeText);
        });

        actionsWrap.appendChild(memoBtn);
        if (delBtn) {
          row.removeChild(delBtn);
          actionsWrap.appendChild(delBtn);
        }
        row.appendChild(actionsWrap);
      });
    };

    processContainer("saved-list", true);
    processContainer("recent-list", false);
  }

  function toggleMemoEditor(row, codeText) {
    const existing = row.querySelector(".ax-memo-editor");
    if (existing) {
      existing.remove();
      return;
    }

    const memos = loadJSON(MEMO_STORAGE, {});
    const editor = document.createElement("div");
    editor.className = "ax-memo-editor";
    editor.innerHTML = `
      <input type="text" maxlength="80" placeholder="이 문자에 대한 한 줄 메모 입력..." value="${escapeHTML(memos[codeText] || "")}" />
      <button type="button" class="btn btn-primary btn-sm">저장</button>
    `;
    editor.addEventListener("click", (e) => e.stopPropagation());

    const input = editor.querySelector("input");
    const saveBtn = editor.querySelector("button");

    const commitMemo = () => {
      const val = input.value.trim();
      const latest = loadJSON(MEMO_STORAGE, {});
      if (val) latest[codeText] = val;
      else delete latest[codeText];
      saveJSON(MEMO_STORAGE, latest);

      let preview = row.querySelector(".ax-memo-preview");
      const infoEl = row.querySelector(".saved-info");
      if (val) {
        if (!preview && infoEl) {
          preview = document.createElement("div");
          preview.className = "ax-memo-preview";
          infoEl.appendChild(preview);
        }
        if (preview) preview.textContent = `📝 ${val}`;
      } else if (preview) {
        preview.remove();
      }

      const memoBtn = row.querySelector(".ax-saved-actions button");
      if (memoBtn) memoBtn.textContent = val ? "📝 수정" : "📝 메모";

      editor.remove();
      showToast(val ? "도감 메모를 저장했습니다! 📝" : "메모를 삭제했습니다.");
    };

    saveBtn.addEventListener("click", commitMemo);
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") commitMemo();
    });

    row.appendChild(editor);
    input.focus();
  }

  function mountBackupBar() {
    const savedList = $("saved-list");
    if (!savedList || $("ax-backup-bar")) return;

    const bar = document.createElement("div");
    bar.id = "ax-backup-bar";
    bar.className = "ax-backup-bar";
    bar.innerHTML = `
      <button id="ax-btn-export" type="button" class="btn btn-sm">📤 도감 백업 (.json)</button>
      <button id="ax-btn-import" type="button" class="btn btn-sm">📥 백업 불러오기</button>
      <input id="ax-file-import" type="file" accept=".json,application/json" class="hidden" />
    `;
    savedList.parentElement.insertBefore(bar, savedList);

    $("ax-btn-export").addEventListener("click", () => {
      const bookmarks = loadJSON("unicode_pro_bookmarks", []);
      const memos = loadJSON(MEMO_STORAGE, {});
      if (!bookmarks.length && !Object.keys(memos).length) {
        showToast("백업할 도감 항목이 아직 없습니다.");
        return;
      }
      const payload = {
        app: "Unicode Atlas",
        version: 1,
        exportedAt: new Date().toISOString(),
        bookmarks,
        memos
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      const stamp = new Date().toISOString().slice(0, 10).replace(/-/g, "");
      a.href = url;
      a.download = `unicode_atlas_backup_${stamp}.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast(`도감 ${bookmarks.length}개를 백업 파일로 저장했습니다!`);
    });

    $("ax-btn-import").addEventListener("click", () => $("ax-file-import").click());

    $("ax-file-import").addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result || "{}"));
          if (!Array.isArray(parsed.bookmarks)) throw new Error("형식 오류");

          const currentBookmarks = loadJSON("unicode_pro_bookmarks", []);
          const existingCPs = new Set(currentBookmarks.map((b) => b.cp));
          const mergedBookmarks = [...currentBookmarks];
          for (const item of parsed.bookmarks) {
            if (typeof item.cp === "number" && !existingCPs.has(item.cp)) {
              mergedBookmarks.push(item);
              existingCPs.add(item.cp);
            }
          }
          saveJSON("unicode_pro_bookmarks", mergedBookmarks);

          if (parsed.memos && typeof parsed.memos === "object") {
            const mergedMemos = { ...loadJSON(MEMO_STORAGE, {}), ...parsed.memos };
            saveJSON(MEMO_STORAGE, mergedMemos);
          }

          showToast("도감 백업을 복원했습니다! 새로고침합니다...");
          setTimeout(() => location.reload(), 700);
        } catch {
          showToast("올바른 Unicode Atlas 백업(.json) 파일이 아닙니다.");
        }
      };
      reader.readAsText(file);
      e.target.value = "";
    });
  }

  function setupSavedObservers() {
    mountBackupBar();
    enhanceSavedLists();
    ["saved-list", "recent-list"].forEach((id) => {
      const el = $(id);
      if (!el) return;
      const obs = new MutationObserver(() => enhanceSavedLists());
      obs.observe(el, { childList: true });
    });
  }

  // =========================================================
  // 2. 4번째 탭(🌍 탐험 & 퀴즈) 마운트 & 탭 동기화
  // =========================================================
  function mountLabTab() {
    const tabBar = document.querySelector(".tab-bar");
    const savedTab = $("tab-saved");
    if (!tabBar || !savedTab || $("tab-lab")) return;

    const labBtn = document.createElement("button");
    labBtn.type = "button";
    labBtn.className = "tab-btn";
    labBtn.dataset.tab = "lab";
    labBtn.textContent = "🌍 탐험·퀴즈";
    tabBar.appendChild(labBtn);

    const labSection = document.createElement("section");
    labSection.id = "tab-lab";
    labSection.className = "hidden";
    labSection.innerHTML = `
      <div class="card">
        <div class="ax-subtabs">
          <button type="button" class="ax-subtab-btn active" data-sub="map">🌍 전체 지도</button>
          <button type="button" class="ax-subtab-btn" data-sub="xray">🕵️ 투명 X-Ray</button>
          <button type="button" class="ax-subtab-btn" data-sub="quiz">🎯 문자 퀴즈</button>
        </div>

        <!-- 서브탭 1: 전체 세계 문자 지도 -->
        <div id="ax-sub-map">
          <div class="ax-filter-row">
            <button type="button" class="ax-chip active" data-filter="all">전체</button>
            <button type="button" class="ax-chip" data-filter="living">🟢 현용</button>
            <button type="button" class="ax-chip" data-filter="extinct">🏺 고대·사멸</button>
            <button id="ax-map-reset" type="button" class="btn btn-sm" style="margin-left:auto;">🌐 전체 보기</button>
          </div>
          <div id="ax-map-count" style="font-size:0.75rem; color:var(--text-muted); margin-bottom:8px;"></div>
          <div id="ax-world-map"></div>
          <div id="ax-map-detail" class="ax-map-card">
            <div style="font-size:0.84rem; color:var(--text-muted); text-align:center;">
              지도 위의 🟢 현용 / 🏺 고대 문자 핀을 누르면 해당 문명의 문자와 블록으로 바로 이동할 수 있습니다!
            </div>
          </div>
        </div>

        <!-- 서브탭 2: 투명 문자 X-Ray & 비밀 은신술 -->
        <div id="ax-sub-xray" class="hidden">
          <div class="card-title">
            <span>🕵️ 투명 문자 X-Ray 탐지기</span>
            <span id="ax-xray-count" class="badge">대기 중</span>
          </div>
          <textarea id="ax-xray-input" class="ax-textarea" placeholder="의심스러운 문장이나 복사한 텍스트를 붙여넣어 숨은 투명 문자를 탐지해 보세요!"></textarea>
          <div class="action-grid" style="margin-top:8px;">
            <button id="ax-btn-xray-scan" type="button" class="btn btn-primary btn-sm">🔍 X-Ray 스캔</button>
            <button id="ax-btn-xray-sample" type="button" class="btn btn-sm">✨ 샘플 넣기</button>
            <button id="ax-btn-xray-clean" type="button" class="btn btn-sm">🧹 투명 제거 복사</button>
          </div>
          <div id="ax-xray-result" class="ax-xray-output hidden"></div>
          <div id="ax-xray-secret" class="ax-secret-box hidden"></div>

          <hr style="border:none; border-top:1px dashed var(--border); margin:18px 0;" />

          <div class="card-title">
            <span>🤫 비밀 메시지 은신술</span>
            <span class="badge badge-control">ZWSP · P14</span>
          </div>
          <label class="ax-field-label" for="ax-cover-input">겉으로 보일 평범한 문장</label>
          <input id="ax-cover-input" class="ax-input" type="text" value="오늘 밤하늘이 참 맑네요!" />

          <label class="ax-field-label" for="ax-secret-input">몰래 숨길 비밀 메시지</label>
          <input id="ax-secret-input" class="ax-input" type="text" placeholder="예: 사실 여기 비밀이 숨어 있어!" />

          <label class="ax-field-label" for="ax-hide-mode">숨김 방식</label>
          <select id="ax-hide-mode" class="ax-input">
            <option value="zwsp">한글·이모지 지원 (ZWSP/ZWNJ 투명 암호화)</option>
            <option value="tag">영문·숫자 전용 (Plane 14 태그 U+E0000)</option>
          </select>

          <div class="action-grid" style="margin-top:10px;">
            <button id="ax-btn-hide-copy" type="button" class="btn btn-primary btn-sm">✨ 생성 &amp; 복사</button>
            <button id="ax-btn-hide-test" type="button" class="btn btn-sm">🔍 위 X-Ray로 테스트</button>
          </div>
        </div>

        <!-- 서브탭 3: 세계 문자 & 상형문자 퀴즈 -->
        <div id="ax-sub-quiz" class="hidden">
          <div class="ax-filter-row" id="ax-quiz-modes">
            <button type="button" class="ax-chip active" data-qmode="mixed">🎲 혼합</button>
            <button type="button" class="ax-chip" data-qmode="script">🗺️ 문자군 맞히기</button>
            <button type="button" class="ax-chip" data-qmode="meaning">🏺 상형·기호 뜻</button>
          </div>

          <div class="ax-quiz-stats">
            <div class="ax-stat-box"><span>🔥 연속 정답</span><strong id="ax-q-streak">0</strong></div>
            <div class="ax-stat-box"><span>🏆 최고 기록</span><strong id="ax-q-best">0</strong></div>
            <div class="ax-stat-box"><span>✅ 정답률</span><strong id="ax-q-rate">-</strong></div>
          </div>

          <div class="ax-quiz-stage">
            <div id="ax-quiz-glyph" class="ax-quiz-glyph">?</div>
            <div id="ax-quiz-question" class="ax-quiz-q">문제를 불러오는 중...</div>
          </div>

          <div id="ax-quiz-options" class="ax-quiz-options"></div>
          <div id="ax-quiz-explain" class="ax-quiz-explain hidden"></div>
        </div>
      </div>
    `;

    savedTab.parentElement.insertBefore(labSection, savedTab.nextSibling);

    // 4번째 탭 클릭 시 전환
    labBtn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      labBtn.classList.add("active");
      $("tab-inspect")?.classList.add("hidden");
      $("tab-block")?.classList.add("hidden");
      $("tab-saved")?.classList.add("hidden");
      labSection.classList.remove("hidden");
      onLabActivated();
    });

    // 기존 3개 탭 중 하나가 열리면 탐험실 자동 숨김
    ["tab-inspect", "tab-block", "tab-saved"].forEach((id) => {
      const el = $(id);
      if (!el) return;
      const obs = new MutationObserver(() => {
        if (!el.classList.contains("hidden")) {
          labSection.classList.add("hidden");
          labBtn.classList.remove("active");
        }
      });
      obs.observe(el, { attributes: true, attributeFilter: ["class"] });
    });

    // 서브탭 전환
    labSection.querySelectorAll(".ax-subtab-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchLabSubtab(btn.dataset.sub));
    });

    initWorldAtlasEvents();
    initXRayEvents();
    initQuizEvents();
  }

  function switchLabSubtab(sub) {
    currentLabSubtab = sub;
    document.querySelectorAll(".ax-subtab-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.sub === sub);
    });
    $("ax-sub-map")?.classList.toggle("hidden", sub !== "map");
    $("ax-sub-xray")?.classList.toggle("hidden", sub !== "xray");
    $("ax-sub-quiz")?.classList.toggle("hidden", sub !== "quiz");

    if (sub === "map") {
      ensureWorldMap();
      setTimeout(() => worldMap && worldMap.invalidateSize(), 80);
    } else if (sub === "quiz" && !quizCurrent) {
      nextQuizQuestion();
    }
  }

  function onLabActivated() {
    if (currentLabSubtab === "map") {
      ensureWorldMap();
      setTimeout(() => worldMap && worldMap.invalidateSize(), 80);
    } else if (currentLabSubtab === "quiz" && !quizCurrent) {
      nextQuizQuestion();
    }
  }

  // =========================================================
  // 3. 🌍 전체 세계 문자 지도 (World Atlas)
  // =========================================================
  function updateWorldMapTheme() {
    if (!worldMap) return;
    const isDark = document.documentElement.getAttribute("data-theme") !== "light";
    const pane = worldMap.getPane("tilePane");
    if (pane) {
      pane.style.filter = isDark
        ? "invert(100%) hue-rotate(180deg) brightness(90%) contrast(88%) saturate(70%)"
        : "none";
    }
  }

  function ensureWorldMap() {
    if (worldMap || typeof L === "undefined" || !$("ax-world-map")) return;
    worldMap = L.map("ax-world-map", {
      center: [24, 38],
      zoom: 2,
      minZoom: 1,
      maxZoom: 7,
      attributionControl: false
    });
    worldTileLayer = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 18
    }).addTo(worldMap);
    worldLayerGroup = L.layerGroup().addTo(worldMap);
    updateWorldMapTheme();
    renderWorldPins();
  }

  function renderWorldPins() {
    if (!worldLayerGroup) return;
    worldLayerGroup.clearLayers();

    const coordSeen = new Map();
    let count = 0;

    DATA.BLOCKS.forEach((b, idx) => {
      if (b.lat === null || b.lng === null || b.lat === undefined) return;
      if (worldFilter !== "all" && b.status !== worldFilter) return;

      count++;
      // 동일 좌표 겹침 방지용 미세 원형 오프셋
      const key = `${b.lat.toFixed(1)},${b.lng.toFixed(1)}`;
      const dup = coordSeen.get(key) || 0;
      coordSeen.set(key, dup + 1);
      const angle = dup * 2.39996;
      const offset = dup === 0 ? 0 : 0.65 * Math.sqrt(dup);
      const lat = b.lat + Math.sin(angle) * offset;
      const lng = b.lng + Math.cos(angle) * offset;

      const color = b.status === "extinct" ? "#fbbf24" : b.status === "living" ? "#34d399" : "#a78bfa";
      const marker = L.circleMarker([lat, lng], {
        radius: 7,
        color: "#ffffff",
        weight: 1.8,
        fillColor: color,
        fillOpacity: 0.92
      });

      marker.bindTooltip(`${b.koName}`, { direction: "top", offset: [0, -6] });
      marker.on("click", () => showWorldBlockDetail(b, idx));
      marker.addTo(worldLayerGroup);
    });

    const countEl = $("ax-map-count");
    if (countEl) countEl.textContent = `지도에 표시된 문자군: 총 ${count}개 (핀을 눌러 탐색)`;
  }

  async function showWorldBlockDetail(block, idx) {
    const card = $("ax-map-detail");
    if (!card) return;
    const sampleCP = getSafeSampleCP(block);
    const fontName = block.font || "Noto Sans";
    await loadNotoFont(fontName, safeChar(sampleCP));

    const badgeText = block.status === "extinct" ? "🏺 고대·사멸" : block.status === "living" ? "🟢 현용 문자" : "✨ 기호";
    const badgeClass = block.status === "extinct" ? "badge-extinct" : block.status === "living" ? "badge-living" : "badge-symbol";

    card.innerHTML = `
      <div class="ax-map-card-top">
        <div class="ax-map-glyph" style="font-family:'${escapeHTML(fontName)}', 'Noto Sans', sans-serif;">${escapeHTML(safeChar(sampleCP))}</div>
        <div style="min-width:0; flex:1;">
          <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
            <strong>${escapeHTML(block.koName)}</strong>
            <span class="badge ${badgeClass}">${badgeText}</span>
          </div>
          <div style="font-size:0.75rem; color:var(--text-muted); margin-top:3px;">
            ${escapeHTML(block.era)} · ${escapeHTML(block.region)}
          </div>
        </div>
      </div>
      <p style="font-size:0.82rem; line-height:1.55; margin:0 0 10px;">${escapeHTML(block.desc)}</p>
      <div class="action-grid">
        <button id="ax-map-go-char" type="button" class="btn btn-primary btn-sm">🔬 대표 문자 (${formatCode(sampleCP)})</button>
        <button id="ax-map-go-block" type="button" class="btn btn-sm">🧩 블록 전체 보기</button>
      </div>
    `;

    $("ax-map-go-char")?.addEventListener("click", () => jumpToInspect(sampleCP));
    $("ax-map-go-block")?.addEventListener("click", () => jumpToBlock(idx));
  }

  function initWorldAtlasEvents() {
    document.querySelectorAll("#ax-sub-map .ax-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#ax-sub-map .ax-chip").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        worldFilter = btn.dataset.filter;
        renderWorldPins();
      });
    });

    $("ax-map-reset")?.addEventListener("click", () => {
      if (worldMap) worldMap.setView([24, 38], 2);
    });

    // 다크/라이트 테마 전환 감지
    const themeObs = new MutationObserver(() => updateWorldMapTheme());
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  }

  // =========================================================
  // 4. 🕵️ 투명 문자 X-Ray & 비밀 메시지 은신술
  // =========================================================
  function encodeSecretZWSP(cover, secret) {
    const bytes = new TextEncoder().encode(secret);
    let bits = "";
    for (const b of bytes) {
      for (let i = 7; i >= 0; i--) {
        bits += (b >> i) & 1 ? "\u200C" : "\u200B";
      }
    }
    const payload = `\u2060\u2060${bits}\u2060\u2060`;
    const chars = Array.from(cover || "✨");
    return chars[0] + payload + chars.slice(1).join("");
  }

  function encodeSecretTags(cover, secret) {
    let payload = "";
    for (const ch of secret) {
      const code = ch.charCodeAt(0);
      if (code >= 0x20 && code <= 0x7E) {
        payload += String.fromCodePoint(0xE0000 + code);
      }
    }
    const chars = Array.from(cover || "✨");
    return chars[0] + payload + chars.slice(1).join("");
  }

  function decodeHiddenSecrets(text) {
    const found = [];

    // 1) ZWSP/ZWNJ UTF-8 암호문 해독
    const zwspRegex = /\u2060\u2060([\u200B\u200C]+)\u2060\u2060/g;
    let m;
    while ((m = zwspRegex.exec(text)) !== null) {
      const raw = m[1];
      if (raw.length >= 8 && raw.length % 8 === 0) {
        const bytes = new Uint8Array(raw.length / 8);
        for (let i = 0; i < bytes.length; i++) {
          let val = 0;
          for (let bit = 0; bit < 8; bit++) {
            val = (val << 1) | (raw[i * 8 + bit] === "\u200C" ? 1 : 0);
          }
          bytes[i] = val;
        }
        try {
          const decoded = new TextDecoder().decode(bytes);
          if (decoded) found.push({ type: "ZWSP 투명 암호문", text: decoded });
        } catch {}
      }
    }

    // 2) Plane 14 태그 문자열 해독
    let tagBuf = "";
    for (const ch of Array.from(text)) {
      const cp = ch.codePointAt(0);
      if (cp >= 0xE0020 && cp <= 0xE007E) {
        tagBuf += String.fromCharCode(cp - 0xE0000);
      } else if (tagBuf) {
        found.push({ type: "Plane 14 태그 숨김 텍스트", text: tagBuf });
        tagBuf = "";
      }
    }
    if (tagBuf) found.push({ type: "Plane 14 태그 숨김 텍스트", text: tagBuf });

    return found;
  }

  function runXRayScan() {
    const text = $("ax-xray-input")?.value || "";
    const out = $("ax-xray-result");
    const secretBox = $("ax-xray-secret");
    const countBadge = $("ax-xray-count");
    if (!out || !secretBox) return;

    if (!text) {
      showToast("스캔할 문장을 입력하거나 붙여넣어 주세요!");
      return;
    }

    const chars = Array.from(text);
    let hiddenCount = 0;
    let html = "";

    for (const ch of chars) {
      const cp = ch.codePointAt(0);
      if (isHiddenCP(cp)) {
        hiddenCount++;
        const label = getXRayLabel(cp);
        html += `<span class="ax-xray-pill" data-cp="${cp}" title="눌러서 상세 분석">${escapeHTML(label)}·${formatHex(cp)}</span>`;
      } else {
        html += escapeHTML(ch);
      }
    }

    out.innerHTML = html;
    out.classList.remove("hidden");
    out.querySelectorAll(".ax-xray-pill").forEach((pill) => {
      pill.addEventListener("click", () => jumpToInspect(parseInt(pill.dataset.cp, 10)));
    });

    if (countBadge) {
      countBadge.textContent = hiddenCount ? `👻 숨은 문자 ${hiddenCount}개 발견` : "✅ 투명 문자 없음";
      countBadge.className = hiddenCount ? "badge badge-extinct" : "badge badge-living";
    }

    const secrets = decodeHiddenSecrets(text);
    if (secrets.length) {
      secretBox.innerHTML = secrets
        .map((s) => `<div><strong>🔓 해독 성공 (${escapeHTML(s.type)}):</strong> ${escapeHTML(s.text)}</div>`)
        .join("");
      secretBox.classList.remove("hidden");
    } else {
      secretBox.classList.add("hidden");
    }
  }

  function initXRayEvents() {
    $("ax-btn-xray-scan")?.addEventListener("click", runXRayScan);

    $("ax-btn-xray-sample")?.addEventListener("click", () => {
      const sample = encodeSecretZWSP("평범해 보이는 문장입니다!", "유니코드 아틀라스 비밀 해제 성공!");
      $("ax-xray-input").value = sample + "\u00AD";
      runXRayScan();
    });

    $("ax-btn-xray-clean")?.addEventListener("click", () => {
      const text = $("ax-xray-input")?.value || "";
      if (!text) return showToast("먼저 문장을 입력해 주세요.");
      const cleaned = Array.from(text).filter((ch) => !isHiddenCP(ch.codePointAt(0))).join("");
      copyText(cleaned, "투명 문자를 모두 제거해 복사했습니다! 🧹");
    });

    const generateHidden = () => {
      const cover = ($("ax-cover-input")?.value || "").trim() || "오늘 하늘이 맑네요!";
      const secret = ($("ax-secret-input")?.value || "").trim();
      const mode = $("ax-hide-mode")?.value || "zwsp";
      if (!secret) {
        showToast("숨길 비밀 메시지를 입력해 주세요!");
        return null;
      }
      if (mode === "tag") {
        const asciiOnly = Array.from(secret).filter((c) => c.charCodeAt(0) >= 0x20 && c.charCodeAt(0) <= 0x7E).join("");
        if (!asciiOnly) {
          showToast("Plane 14 태그는 영문/숫자만 지원해요! 한글은 'ZWSP 암호화'를 선택해 주세요.");
          return null;
        }
        return encodeSecretTags(cover, asciiOnly);
      }
      return encodeSecretZWSP(cover, secret);
    };

    $("ax-btn-hide-copy")?.addEventListener("click", () => {
      const result = generateHidden();
      if (result) copyText(result, "비밀 메시지가 숨겨진 문장을 복사했습니다! 🤫");
    });

    $("ax-btn-hide-test")?.addEventListener("click", () => {
      const result = generateHidden();
      if (!result) return;
      $("ax-xray-input").value = result;
      runXRayScan();
      $("ax-xray-result")?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  // =========================================================
  // 5. 🎯 세계 문자 & 상형문자 퀴즈
  // =========================================================
  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function buildScriptQuestion() {
    const pool = DATA.BLOCKS.filter((b) =>
      (b.status === "living" || b.status === "extinct") &&
      b.start < 0x20000 &&
      b.font &&
      !/한중일|한글|라틴|호환/.test(b.koName)
    );
    if (pool.length < 4) return null;

    const picked = shuffle(pool).slice(0, 4);
    const answer = picked[0];
    const sampleCP = getSafeSampleCP(answer);

    return {
      cp: sampleCP,
      font: answer.font,
      question: "이 문자는 어느 문자군(문명)에 속할까요?",
      answerLabel: answer.koName,
      options: shuffle(picked.map((b) => b.koName)),
      explain: `<strong>${escapeHTML(answer.koName)}</strong> (${escapeHTML(answer.era)} · ${escapeHTML(answer.region)})<br/>${escapeHTML(answer.desc)}`
    };
  }

  function buildMeaningQuestion() {
    const entries = Object.entries(MEANINGS)
      .map(([hex, info]) => ({ cp: parseInt(hex, 16), hex, info }))
      .filter((item) => !isHiddenCP(item.cp) && item.cp < 0x20000 && item.info.ko);
    if (entries.length < 4) return null;

    const picked = shuffle(entries).slice(0, 4);
    const answer = picked[0];
    const block = DATA.BLOCKS.find((b) => answer.cp >= b.start && answer.cp <= b.end);

    return {
      cp: answer.cp,
      font: block?.font || "Noto Sans",
      question: "이 상형·상징 문자의 이름과 뜻은 무엇일까요?",
      answerLabel: answer.info.ko,
      options: shuffle(picked.map((e) => e.info.ko)),
      explain: `<strong>${escapeHTML(answer.info.ko)}</strong> (${formatCode(answer.cp)})<br/>${escapeHTML(answer.info.meaning)}`
    };
  }

  function updateQuizStatsUI() {
    $("ax-q-streak").textContent = String(quizStreak);
    $("ax-q-best").textContent = String(quizBest);
    $("ax-q-rate").textContent = quizTotal ? `${Math.round((quizCorrect / quizTotal) * 100)}%` : "-";
  }

  async function nextQuizQuestion() {
    quizAnswered = false;
    const useMeaning = quizMode === "meaning" || (quizMode === "mixed" && Math.random() < 0.5);
    const q = useMeaning ? (buildMeaningQuestion() || buildScriptQuestion()) : (buildScriptQuestion() || buildMeaningQuestion());
    if (!q) return;

    quizCurrent = q;
    const glyphEl = $("ax-quiz-glyph");
    const qEl = $("ax-quiz-question");
    const optEl = $("ax-quiz-options");
    const expEl = $("ax-quiz-explain");

    expEl.classList.add("hidden");
    qEl.textContent = q.question;
    glyphEl.textContent = "⏳";

    await loadNotoFont(q.font, safeChar(q.cp));
    glyphEl.style.fontFamily = `"${q.font}", "Noto Sans", "Apple Color Emoji", sans-serif`;
    glyphEl.textContent = safeChar(q.cp);

    optEl.innerHTML = "";
    q.options.forEach((label) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ax-opt-btn";
      btn.textContent = label;
      btn.addEventListener("click", () => handleQuizAnswer(btn, label));
      optEl.appendChild(btn);
    });
    updateQuizStatsUI();
  }

  function handleQuizAnswer(clickedBtn, chosen) {
    if (quizAnswered || !quizCurrent) return;
    quizAnswered = true;
    quizTotal++;

    const isRight = chosen === quizCurrent.answerLabel;
    if (isRight) {
      quizCorrect++;
      quizStreak++;
      if (quizStreak > quizBest) {
        quizBest = quizStreak;
        saveJSON(BEST_STREAK_STORAGE, quizBest);
      }
      clickedBtn.classList.add("correct");
    } else {
      quizStreak = 0;
      clickedBtn.classList.add("wrong");
      document.querySelectorAll("#ax-quiz-options .ax-opt-btn").forEach((b) => {
        if (b.textContent === quizCurrent.answerLabel) b.classList.add("correct");
      });
    }

    document.querySelectorAll("#ax-quiz-options .ax-opt-btn").forEach((b) => { b.disabled = true; });
    updateQuizStatsUI();

    const expEl = $("ax-quiz-explain");
    expEl.innerHTML = `
      <div style="font-weight:800; margin-bottom:5px; color:${isRight ? "#34d399" : "#f87171"};">
        ${isRight ? "🎉 정답입니다!" : "😅 아쉽네요! 정답을 확인해 보세요."}
      </div>
      <div>${quizCurrent.explain}</div>
      <div class="action-grid" style="margin-top:10px;">
        <button id="ax-quiz-inspect" type="button" class="btn btn-sm">🔬 이 문자 자세히 보기</button>
        <button id="ax-quiz-next" type="button" class="btn btn-primary btn-sm">다음 문제 ▶</button>
      </div>
    `;
    expEl.classList.remove("hidden");

    $("ax-quiz-inspect")?.addEventListener("click", () => jumpToInspect(quizCurrent.cp));
    $("ax-quiz-next")?.addEventListener("click", () => nextQuizQuestion());
  }

  function initQuizEvents() {
    document.querySelectorAll("#ax-quiz-modes .ax-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#ax-quiz-modes .ax-chip").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        quizMode = btn.dataset.qmode;
        nextQuizQuestion();
      });
    });
    updateQuizStatsUI();
  }

  // --- 초기화 ---
  function init() {
    injectStyles();
    setupSavedObservers();
    mountLabTab();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
