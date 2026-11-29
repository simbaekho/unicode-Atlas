// ai-helper.js — Unicode Atlas 하이브리드 Gemini AI 해독 플러그인
(() => {
  const KEY_STORAGE = "unicode_atlas_gemini_key";
  const MODEL_STORAGE = "unicode_atlas_gemini_model";
  const CACHE_STORAGE = "unicode_atlas_ai_cache";

  const MODEL_OPTIONS = [
    { id: "gemini-3.5-flash-lite", label: "Gemini 3.5 Flash-Lite (빠름·추천)" },
    { id: "gemini-3.8-flash", label: "Gemini 3.8 Flash (상세 분석)" },
    { id: "gemini-4-hydrogen", label: "Gemini 4 Hydrogen (최신)" },
    { id: "gemini-2.5-flash-lite", label: "Gemini 2.5 Flash-Lite (호환용)" }
  ];

  let lastHex = "";
  let isLoading = false;

  // --- 스타일 자동 주입 (기존 다크/라이트 테마 변수 그대로 활용) ---
  function injectStyles() {
    if (document.getElementById("ai-helper-styles")) return;
    const style = document.createElement("style");
    style.id = "ai-helper-styles";
    style.textContent = `
      .ai-panel {
        margin-top: 14px;
        padding-top: 14px;
        border-top: 1px dashed var(--border);
      }
      .ai-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 10px;
      }
      .ai-header-title {
        font-size: 0.88rem;
        font-weight: 700;
        color: var(--accent);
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
        font-size: 0.84rem;
        outline: none;
      }
      .ai-ask-input:focus { border-color: var(--accent); }
      .ai-settings {
        margin-top: 10px;
        padding: 12px;
        border-radius: 12px;
        background: var(--surface-2);
        border: 1px solid var(--border);
        font-size: 0.8rem;
      }
      .ai-settings label {
        display: block;
        color: var(--text-muted);
        margin-bottom: 4px;
        font-size: 0.75rem;
      }
      .ai-settings input, .ai-settings select {
        width: 100%;
        padding: 8px 10px;
        border-radius: 8px;
        border: 1px solid var(--border);
        background: var(--surface);
        font-size: 0.83rem;
        margin-bottom: 8px;
      }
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
    `;
    document.head.appendChild(style);
  }

  // --- 유틸리티 ---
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

  function loadCache() {
    try { return JSON.parse(localStorage.getItem(CACHE_STORAGE) || "{}"); } catch { return {}; }
  }

  function saveCache(cache) {
    try {
      const keys = Object.keys(cache);
      if (keys.length > 80) {
        keys.sort((a, b) => (cache[a].updatedAt || 0) - (cache[b].updatedAt || 0));
        for (let i = 0; i < keys.length - 80; i++) delete cache[keys[i]];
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
    toastTimer = setTimeout(() => el.classList.remove("show"), 2300);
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

  // 간단한 마크다운(굵게, 인라인 코드, 불릿) 안전 변환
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

  // --- 현재 화면에 띄워진 문자 정보 수집 ---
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

    return {
      cp,
      hex,
      codeStr,
      glyph: isInvisible ? "(화면 미표시 제어/투명 문자)" : glyph,
      name: (document.getElementById("char-name-display")?.textContent || "").trim(),
      enName: (document.getElementById("char-en-name")?.textContent || "").trim(),
      script: (document.getElementById("script-title")?.textContent || "").replace(/^🗺️\s*/, "").trim(),
      era: (document.getElementById("script-era")?.textContent || "").trim(),
      region: (document.getElementById("script-region")?.textContent || "").trim()
    };
  }

  function buildPrompt(ctx, customQuestion = "") {
    if (customQuestion) {
      return `유니코드 문자 ${ctx.codeStr} (${ctx.glyph} / 문자군: ${ctx.script})에 대해 아래 질문에 한국어로 친절하고 명확하게 답해줘.\n질문: ${customQuestion}`;
    }
    return [
      `유니코드 문자 ${ctx.codeStr} (${ctx.glyph})에 대해 한국어로 흥미롭고 정확하게 설명해줘.`,
      `참고 정보 — 문자군: ${ctx.script} / 시대: ${ctx.era} / 지역: ${ctx.region}`,
      `아래 3가지 항목으로 핵심만 깔끔하게 정리해줘 (불확실한 추측은 솔직히 표시):`,
      `- **정식 명칭과 뜻·발음**: 이 문자가 무엇을 본떴거나 어떤 소리·의미를 가지는지`,
      `- **역사·문화적 배경**: 실제 비문·문헌·현대 환경에서 어떻게 쓰였는지`,
      `- **재미있는 포인트**: 닮은 문자나 특이한 유래, TMI 한 가지`
    ].join("\n");
  }

  // --- Gemini REST API 호출 (404 시 최신 모델 자동 우회) ---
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
            temperature: 0.6,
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
        continue; // 다음 호환 모델로 자동 재시도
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

  // --- UI 렌더링 및 이벤트 연결 ---
  function mountUI() {
    const meaningCard = document.getElementById("meaning-card");
    if (!meaningCard || document.getElementById("ai-panel")) return;

    injectStyles();

    const panel = document.createElement("div");
    panel.id = "ai-panel";
    panel.className = "ai-panel";
    panel.innerHTML = `
      <div class="ai-header">
        <span class="ai-header-title">✨ Gemini 하이브리드 AI 해독</span>
        <span id="ai-mode-badge" class="badge"></span>
      </div>

      <div class="ai-controls">
        <button id="btn-ai-decode" class="btn btn-primary btn-sm" type="button">✨ 앱에서 바로 해독</button>
        <button id="btn-ai-web" class="btn btn-sm" type="button">💬 질문 복사 → 제미니 열기</button>
        <button id="btn-ai-settings" class="btn btn-sm" type="button">⚙️ API 키</button>
      </div>

      <div class="ai-ask-row">
        <input id="ai-custom-question" class="ai-ask-input" type="text" placeholder="추가 질문 입력 (예: 비슷한 모양의 다른 문자는?)" />
        <button id="btn-ai-ask" class="btn btn-sm" type="button">질문</button>
      </div>

      <div id="ai-settings-box" class="ai-settings hidden">
        <label for="ai-key-input">Google AI Studio 무료 API 키 (이 기기 브라우저에만 저장됨)</label>
        <input id="ai-key-input" type="password" placeholder="AIza... 로 시작하는 키 붙여넣기" autocomplete="off" />

        <label for="ai-model-select">사용할 Gemini 모델</label>
        <select id="ai-model-select">
          ${MODEL_OPTIONS.map((m) => `<option value="${m.id}">${escapeHTML(m.label)}</option>`).join("")}
        </select>

        <div class="ai-controls">
          <button id="btn-ai-save-key" class="btn btn-primary btn-sm" type="button">💾 저장</button>
          <button id="btn-ai-clear-key" class="btn btn-sm" type="button">🗑️ 키 삭제</button>
          <a class="btn btn-sm" href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">🔑 무료 키 발급받기 ↗</a>
        </div>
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
    const hasKey = Boolean(getApiKey());
    if (!badge) return;
    if (hasKey) {
      badge.textContent = "🟢 즉석 해독 ON";
      badge.className = "badge badge-living";
    } else {
      badge.textContent = "🔗 복사 이동 모드";
      badge.className = "badge";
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
    const ctx = getCurrentContext();
    const apiKey = getApiKey();

    if (!apiKey) {
      // 키가 없으면 설정 창을 열어 안내 + 바로 복사 이동도 가능하게 유도
      const settingsBox = document.getElementById("ai-settings-box");
      if (settingsBox) settingsBox.classList.remove("hidden");
      showToast("무료 API 키를 넣으면 앱 안에서 바로 해독돼요! (또는 '질문 복사' 버튼 이용)");
      return;
    }

    // 기본 해독이고 캐시가 있으면 즉시 표시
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
    const decodeBtn = document.getElementById("btn-ai-decode");
    const askBtn = document.getElementById("btn-ai-ask");
    if (decodeBtn) decodeBtn.disabled = true;
    if (askBtn) askBtn.disabled = true;

    showResult({
      html: `<p>⏳ <strong>${escapeHTML(ctx.codeStr)}</strong> 문자를 Gemini가 해독하고 있습니다...</p>`,
      metaLeft: `요청 중 · ${getSelectedModel()}`
    });

    try {
      const prompt = buildPrompt(ctx, customQuestion);
      const { text, model } = await callGeminiAPI(prompt, apiKey);

      if (!customQuestion) {
        const cache = loadCache();
        cache[ctx.hex] = { text, model, updatedAt: Date.now() };
        saveCache(cache);
      }

      showResult({
        html: renderSimpleMarkdown(text),
        metaLeft: customQuestion ? `💬 추가 질문 답변 · ${model}` : `✨ Gemini 즉석 해독 · ${model}`,
        showRetry: !customQuestion
      });
    } catch (err) {
      showResult({
        html: `<p>${escapeHTML(err.message)}</p><p style="color:var(--text-muted);font-size:0.8rem;">💡 위 <strong>'💬 질문 복사 → 제미니 열기'</strong> 버튼은 키나 한도 없이 언제든 쓸 수 있습니다.</p>`,
        metaLeft: "⚠️ AI 해독 오류",
        isError: true
      });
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
    showToast("맞춤 질문을 복사했어요! 열리는 제미니 창에 붙여넣기 하세요 ✨");
    window.open("https://gemini.google.com/app", "_blank", "noopener");
  }

  function syncWithCurrentChar() {
    const ctx = getCurrentContext();
    if (ctx.hex === lastHex) return;
    lastHex = ctx.hex;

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
    }
  }

  function bindEvents() {
    document.getElementById("btn-ai-decode")?.addEventListener("click", () => {
      runInAppDecode({ forceRefresh: false });
    });

    document.getElementById("btn-ai-web")?.addEventListener("click", () => {
      const q = (document.getElementById("ai-custom-question")?.value || "").trim();
      runCopyAndOpenGemini(q);
    });

    const handleCustomAsk = () => {
      const q = (document.getElementById("ai-custom-question")?.value || "").trim();
      if (!q) {
        showToast("추가로 물어볼 내용을 입력해 주세요!");
        return;
      }
      if (getApiKey()) runInAppDecode({ customQuestion: q });
      else runCopyAndOpenGemini(q);
    };

    document.getElementById("btn-ai-ask")?.addEventListener("click", handleCustomAsk);
    document.getElementById("ai-custom-question")?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") handleCustomAsk();
    });

    document.getElementById("btn-ai-settings")?.addEventListener("click", () => {
      const box = document.getElementById("ai-settings-box");
      if (!box) return;
      const willOpen = box.classList.contains("hidden");
      box.classList.toggle("hidden");
      if (willOpen) {
        const keyInput = document.getElementById("ai-key-input");
        const modelSel = document.getElementById("ai-model-select");
        if (keyInput) keyInput.value = getApiKey();
        if (modelSel) modelSel.value = getSelectedModel();
      }
    });

    document.getElementById("btn-ai-save-key")?.addEventListener("click", () => {
      const key = (document.getElementById("ai-key-input")?.value || "").trim();
      const model = document.getElementById("ai-model-select")?.value || MODEL_OPTIONS[0].id;
      setApiKey(key);
      setSelectedModel(model);
      updateModeBadge();
      document.getElementById("ai-settings-box")?.classList.add("hidden");
      showToast(key ? "API 키를 이 기기에 안전하게 저장했어요! ✨" : "키가 비어 있어 복사 이동 모드로 전환했습니다.");
    });

    document.getElementById("btn-ai-clear-key")?.addEventListener("click", () => {
      setApiKey("");
      const keyInput = document.getElementById("ai-key-input");
      if (keyInput) keyInput.value = "";
      updateModeBadge();
      showToast("저장된 API 키를 삭제했습니다.");
    });
  }

  // --- 초기화 & 문자 변경 감지 ---
  function init() {
    mountUI();
    const target = document.getElementById("char-code-display");
    if (target) {
      const observer = new MutationObserver(() => syncWithCurrentChar());
      observer.observe(target, { childList: true, characterData: true, subtree: true });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
