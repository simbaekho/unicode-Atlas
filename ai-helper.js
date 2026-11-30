// ai-helper.js — Unicode Atlas 공식 UCD(15만 자) 연동 + 하이브리드 Gemini AI 해독 플러그인 (헤더 설정 모달 적용)
(() => {
  const KEY_STORAGE = "unicode_atlas_gemini_key";
  const MODEL_STORAGE = "unicode_atlas_gemini_model";
  const CACHE_STORAGE = "unicode_atlas_ai_cache";
  const AUTO_STORAGE = "unicode_atlas_ai_auto";

  // 유니코드 17.0 공식 UnicodeData.txt (CORS 지원 고속 CDN + 다중 폴백)
  const UCD_URLS = [
    "https://cdn.jsdelivr.net/gh/robpike/unicode@master/UnicodeData.txt",
    "https://raw.githubusercontent.com/robpike/unicode/master/UnicodeData.txt",
    "https://cdn.jsdelivr.net/gh/jcubic/lips@devel/assets/UnicodeData.txt"
  ];
  const UCD_CACHE_NAME = "unicode-atlas-ucd-v1";

  const MODEL_OPTIONS = [
    { id: "gemini-3.5-flash-lite", label: "Gemini 3.5 Flash-Lite (빠름·추천)" },
    { id: "gemini-3.8-flash", label: "Gemini 3.8 Flash (상세 분석)" },
    { id: "gemini-4-hydrogen", label: "Gemini 4 Hydrogen (최신)" },
    { id: "gemini-2.5-flash-lite", label: "Gemini 2.5 Flash-Lite (호환용)" }
  ];

  const DEFAULT_QUESTION = "이 문자 뜻 좀 알려줘!";

  const CAT_KO = {
    Lu: "대문자 (Lu)", Ll: "소문자 (Ll)", Lt: "타이틀 문자 (Lt)",
    Lm: "수식 문자 (Lm)", Lo: "기타 문자 · 표의/음절/상형 (Lo)",
    Mn: "비간격 결합 기호 (Mn)", Mc: "간격 결합 기호 (Mc)", Me: "둘러싸기 결합 기호 (Me)",
    Nd: "십진 숫자 (Nd)", Nl: "문자형 숫자 (Nl)", No: "기타 숫자 (No)",
    Pc: "연결 구두점 (Pc)", Pd: "대시 구두점 (Pd)", Ps: "여는 괄호 (Ps)",
    Pe: "닫는 괄호 (Pe)", Pi: "여는 따옴표 (Pi)", Pf: "닫는 따옴표 (Pf)", Po: "기타 구두점 (Po)",
    Sm: "수학 기호 (Sm)", Sc: "통화 기호 (Sc)", Sk: "수식 기호 (Sk)", So: "기타 기호 · 이모지 (So)",
    Zs: "공백 문자 (Zs)", Zl: "줄 구분자 (Zl)", Zp: "문단 구분자 (Zp)",
    Cc: "제어 문자 (Cc)", Cf: "서식 · 투명 문자 (Cf)", Cs: "서로게이트 (Cs)",
    Co: "사용자 자유 영역 (Co)", Cn: "미할당 코드 (Cn)"
  };

  const BIDI_KO = {
    L: "왼쪽 → 오른쪽 (LTR)",
    R: "오른쪽 → 왼쪽 (RTL)",
    AL: "오른쪽 → 왼쪽 · 아랍계 (RTL)",
    EN: "유럽 숫자", AN: "아랍 숫자",
    NSM: "앞 글자 위/아래 결합",
    WS: "공백", BN: "투명·경계 중립", ON: "방향 중립 기호"
  };

  let lastHex = "";
  let isLoading = false;
  let autoDecodeTimer = null;

  // UCD 메모리 DB 상태
  let ucdMap = null;
  let ucdRanges = [];
  let ucdLoadPromise = null;
  let ucdFailed = false;

  // --- 스타일 자동 주입 ---
  function injectStyles() {
    if (document.getElementById("ai-helper-styles")) return;
    const style = document.createElement("style");
    style.id = "ai-helper-styles";
    style.textContent = `
      /* 우측 상단 헤더 액션 그룹 (테마 버튼 + AI 설정 톱니바퀴) */
      .ai-header-actions {
        display: flex;
        align-items: center;
        gap: 6px;
        flex-shrink: 0;
      }
      .ai-gear-btn {
        position: relative;
        min-width: 36px;
        padding-left: 9px !important;
        padding-right: 9px !important;
      }
      .ai-gear-btn.has-key::after {
        content: "";
        position: absolute;
        top: 5px;
        right: 5px;
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: #34d399;
        box-shadow: 0 0 0 2px var(--surface);
      }

      /* API 설정 팝업 모달 */
      .ai-modal-backdrop {
        position: fixed;
        inset: 0;
        z-index: 9999;
        background: rgba(2, 6, 23, 0.7);
        backdrop-filter: blur(4px);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 16px;
      }
      .ai-modal-backdrop.hidden {
        display: none !important;
      }
      .ai-modal-card {
        width: 100%;
        max-width: 420px;
        background: var(--surface);
        color: var(--text);
        border: 1px solid var(--border);
        border-radius: 16px;
        padding: 16px;
        box-shadow: 0 20px 50px rgba(0, 0, 0, 0.45);
      }
      .ai-modal-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 12px;
        padding-bottom: 10px;
        border-bottom: 1px solid var(--border);
      }
      .ai-modal-head strong {
        font-size: 0.95rem;
      }
      .ai-modal-body label {
        display: block;
        color: var(--text-muted);
        margin-bottom: 4px;
        font-size: 0.76rem;
      }
      .ai-modal-body input, .ai-modal-body select {
        width: 100%;
        padding: 9px 10px;
        border-radius: 9px;
        border: 1px solid var(--border);
        background: var(--surface-2);
        color: var(--text);
        font-size: 0.84rem;
        margin-bottom: 11px;
        box-sizing: border-box;
      }
      .ai-modal-note {
        font-size: 0.74rem;
        color: var(--text-muted);
        line-height: 1.45;
        margin: 0 0 12px;
      }

      /* AI 해독 패널 */
      .ai-panel {
        margin-top: 14px;
        padding-top: 14px;
        border-top: 1px dashed var(--border);
      }
      .ai-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 6px;
        margin-bottom: 10px;
      }
      .ai-header-title {
        font-size: 0.88rem;
        font-weight: 700;
        color: var(--accent);
      }
      .ai-header-badges {
        display: flex;
        align-items: center;
        gap: 6px;
        flex-wrap: wrap;
      }
      .ai-auto-btn {
        padding: 3px 9px;
        border-radius: 999px;
        border: 1px solid var(--border);
        background: var(--surface-2);
        color: var(--text-muted);
        font-size: 0.72rem;
        font-weight: 700;
        cursor: pointer;
      }
      .ai-auto-btn.on {
        border-color: rgba(52, 211, 153, 0.55);
        background: rgba(52, 211, 153, 0.16);
        color: #34d399;
      }
      .ai-controls {
        display: flex;
        flex-wrap: wrap;
        gap: 7px;
      }
      .ai-ask-row {
        display: flex;
        gap: 7px;
        margin-top: 10px;
      }
      .ai-ask-input {
        flex: 1;
        min-width: 0;
        padding: 8px 11px;
        border-radius: 10px;
        border: 1px solid var(--border);
        background: var(--surface-2);
        color: var(--text);
        font-size: 0.84rem;
        outline: none;
      }
      .ai-ask-input:focus { border-color: var(--accent); }
      .ai-result {
        margin-top: 12px;
        padding: 13px 14px;
        border-radius: 12px;
        background: var(--surface-2);
        border: 1px solid rgba(96, 165, 250, 0.35);
        font-size: 0.88rem;
        line-height: 1.65;
      }
      .ai-result-meta {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 8px;
        padding-bottom: 7px;
        border-bottom: 1px solid var(--border);
        font-size: 0.74rem;
        color: var(--text-muted);
      }
      .ai-result-body p { margin: 0 0 8px; }
      .ai-result-body p:last-child { margin-bottom: 0; }
      .ai-result-body ul { margin: 4px 0 8px; padding-left: 18px; }
      .ai-result-body li { margin-bottom: 4px; }
      .ai-result-error {
        border-color: rgba(248, 113, 113, 0.5);
        color: var(--danger);
      }
      .ucd-meta-box {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .ucd-official-name {
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 0.86rem;
        font-weight: 800;
        color: var(--accent);
        background: var(--surface-2);
        border: 1px solid var(--border);
        padding: 6px 10px;
        border-radius: 8px;
        word-break: break-word;
      }
      .ucd-tags {
        display: flex;
        flex-wrap: wrap;
        gap: 5px;
      }
      .ucd-tag {
        font-size: 0.74rem;
        padding: 3px 8px;
        border-radius: 7px;
        background: var(--surface-2);
        border: 1px solid var(--border);
        color: var(--text-muted);
      }
      .ucd-tip {
        font-size: 0.8rem;
        color: var(--text-muted);
        margin-top: 2px;
      }
    `;
    document.head.appendChild(style);
  }

  // --- 스토리지 및 유틸리티 ---
  function getApiKey() {
    try { return (localStorage.getItem(KEY_STORAGE) || "").trim(); } catch { return ""; }
  }
  function setApiKey(key) {
    try {
      if (key) localStorage.setItem(KEY_STORAGE, key.trim());
      else localStorage.removeItem(KEY_STORAGE);
    } catch {}
  }
  function getSelectedModel() {
    try { return localStorage.getItem(MODEL_STORAGE) || MODEL_OPTIONS[0].id; } catch { return MODEL_OPTIONS[0].id; }
  }
  function setSelectedModel(model) {
    try { localStorage.setItem(MODEL_STORAGE, model); } catch {}
  }
  function isAutoDecodeOn() {
    try { return localStorage.getItem(AUTO_STORAGE) === "1"; } catch { return false; }
  }
  function setAutoDecodeOn(flag) {
    try { localStorage.setItem(AUTO_STORAGE, flag ? "1" : "0"); } catch {}
  }
  function loadCache() {
    try { return JSON.parse(localStorage.getItem(CACHE_STORAGE) || "{}"); } catch { return {}; }
  }
  function saveCache(cache) {
    try {
      const keys = Object.keys(cache);
      if (keys.length > 120) {
        keys.sort((a, b) => (cache[a].updatedAt || 0) - (cache[b].updatedAt || 0));
        for (let i = 0; i < keys.length - 120; i++) delete cache[keys[i]];
      }
      localStorage.setItem(CACHE_STORAGE, JSON.stringify(cache));
    } catch {}
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
  }

  function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch {}
    document.body.removeChild(ta);
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderSimpleMarkdown(md) {
    const lines = String(md || "").replace(/\r\n/g, "\n").split("\n");
    let html = "";
    let inList = false;

    const formatInline = (text) =>
      escapeHTML(text)
        .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
        .replace(/`([^`]+)`/g, "<code>$1</code>");

    for (const raw of lines) {
      const line = raw.trim();
      if (!line) {
        if (inList) { html += "</ul>"; inList = false; }
        continue;
      }
      if (/^[-*•]\s+/.test(line)) {
        if (!inList) { html += "<ul>"; inList = true; }
        html += `<li>${formatInline(line.replace(/^[-*•]\s+/, ""))}</li>`;
      } else if (/^#{1,3}\s+/.test(line)) {
        if (inList) { html += "</ul>"; inList = false; }
        html += `<p><strong>${formatInline(line.replace(/^#{1,3}\s+/, ""))}</strong></p>`;
      } else {
        if (inList) { html += "</ul>"; inList = false; }
        html += `<p>${formatInline(line)}</p>`;
      }
    }
    if (inList) html += "</ul>";
    return html;
  }

  // =========================================================
  // 유니코드 공식 표준 DB (UnicodeData.txt) 로더 & 캐시 파서
  // =========================================================
  function parseUnicodeDataTxt(text) {
    const map = new Map();
    const ranges = [];
    let pendingRange = null;

    const lines = text.split("\n");
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (!line) continue;
      const cols = line.split(";");
      if (cols.length < 11) continue;

      const cp = parseInt(cols[0], 16);
      if (Number.isNaN(cp)) continue;

      const name = cols[1];
      const cat = cols[2];
      const bidi = cols[4];
      const decomp = cols[5];
      const numeric = cols[8];
      const oldName = cols[10];

      if (name.startsWith("<") && name.endsWith(", First>")) {
        pendingRange = { start: cp, label: name.slice(1, -8), cat, bidi };
      } else if (name.startsWith("<") && name.endsWith(", Last>") && pendingRange) {
        ranges.push({
          start: pendingRange.start,
          end: cp,
          label: pendingRange.label,
          cat: pendingRange.cat,
          bidi: pendingRange.bidi
        });
        pendingRange = null;
      } else {
        const displayName = name === "<control>" && oldName ? `${oldName} (CONTROL)` : name;
        map.set(cp, { name: displayName, cat, bidi, decomp, numeric, oldName });
      }
    }

    ucdMap = map;
    ucdRanges = ranges;
  }

  async function fetchUcdText() {
    if ("caches" in window) {
      try {
        const cache = await caches.open(UCD_CACHE_NAME);
        for (const url of UCD_URLS) {
          const cached = await cache.match(url);
          if (cached && cached.ok) return await cached.text();
        }
      } catch {}
    }

    for (const url of UCD_URLS) {
      try {
        const res = await fetch(url);
        if (!res.ok) continue;
        const text = await res.text();
        if (text.length < 100000 || !text.includes(";LATIN CAPITAL LETTER A;")) continue;

        if ("caches" in window) {
          try {
            const cache = await caches.open(UCD_CACHE_NAME);
            await cache.put(url, new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } }));
          } catch {}
        }
        return text;
      } catch {}
    }
    throw new Error("UCD download failed");
  }

  function ensureUcdLoaded() {
    if (ucdMap) return Promise.resolve(true);
    if (ucdFailed) return Promise.resolve(false);
    if (!ucdLoadPromise) {
      ucdLoadPromise = fetchUcdText()
        .then((text) => {
          parseUnicodeDataTxt(text);
          applyUcdToCurrentChar();
          return true;
        })
        .catch(() => {
          ucdFailed = true;
          return false;
        });
    }
    return ucdLoadPromise;
  }

  function lookupUcd(cp) {
    if (!ucdMap) return null;
    const direct = ucdMap.get(cp);
    if (direct) return direct;

    for (let i = 0; i < ucdRanges.length; i++) {
      const r = ucdRanges[i];
      if (cp >= r.start && cp <= r.end) {
        const hex = cp.toString(16).toUpperCase().padStart(4, "0");
        return {
          name: `${r.label.toUpperCase()}-${hex}`,
          cat: r.cat,
          bidi: r.bidi,
          decomp: "",
          numeric: "",
          oldName: "",
          isRange: true
        };
      }
    }

    return {
      name: "UNASSIGNED CODE POINT",
      cat: "Cn",
      bidi: "",
      decomp: "",
      numeric: "",
      oldName: "",
      unassigned: true
    };
  }

  window.getUnicodeUCD = lookupUcd;

  // --- 현재 화면 문자 정보 수집 ---
  function getCurrentContext() {
    const codeText = (document.getElementById("char-code-display")?.textContent || "U+132F9").trim();
    const match = codeText.match(/U\+([0-9A-Fa-f]{1,6})/i);
    const cp = match ? parseInt(match[1], 16) : 0x132F9;
    const hex = cp.toString(16).toUpperCase().padStart(4, "0");
    const codeStr = `U+${hex}`;

    let glyph = "";
    try { glyph = String.fromCodePoint(cp); } catch {}
    const isInvisible =
      cp <= 0x001F ||
      (cp >= 0x007F && cp <= 0x009F) ||
      (cp >= 0x200B && cp <= 0x200F) ||
      (cp >= 0xE0000 && cp <= 0xE01EF);

    const ucd = lookupUcd(cp);

    return {
      cp,
      hex,
      codeStr,
      glyph: isInvisible ? "(화면 미표시 제어/투명 문자)" : glyph,
      name: (document.getElementById("char-name-display")?.textContent || "").trim(),
      enName: ucd?.name || (document.getElementById("char-en-name")?.textContent || "").trim(),
      ucd,
      script: (document.getElementById("script-title")?.textContent || "").replace(/^🗺️\s*/, "").trim(),
      era: (document.getElementById("script-era")?.textContent || "").trim(),
      region: (document.getElementById("script-region")?.textContent || "").trim()
    };
  }

  function isHandcraftedOrHangul(cp, hex) {
    const meanings = window.CHAR_MEANINGS || {};
    if (meanings[hex]) return true;
    if (cp >= 0xAC00 && cp <= 0xD7A3) return true;
    return false;
  }

  function applyUcdToCurrentChar() {
    const ctx = getCurrentContext();
    const ucd = lookupUcd(ctx.cp);
    if (!ucd) return;

    const meanings = window.CHAR_MEANINGS || {};
    const enEl = document.getElementById("char-en-name");
    if (enEl && !meanings[ctx.hex] && !(ctx.cp >= 0xAC00 && ctx.cp <= 0xD7A3)) {
      enEl.textContent = ucd.unassigned
        ? `미할당 코드포인트 (${ctx.codeStr})`
        : ucd.name;
    }

    const badgeEl = document.getElementById("meaning-reading-badge");
    const textEl = document.getElementById("meaning-text");
    if (!badgeEl || !textEl) return;
    if (isHandcraftedOrHangul(ctx.cp, ctx.hex)) return;
    if (badgeEl.textContent.trim() !== "자동 안내") return;

    const catText = CAT_KO[ucd.cat] || ucd.cat || "분류 없음";
    const bidiText = BIDI_KO[ucd.bidi] || ucd.bidi || "";

    if (ucd.unassigned) {
      badgeEl.textContent = "미할당 코드 (Cn)";
      badgeEl.className = "badge badge-extinct";
      textEl.innerHTML = `
        <div class="ucd-meta-box">
          <div class="ucd-official-name">UNASSIGNED (${escapeHTML(ctx.codeStr)})</div>
          <div class="ucd-tip">유니코드 17.0 공식 표준 데이터베이스(UCD) 기준으로 아직 문자가 배정되지 않은 빈 코드포인트입니다.</div>
        </div>
      `;
      return;
    }

    badgeEl.textContent = `📘 UCD · ${ucd.cat}`;
    badgeEl.className = "badge badge-living";

    const tags = [`분류: ${catText}`];
    if (bidiText) tags.push(`방향: ${bidiText}`);
    if (ucd.numeric) tags.push(`숫자 값: ${ucd.numeric}`);
    if (ucd.decomp) tags.push(`분해: ${ucd.decomp}`);
    if (ucd.oldName && !ucd.name.includes(ucd.oldName)) tags.push(`구 명칭: ${ucd.oldName}`);

    textEl.innerHTML = `
      <div class="ucd-meta-box">
        <div class="ucd-official-name">${escapeHTML(ucd.name)}</div>
        <div class="ucd-tags">
          ${tags.map((t) => `<span class="ucd-tag">${escapeHTML(t)}</span>`).join("")}
        </div>
        <div class="ucd-tip">
          ${getApiKey()
            ? "💡 위 공식 명칭을 바탕으로 아래 <strong>✨ 앱에서 바로 해독</strong>(또는 <strong>⚡ 자동 해독 ON</strong>)을 쓰면 한글 뜻과 유래까지 정확히 풀어줍니다."
            : "💡 공식 영문 명칭이 자동 조회되었습니다. 우측 상단 <strong>⚙️</strong>에서 무료 API 키를 넣거나, 아래 <strong>💬 질문 복사</strong>로 바로 물어보세요!"}
        </div>
      </div>
    `;
  }

  function buildPrompt(ctx, customQuestion = "") {
    const ucdLine = ctx.ucd && !ctx.ucd.unassigned
      ? `유니코드 공식 명칭(UCD): ${ctx.ucd.name} / 분류: ${CAT_KO[ctx.ucd.cat] || ctx.ucd.cat}${ctx.ucd.numeric ? ` / 숫자 값: ${ctx.ucd.numeric}` : ""}`
      : "";

    if (customQuestion) {
      return [
        `유니코드 문자 ${ctx.codeStr} (${ctx.glyph} / 문자군: ${ctx.script})에 대해 아래 질문에 한국어로 친절하고 명확하게 답해줘.`,
        ucdLine,
        `질문: ${customQuestion}`
      ].filter(Boolean).join("\n");
    }

    return [
      `유니코드 문자 ${ctx.codeStr} (${ctx.glyph})에 대해 한국어로 흥미롭고 정확하게 설명해줘.`,
      ucdLine,
      `참고 정보 — 문자군: ${ctx.script} / 시대: ${ctx.era} / 지역: ${ctx.region}`,
      `아래 3가지 항목으로 핵심만 깔끔하게 정리해줘 (불확실한 추측은 솔직히 표시):`,
      `- **정식 명칭과 뜻·발음**: 공식 명칭을 바탕으로 이 문자가 무엇을 본떴거나 어떤 소리·의미를 가지는지`,
      `- **역사·문화적 배경**: 실제 비문·문헌·현대 환경에서 어떻게 쓰였는지`,
      `- **재미있는 포인트**: 닮은 문자나 특이한 유래, TMI 한 가지`
    ].filter(Boolean).join("\n");
  }

  // --- Gemini REST API 호출 ---
  async function callGeminiAPI(prompt, apiKey) {
    const preferred = getSelectedModel();
    const candidates = [preferred, ...MODEL_OPTIONS.map((m) => m.id).filter((id) => id !== preferred)];
    let lastError = null;

    for (const model of candidates) {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.55,
            maxOutputTokens: 2048
          }
        })
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        const parts = data?.candidates?.[0]?.content?.parts || [];
        const answerText = parts
          .filter((p) => !p.thought && typeof p.text === "string")
          .map((p) => p.text)
          .join("\n")
          .trim();
        if (!answerText) throw new Error("AI 응답이 비어 있습니다. 다시 시도해 주세요.");
        return { text: answerText, model };
      }

      const apiMsg = data?.error?.message || `HTTP ${res.status}`;
      if (res.status === 404) {
        lastError = new Error(`모델(${model})을 찾을 수 없습니다: ${apiMsg}`);
        continue;
      }
      if (res.status === 400 || res.status === 401 || res.status === 403) {
        throw new Error(`API 키를 확인해 주세요 (${res.status}): ${apiMsg}`);
      }
      if (res.status === 429) {
        throw new Error("무료 API 사용 한도에 도달했어요. 잠시 후 다시 시도하거나 '질문 복사 → 제미니 열기' 버튼을 이용해 주세요!");
      }
      throw new Error(`요청 실패 (${res.status}): ${apiMsg}`);
    }

    throw lastError || new Error("사용 가능한 Gemini 모델을 찾지 못했습니다.");
  }

  // --- 우측 상단 헤더 설정 버튼 & 팝업 모달 마운트 ---
  function mountHeaderSettingsAndModal() {
    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn && !document.getElementById("btn-ai-settings")) {
      const actionsWrap = document.createElement("div");
      actionsWrap.className = "ai-header-actions";
      themeBtn.parentNode.insertBefore(actionsWrap, themeBtn);
      actionsWrap.appendChild(themeBtn);

      const gearBtn = document.createElement("button");
      gearBtn.id = "btn-ai-settings";
      gearBtn.type = "button";
      gearBtn.className = "btn btn-sm ai-gear-btn";
      gearBtn.title = "Gemini API 키 및 AI 설정";
      gearBtn.setAttribute("aria-label", "Gemini API 설정");
      gearBtn.textContent = "⚙️";
      actionsWrap.appendChild(gearBtn);
    }

    if (!document.getElementById("ai-settings-modal")) {
      const modal = document.createElement("div");
      modal.id = "ai-settings-modal";
      modal.className = "ai-modal-backdrop hidden";
      modal.innerHTML = `
        <div class="ai-modal-card" role="dialog" aria-modal="true" aria-label="Gemini AI 설정">
          <div class="ai-modal-head">
            <strong>⚙️ Gemini AI 설정</strong>
            <button id="btn-ai-modal-close" class="btn btn-sm" type="button" aria-label="닫기">✕</button>
          </div>
          <div class="ai-modal-body">
            <label for="ai-key-input">Google AI Studio 무료 API 키</label>
            <input id="ai-key-input" type="password" placeholder="AQ... 또는 AIza... 키 붙여넣기" autocomplete="off" />

            <label for="ai-model-select">사용할 Gemini 모델</label>
            <select id="ai-model-select">
              ${MODEL_OPTIONS.map((m) => `<option value="${m.id}">${escapeHTML(m.label)}</option>`).join("")}
            </select>

            <p class="ai-modal-note">
              🔒 입력한 API 키는 GitHub에 올라가지 않고 현재 기기의 브라우저에만 안전하게 저장됩니다.
            </p>

            <div class="ai-controls">
              <button id="btn-ai-save-key" class="btn btn-primary btn-sm" type="button">💾 저장</button>
              <button id="btn-ai-clear-key" class="btn btn-sm" type="button">🗑️ 키 삭제</button>
              <button id="btn-ai-export-dict" class="btn btn-sm" type="button">📦 해독 기록 복사</button>
              <a class="btn btn-sm" href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">🔑 무료 키 발급 ↗</a>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(modal);
    }
  }

  function openSettingsModal() {
    const modal = document.getElementById("ai-settings-modal");
    if (!modal) return;
    const keyInput = document.getElementById("ai-key-input");
    const modelSel = document.getElementById("ai-model-select");
    if (keyInput) keyInput.value = getApiKey();
    if (modelSel) modelSel.value = getSelectedModel();
    modal.classList.remove("hidden");
  }

  function closeSettingsModal() {
    document.getElementById("ai-settings-modal")?.classList.add("hidden");
  }

  // --- UI 렌더링 (API 키 버튼 제거로 깔끔해진 AI 패널) ---
  function mountUI() {
    injectStyles();
    mountHeaderSettingsAndModal();

    const meaningCard = document.getElementById("meaning-card");
    if (!meaningCard || document.getElementById("ai-panel")) return;

    const panel = document.createElement("div");
    panel.id = "ai-panel";
    panel.className = "ai-panel";
    panel.innerHTML = `
      <div class="ai-header">
        <span class="ai-header-title">✨ Gemini 하이브리드 AI 해독</span>
        <div class="ai-header-badges">
          <button id="btn-ai-auto-toggle" class="ai-auto-btn" type="button" title="사전에 없는 문자를 열면 1초 뒤 자동으로 AI 해독">⚡ 자동 해독 OFF</button>
          <span id="ai-mode-badge" class="badge"></span>
        </div>
      </div>

      <div class="ai-controls">
        <button id="btn-ai-decode" class="btn btn-primary btn-sm" type="button">✨ 앱에서 바로 해독</button>
        <button id="btn-ai-web" class="btn btn-sm" type="button">💬 질문 복사 → 제미니 열기</button>
      </div>

      <div class="ai-ask-row">
        <input id="ai-custom-question" class="ai-ask-input" type="text" placeholder="질문 입력 (비우고 누르면 '이 문자 뜻 좀 알려줘!')" />
        <button id="btn-ai-ask" class="btn btn-sm" type="button">질문</button>
      </div>

      <div id="ai-result-box" class="ai-result hidden"></div>
    `;

    meaningCard.appendChild(panel);
    bindEvents();
    updateModeBadge();
    syncWithCurrentChar();
  }

  function updateModeBadge() {
    const badge = document.getElementById("ai-mode-badge");
    const autoBtn = document.getElementById("btn-ai-auto-toggle");
    const gearBtn = document.getElementById("btn-ai-settings");
    const hasKey = Boolean(getApiKey());
    const autoOn = isAutoDecodeOn();

    if (badge) {
      if (hasKey) {
        badge.textContent = "🟢 즉석 해독 ON";
        badge.className = "badge badge-living";
      } else {
        badge.textContent = "🔗 복사 이동 모드";
        badge.className = "badge";
      }
    }

    if (autoBtn) {
      autoBtn.classList.toggle("hidden", !hasKey);
      autoBtn.classList.toggle("on", autoOn);
      autoBtn.textContent = autoOn ? "⚡ 자동 해독 ON" : "⚡ 자동 해독 OFF";
    }

    if (gearBtn) {
      gearBtn.classList.toggle("has-key", hasKey);
      gearBtn.title = hasKey ? "Gemini AI 설정 (API 키 등록됨)" : "Gemini AI 설정 (API 키 미등록)";
    }
  }

  function showResult({ html, metaLeft, showRetry = false, isError = false }) {
    const box = document.getElementById("ai-result-box");
    if (!box) return;
    box.className = `ai-result${isError ? " ai-result-error" : ""}`;
    box.innerHTML = `
      <div class="ai-result-meta">
        <span>${escapeHTML(metaLeft)}</span>
        ${showRetry ? '<button id="btn-ai-retry" class="btn btn-sm" type="button" style="padding:3px 8px;font-size:0.72rem;">🔄 새로 해독</button>' : ""}
      </div>
      <div class="ai-result-body">${html}</div>
    `;
    const retryBtn = document.getElementById("btn-ai-retry");
    if (retryBtn) {
      retryBtn.addEventListener("click", () => runInAppDecode({ forceRefresh: true }));
    }
  }

  function hideResult() {
    const box = document.getElementById("ai-result-box");
    if (box) box.classList.add("hidden");
  }

  async function runInAppDecode({ forceRefresh = false, customQuestion = "" } = {}) {
    if (isLoading) return;

    await Promise.race([ensureUcdLoaded(), new Promise((r) => setTimeout(r, 1200))]);

    const ctx = getCurrentContext();
    const apiKey = getApiKey();

    if (!apiKey) {
      openSettingsModal();
      showToast("무료 API 키를 넣으면 앱 안에서 바로 해독돼요! (또는 '질문 복사' 이용)");
      return;
    }

    if (!customQuestion && !forceRefresh) {
      const cache = loadCache();
      const cached = cache[ctx.hex];
      if (cached && cached.text) {
        showResult({
          html: renderSimpleMarkdown(cached.text),
          metaLeft: `⚡ 저장된 AI 해독 · ${cached.model}`,
          showRetry: true
        });
        return;
      }
    }

    isLoading = true;
    const targetHex = ctx.hex;
    const decodeBtn = document.getElementById("btn-ai-decode");
    const askBtn = document.getElementById("btn-ai-ask");
    if (decodeBtn) decodeBtn.disabled = true;
    if (askBtn) askBtn.disabled = true;

    showResult({
      html: `<p>⏳ <strong>${escapeHTML(ctx.codeStr)}</strong>${ctx.ucd && !ctx.ucd.unassigned ? ` (<code>${escapeHTML(ctx.ucd.name)}</code>)` : ""} 문자를 Gemini가 해독하고 있습니다...</p>`,
      metaLeft: `요청 중 · ${getSelectedModel()}`
    });

    try {
      const prompt = buildPrompt(ctx, customQuestion);
      const { text, model } = await callGeminiAPI(prompt, apiKey);

      if (!customQuestion) {
        const cache = loadCache();
        cache[targetHex] = {
          text,
          model,
          enName: ctx.ucd?.name || ctx.enName || "",
          updatedAt: Date.now()
        };
        saveCache(cache);
      }

      if (getCurrentContext().hex === targetHex) {
        showResult({
          html: renderSimpleMarkdown(text),
          metaLeft: customQuestion ? `💬 질문 답변 · ${model}` : `✨ Gemini 즉석 해독 · ${model}`,
          showRetry: !customQuestion
        });
      }
    } catch (err) {
      if (getCurrentContext().hex === targetHex) {
        showResult({
          html: `<p>${escapeHTML(err.message)}</p><p style="color:var(--text-muted);font-size:0.8rem;">💡 위 <strong>'💬 질문 복사 → 제미니 열기'</strong> 버튼은 키나 한도 없이 언제든 쓸 수 있습니다.</p>`,
          metaLeft: "⚠️ AI 해독 오류",
          isError: true
        });
      }
    } finally {
      isLoading = false;
      if (decodeBtn) decodeBtn.disabled = false;
      if (askBtn) askBtn.disabled = false;
    }
  }

  function runCopyAndOpenGemini(customQuestion = "") {
    const ctx = getCurrentContext();
    const prompt = buildPrompt(ctx, customQuestion);
    copyToClipboard(prompt);
    showToast("공식 명칭을 담은 맞춤 질문을 복사했어요! 제미니 창에 붙여넣기 하세요 ✨");
    window.open("https://gemini.google.com/app", "_blank", "noopener");
  }

  function scheduleAutoDecode(ctx) {
    clearTimeout(autoDecodeTimer);
    if (!getApiKey() || !isAutoDecodeOn()) return;
    if (isHandcraftedOrHangul(ctx.cp, ctx.hex)) return;
    if (ctx.ucd && ctx.ucd.unassigned) return;

    const cache = loadCache();
    if (cache[ctx.hex]?.text) return;

    const scheduledHex = ctx.hex;
    autoDecodeTimer = setTimeout(() => {
      if (getCurrentContext().hex === scheduledHex && !isLoading) {
        runInAppDecode({ forceRefresh: false });
      }
    }, 1100);
  }

  function syncWithCurrentChar() {
    const ctx = getCurrentContext();
    applyUcdToCurrentChar();

    if (ctx.hex === lastHex) return;
    lastHex = ctx.hex;
    clearTimeout(autoDecodeTimer);

    const qInput = document.getElementById("ai-custom-question");
    if (qInput) qInput.value = "";

    const cache = loadCache();
    const cached = cache[ctx.hex];
    if (cached && cached.text) {
      showResult({
        html: renderSimpleMarkdown(cached.text),
        metaLeft: `⚡ 저장된 AI 해독 · ${cached.model}`,
        showRetry: true
      });
    } else {
      hideResult();
      scheduleAutoDecode(ctx);
    }
  }

  function exportCachedMeanings() {
    const cache = loadCache();
    const entries = Object.entries(cache);
    if (!entries.length) {
      showToast("아직 앱에서 AI로 해독해 저장된 문자가 없습니다.");
      return;
    }

    const snippetObj = {};
    for (const [hex, item] of entries) {
      const cleanLine = String(item.text || "").replace(/\*\*/g, "").replace(/\s+/g, " ").trim();
      snippetObj[hex] = {
        en: item.enName || `UNICODE U+${hex}`,
        ko: item.enName || `U+${hex} 해독`,
        reading: "AI 해독 기록",
        meaning: cleanLine.slice(0, 220)
      };
    }

    const code = `// meanings.js에 추가할 수 있는 AI 해독 누적 기록 (${entries.length}자)\nObject.assign(window.CHAR_MEANINGS, ${JSON.stringify(snippetObj, null, 2)});`;
    copyToClipboard(code);
    showToast(`누적 AI 해독 ${entries.length}자를 meanings.js 코드로 복사했습니다! 📦`);
  }

  function bindEvents() {
    document.getElementById("btn-ai-decode")?.addEventListener("click", () => {
      runInAppDecode({ forceRefresh: false });
    });

    document.getElementById("btn-ai-web")?.addEventListener("click", () => {
      const q = (document.getElementById("ai-custom-question")?.value || "").trim();
      runCopyAndOpenGemini(q);
    });

    document.getElementById("btn-ai-auto-toggle")?.addEventListener("click", () => {
      const next = !isAutoDecodeOn();
      setAutoDecodeOn(next);
      updateModeBadge();
      showToast(next ? "⚡ 자동 해독 ON! 사전에 없는 문자를 1초 뒤 자동 해독합니다." : "⚡ 자동 해독을 껐습니다.");
      if (next) scheduleAutoDecode(getCurrentContext());
      else clearTimeout(autoDecodeTimer);
    });

    const handleCustomAsk = () => {
      const q = (document.getElementById("ai-custom-question")?.value || "").trim() || DEFAULT_QUESTION;
      if (getApiKey()) runInAppDecode({ customQuestion: q });
      else runCopyAndOpenGemini(q);
    };

    document.getElementById("btn-ai-ask")?.addEventListener("click", handleCustomAsk);
    document.getElementById("ai-custom-question")?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") handleCustomAsk();
    });

    // 우측 상단 톱니바퀴 & 모달 제어
    document.getElementById("btn-ai-settings")?.addEventListener("click", openSettingsModal);
    document.getElementById("btn-ai-modal-close")?.addEventListener("click", closeSettingsModal);
    document.getElementById("ai-settings-modal")?.addEventListener("click", (e) => {
      if (e.target.id === "ai-settings-modal") closeSettingsModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeSettingsModal();
    });

    document.getElementById("btn-ai-save-key")?.addEventListener("click", () => {
      const key = (document.getElementById("ai-key-input")?.value || "").trim();
      const model = document.getElementById("ai-model-select")?.value || MODEL_OPTIONS[0].id;
      setApiKey(key);
      setSelectedModel(model);
      updateModeBadge();
      closeSettingsModal();
      showToast(key ? "API 키를 이 기기에 안전하게 저장했어요! ✨" : "키가 비어 있어 복사 이동 모드로 전환했습니다.");
    });

    document.getElementById("btn-ai-clear-key")?.addEventListener("click", () => {
      setApiKey("");
      setAutoDecodeOn(false);
      const keyInput = document.getElementById("ai-key-input");
      if (keyInput) keyInput.value = "";
      updateModeBadge();
      showToast("저장된 API 키를 삭제했습니다.");
    });

    document.getElementById("btn-ai-export-dict")?.addEventListener("click", exportCachedMeanings);
  }

  // --- 초기화 & DOM 변경 감지 ---
  function init() {
    mountUI();
    ensureUcdLoaded();

    const codeTarget = document.getElementById("char-code-display");
    if (codeTarget) {
      const codeObs = new MutationObserver(() => syncWithCurrentChar());
      codeObs.observe(codeTarget, { childList: true, characterData: true, subtree: true });
    }

    const badgeTarget = document.getElementById("meaning-reading-badge");
    if (badgeTarget) {
      const badgeObs = new MutationObserver(() => applyUcdToCurrentChar());
      badgeObs.observe(badgeTarget, { childList: true, characterData: true, subtree: true });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
