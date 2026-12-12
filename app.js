(() => {
  "use strict";

  const data = window.ATLAS_DATA || { ideas: [], resources: [], projects: [] };
  const ideas = Array.isArray(data.ideas) ? data.ideas : [];
  const resources = Array.isArray(data.resources) ? data.resources : [];
  const projects = Array.isArray(data.projects) ? data.projects : [];
  const resourceById = new Map(resources.map((item) => [item.id, item]));
  const projectById = new Map(projects.map((item) => [item.id, item]));
  const ideaById = new Map(ideas.map((item) => [item.id, item]));
  const storageKey = "opportunity-atlas-shortlist-v1";
  const state = { category: "全部", signal: "全部", query: "", saved: new Set() };
  let storageAvailable = true;
  let toastTimer;

  const $ = (selector) => document.querySelector(selector);
  const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
  const safeUrl = (value) => {
    try {
      const parsed = new URL(String(value));
      return parsed.protocol === "https:" || parsed.protocol === "http:" ? parsed.href : "#";
    } catch { return "#"; }
  };
  const text = (value) => escapeHtml(value || "待验证");
  const external = (url, label) => `<a href="${escapeHtml(safeUrl(url))}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)} <span aria-hidden="true">↗</span></a>`;

  function loadSaved() {
    try {
      const value = JSON.parse(localStorage.getItem(storageKey) || "[]");
      if (Array.isArray(value)) state.saved = new Set(value.filter((id) => ideaById.has(id)));
    } catch {
      storageAvailable = false;
    }
  }
  function persistSaved() {
    if (!storageAvailable) return;
    try { localStorage.setItem(storageKey, JSON.stringify([...state.saved])); }
    catch { storageAvailable = false; showToast("浏览器未允许本地保存；本次收藏仍可查看。"); }
  }
  function showToast(message) {
    const toast = $("#toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }
  function signalClass(signal) {
    return signal === "本人表达" ? "signal-personal" : signal === "平台调查" ? "signal-research" : "signal-history";
  }
  function pill(signal) { return `<span class="signal-pill ${signalClass(signal)}">${text(signal)}</span>`; }
  function glyph(category) {
    if (/专业/.test(category)) return "◇";
    if (/知识/.test(category)) return "✦";
    if (/内容/.test(category)) return "✳";
    if (/线下/.test(category)) return "◈";
    if (/平台/.test(category)) return "◎";
    return "↗";
  }

  function renderCategories() {
    const categories = ["全部", ...new Set(ideas.map((idea) => idea.category).filter(Boolean))];
    $("#categoryFilters").innerHTML = categories.map((category) => `<button type="button" data-category="${escapeHtml(category)}" class="${state.category === category ? "active" : ""}" aria-pressed="${state.category === category}">${text(category)}</button>`).join("");
  }
  function matches(idea) {
    if (state.category !== "全部" && idea.category !== state.category) return false;
    if (state.signal !== "全部" && idea.signal !== state.signal) return false;
    if (!state.query) return true;
    const haystack = [idea.title, idea.category, idea.signal, idea.summary, idea.buyer, idea.deliverable, idea.mechanism, idea.validation].join(" ").toLocaleLowerCase();
    return haystack.includes(state.query.toLocaleLowerCase());
  }
  function ideaCard(idea) {
    const saved = state.saved.has(idea.id);
    return `<article class="idea-card">
      <div class="idea-top"><span class="idea-category"><span class="category-glyph" aria-hidden="true">${glyph(idea.category)}</span>${text(idea.category)}</span><button class="save-button ${saved ? "saved" : ""}" type="button" data-save="${escapeHtml(idea.id)}" aria-label="${saved ? "从清单移除" : "加入清单"}：${escapeHtml(idea.title)}" aria-pressed="${saved}">${saved ? "★" : "☆"}</button></div>
      ${pill(idea.signal)}<h3>${text(idea.title)}</h3><p class="idea-summary">${text(idea.summary)}</p>
      <div class="idea-bottom"><div class="idea-fact"><span>可能买方</span><strong title="${escapeHtml(idea.buyer)}">${text(idea.buyer)}</strong></div><button class="idea-open" type="button" data-open="${escapeHtml(idea.id)}" aria-label="查看${escapeHtml(idea.title)}详情">查看机会与验证问题 <span aria-hidden="true">↗</span></button></div>
    </article>`;
  }
  function renderIdeas() {
    const list = ideas.filter(matches);
    $("#ideasGrid").innerHTML = list.map(ideaCard).join("");
    $("#resultCount").textContent = `显示 ${list.length} / ${ideas.length} 条方向`;
    $("#emptyState").hidden = list.length > 0;
    $("#ideasGrid").hidden = list.length === 0;
  }
  function renderSignalButtons() {
    document.querySelectorAll("#signalFilters button").forEach((button) => {
      const active = button.dataset.signal === state.signal;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }
  function renderShortlist() {
    const saved = [...state.saved].map((id) => ideaById.get(id)).filter(Boolean);
    $("#headerSavedCount").textContent = String(saved.length);
    $("#savedStatus").textContent = saved.length ? `已保存 ${saved.length} 个方向 · 仅在本机` : "尚未收藏方向";
    $("#exportShortlist").disabled = saved.length === 0;
    if (!saved.length) {
      $("#shortlistContent").innerHTML = `<div class="shortlist-empty"><span class="shortlist-empty-icon" aria-hidden="true">✧</span><strong>清单还是空的</strong><p>从机会卡片右上角的星标开始收藏。</p></div>`;
      return;
    }
    const visible = saved.slice(0, 5);
    $("#shortlistContent").innerHTML = visible.map((idea) => `<div class="saved-row"><span class="saved-row-title">${text(idea.title)}</span>${pill(idea.signal)}<button type="button" data-remove="${escapeHtml(idea.id)}" aria-label="从清单移除${escapeHtml(idea.title)}">×</button></div>`).join("") + (saved.length > 5 ? `<p class="saved-overflow">另有 ${saved.length - 5} 个方向已保存</p>` : "");
  }
  function toggleSaved(id) {
    if (!ideaById.has(id)) return;
    const had = state.saved.has(id);
    had ? state.saved.delete(id) : state.saved.add(id);
    persistSaved(); renderIdeas(); renderShortlist();
    if ($("#ideaDialog").open && $("#ideaDialog").dataset.ideaId === id) {
      const button = $("#dialogSave");
      if (button) { button.textContent = had ? "加入我的清单 ☆" : "已加入清单 ★"; button.setAttribute("aria-pressed", String(!had)); }
    }
    showToast(had ? "已从清单移除" : "已加入我的清单");
  }
  function relatedLinks(ids, lookup, heading) {
    const items = (ids || []).map((id) => lookup.get(id)).filter(Boolean);
    if (!items.length) return "";
    return `<section class="dialog-links"><h3>${heading}</h3>${items.map((item) => external(item.url, item.title || item.name)).join("")}</section>`;
  }
  function openIdea(id) {
    const idea = ideaById.get(id);
    if (!idea) return;
    const dialog = $("#ideaDialog");
    const saved = state.saved.has(id);
    $("#dialogCategory").textContent = idea.category || "机会";
    $("#dialogBody").innerHTML = `
      <div class="dialog-title-row"><h2 id="dialogTitle">${text(idea.title)}</h2>${pill(idea.signal)}</div>
      <p class="dialog-summary">${text(idea.summary)}</p><div class="dialog-divider"></div>
      <div class="dialog-fields"><div class="dialog-field"><h3>谁可能付费</h3><p>${text(idea.buyer)}</p></div><div class="dialog-field"><h3>交付什么</h3><p>${text(idea.deliverable)}</p></div><div class="dialog-field"><h3>收入如何产生</h3><p>${text(idea.mechanism)}</p></div><div class="dialog-field"><h3>主要风险与限制</h3><p class="dialog-risk">${text(idea.risk)}</p></div></div>
      <div class="dialog-divider"></div><div class="dialog-emphasis"><h3>下一步最值得验证</h3><p>${text(idea.validation)}</p></div>
      <p class="dialog-provenance">历史依据：${text(idea.sourceNote)}</p>
      ${relatedLinks(idea.resources, resourceById, "全球一手资料")}
      ${relatedLinks(idea.github, projectById, "相关 GitHub 项目")}
      <div class="dialog-actions"><button class="button button-primary" id="dialogSave" type="button" data-save="${escapeHtml(id)}" aria-pressed="${saved}">${saved ? "已加入清单 ★" : "加入我的清单 ☆"}</button><button class="button button-text" type="button" id="dialogDone">继续探索 →</button></div>`;
    dialog.dataset.ideaId = id;
    dialog.showModal();
  }
  function renderResources() {
    $("#resourceGrid").innerHTML = resources.map((item) => `<article class="resource-card"><div class="resource-top"><span class="resource-type">${text(item.type)}</span><span class="resource-region">${text(item.region)}</span></div><h3>${text(item.title)}</h3><p>${text(item.summary)}</p><p class="resource-limit">适用边界：${text(item.limit)}</p>${external(item.url, "查看发布者原文")}</article>`).join("");
  }
  function renderProjects() {
    $("#githubGrid").innerHTML = projects.map((item) => `<article class="github-card"><span class="github-mark" aria-hidden="true">&lt;/&gt;</span><div class="github-copy"><div class="github-meta"><span>${text(item.category)}</span><span>·</span><span>${text(item.license)}</span></div><h3>${external(item.url, item.name)}</h3><p>${text(item.summary)} ${text(item.limit)}</p></div></article>`).join("");
  }
  function exportSaved() {
    const selected = [...state.saved].map((id) => ideaById.get(id)).filter(Boolean);
    if (!selected.length) return;
    const payload = { title: "副业与收入机会图谱 · 我的待验证清单", exportedAt: new Date().toISOString(), note: "仅保存历史方向与下一步验证问题；不代表已成交、已盈利或排序推荐。", ideas: selected.map((idea) => ({ id: idea.id, title: idea.title, category: idea.category, sourceType: idea.signal, validation: idea.validation, risk: idea.risk })) };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "我的机会清单.json"; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    showToast("清单已导出为 JSON 文件");
  }

  function bindEvents() {
    $("#categoryFilters").addEventListener("click", (event) => {
      const button = event.target.closest("[data-category]"); if (!button) return;
      state.category = button.dataset.category; renderCategories(); renderIdeas();
    });
    $("#signalFilters").addEventListener("click", (event) => {
      const button = event.target.closest("[data-signal]"); if (!button) return;
      state.signal = button.dataset.signal; renderSignalButtons(); renderIdeas();
    });
    $("#ideaSearch").addEventListener("input", (event) => { state.query = event.target.value.trim(); renderIdeas(); });
    $("#ideasGrid").addEventListener("click", (event) => {
      const save = event.target.closest("[data-save]"); if (save) { toggleSaved(save.dataset.save); return; }
      const open = event.target.closest("[data-open]"); if (open) openIdea(open.dataset.open);
    });
    $("#shortlistContent").addEventListener("click", (event) => {
      const remove = event.target.closest("[data-remove]"); if (remove) toggleSaved(remove.dataset.remove);
    });
    $("#dialogBody").addEventListener("click", (event) => {
      const save = event.target.closest("[data-save]"); if (save) toggleSaved(save.dataset.save);
      if (event.target.closest("#dialogDone")) $("#ideaDialog").close();
    });
    $("#dialogClose").addEventListener("click", () => $("#ideaDialog").close());
    $("#ideaDialog").addEventListener("click", (event) => { if (event.target === $("#ideaDialog")) $("#ideaDialog").close(); });
    $("#resetFilters").addEventListener("click", () => { state.category = "全部"; state.signal = "全部"; state.query = ""; $("#ideaSearch").value = ""; renderCategories(); renderSignalButtons(); renderIdeas(); $("#ideaSearch").focus(); });
    $("#exportShortlist").addEventListener("click", exportSaved);
    $("#menuButton").addEventListener("click", () => { const nav = $("#mobileNav"); const expanded = $("#menuButton").getAttribute("aria-expanded") === "true"; nav.hidden = expanded; $("#menuButton").setAttribute("aria-expanded", String(!expanded)); $("#menuButton").setAttribute("aria-label", expanded ? "展开导航" : "收起导航"); });
    $("#mobileNav").addEventListener("click", (event) => { if (event.target.closest("a")) { $("#mobileNav").hidden = true; $("#menuButton").setAttribute("aria-expanded", "false"); $("#menuButton").setAttribute("aria-label", "展开导航"); } });
    document.addEventListener("keydown", (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); $("#ideaSearch").focus(); $("#ideaSearch").scrollIntoView({ block: "center", behavior: "smooth" }); }
    });
  }
  function init() {
    loadSaved();
    $("#ideasCount").textContent = String(ideas.length).padStart(2, "0");
    $("#resourcesCount").textContent = String(resources.length).padStart(2, "0");
    renderCategories(); renderSignalButtons(); renderIdeas(); renderShortlist(); renderResources(); renderProjects(); bindEvents();
  }
  init();
})();
