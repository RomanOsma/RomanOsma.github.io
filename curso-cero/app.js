(function () {
  const TOPICS = window.CURSO_TOPICS || [];
  const PLAYLISTS = window.CURSO_PLAYLISTS || {};
  const LS_DONE = "uned-curso-cero-done-v1";
  const LS_THEME = "uned-curso-cero-theme-v1";

  const state = {
    activeId: TOPICS[0] ? TOPICS[0].id : "",
    allMode: false,
    formulaMode: false,
    query: "",
    done: loadDone(),
    theme: loadTheme(),
  };

  function loadDone() {
    try {
      const raw = JSON.parse(localStorage.getItem(LS_DONE) || "[]");
      return new Set(Array.isArray(raw) ? raw : []);
    } catch (_) {
      return new Set();
    }
  }

  function saveDone() {
    try {
      localStorage.setItem(LS_DONE, JSON.stringify([...state.done]));
    } catch (_) {}
  }

  function loadTheme() {
    try {
      return localStorage.getItem(LS_THEME) || "auto";
    } catch (_) {
      return "auto";
    }
  }

  function applyTheme() {
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const resolved = state.theme === "auto" ? (prefersDark ? "dark" : "light") : state.theme;
    document.documentElement.dataset.theme = resolved;
    const lbl = document.getElementById("themeLabel");
    if (lbl) {
      lbl.textContent = state.theme === "auto" ? "Auto" : state.theme === "dark" ? "Oscuro" : "Claro";
    }
  }

  function norm(s) {
    return String(s || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[c]));
  }

  function fmtDur(sec) {
    if (!sec) return "";
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${String(s).padStart(2, "0")}`;
  }

  // Strip HTML tags for search indexing
  const searchIndex = TOPICS.map((t) => {
    const tmp = document.createElement("div");
    tmp.innerHTML = t.html + (t.quiz ? JSON.stringify(t.quiz) : "");
    return {
      id: t.id,
      text: norm(t.badge + " " + t.title + " " + t.subtitle + " " + (t.unedLink || "") + " " + tmp.textContent),
    };
  });

  function renderMath(root) {
    if (typeof window.renderMathInElement === "function") {
      window.renderMathInElement(root, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false },
          { left: "\\(", right: "\\)", display: false },
          { left: "\\[", right: "\\]", display: true },
        ],
        throwOnError: false,
        strict: false,
      });
    }
  }

  function updateProgress() {
    const total = TOPICS.length;
    const count = TOPICS.filter((t) => state.done.has(t.id)).length;
    const pct = total ? Math.round((count / total) * 100) : 0;
    const txt = document.getElementById("progText");
    const fill = document.getElementById("progFill");
    if (txt) txt.textContent = `${count} / ${total} bloques (${pct}%)`;
    if (fill) fill.style.width = `${pct}%`;
  }

  function renderSidebarAndMobile() {
    const toc = document.getElementById("toc");
    const mob = document.getElementById("mobileTopics");
    const sideCount = document.getElementById("sideCount");
    if (sideCount) sideCount.textContent = `${TOPICS.length} bloques`;

    toc.innerHTML = TOPICS.map((t) => {
      const active = !state.allMode && state.activeId === t.id;
      const done = state.done.has(t.id);
      const subLinks = active && Array.isArray(t.sections) && t.sections.length
        ? `<div class="toc-sub">${t.sections
            .map((s) => `<a href="#${esc(s.id)}">${esc(s.label)}</a>`)
            .join("")}</div>`
        : "";
      return `<div>
        <button type="button" class="toc-item${active ? " active" : ""}${done ? " done" : ""}" data-topic="${esc(t.id)}">
          <span class="toc-num">${done ? "✓" : esc(t.shortNum)}</span>
          <span class="toc-txt">${esc(t.navTitle || t.title)}<small>${esc(t.navSub || "")}</small></span>
        </button>
        ${subLinks}
      </div>`;
    }).join("");

    mob.innerHTML = TOPICS.map((t) => {
      const active = !state.allMode && state.activeId === t.id;
      return `<button type="button" class="m-pill${active ? " active" : ""}" data-topic="${esc(t.id)}">${esc(t.shortNum)}. ${esc(t.navTitle || t.title)}</button>`;
    }).join("");
  }

  function buildPlaylistDrawer(t) {
    if (!t.playlistKey || !PLAYLISTS[t.playlistKey]) return "";
    const pl = PLAYLISTS[t.playlistKey];
    const items = (pl.videos || [])
      .map(
        (v) => `<a class="pl-link" href="https://www.youtube.com/watch?v=${esc(v.id)}&list=${esc(
          (pl.url.split("list=")[1] || "")
        )}" target="_blank" rel="noopener noreferrer">
          <span class="pl-idx">#${v.i}</span>
          <span style="flex:1;min-width:0">${esc(v.t)}</span>
          <small style="color:var(--muted);font-family:var(--mono)">${fmtDur(v.d)}</small>
        </a>`
      )
      .join("");
    return `<details class="playlist-drawer">
      <summary>Vídeos de apoyo de tu playlist (Profesor10demates · ${pl.count} vídeos) — opcional para ampliar práctica</summary>
      <p style="font-size:.84rem;color:var(--muted);margin:8px 0 6px">
        Playlist original: <a href="${esc(pl.url)}" target="_blank" rel="noopener noreferrer">${esc(pl.playlist_title || t.playlistKey)} ↗</a>
      </p>
      <div class="pl-list">${items}</div>
    </details>`;
  }

  function buildQuizHtml(t) {
    if (!Array.isArray(t.quiz) || !t.quiz.length) return "";
    const qs = t.quiz
      .map((item, qi) => {
        const opts = item.options
          .map(
            (opt, oi) =>
              `<button type="button" class="q-opt" data-qi="${qi}" data-oi="${oi}">${opt}</button>`
          )
          .join("");
        return `<div class="quiz-q" data-ans="${item.answer}" data-exp="${esc(item.explanation)}">
          <div><strong>Pregunta ${qi + 1}.</strong> ${item.question}</div>
          <div class="quiz-opts">${opts}</div>
          <div class="q-fb" hidden></div>
        </div>`;
      })
      .join("");
    return `<section class="quiz-box" aria-label="Autoevaluación rápida">
      <div class="box-lbl" style="color:var(--brand)">Autoevaluación rápida · Comprueba lo aprendido</div>
      ${qs}
    </section>`;
  }

  function buildTopicNav(idx) {
    if (state.allMode || state.query) return "";
    const prev = idx > 0 ? TOPICS[idx - 1] : null;
    const next = idx < TOPICS.length - 1 ? TOPICS[idx + 1] : null;
    return `<div class="topic-nav">
      ${
        prev
          ? `<button type="button" class="btn" data-topic="${esc(prev.id)}">← ${esc(prev.shortNum)}. ${esc(prev.navTitle || prev.title)}</button>`
          : `<span></span>`
      }
      ${
        next
          ? `<button type="button" class="btn primary" data-topic="${esc(next.id)}">${esc(next.shortNum)}. ${esc(next.navTitle || next.title)} →</button>`
          : `<a class="btn primary" href="../panel-uned.html">Volver al Panel UNED →</a>`
      }
    </div>`;
  }

  function renderTopicArticle(t, idx) {
    const done = state.done.has(t.id);
    const bannerClass = t.bannerClass ? ` ${esc(t.bannerClass)}` : "";
    return `<article class="topic-article" id="${esc(t.id)}" data-topic-id="${esc(t.id)}">
      <header class="topic-banner${bannerClass}">
        <div>
          <span class="t-badge">${esc(t.badge)}</span>
          <h2>${esc(t.title)}</h2>
          <p class="t-sub">${esc(t.subtitle)}</p>
        </div>
        <div class="t-actions">
          <button type="button" class="done-btn" data-toggle-done="${esc(t.id)}" aria-pressed="${done}">
            <span>${done ? "✓ Tema dominado" : "Marcar dominado"}</span>
          </button>
        </div>
      </header>
      ${
        t.unedLink
          ? `<div class="uned-strip"><div><strong>Conexión Grado en IA (UNED):</strong> ${t.unedLink}</div></div>`
          : ""
      }
      <div class="topic-body">
        ${t.html}
      </div>
      ${buildQuizHtml(t)}
      ${buildPlaylistDrawer(t)}
      ${buildTopicNav(idx)}
    </article>`;
  }

  function renderContent() {
    const content = document.getElementById("content");
    const banner = document.getElementById("searchBanner");
    const q = norm(state.query.trim());

    let toRender = [];
    if (q) {
      const matchedIds = new Set(searchIndex.filter((x) => x.text.includes(q)).map((x) => x.id));
      toRender = TOPICS.map((t, idx) => ({ t, idx })).filter(({ t }) => matchedIds.has(t.id));
      banner.hidden = false;
      banner.innerHTML = `<span>Mostrando <strong>${toRender.length}</strong> de ${TOPICS.length} bloques que contienen «<strong>${esc(
        state.query.trim()
      )}</strong>».</span>
      <button type="button" class="btn" id="clearSearchBtn">Limpiar búsqueda</button>`;
    } else {
      banner.hidden = true;
      if (state.allMode) {
        toRender = TOPICS.map((t, idx) => ({ t, idx }));
      } else {
        const idx = Math.max(0, TOPICS.findIndex((t) => t.id === state.activeId));
        if (TOPICS[idx]) toRender = [{ t: TOPICS[idx], idx }];
      }
    }

    if (!toRender.length) {
      content.innerHTML = `<div class="topic-article"><p>No se encontraron conceptos ni ejercicios para «<strong>${esc(
        state.query
      )}</strong>». Prueba otra palabra clave (por ejemplo: <em>Ruffini, asíntotas, partes, Sarrus, logaritmo, Taylor</em>).</p></div>`;
    } else {
      content.innerHTML = toRender.map(({ t, idx }) => renderTopicArticle(t, idx)).join("");
    }

    renderMath(content);
  }

  function selectTopic(id, scrollTop = true) {
    if (!TOPICS.some((t) => t.id === id)) return;
    state.activeId = id;
    if (state.query) {
      state.query = "";
      const qEl = document.getElementById("q");
      if (qEl) qEl.value = "";
    }
    renderSidebarAndMobile();
    renderContent();
    try {
      history.replaceState(null, "", "#" + id);
    } catch (_) {}
    if (scrollTop) window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function initFromHash() {
    const h = (location.hash || "").replace(/^#/, "");
    if (!h) return;
    const direct = TOPICS.find((t) => t.id === h);
    if (direct) {
      state.activeId = direct.id;
      setTimeout(() => window.scrollTo(0, 0), 20);
      return;
    }
    const parent = TOPICS.find((t) => Array.isArray(t.sections) && t.sections.some((s) => s.id === h));
    if (parent) {
      state.activeId = parent.id;
      setTimeout(() => {
        const el = document.getElementById(h);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 60);
    }
  }

  // Event delegation
  document.addEventListener("click", (e) => {
    const topicBtn = e.target.closest("[data-topic]");
    if (topicBtn) {
      selectTopic(topicBtn.dataset.topic, true);
      return;
    }

    const doneBtn = e.target.closest("[data-toggle-done]");
    if (doneBtn) {
      const id = doneBtn.dataset.toggleDone;
      if (state.done.has(id)) state.done.delete(id);
      else state.done.add(id);
      saveDone();
      updateProgress();
      renderSidebarAndMobile();
      doneBtn.setAttribute("aria-pressed", String(state.done.has(id)));
      doneBtn.querySelector("span").textContent = state.done.has(id) ? "✓ Tema dominado" : "Marcar dominado";
      return;
    }

    const exBtn = e.target.closest(".ex-toggle");
    if (exBtn) {
      const box = exBtn.closest(".exercise");
      const sol = box && box.querySelector(".ex-sol");
      if (!sol) return;
      const open = sol.hidden;
      sol.hidden = !open;
      exBtn.textContent = open ? "Ocultar solución" : "Mostrar solución paso a paso";
      return;
    }

    const allExBtn = e.target.closest("[data-ex-all]");
    if (allExBtn) {
      const art = allExBtn.closest(".topic-article");
      const show = allExBtn.dataset.exAll === "show";
      if (art) {
        art.querySelectorAll(".exercise").forEach((box) => {
          const sol = box.querySelector(".ex-sol");
          const btn = box.querySelector(".ex-toggle");
          if (sol) sol.hidden = !show;
          if (btn) btn.textContent = show ? "Ocultar solución" : "Mostrar solución paso a paso";
        });
      }
      return;
    }

    const qOpt = e.target.closest(".q-opt");
    if (qOpt) {
      const qWrap = qOpt.closest(".quiz-q");
      const ans = Number(qWrap.dataset.ans);
      const chosen = Number(qOpt.dataset.oi);
      const exp = qWrap.dataset.exp || "";
      qWrap.querySelectorAll(".q-opt").forEach((b, i) => {
        b.classList.remove("correct", "wrong");
        if (i === ans) b.classList.add("correct");
        else if (i === chosen) b.classList.add("wrong");
      });
      const fb = qWrap.querySelector(".q-fb");
      fb.hidden = false;
      fb.innerHTML =
        (chosen === ans
          ? '<strong style="color:var(--c-green)">¡Correcto!</strong> '
          : '<strong style="color:var(--c-rose)">Revisa este paso:</strong> ') + exp;
      renderMath(fb);
      return;
    }

    if (e.target.closest("#clearSearchBtn")) {
      state.query = "";
      document.getElementById("q").value = "";
      renderContent();
      return;
    }

    const tocLink = e.target.closest(".toc-sub a");
    if (tocLink) {
      const id = tocLink.getAttribute("href").slice(1);
      const el = document.getElementById(id);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  });

  // Controls
  document.getElementById("btnFormulaMode").addEventListener("click", (e) => {
    state.formulaMode = !state.formulaMode;
    document.body.classList.toggle("formula-mode", state.formulaMode);
    e.currentTarget.setAttribute("aria-pressed", String(state.formulaMode));
  });

  document.getElementById("btnAllMode").addEventListener("click", (e) => {
    state.allMode = !state.allMode;
    e.currentTarget.setAttribute("aria-pressed", String(state.allMode));
    renderSidebarAndMobile();
    renderContent();
  });

  document.getElementById("btnTheme").addEventListener("click", () => {
    const order = ["auto", "light", "dark"];
    state.theme = order[(order.indexOf(state.theme) + 1) % order.length];
    try {
      localStorage.setItem(LS_THEME, state.theme);
    } catch (_) {}
    applyTheme();
  });

  document.getElementById("btnPrint").addEventListener("click", () => window.print());

  const qInput = document.getElementById("q");
  let searchTimer = null;
  qInput.addEventListener("input", () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      state.query = qInput.value;
      renderContent();
    }, 140);
  });

  document.addEventListener("keydown", (e) => {
    const tag = document.activeElement ? document.activeElement.tagName : "";
    const typing = /INPUT|TEXTAREA|SELECT/.test(tag);
    if (e.key === "/" && !typing) {
      e.preventDefault();
      qInput.focus();
    } else if (e.key === "Escape" && document.activeElement === qInput) {
      qInput.value = "";
      state.query = "";
      renderContent();
      qInput.blur();
    } else if (!typing && !state.allMode && !state.query) {
      const idx = TOPICS.findIndex((t) => t.id === state.activeId);
      if (e.key === "ArrowRight" && idx >= 0 && idx < TOPICS.length - 1) {
        selectTopic(TOPICS[idx + 1].id, true);
      } else if (e.key === "ArrowLeft" && idx > 0) {
        selectTopic(TOPICS[idx - 1].id, true);
      }
    }
  });

  if (window.matchMedia) {
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", applyTheme);
  }

  // Boot
  applyTheme();
  initFromHash();
  updateProgress();
  renderSidebarAndMobile();
  renderContent();
})();
