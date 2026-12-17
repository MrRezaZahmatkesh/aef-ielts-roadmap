(function () {
  "use strict";

  const STORAGE_KEY = "aef_ielts_roadmap_v1";
  const THEME_KEY = "aef_ielts_theme";
  const CURRICULUM = window.CURRICULUM_DATA || [];

  // Runtime UI state
  let state = loadState();
  let activeBookId = state.ui?.activeBookId || CURRICULUM[0]?.id || "starter";
  let currentFilter = "all";
  let searchQuery = "";
  let collapsedUnits = new Set(state.ui?.collapsedUnits || []);
  let openNoteIds = new Set();

  // Flatten helper for fast analytics
  const ALL_LESSONS = [];
  CURRICULUM.forEach((book) => {
    book.units.forEach((unit) => {
      unit.lessons.forEach((lesson) => {
        ALL_LESSONS.push({
          ...lesson,
          bookId: book.id,
          bookTitle: book.title,
          bookShortTitle: book.shortTitle,
          cefr: book.cefr,
          unitNum: unit.unit,
          unitTitle: unit.title,
          unitKey: `${book.id}-u${unit.unit}`
        });
      });
    });
  });

  // ---------- Date Utilities (Local Timezone Safe) ----------
  function formatLocalISO(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function getTodayISO() {
    return formatLocalISO(new Date());
  }

  function parseLocalISO(isoStr) {
    const [y, m, d] = isoStr.split("-").map(Number);
    return new Date(y, m - 1, d);
  }

  function daysBetween(isoA, isoB) {
    const msPerDay = 24 * 60 * 60 * 1000;
    const a = parseLocalISO(isoA);
    const b = parseLocalISO(isoB);
    return Math.round((b - a) / msPerDay);
  }

  // ---------- Storage & State ----------
  function defaultState() {
    return {
      lessons: {}, // { [lessonId]: { completed: bool, completedAt: 'YYYY-MM-DD'|null, sb: bool, wb: bool, lr: bool, flagged: bool, note: string } }
      ui: {
        activeBookId: CURRICULUM[0]?.id || "starter",
        collapsedUnits: []
      }
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return {
        lessons: parsed.lessons && typeof parsed.lessons === "object" ? parsed.lessons : {},
        ui: parsed.ui && typeof parsed.ui === "object" ? parsed.ui : { activeBookId: "starter", collapsedUnits: [] }
      };
    } catch {
      return defaultState();
    }
  }

  function saveState() {
    state.ui = {
      activeBookId,
      collapsedUnits: Array.from(collapsedUnits)
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function getLessonRecord(id) {
    if (!state.lessons[id]) {
      state.lessons[id] = {
        completed: false,
        completedAt: null,
        sb: false,
        wb: false,
        lr: false,
        flagged: false,
        note: ""
      };
    }
    return state.lessons[id];
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ---------- Toast ----------
  let toastTimer = null;
  function showToast(message) {
    const el = document.getElementById("toast");
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
  }

  // ---------- Analytics ----------
  function computeAnalytics() {
    const total = ALL_LESSONS.length;
    let completed = 0;
    let flagged = 0;
    const dateCounts = {};
    const today = getTodayISO();

    ALL_LESSONS.forEach((l) => {
      const rec = state.lessons[l.id];
      if (!rec) return;
      if (rec.completed) {
        completed++;
        if (rec.completedAt) {
          dateCounts[rec.completedAt] = (dateCounts[rec.completedAt] || 0) + 1;
        }
      }
      if (rec.flagged) flagged++;
    });

    const remaining = total - completed;
    const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
    const todayCount = dateCounts[today] || 0;

    // Daily Streak
    const activeDates = Object.keys(dateCounts).sort();
    let streak = 0;
    if (activeDates.length > 0) {
      const dateSet = new Set(activeDates);
      const cursor = new Date();
      if (!dateSet.has(formatLocalISO(cursor))) {
        cursor.setDate(cursor.getDate() - 1);
      }
      while (dateSet.has(formatLocalISO(cursor))) {
        streak++;
        cursor.setDate(cursor.getDate() - 1);
      }
    }

    // Pace & Estimated Completion Date
    let pacePerWeek = 0;
    let etaText = "Start a lesson";
    if (completed > 0 && remaining === 0) {
      etaText = "Completed!";
      pacePerWeek = completed;
    } else if (completed > 0 && activeDates.length > 0) {
      const firstDate = activeDates[0];
      const elapsedDays = Math.max(7, daysBetween(firstDate, today) + 1);
      pacePerWeek = (completed / elapsedDays) * 7;
      if (pacePerWeek > 0) {
        const weeksLeft = remaining / pacePerWeek;
        const estDate = new Date();
        estDate.setDate(estDate.getDate() + Math.ceil(weeksLeft * 7));
        etaText = estDate.toLocaleDateString("en-US", { month: "short", year: "numeric" });
      }
    }

    // Current CEFR Level
    let currentCefr = CURRICULUM[0]?.cefr || "A1";
    for (const book of CURRICULUM) {
      const bLessons = ALL_LESSONS.filter((l) => l.bookId === book.id);
      const bDone = bLessons.filter((l) => state.lessons[l.id]?.completed).length;
      if (bDone > 0) currentCefr = book.cefr;
    }

    // Next Uncompleted Lesson
    const nextLesson = ALL_LESSONS.find((l) => !state.lessons[l.id]?.completed) || null;

    return {
      total,
      completed,
      remaining,
      flagged,
      percent,
      todayCount,
      streak,
      pacePerWeek,
      etaText,
      currentCefr,
      dateCounts,
      nextLesson
    };
  }

  // ---------- Renderers ----------
  function renderAll() {
    const stats = computeAnalytics();
    renderKPIs(stats);
    renderNextUp(stats.nextLesson);
    renderRoadmap();
    renderHeatmap(stats.dateCounts);
    renderWorkspace();
  }

  function renderKPIs(stats) {
    document.getElementById("cefr-badge").textContent = `Current: ${stats.currentCefr}`;
    document.getElementById("kpi-percent").textContent = `${stats.percent}%`;
    document.getElementById("kpi-fraction").textContent = `${stats.completed} / ${stats.total} lessons`;
    document.getElementById("kpi-progress-fill").style.width = `${stats.percent}%`;

    document.getElementById("kpi-remaining").textContent = String(stats.remaining);
    document.getElementById("kpi-flagged-count").textContent = `${stats.flagged} flagged for review`;

    document.getElementById("kpi-streak").textContent = `${stats.streak} ${stats.streak === 1 ? "day" : "days"}`;
    document.getElementById("kpi-today-count").textContent = `${stats.todayCount} completed today`;

    document.getElementById("kpi-eta").textContent = stats.etaText;
    document.getElementById("kpi-pace").textContent = `Pace: ${stats.pacePerWeek.toFixed(1)} lessons/wk`;
  }

  function renderNextUp(nextLesson) {
    const titleEl = document.getElementById("next-up-title");
    const metaEl = document.getElementById("next-up-meta");
    const btnComplete = document.getElementById("btn-complete-next");
    const btnJump = document.getElementById("btn-jump-next");

    if (!nextLesson) {
      titleEl.textContent = "All lessons completed! Ready for IELTS Academic.";
      metaEl.textContent = "You have finished every milestone in the roadmap.";
      btnComplete.style.display = "none";
      btnJump.style.display = "none";
      return;
    }

    titleEl.textContent = `${nextLesson.code}: ${nextLesson.title}`;
    metaEl.textContent = `${nextLesson.bookTitle} (${nextLesson.cefr}) • ${nextLesson.unitTitle}`;
    btnComplete.style.display = "inline-flex";
    btnJump.style.display = "inline-flex";

    btnComplete.onclick = () => {
      toggleLessonComplete(nextLesson.id, true);
      showToast(`Completed ${nextLesson.bookShortTitle} ${nextLesson.code}`);
    };

    btnJump.onclick = () => {
      activeBookId = nextLesson.bookId;
      currentFilter = "all";
      searchQuery = "";
      document.getElementById("search-input").value = "";
      syncFilterTabs();
      collapsedUnits.delete(nextLesson.unitKey);
      saveState();
      renderAll();
      const target = document.getElementById(`lesson-${nextLesson.id}`);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
    };
  }

  function renderRoadmap() {
    const track = document.getElementById("roadmap-track");
    track.innerHTML = "";

    CURRICULUM.forEach((book) => {
      const bLessons = ALL_LESSONS.filter((l) => l.bookId === book.id);
      const bDone = bLessons.filter((l) => state.lessons[l.id]?.completed).length;
      const pct = bLessons.length ? Math.round((bDone / bLessons.length) * 100) : 0;

      const node = document.createElement("button");
      node.type = "button";
      node.className = "roadmap-node";
      if (book.id === activeBookId) node.classList.add("active");
      if (pct === 100) node.classList.add("completed");

      node.innerHTML = `
        <div class="node-top">
          <span class="node-cefr">${escapeHTML(book.cefr)}</span>
          <span class="node-pct">${pct}%</span>
        </div>
        <div class="node-title">${escapeHTML(book.shortTitle)}</div>
        <div class="node-bar">
          <div class="node-bar-fill" style="width: ${pct}%;"></div>
        </div>
      `;

      node.addEventListener("click", () => {
        activeBookId = book.id;
        saveState();
        renderRoadmap();
        renderWorkspace();
      });

      track.appendChild(node);
    });
  }

  function renderHeatmap(dateCounts) {
    const grid = document.getElementById("heatmap-grid");
    const status = document.getElementById("heatmap-status");
    grid.innerHTML = "";

    const today = new Date();
    const totalDays = 364; // 52 weeks
    const startDate = new Date(today);
    startDate.setDate(today.getDate() - totalDays + 1);

    // Align to Sunday start so rows match weekdays cleanly
    const startDayOfWeek = startDate.getDay();
    startDate.setDate(startDate.getDate() - startDayOfWeek);

    const cursor = new Date(startDate);
    while (cursor <= today) {
      const iso = formatLocalISO(cursor);
      const count = dateCounts[iso] || 0;
      let level = 0;
      if (count === 1) level = 1;
      else if (count === 2) level = 2;
      else if (count === 3) level = 3;
      else if (count >= 4) level = 4;

      const cell = document.createElement("div");
      cell.className = `hm-cell level-${level}`;
      cell.title = `${iso}: ${count} lesson${count === 1 ? "" : "s"}`;
      cell.addEventListener("mouseenter", () => {
        status.textContent = `${iso} — ${count} lesson${count === 1 ? "" : "s"} completed`;
      });
      grid.appendChild(cell);

      cursor.setDate(cursor.getDate() + 1);
    }
  }

  function renderWorkspace() {
    const book = CURRICULUM.find((b) => b.id === activeBookId) || CURRICULUM[0];
    if (!book) return;

    document.getElementById("active-book-title").textContent = book.title;
    document.getElementById("active-book-cefr").textContent = `CEFR ${book.cefr}`;
    document.getElementById("active-book-desc").textContent = book.description;

    const container = document.getElementById("units-container");
    container.innerHTML = "";

    const q = searchQuery.trim().toLowerCase();
    let visibleLessonCount = 0;

    book.units.forEach((unit) => {
      const unitKey = `${book.id}-u${unit.unit}`;
      const unitLessons = unit.lessons;
      const doneInUnit = unitLessons.filter((l) => state.lessons[l.id]?.completed).length;

      const filteredLessons = unitLessons.filter((l) => {
        const rec = state.lessons[l.id] || {};
        if (currentFilter === "remaining" && rec.completed) return false;
        if (currentFilter === "completed" && !rec.completed) return false;
        if (currentFilter === "flagged" && !rec.flagged) return false;

        if (q) {
          const hay = `${l.code} ${l.title} ${unit.title} ${rec.note || ""}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      if (filteredLessons.length === 0) return;
      visibleLessonCount += filteredLessons.length;

      const isCollapsed = collapsedUnits.has(unitKey) && !q;
      const unitCard = document.createElement("div");
      unitCard.className = "unit-card";

      const headerBtn = document.createElement("button");
      headerBtn.type = "button";
      headerBtn.className = "unit-header";
      headerBtn.innerHTML = `
        <div class="unit-title-group">
          <span class="unit-chevron">${isCollapsed ? "▸" : "▾"}</span>
          <span class="unit-title">${escapeHTML(unit.title)}</span>
        </div>
        <span class="unit-progress">${doneInUnit} / ${unitLessons.length}</span>
      `;

      const bodyDiv = document.createElement("div");
      bodyDiv.className = `unit-body ${isCollapsed ? "collapsed" : ""}`;

      headerBtn.addEventListener("click", () => {
        if (collapsedUnits.has(unitKey)) collapsedUnits.delete(unitKey);
        else collapsedUnits.add(unitKey);
        saveState();
        bodyDiv.classList.toggle("collapsed");
        headerBtn.querySelector(".unit-chevron").textContent = bodyDiv.classList.contains("collapsed") ? "▸" : "▾";
      });

      filteredLessons.forEach((lesson) => {
        const rec = getLessonRecord(lesson.id);
        const row = document.createElement("div");
        row.id = `lesson-${lesson.id}`;
        row.className = `lesson-row ${rec.completed ? "is-completed" : ""}`;

        const hasNote = Boolean(rec.note && rec.note.trim().length > 0);
        const noteOpen = openNoteIds.has(lesson.id);

        row.innerHTML = `
          <div class="lesson-main">
            <div class="lesson-left">
              <input type="checkbox" class="lesson-checkbox" ${rec.completed ? "checked" : ""} aria-label="Complete ${escapeHTML(lesson.title)}" />
              <span class="lesson-code">${escapeHTML(lesson.code)}</span>
              <span class="lesson-title">${escapeHTML(lesson.title)}</span>
              ${rec.completed && rec.completedAt ? `<span class="lesson-date">✓ ${escapeHTML(rec.completedAt)}</span>` : ""}
            </div>
            <div class="lesson-controls">
              <button type="button" class="sub-pill ${rec.sb ? "active" : ""}" data-sub="sb" title="Student Book">SB</button>
              <button type="button" class="sub-pill ${rec.wb ? "active" : ""}" data-sub="wb" title="Workbook">WB</button>
              <button type="button" class="sub-pill ${rec.lr ? "active" : ""}" data-sub="lr" title="Listening & Review">L/R</button>
              <button type="button" class="action-pill ${rec.flagged ? "flagged" : ""}" data-action="flag" title="Flag for Review">
                ${rec.flagged ? "⚑ Flagged" : "⚐ Flag"}
              </button>
              <button type="button" class="action-pill ${hasNote ? "has-note" : ""}" data-action="note" title="Personal Note">
                ${hasNote ? "Note •" : "Note"}
              </button>
            </div>
          </div>
          <div class="lesson-note-box ${noteOpen ? "" : "hidden"}">
            <textarea class="lesson-note-input" dir="auto" placeholder="Add grammar notes, tricky vocabulary, or weak points...">${escapeHTML(rec.note || "")}</textarea>
          </div>
        `;

        // Main completion checkbox
        row.querySelector(".lesson-checkbox").addEventListener("change", (e) => {
          toggleLessonComplete(lesson.id, e.target.checked);
        });

        // Sub-toggles (SB, WB, L/R)
        row.querySelectorAll(".sub-pill").forEach((pill) => {
          pill.addEventListener("click", () => {
            const key = pill.dataset.sub;
            const current = getLessonRecord(lesson.id);
            current[key] = !current[key];
            saveState();
            pill.classList.toggle("active", current[key]);
          });
        });

        // Flag toggle
        row.querySelector('[data-action="flag"]').addEventListener("click", () => {
          const current = getLessonRecord(lesson.id);
          current.flagged = !current.flagged;
          saveState();
          renderAll();
        });

        // Note toggle & auto-save
        const noteBtn = row.querySelector('[data-action="note"]');
        const noteBox = row.querySelector(".lesson-note-box");
        const noteInput = row.querySelector(".lesson-note-input");

        noteBtn.addEventListener("click", () => {
          if (openNoteIds.has(lesson.id)) {
            openNoteIds.delete(lesson.id);
            noteBox.classList.add("hidden");
          } else {
            openNoteIds.add(lesson.id);
            noteBox.classList.remove("hidden");
            noteInput.focus();
          }
        });

        noteInput.addEventListener("input", () => {
          const current = getLessonRecord(lesson.id);
          current.note = noteInput.value;
          saveState();
          const nonEmpty = current.note.trim().length > 0;
          noteBtn.classList.toggle("has-note", nonEmpty);
          noteBtn.textContent = nonEmpty ? "Note •" : "Note";
        });

        bodyDiv.appendChild(row);
      });

      unitCard.appendChild(headerBtn);
      unitCard.appendChild(bodyDiv);
      container.appendChild(unitCard);
    });

    if (visibleLessonCount === 0) {
      container.innerHTML = `<div class="empty-state">No lessons match the current filter in ${escapeHTML(book.title)}.</div>`;
    }
  }

  function toggleLessonComplete(lessonId, isComplete) {
    const rec = getLessonRecord(lessonId);
    rec.completed = isComplete;
    rec.completedAt = isComplete ? getTodayISO() : null;
    saveState();
    renderAll();
  }

  // ---------- Exports & Imports ----------
  function downloadFile(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function exportJSON() {
    const payload = {
      exportedAt: new Date().toISOString(),
      version: 1,
      state
    };
    downloadFile(`aef-ielts-backup-${getTodayISO()}.json`, JSON.stringify(payload, null, 2), "application/json");
    showToast("Backup JSON exported");
  }

  function importJSON(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const parsed = JSON.parse(e.target.result);
        const importedState = parsed.state ? parsed.state : parsed;
        if (!importedState || typeof importedState.lessons !== "object") {
          throw new Error("Invalid backup format");
        }
        state = {
          lessons: importedState.lessons,
          ui: importedState.ui || { activeBookId: "starter", collapsedUnits: [] }
        };
        activeBookId = state.ui.activeBookId || "starter";
        collapsedUnits = new Set(state.ui.collapsedUnits || []);
        saveState();
        renderAll();
        showToast("Progress restored from JSON");
      } catch {
        showToast("Invalid JSON file");
      }
    };
    reader.readAsText(file);
  }

  function exportMarkdown() {
    const stats = computeAnalytics();
    const today = getTodayISO();
    const lines = [
      "---",
      `title: "English Learning Roadmap (AEF → IELTS Academic)"`,
      `updated: ${today}`,
      `cefr_level: "${stats.currentCefr}"`,
      `progress: "${stats.percent}%"`,
      `streak_days: ${stats.streak}`,
      "---",
      "",
      "# English Learning Roadmap — Progress Report",
      "",
      `- **Overall Completion:** ${stats.completed} / ${stats.total} lessons (${stats.percent}%)`,
      `- **Current CEFR Level:** ${stats.currentCefr}`,
      `- **Daily Streak:** ${stats.streak} days`,
      `- **Study Pace:** ${stats.pacePerWeek.toFixed(1)} lessons/week (Est. Completion: ${stats.etaText})`,
      "",
      "## Stage Breakdown",
      "",
      "| Stage | CEFR | Completed | Progress |",
      "| :--- | :--- | :---: | :---: |"
    ];

    CURRICULUM.forEach((book) => {
      const bLessons = ALL_LESSONS.filter((l) => l.bookId === book.id);
      const bDone = bLessons.filter((l) => state.lessons[l.id]?.completed).length;
      const pct = bLessons.length ? Math.round((bDone / bLessons.length) * 100) : 0;
      lines.push(`| ${book.title} | ${book.cefr} | ${bDone} / ${bLessons.length} | ${pct}% |`);
    });

    const flaggedLessons = ALL_LESSONS.filter((l) => state.lessons[l.id]?.flagged);
    if (flaggedLessons.length > 0) {
      lines.push("", "## Flagged for Review", "");
      flaggedLessons.forEach((l) => {
        const note = state.lessons[l.id]?.note?.trim();
        lines.push(`- [ ] **${l.bookShortTitle} ${l.code}** — ${l.title}${note ? ` — *${note}*` : ""}`);
      });
    }

    lines.push("", "## Completed Lessons & Notes", "");
    CURRICULUM.forEach((book) => {
      const completedInBook = ALL_LESSONS.filter(
        (l) => l.bookId === book.id && (state.lessons[l.id]?.completed || state.lessons[l.id]?.note?.trim())
      );
      if (completedInBook.length === 0) return;

      lines.push(`### ${book.title} (${book.cefr})`, "");
      completedInBook.forEach((l) => {
        const rec = state.lessons[l.id];
        const check = rec.completed ? "x" : " ";
        const dateTag = rec.completedAt ? ` (${rec.completedAt})` : "";
        const subTags = [rec.sb ? "SB" : "", rec.wb ? "WB" : "", rec.lr ? "L/R" : ""].filter(Boolean).join(", ");
        const subSuffix = subTags ? ` [${subTags}]` : "";
        lines.push(`- [${check}] **${l.code}** ${l.title}${dateTag}${subSuffix}`);
        if (rec.note && rec.note.trim()) {
          lines.push(`  > ${rec.note.trim().replace(/\n/g, "\n  > ")}`);
        }
      });
      lines.push("");
    });

    downloadFile(`AEF-IELTS-Progress-${today}.md`, lines.join("\n"), "text/markdown;charset=utf-8");
    showToast("Obsidian Markdown exported");
  }

  // ---------- Theme & Events ----------
  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY) || "light";
    document.documentElement.setAttribute("data-theme", saved);
  }

  function syncFilterTabs() {
    document.querySelectorAll(".filter-tab").forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.filter === currentFilter);
    });
  }

  function bindEvents() {
    document.getElementById("btn-theme-toggle").addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem(THEME_KEY, next);
    });

    document.getElementById("btn-export-json").addEventListener("click", exportJSON);
    document.getElementById("btn-export-md").addEventListener("click", exportMarkdown);

    document.getElementById("input-import-json").addEventListener("change", (e) => {
      if (e.target.files && e.target.files[0]) {
        importJSON(e.target.files[0]);
        e.target.value = "";
      }
    });

    document.querySelectorAll(".filter-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        currentFilter = tab.dataset.filter;
        syncFilterTabs();
        renderWorkspace();
      });
    });

    document.getElementById("search-input").addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderWorkspace();
    });

    document.getElementById("btn-expand-all").addEventListener("click", () => {
      const book = CURRICULUM.find((b) => b.id === activeBookId);
      if (!book) return;
      book.units.forEach((u) => collapsedUnits.delete(`${book.id}-u${u.unit}`));
      saveState();
      renderWorkspace();
    });

    document.getElementById("btn-collapse-all").addEventListener("click", () => {
      const book = CURRICULUM.find((b) => b.id === activeBookId);
      if (!book) return;
      book.units.forEach((u) => collapsedUnits.add(`${book.id}-u${u.unit}`));
      saveState();
      renderWorkspace();
    });
  }

  // ---------- Boot ----------
  initTheme();
  bindEvents();
  renderAll();
})();