(() => {
  "use strict";

  const STORAGE_KEY = "vamos-course-platform-v1";
  const DB_NAME = "vamos-course-files";
  const VIDEO_EXTENSIONS = new Set(["mp4", "webm", "mov", "m4v", "ogv"]);
  const MIME_BY_EXTENSION = {
    mp4: "video/mp4",
    webm: "video/webm",
    mov: "video/quicktime",
    m4v: "video/x-m4v",
    ogv: "video/ogg",
  };

  const defaults = {
    settings: { autoplayNext: true, resumePlayback: true, completionThreshold: 90, darkTheme: false },
    courses: {},
    lastFolderName: "",
  };

  const state = {
    data: loadStoredData(),
    videos: [],
    currentIndex: -1,
    courseId: "",
    folderName: "",
    player: null,
    objectUrl: "",
    saveTimer: null,
    toastTimer: null,
    settingsOpen: false,
    suppressedCompletionId: "",
    pendingDirectoryHandle: null,
    permissionDenied: false,
    pendingImport: null,
  };

  const dom = Object.fromEntries(
    [
      "app-shell", "settings-view", "settings-button", "close-settings-button", "settings-brand-button",
      "brand-button", "select-folder-button", "empty-select-button", "folder-input", "folder-dropzone",
      "folder-name", "folder-status", "folder-footer", "course-video", "empty-player", "player-title",
      "lesson-kicker", "watch-toggle", "watch-toggle-label", "previous-button", "next-button", "previous-title",
      "next-title", "lesson-list", "lesson-search", "header-progress-label", "header-progress-bar",
      "progress-percent", "progress-copy", "summary-progress-bar", "autoplay-setting", "resume-setting",
      "threshold-setting", "threshold-value", "theme-setting", "reset-progress-button", "reset-player-button", "reset-dialog",
      "factory-reset-dialog", "import-settings-dialog", "confirm-reset-button", "confirm-factory-reset-button", "mini-progress-ring", "settings-percent", "settings-progress-title",
      "settings-progress-copy", "export-settings-button", "import-settings-button", "import-settings-input", "confirm-import-settings-button", "import-file-name",
      "playlist-panel", "playlist-mobile-button", "playlist-close", "toast",
    ].map((id) => [id.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase()), document.getElementById(id)])
  );

  function loadStoredData() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return {
        ...defaults,
        ...(parsed || {}),
        settings: { ...defaults.settings, ...(parsed?.settings || {}) },
        courses: parsed?.courses && typeof parsed.courses === "object" ? parsed.courses : {},
      };
    } catch (error) {
      console.warn("Não foi possível ler o progresso salvo.", error);
      return structuredClone(defaults);
    }
  }

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.data));
    } catch (error) {
      showToast("O navegador não permitiu salvar o progresso.");
      console.warn(error);
    }
  }

  function currentCourse() {
    if (!state.courseId) return null;
    if (!state.data.courses[state.courseId]) {
      state.data.courses[state.courseId] = { completed: {}, positions: {}, currentId: "", lastOpened: 0 };
    }
    return state.data.courses[state.courseId];
  }

  function simpleHash(value) {
    let hash = 2166136261;
    for (let index = 0; index < value.length; index += 1) {
      hash ^= value.charCodeAt(index);
      hash = Math.imul(hash, 16777619);
    }
    return (hash >>> 0).toString(36);
  }

  function normalizedId(path) {
    return path.replaceAll("\\", "/").normalize("NFC").toLocaleLowerCase("pt-BR");
  }

  function extensionOf(name) {
    return name.split(".").pop()?.toLowerCase() || "";
  }

  function titleOf(name) {
    return name.replace(/\.[^.]+$/, "").trim();
  }

  function shortTitle(name, limit = 52) {
    const title = titleOf(name);
    return title.length > limit ? `${title.slice(0, limit - 1).trim()}…` : title;
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function showToast(message) {
    clearTimeout(state.toastTimer);
    dom.toast.textContent = message;
    dom.toast.classList.add("show");
    state.toastTimer = setTimeout(() => dom.toast.classList.remove("show"), 3000);
  }

  function setSettings(open) {
    const wasOpen = state.settingsOpen;
    state.settingsOpen = open;
    dom.settingsView.classList.toggle("open", open);
    dom.settingsView.setAttribute("aria-hidden", String(!open));
    dom.appShell.inert = open;
    document.body.style.overflow = open ? "hidden" : "";
    if (open) {
      updateSettingsSummary();
      setTimeout(() => dom.selectFolderButton.focus(), 150);
    } else if (wasOpen) {
      dom.settingsButton.focus();
    }
  }

  function initializePlayer() {
    if (window.Plyr) {
      state.player = new window.Plyr(dom.courseVideo, {
        controls: [
          "play-large", "rewind", "play", "fast-forward", "progress", "current-time", "duration",
          "mute", "volume", "settings", "pip", "fullscreen",
        ],
        settings: ["speed", "loop"],
        speed: { selected: 1, options: [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2] },
        seekTime: 10,
        keyboard: { focused: true, global: true },
        fullscreen: { enabled: true, fallback: true, iosNative: true },
        storage: { enabled: false, key: "plyr" },
        tooltips: { controls: true, seek: true },
        i18n: {
          restart: "Reiniciar", rewind: "Voltar {seektime}s", play: "Reproduzir", pause: "Pausar",
          fastForward: "Avançar {seektime}s", seek: "Buscar", seekLabel: "{currentTime} de {duration}",
          played: "Reproduzido", buffered: "Carregado", currentTime: "Tempo atual", duration: "Duração",
          volume: "Volume", mute: "Silenciar", unmute: "Ativar som", enableCaptions: "Ativar legendas",
          disableCaptions: "Desativar legendas", download: "Baixar", enterFullscreen: "Tela cheia",
          exitFullscreen: "Sair da tela cheia", frameTitle: "Player de {title}", captions: "Legendas",
          settings: "Configurações", pip: "Picture-in-Picture", menuBack: "Voltar ao menu anterior",
          speed: "Velocidade", normal: "Normal", quality: "Qualidade", loop: "Repetir",
        },
      });
    } else {
      state.player = dom.courseVideo;
      showToast("Player avançado indisponível; usando controles do navegador.");
    }
  }

  async function chooseFolder() {
    if (state.pendingDirectoryHandle && !state.permissionDenied) {
      try {
        if (typeof state.pendingDirectoryHandle.requestPermission !== "function") {
          state.permissionDenied = true;
        } else {
          const permission = await state.pendingDirectoryHandle.requestPermission({ mode: "read" });
          if (permission === "granted") {
            const handle = state.pendingDirectoryHandle;
            state.pendingDirectoryHandle = null;
            state.permissionDenied = false;
            const videos = await collectFromHandle(handle);
            await applyVideoCollection(handle.name, videos);
            return;
          }
          state.permissionDenied = true;
          dom.folderStatus.textContent = "Permissão não concedida";
          dom.selectFolderButton.textContent = "Escolher outra pasta";
          showToast("A autorização é necessária para reabrir esta biblioteca.");
          return;
        }
      } catch (error) {
        console.warn(error);
        state.permissionDenied = true;
        dom.selectFolderButton.textContent = "Escolher outra pasta";
      }
    }

    if (state.permissionDenied) {
      state.pendingDirectoryHandle = null;
      state.permissionDenied = false;
    }

    if ("showDirectoryPicker" in window && window.isSecureContext) {
      try {
        const handle = await window.showDirectoryPicker({ mode: "read", id: "vamos-course-folder" });
        await saveDirectoryHandle(handle);
        const videos = await collectFromHandle(handle);
        await applyVideoCollection(handle.name, videos);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.warn(error);
          showToast("Não foi possível abrir a pasta. Tente a seleção alternativa.");
          dom.folderInput.click();
        }
      }
    } else {
      dom.folderInput.click();
    }
  }

  async function collectFromHandle(directoryHandle, basePath = "") {
    const videos = [];
    for await (const [name, handle] of directoryHandle.entries()) {
      const relativePath = basePath ? `${basePath}/${name}` : name;
      if (handle.kind === "directory") {
        videos.push(...(await collectFromHandle(handle, relativePath)));
      } else if (VIDEO_EXTENSIONS.has(extensionOf(name))) {
        const file = await handle.getFile();
        videos.push(createVideoRecord(file, relativePath));
      }
    }
    return videos;
  }

  function collectFromFileInput(fileList) {
    const files = Array.from(fileList);
    const firstPath = files[0]?.webkitRelativePath || "";
    const folderName = firstPath.split("/")[0] || "Pasta selecionada";
    const videos = files
      .filter((file) => VIDEO_EXTENSIONS.has(extensionOf(file.name)))
      .map((file) => {
        const pathParts = (file.webkitRelativePath || file.name).split("/");
        const relativePath = pathParts.length > 1 ? pathParts.slice(1).join("/") : file.name;
        return createVideoRecord(file, relativePath);
      });
    return { folderName, videos };
  }

  function createVideoRecord(file, relativePath) {
    return {
      id: normalizedId(relativePath),
      file,
      name: file.name,
      relativePath,
      title: titleOf(file.name),
      type: file.type || MIME_BY_EXTENSION[extensionOf(file.name)] || "video/mp4",
    };
  }

  async function applyVideoCollection(folderName, videos, storageKey = folderName, automatic = false) {
    if (!videos.length) {
      showToast("Nenhum vídeo compatível foi encontrado nessa pasta.");
      return;
    }

    saveCurrentPosition();
    releaseObjectUrl();

    state.videos = videos.sort((a, b) =>
      a.relativePath.localeCompare(b.relativePath, "pt-BR", { numeric: true, sensitivity: "base" })
    );
    state.folderName = folderName;
    state.courseId = simpleHash(storageKey.normalize("NFC").toLocaleLowerCase("pt-BR"));
    state.data.lastFolderName = folderName;
    const course = currentCourse();
    course.lastOpened = Date.now();
    persist();

    dom.folderName.textContent = folderName;
    dom.folderStatus.textContent = `${state.videos.length} ${state.videos.length === 1 ? "vídeo encontrado" : "vídeos encontrados"}${automatic ? " automaticamente" : ""}`;
    dom.folderFooter.textContent = `${folderName} · ${state.videos.length} vídeos`;
    dom.selectFolderButton.textContent = "Trocar pasta";
    dom.emptyPlayer.classList.add("hidden");
    dom.resetProgressButton.disabled = false;
    dom.lessonSearch.value = "";

    renderLessonList();
    updateProgress();

    let index = state.videos.findIndex((video) => video.id === course.currentId);
    if (index < 0) index = state.videos.findIndex((video) => !course.completed[video.id]);
    if (index < 0) index = 0;
    loadVideo(index, false);
    setSettings(false);
    if (!automatic) showToast(`${state.videos.length} vídeos organizados em ordem alfabética.`);
  }

  function loadVideo(index, autoplay = false) {
    if (index < 0 || index >= state.videos.length) return;
    saveCurrentPosition();
    releaseObjectUrl();

    state.currentIndex = index;
    state.suppressedCompletionId = "";
    const video = state.videos[index];
    const course = currentCourse();
    course.currentId = video.id;
    course.lastOpened = Date.now();
    persist();

    if (video.file) {
      state.objectUrl = URL.createObjectURL(video.file);
      dom.courseVideo.src = state.objectUrl;
    } else {
      dom.courseVideo.src = video.sourceUrl;
    }
    dom.courseVideo.type = video.type;
    dom.courseVideo.load();

    dom.courseVideo.addEventListener(
      "loadedmetadata",
      () => {
        const savedPosition = Number(course.positions[video.id] || 0);
        if (
          state.data.settings.resumePlayback &&
          savedPosition > 5 &&
          savedPosition < dom.courseVideo.duration - 5
        ) {
          dom.courseVideo.currentTime = savedPosition;
          showToast(`Continuando em ${formatTime(savedPosition)}.`);
        }
        if (autoplay) dom.courseVideo.play().catch(() => {});
      },
      { once: true }
    );

    dom.playerTitle.textContent = video.title;
    dom.lessonKicker.textContent = `AULA ${String(index + 1).padStart(2, "0")} DE ${String(state.videos.length).padStart(2, "0")}`;
    dom.watchToggle.disabled = false;
    updateWatchToggle();
    updateNavigation();
    renderLessonList(dom.lessonSearch.value);
    scrollCurrentLessonIntoView();
    document.title = `${video.title} — Nexo`;
  }

  function releaseObjectUrl() {
    if (state.objectUrl) {
      URL.revokeObjectURL(state.objectUrl);
      state.objectUrl = "";
    }
  }

  function saveCurrentPosition() {
    if (state.currentIndex < 0 || !state.videos[state.currentIndex] || !Number.isFinite(dom.courseVideo.currentTime)) return;
    const course = currentCourse();
    if (!course) return;
    course.positions[state.videos[state.currentIndex].id] = Math.floor(dom.courseVideo.currentTime);
    persist();
  }

  function toggleWatched(videoId = state.videos[state.currentIndex]?.id, announce = true) {
    if (!videoId) return;
    const course = currentCourse();
    if (course.completed[videoId]) {
      delete course.completed[videoId];
      state.suppressedCompletionId = videoId;
      if (announce) showToast("Aula marcada como não assistida.");
    } else {
      course.completed[videoId] = Date.now();
      state.suppressedCompletionId = "";
      if (announce) showToast("Muito bem! Conteúdo concluído.");
    }
    persist();
    updateWatchToggle();
    updateProgress();
    renderLessonList(dom.lessonSearch.value);
  }

  function markCurrentWatched() {
    const video = state.videos[state.currentIndex];
    if (!video) return;
    const course = currentCourse();
    if (!course.completed[video.id]) {
      course.completed[video.id] = Date.now();
      persist();
      updateWatchToggle();
      updateProgress();
      renderLessonList(dom.lessonSearch.value);
      showToast("Conteúdo marcado como assistido.");
    }
  }

  function updateWatchToggle() {
    const video = state.videos[state.currentIndex];
    const watched = Boolean(video && currentCourse()?.completed[video.id]);
    dom.watchToggle.classList.toggle("watched", watched);
    dom.watchToggleLabel.textContent = watched ? "Aula assistida" : "Marcar como assistida";
    dom.watchToggle.setAttribute("aria-pressed", String(watched));
  }

  function updateNavigation() {
    const previous = state.videos[state.currentIndex - 1];
    const next = state.videos[state.currentIndex + 1];
    dom.previousButton.disabled = !previous;
    dom.nextButton.disabled = !next;
    dom.previousTitle.textContent = previous ? shortTitle(previous.name, 35) : "Início da biblioteca";
    dom.nextTitle.textContent = next ? shortTitle(next.name, 35) : "Fim da biblioteca";
  }

  function renderLessonList(query = "") {
    if (!state.videos.length) return;
    const normalizedQuery = query.trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    const course = currentCourse();
    const items = state.videos
      .map((video, index) => ({ video, index }))
      .filter(({ video }) => {
        const searchable = `${video.title} ${video.relativePath}`.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
        return searchable.includes(normalizedQuery);
      });

    if (!items.length) {
      dom.lessonList.innerHTML = '<div class="playlist-empty"><span aria-hidden="true">⌕</span><p>Nenhuma aula corresponde à sua busca.</p></div>';
      return;
    }

    dom.lessonList.innerHTML = items
      .map(({ video, index }) => {
        const watched = Boolean(course.completed[video.id]);
        const current = index === state.currentIndex;
        const subfolder = video.relativePath.includes("/") ? video.relativePath.split("/").slice(0, -1).join(" / ") : "Vídeo-aula";
        return `
          <button class="lesson-item${watched ? " watched" : ""}${current ? " current" : ""}"
            type="button" data-index="${index}" ${current ? 'aria-current="true"' : ""} title="${escapeHtml(video.title)}">
            <span class="lesson-number">${String(index + 1).padStart(2, "0")}</span>
            <span class="lesson-copy"><strong>${escapeHtml(video.title)}</strong><small>${escapeHtml(subfolder)}</small></span>
            <span class="lesson-state" data-toggle-watched="${escapeHtml(video.id)}" role="checkbox" aria-checked="${watched}" aria-label="${watched ? "Desmarcar" : "Marcar"} ${escapeHtml(video.title)} como assistida">✓</span>
          </button>`;
      })
      .join("");
  }

  function scrollCurrentLessonIntoView() {
    requestAnimationFrame(() => {
      dom.lessonList.querySelector(".lesson-item.current")?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    });
  }

  function completedCount() {
    const course = currentCourse();
    if (!course) return 0;
    return state.videos.reduce((total, video) => total + (course.completed[video.id] ? 1 : 0), 0);
  }

  function updateProgress() {
    const total = state.videos.length;
    const completed = completedCount();
    const percent = total ? Math.round((completed / total) * 100) : 0;
    dom.headerProgressLabel.textContent = `${completed} de ${total} ${total === 1 ? "aula" : "aulas"}`;
    dom.headerProgressBar.style.width = `${percent}%`;
    dom.progressPercent.textContent = `${percent}%`;
    dom.progressCopy.textContent = total ? `${completed} de ${total} concluídas` : "Escolha uma pasta";
    dom.summaryProgressBar.style.width = `${percent}%`;
    updateSettingsSummary();
  }

  function updateSettingsSummary() {
    const total = state.videos.length;
    const completed = completedCount();
    const percent = total ? Math.round((completed / total) * 100) : 0;
    dom.settingsPercent.textContent = `${percent}%`;
    dom.miniProgressRing.style.setProperty("--progress", `${percent * 3.6}deg`);
    dom.settingsProgressTitle.textContent = completed ? `${completed} ${completed === 1 ? "aula assistida" : "aulas assistidas"}` : "Nenhuma aula assistida";
    dom.settingsProgressCopy.textContent = total ? `${total - completed} ${total - completed === 1 ? "aula restante" : "aulas restantes"}.` : "Seu progresso aparecerá aqui.";
  }

  function resetProgress() {
    const course = currentCourse();
    if (!course) return;
    course.completed = {};
    course.positions = {};
    state.suppressedCompletionId = "";
    persist();
    if (dom.courseVideo.currentTime) dom.courseVideo.currentTime = 0;
    updateWatchToggle();
    updateProgress();
    renderLessonList(dom.lessonSearch.value);
    showToast("Progresso reiniciado.");
  }

  async function resetPlayerToDefaults() {
    clearTimeout(state.saveTimer);
    dom.courseVideo.pause();
    dom.courseVideo.removeAttribute("src");
    dom.courseVideo.load();
    releaseObjectUrl();
    dom.courseVideo.playbackRate = 1;
    dom.courseVideo.volume = 1;
    dom.courseVideo.muted = false;
    dom.courseVideo.loop = false;

    await clearSavedDirectoryHandle();
    localStorage.clear();

    state.data = structuredClone(defaults);
    state.videos = [];
    state.currentIndex = -1;
    state.courseId = "";
    state.folderName = "";
    state.pendingDirectoryHandle = null;
    state.permissionDenied = false;
    state.suppressedCompletionId = "";
    state.pendingImport = null;

    dom.folderName.textContent = "Nenhuma pasta selecionada";
    dom.folderStatus.textContent = "MP4, WebM, MOV, M4V e OGV";
    dom.folderFooter.textContent = "Nenhuma pasta conectada";
    dom.selectFolderButton.textContent = "Selecionar pasta";
    dom.folderInput.value = "";
    dom.importSettingsInput.value = "";
    dom.emptyPlayer.classList.remove("hidden");
    dom.playerTitle.textContent = "Selecione uma pasta para começar";
    dom.lessonKicker.textContent = "AULA —";
    dom.watchToggle.disabled = true;
    dom.watchToggle.classList.remove("watched");
    dom.watchToggle.setAttribute("aria-pressed", "false");
    dom.watchToggleLabel.textContent = "Marcar como assistida";
    dom.previousButton.disabled = true;
    dom.nextButton.disabled = true;
    dom.previousTitle.textContent = "Início da biblioteca";
    dom.nextTitle.textContent = "Fim da biblioteca";
    dom.lessonSearch.value = "";
    dom.lessonList.innerHTML = '<div class="playlist-empty"><span aria-hidden="true">◎</span><p>Seus vídeos aparecerão aqui em ordem alfabética.</p></div>';
    dom.resetProgressButton.disabled = true;

    applySettingsToUI();
    updateProgress();
    document.title = "Nexo — Reprodutor de aulas";
    setSettings(true);
    showToast("Player restaurado ao estado padrão.");
  }

  function exportSettings() {
    saveCurrentPosition();
    const payload = {
      format: "nexo-player-settings",
      version: 1,
      exportedAt: new Date().toISOString(),
      data: state.data,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const date = new Date().toISOString().slice(0, 10);
    link.href = url;
    link.download = `nexo-configuracoes-${date}.json`;
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("Configurações exportadas.");
  }

  function normalizeImportedData(raw) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) throw new Error("Estrutura inválida");
    const importedSettings = raw.settings && typeof raw.settings === "object" ? raw.settings : {};
    const threshold = Number(importedSettings.completionThreshold);
    const settings = {
      autoplayNext: typeof importedSettings.autoplayNext === "boolean" ? importedSettings.autoplayNext : defaults.settings.autoplayNext,
      resumePlayback: typeof importedSettings.resumePlayback === "boolean" ? importedSettings.resumePlayback : defaults.settings.resumePlayback,
      completionThreshold: Number.isFinite(threshold) ? Math.min(100, Math.max(70, Math.round(threshold / 5) * 5)) : defaults.settings.completionThreshold,
      darkTheme: typeof importedSettings.darkTheme === "boolean" ? importedSettings.darkTheme : defaults.settings.darkTheme,
    };

    const courses = {};
    if (raw.courses && typeof raw.courses === "object" && !Array.isArray(raw.courses)) {
      Object.entries(raw.courses).forEach(([courseId, course]) => {
        if (!courseId || ["__proto__", "constructor", "prototype"].includes(courseId) || !course || typeof course !== "object") return;
        const completed = {};
        const positions = {};
        if (course.completed && typeof course.completed === "object") {
          Object.entries(course.completed).forEach(([videoId, value]) => {
            if (videoId && !["__proto__", "constructor", "prototype"].includes(videoId) && value) {
              completed[videoId] = Number.isFinite(Number(value)) ? Number(value) : true;
            }
          });
        }
        if (course.positions && typeof course.positions === "object") {
          Object.entries(course.positions).forEach(([videoId, value]) => {
            const seconds = Number(value);
            if (videoId && !["__proto__", "constructor", "prototype"].includes(videoId) && Number.isFinite(seconds) && seconds >= 0) {
              positions[videoId] = Math.floor(seconds);
            }
          });
        }
        courses[courseId] = {
          completed,
          positions,
          currentId: typeof course.currentId === "string" ? course.currentId : "",
          lastOpened: Number.isFinite(Number(course.lastOpened)) ? Number(course.lastOpened) : 0,
        };
      });
    }

    return {
      settings,
      courses,
      lastFolderName: typeof raw.lastFolderName === "string" ? raw.lastFolderName.slice(0, 300) : "",
    };
  }

  async function prepareSettingsImport(file) {
    try {
      const payload = JSON.parse(await file.text());
      if (payload?.format !== "nexo-player-settings" || payload.version !== 1 || !payload.data) {
        throw new Error("Arquivo incompatível");
      }
      state.pendingImport = normalizeImportedData(payload.data);
      dom.importFileName.textContent = file.name;
      if (typeof dom.importSettingsDialog.showModal === "function") {
        dom.importSettingsDialog.showModal();
      } else if (window.confirm("Importar estas configurações e substituir o progresso atual?")) {
        applyImportedSettings();
      }
    } catch (error) {
      console.warn(error);
      state.pendingImport = null;
      dom.importSettingsInput.value = "";
      showToast("Arquivo de configurações inválido.");
    }
  }

  function applyImportedSettings() {
    if (!state.pendingImport) return;
    state.data = state.pendingImport;
    state.pendingImport = null;
    if (state.videos.length) state.data.lastFolderName = state.folderName;
    persist();
    applySettingsToUI();

    if (state.videos.length) {
      dom.folderName.textContent = state.folderName;
      dom.folderStatus.textContent = `${state.videos.length} ${state.videos.length === 1 ? "vídeo encontrado" : "vídeos encontrados"}`;
      dom.folderFooter.textContent = `${state.folderName} · ${state.videos.length} vídeos`;
      dom.courseVideo.pause();
      state.currentIndex = -1;
      const course = currentCourse();
      let index = state.videos.findIndex((video) => video.id === course.currentId);
      if (index < 0) index = state.videos.findIndex((video) => !course.completed[video.id]);
      if (index < 0) index = 0;
      loadVideo(index, false);
    } else {
      updateProgress();
    }

    dom.importSettingsInput.value = "";
    showToast("Configurações importadas com sucesso.");
  }

  function applySettingsToUI() {
    const settings = state.data.settings;
    dom.autoplaySetting.checked = settings.autoplayNext;
    dom.resumeSetting.checked = settings.resumePlayback;
    dom.thresholdSetting.value = settings.completionThreshold;
    dom.thresholdValue.textContent = `${settings.completionThreshold}%`;
    dom.themeSetting.checked = settings.darkTheme;
    document.body.classList.toggle("dark", settings.darkTheme);
    document.querySelector('meta[name="theme-color"]').content = settings.darkTheme ? "#171b18" : "#f5f1e8";
    if (state.data.lastFolderName) {
      dom.folderName.textContent = state.data.lastFolderName;
      dom.folderStatus.textContent = "Clique em selecionar para reconectar a pasta";
    }
  }

  function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainder = Math.floor(seconds % 60);
    return `${minutes}:${String(remainder).padStart(2, "0")}`;
  }

  async function openDatabase() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, 1);
      request.onupgradeneeded = () => request.result.createObjectStore("handles");
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  async function saveDirectoryHandle(handle) {
    try {
      const db = await openDatabase();
      await new Promise((resolve, reject) => {
        const transaction = db.transaction("handles", "readwrite");
        transaction.objectStore("handles").put(handle, "last-directory");
        transaction.oncomplete = resolve;
        transaction.onerror = () => reject(transaction.error);
      });
      db.close();
    } catch (error) {
      console.info("O navegador não permite salvar o acesso à pasta.", error);
    }
  }

  async function clearSavedDirectoryHandle() {
    try {
      const db = await openDatabase();
      await new Promise((resolve, reject) => {
        const transaction = db.transaction("handles", "readwrite");
        transaction.objectStore("handles").clear();
        transaction.oncomplete = resolve;
        transaction.onerror = () => reject(transaction.error);
      });
      db.close();
    } catch (error) {
      console.info("Não foi possível limpar a autorização salva da pasta.", error);
    }
  }

  async function restoreDirectoryHandle() {
    if (!("showDirectoryPicker" in window) || !window.isSecureContext) return "unsupported";
    try {
      const db = await openDatabase();
      const handle = await new Promise((resolve, reject) => {
        const request = db.transaction("handles", "readonly").objectStore("handles").get("last-directory");
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
      });
      db.close();
      if (!handle) return "missing";
      const permission = await handle.queryPermission({ mode: "read" });
      if (permission === "granted") {
        const videos = await collectFromHandle(handle);
        await applyVideoCollection(handle.name, videos);
        return "restored";
      }

      state.pendingDirectoryHandle = handle;
      state.permissionDenied = false;
      dom.folderName.textContent = handle.name || state.data.lastFolderName || "Pasta selecionada";
      dom.folderStatus.textContent = "O navegador precisa confirmar o acesso novamente";
      dom.selectFolderButton.textContent = "Autorizar pasta";
      return "permission";
    } catch (error) {
      console.info("A pasta precisará ser selecionada novamente.", error);
      return "missing";
    }
  }

  function bindEvents() {
    dom.settingsButton.addEventListener("click", () => setSettings(true));
    dom.closeSettingsButton.addEventListener("click", () => setSettings(false));
    dom.settingsBrandButton.addEventListener("click", () => state.videos.length && setSettings(false));
    dom.brandButton.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    dom.selectFolderButton.addEventListener("click", chooseFolder);
    dom.emptySelectButton.addEventListener("click", () => setSettings(true));

    dom.folderInput.addEventListener("change", async (event) => {
      const { folderName, videos } = collectFromFileInput(event.target.files);
      await applyVideoCollection(folderName, videos);
      event.target.value = "";
    });

    ["dragenter", "dragover"].forEach((type) => dom.folderDropzone.addEventListener(type, (event) => {
      event.preventDefault();
      dom.folderDropzone.classList.add("dragging");
    }));
    ["dragleave", "drop"].forEach((type) => dom.folderDropzone.addEventListener(type, (event) => {
      event.preventDefault();
      dom.folderDropzone.classList.remove("dragging");
    }));
    dom.folderDropzone.addEventListener("drop", async (event) => {
      const files = Array.from(event.dataTransfer.files);
      const videos = files.filter((file) => VIDEO_EXTENSIONS.has(extensionOf(file.name))).map((file) => createVideoRecord(file, file.name));
      if (videos.length) await applyVideoCollection("Arquivos arrastados", videos);
      else showToast("Arraste uma pasta pelo botão Selecionar pasta.");
    });

    dom.previousButton.addEventListener("click", () => loadVideo(state.currentIndex - 1));
    dom.nextButton.addEventListener("click", () => loadVideo(state.currentIndex + 1));
    dom.watchToggle.addEventListener("click", () => toggleWatched());
    dom.lessonSearch.addEventListener("input", (event) => renderLessonList(event.target.value));
    dom.lessonList.addEventListener("click", (event) => {
      const stateToggle = event.target.closest("[data-toggle-watched]");
      if (stateToggle) {
        event.preventDefault();
        event.stopPropagation();
        toggleWatched(stateToggle.dataset.toggleWatched);
        return;
      }
      const item = event.target.closest("[data-index]");
      if (item) {
        loadVideo(Number(item.dataset.index), true);
        dom.playlistPanel.classList.remove("open");
      }
    });

    dom.playlistMobileButton.addEventListener("click", () => dom.playlistPanel.classList.add("open"));
    dom.playlistClose.addEventListener("click", () => dom.playlistPanel.classList.remove("open"));

    dom.autoplaySetting.addEventListener("change", (event) => {
      state.data.settings.autoplayNext = event.target.checked;
      persist();
    });
    dom.resumeSetting.addEventListener("change", (event) => {
      state.data.settings.resumePlayback = event.target.checked;
      persist();
    });
    dom.thresholdSetting.addEventListener("input", (event) => {
      dom.thresholdValue.textContent = `${event.target.value}%`;
    });
    dom.thresholdSetting.addEventListener("change", (event) => {
      state.data.settings.completionThreshold = Number(event.target.value);
      persist();
    });
    dom.themeSetting.addEventListener("change", (event) => {
      state.data.settings.darkTheme = event.target.checked;
      applySettingsToUI();
      persist();
    });
    dom.exportSettingsButton.addEventListener("click", exportSettings);
    dom.importSettingsButton.addEventListener("click", () => dom.importSettingsInput.click());
    dom.importSettingsInput.addEventListener("change", (event) => {
      const file = event.target.files?.[0];
      if (file) prepareSettingsImport(file);
    });
    dom.confirmImportSettingsButton.addEventListener("click", applyImportedSettings);
    dom.importSettingsDialog.addEventListener("close", () => {
      if (dom.importSettingsDialog.returnValue !== "confirm") state.pendingImport = null;
      dom.importSettingsInput.value = "";
    });

    dom.resetProgressButton.addEventListener("click", () => {
      if (typeof dom.resetDialog.showModal === "function") dom.resetDialog.showModal();
      else if (window.confirm("Desmarcar todas as aulas como assistidas?")) resetProgress();
    });
    dom.confirmResetButton.addEventListener("click", resetProgress);
    dom.resetPlayerButton.addEventListener("click", () => {
      if (typeof dom.factoryResetDialog.showModal === "function") dom.factoryResetDialog.showModal();
      else if (window.confirm("Restaurar todas as configurações do player?")) resetPlayerToDefaults();
    });
    dom.confirmFactoryResetButton.addEventListener("click", resetPlayerToDefaults);

    dom.courseVideo.addEventListener("timeupdate", () => {
      const duration = dom.courseVideo.duration;
      if (!duration || state.currentIndex < 0) return;
      const watchedPercent = (dom.courseVideo.currentTime / duration) * 100;
      const currentId = state.videos[state.currentIndex]?.id;
      if (watchedPercent >= state.data.settings.completionThreshold && state.suppressedCompletionId !== currentId) {
        markCurrentWatched();
      }
      clearTimeout(state.saveTimer);
      state.saveTimer = setTimeout(saveCurrentPosition, 1200);
    });
    dom.courseVideo.addEventListener("ended", () => {
      markCurrentWatched();
      saveCurrentPosition();
      if (state.data.settings.autoplayNext && state.currentIndex < state.videos.length - 1) {
        loadVideo(state.currentIndex + 1, true);
      }
    });
    dom.courseVideo.addEventListener("error", () => {
      if (dom.courseVideo.error) showToast("Este vídeo não pôde ser reproduzido pelo navegador.");
    });

    window.addEventListener("beforeunload", saveCurrentPosition);
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        dom.playlistPanel.classList.remove("open");
        if (state.settingsOpen && state.videos.length) setSettings(false);
      }
      if (event.target.matches("input, button, textarea, select") || event.ctrlKey || event.metaKey || event.altKey) return;
      if (event.key.toLowerCase() === "n" && !dom.nextButton.disabled) loadVideo(state.currentIndex + 1);
      if (event.key.toLowerCase() === "p" && !dom.previousButton.disabled) loadVideo(state.currentIndex - 1);
    });
  }

  async function init() {
    applySettingsToUI();
    bindEvents();
    initializePlayer();
    updateProgress();
    const restoreStatus = await restoreDirectoryHandle();
    if (restoreStatus !== "restored") {
      if (restoreStatus === "unsupported") {
        dom.folderStatus.textContent = "Selecione a pasta; este navegador não permite manter a autorização";
      }
      setSettings(true);
    }
  }

  init();
})();
