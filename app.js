(() => {
  "use strict";

  const STORAGE_KEY = "local-video-player-v1";
  const LEGACY_STORAGE_KEY = "vamos-course-platform-v1";
  const DB_NAME = "local-video-player-files";
  const LEGACY_DB_NAME = "vamos-course-files";
  const BRAND_COLORS = { primary: "#2867dc", accent: "#6ea8ff" };
  const VIDEO_EXTENSIONS = new Set(["mp4", "webm", "mov", "m4v", "ogv"]);
  const MIME_BY_EXTENSION = {
    mp4: "video/mp4",
    webm: "video/webm",
    mov: "video/quicktime",
    m4v: "video/x-m4v",
    ogv: "video/ogg",
  };

  const SUPPORTED_LANGUAGES = new Set(["pt", "es", "en"]);
  const LANGUAGE_TAGS = { pt: "pt-BR", es: "es", en: "en" };
  const TRANSLATIONS = {
    pt: {
      pageDescription: "Reprodutor local para organizar e acompanhar qualquer biblioteca de aulas em vídeo.", skip: "Ir para a aula atual", goPlayer: "Ir para o reprodutor", settings: "Ajustes", openSettings: "Abrir ajustes",
      libraryProgress: "Progresso da biblioteca", continueWatching: "Continuar assistindo", viewLessons: "Ver aulas",
      ready: "Pronto para começar?", chooseLibrary: "Escolher biblioteca de vídeos", lessonDash: "AULA —",
      selectFolderStart: "Selecione uma pasta para começar", markWatched: "Marcar como assistida", watchedLesson: "Aula assistida",
      previous: "Anterior", next: "Próxima", libraryStart: "Início da biblioteca", libraryEnd: "Fim da biblioteca",
      videoLibrary: "Biblioteca de vídeos", lessonListAria: "Lista de aulas", contents: "Conteúdos", closeLessons: "Fechar lista de aulas", activeLibrary: "Biblioteca ativa", addLibrary: "Adicionar biblioteca",
      chooseFolder: "Escolha uma pasta", searchPlaceholder: "Buscar uma aula", emptyLibrary: "Seus vídeos aparecerão aqui em ordem alfabética.",
      noSearchResults: "Nenhuma aula corresponde à sua busca.", noFolderConnected: "Nenhuma pasta conectada",
      backLessons: "Voltar às aulas", parameterization: "Parametrização", introLine1: "Do seu jeito,", introLine2: "no seu ritmo.",
      introDescription: "Conecte sua biblioteca de vídeos e ajuste como a plataforma acompanha seus estudos.",
      videoFolder: "Pasta dos vídeos", videoFolderDescription: "Os vídeos compatíveis serão organizados automaticamente por nome.",
      noFolderSelected: "Nenhuma pasta selecionada", formats: "MP4, WebM, MOV, M4V e OGV", selectFolder: "Selecionar pasta",
      privacy: "Seus vídeos nunca saem do seu computador. Na reabertura, basta confirmar a autorização se o navegador solicitar.", yourLibraries: "Suas bibliotecas", librariesDescription: "Alterne entre pastas sem misturar o progresso.", add: "Adicionar", noLibraries: "Nenhuma biblioteca adicionada.", open: "Abrir", active: "Ativa", reconnect: "Reconectar", libraryProgressSummary: "{completed} de {total} assistidas",
      playbackPreferences: "Preferências de reprodução", playbackDescription: "Pequenos ajustes para manter seu ritmo.",
      autoplayNext: "Reproduzir próxima aula", autoplayDescription: "Avança automaticamente ao terminar.",
      resumePlayback: "Continuar de onde parei", resumeDescription: "Salva a posição de cada vídeo.",
      watchedThreshold: "Considerar aula assistida", thresholdPrefix: "Ao atingir", thresholdSuffix: "do vídeo.", thresholdAria: "Percentual para considerar uma aula assistida",
      darkTheme: "Tema escuro", darkDescription: "Mais conforto para estudar à noite.", enableDark: "Ativar tema escuro",
      enableAutoplay: "Ativar reprodução automática", enableResume: "Ativar retomada de posição",
      language: "Idioma", languageDescription: "Escolha o idioma da interface e do player.", interfaceLanguage: "Idioma da interface",
      interfaceColors: "Cores da interface", colorsDescription: "Personalize as cores principais do player.",
      brandColors: "Usar cores da marca", primaryColor: "Cor principal", accentColor: "Cor de destaque",
      progress: "Progresso", progressDescription: "As marcações ficam somente neste navegador.",
      noWatched: "Nenhuma aula assistida", progressWillAppear: "Seu progresso aparecerá aqui.",
      unmarkAll: "Desmarcar todas como assistidas", factoryDescription: "Remove todas as bibliotecas, progressos e preferências salvas.",
      restorePlayer: "Restaurar player ao padrão", backup: "Backup e transferência",
      backupDescription: "Leve todas as bibliotecas e seus progressos para outro navegador.",
      backupBody: "O arquivo inclui bibliotecas, preferências, aulas assistidas e posições. As permissões das pastas não são exportadas e devem ser reconectadas.",
      exportSettings: "Exportar configurações", importSettings: "Importar configurações",
      resetProgressTitle: "Reiniciar o progresso?", resetProgressBody: "Todas as aulas desta pasta serão desmarcadas e as posições salvas serão apagadas.",
      cancel: "Cancelar", yesRestart: "Sim, recomeçar", factoryTitle: "Restaurar todo o player?",
      factoryBody: "Todas as bibliotecas, progressos, posições e preferências serão removidos. Esta ação não apaga nenhum vídeo.",
      yesRestore: "Sim, restaurar", importTitle: "Importar configurações?", importPrefix: "O arquivo",
      importSuffix: "substituirá todas as bibliotecas, preferências e progressos atuais. As pastas deverão ser reconectadas quando necessário.", selectedFile: "selecionado", yesImport: "Sim, importar",
      videoFoundOne: "1 vídeo encontrado", videoFoundMany: "{count} vídeos encontrados", automatically: "automaticamente",
      folderVideosOne: "{folder} · 1 vídeo", folderVideosMany: "{folder} · {count} vídeos", changeFolder: "Trocar pasta",
      videosSorted: "{count} vídeos organizados em ordem alfabética.", lessonOf: "AULA {current} DE {total}",
      lessonOne: "{completed} de {total} aula", lessonsMany: "{completed} de {total} aulas", completedCount: "{completed} de {total} concluídas",
      watchedOne: "1 aula assistida", watchedMany: "{count} aulas assistidas", remainingOne: "1 aula restante.", remainingMany: "{count} aulas restantes.",
      selectedFolder: "Pasta selecionada", permissionDenied: "Permissão não concedida", chooseAnotherFolder: "Escolher outra pasta",
      authorizationRequired: "A autorização é necessária para reabrir esta biblioteca.", reconnectFolder: "Clique em selecionar para reconectar a pasta",
      confirmAccess: "O navegador precisa confirmar o acesso novamente", authorizeFolder: "Autorizar pasta", videoLesson: "Vídeo-aula",
      unmark: "Desmarcar", mark: "Marcar", asWatched: "como assistida", noCompatibleVideos: "Nenhum vídeo compatível foi encontrado nessa pasta.",
      folderOpenError: "Não foi possível abrir a pasta. Tente a seleção alternativa.", advancedUnavailable: "Player avançado indisponível; usando controles do navegador.",
      saveDenied: "O navegador não permitiu salvar o progresso.", continuingAt: "Continuando em {time}.", markedUnwatched: "Aula marcada como não assistida.",
      contentCompleted: "Muito bem! Conteúdo concluído.", markedWatched: "Conteúdo marcado como assistido.", progressReset: "Progresso reiniciado.",
      playerReset: "Player restaurado ao estado padrão.", settingsExported: "Backup de todas as bibliotecas exportado.", invalidSettings: "Arquivo de configurações inválido.",
      settingsImported: "Configurações importadas com sucesso.", brandColorsRestored: "Cores da marca restauradas.",
      videoPlaybackError: "Este vídeo não pôde ser reproduzido pelo navegador.", unsupportedPersistence: "Selecione a pasta; este navegador não permite manter a autorização",
      dragFolder: "Arraste uma pasta pelo botão Selecionar pasta.", droppedFiles: "Arquivos arrastados", libraryAdded: "Biblioteca adicionada.", libraryReady: "Biblioteca carregada.", reconnectLibrary: "Reconecte esta biblioteca para acessar os vídeos.", importConfirm: "Importar este backup e substituir todas as bibliotecas e progressos atuais?",
      resetConfirm: "Desmarcar todas as aulas como assistidas?", factoryConfirm: "Restaurar todas as configurações do player?",
    },
    es: {
      pageDescription: "Reproductor local para organizar y seguir cualquier biblioteca de clases en video.", skip: "Ir a la clase actual", goPlayer: "Ir al reproductor", settings: "Ajustes", openSettings: "Abrir ajustes", libraryProgress: "Progreso de la biblioteca",
      continueWatching: "Continuar viendo", viewLessons: "Ver clases", ready: "¿Listo para empezar?", chooseLibrary: "Elegir biblioteca de videos",
      lessonDash: "CLASE —", selectFolderStart: "Selecciona una carpeta para empezar", markWatched: "Marcar como vista", watchedLesson: "Clase vista",
      previous: "Anterior", next: "Siguiente", libraryStart: "Inicio de la biblioteca", libraryEnd: "Fin de la biblioteca",
      videoLibrary: "Biblioteca de videos", lessonListAria: "Lista de clases", contents: "Contenidos", closeLessons: "Cerrar lista de clases", activeLibrary: "Biblioteca activa", addLibrary: "Añadir biblioteca", chooseFolder: "Elige una carpeta",
      searchPlaceholder: "Buscar una clase", emptyLibrary: "Tus videos aparecerán aquí en orden alfabético.", noSearchResults: "Ninguna clase coincide con tu búsqueda.",
      noFolderConnected: "Ninguna carpeta conectada", backLessons: "Volver a las clases", parameterization: "Configuración",
      introLine1: "A tu manera,", introLine2: "a tu ritmo.", introDescription: "Conecta tu biblioteca de videos y ajusta cómo la plataforma sigue tu aprendizaje.",
      videoFolder: "Carpeta de videos", videoFolderDescription: "Los videos compatibles se ordenarán automáticamente por nombre.",
      noFolderSelected: "Ninguna carpeta seleccionada", formats: "MP4, WebM, MOV, M4V y OGV", selectFolder: "Seleccionar carpeta",
      privacy: "Tus videos nunca salen de tu computadora. Al volver a abrir, confirma el permiso si el navegador lo solicita.", yourLibraries: "Tus bibliotecas", librariesDescription: "Alterna entre carpetas sin mezclar el progreso.", add: "Añadir", noLibraries: "No hay bibliotecas añadidas.", open: "Abrir", active: "Activa", reconnect: "Reconectar", libraryProgressSummary: "{completed} de {total} vistas",
      playbackPreferences: "Preferencias de reproducción", playbackDescription: "Pequeños ajustes para mantener tu ritmo.", autoplayNext: "Reproducir la siguiente clase",
      autoplayDescription: "Avanza automáticamente al terminar.", resumePlayback: "Continuar donde lo dejé", resumeDescription: "Guarda la posición de cada video.",
      watchedThreshold: "Considerar clase vista", thresholdPrefix: "Al alcanzar", thresholdSuffix: "del video.", thresholdAria: "Porcentaje para considerar una clase vista", darkTheme: "Tema oscuro",
      darkDescription: "Más comodidad para estudiar por la noche.", enableDark: "Activar tema oscuro", enableAutoplay: "Activar reproducción automática",
      enableResume: "Activar reanudación de posición", language: "Idioma", languageDescription: "Elige el idioma de la interfaz y del reproductor.", interfaceLanguage: "Idioma de la interfaz",
      interfaceColors: "Colores de la interfaz", colorsDescription: "Personaliza los colores principales del reproductor.", brandColors: "Usar colores de la marca",
      primaryColor: "Color principal", accentColor: "Color de destaque", progress: "Progreso", progressDescription: "Las marcas se guardan solo en este navegador.",
      noWatched: "Ninguna clase vista", progressWillAppear: "Tu progreso aparecerá aquí.", unmarkAll: "Desmarcar todas como vistas",
      factoryDescription: "Elimina todas las bibliotecas, progresos y preferencias guardadas.", restorePlayer: "Restaurar reproductor",
      backup: "Copia de seguridad y transferencia", backupDescription: "Lleva todas las bibliotecas y sus progresos a otro navegador.",
      backupBody: "El archivo incluye bibliotecas, preferencias, clases vistas y posiciones. Los permisos de las carpetas no se exportan y deben reconectarse.",
      exportSettings: "Exportar configuración", importSettings: "Importar configuración", resetProgressTitle: "¿Reiniciar el progreso?",
      resetProgressBody: "Todas las clases de esta carpeta se desmarcarán y se borrarán las posiciones guardadas.", cancel: "Cancelar", yesRestart: "Sí, reiniciar",
      factoryTitle: "¿Restaurar todo el reproductor?", factoryBody: "Se eliminarán todas las bibliotecas, progresos, posiciones y preferencias. Esta acción no borra ningún video.",
      yesRestore: "Sí, restaurar", importTitle: "¿Importar configuración?", importPrefix: "El archivo", importSuffix: "reemplazará todas las bibliotecas, preferencias y progresos actuales. Las carpetas deberán reconectarse cuando sea necesario.", selectedFile: "seleccionado", yesImport: "Sí, importar",
      videoFoundOne: "1 video encontrado", videoFoundMany: "{count} videos encontrados", automatically: "automáticamente", folderVideosOne: "{folder} · 1 video",
      folderVideosMany: "{folder} · {count} videos", changeFolder: "Cambiar carpeta", videosSorted: "{count} videos ordenados alfabéticamente.", lessonOf: "CLASE {current} DE {total}",
      lessonOne: "{completed} de {total} clase", lessonsMany: "{completed} de {total} clases", completedCount: "{completed} de {total} completadas",
      watchedOne: "1 clase vista", watchedMany: "{count} clases vistas", remainingOne: "1 clase restante.", remainingMany: "{count} clases restantes.",
      selectedFolder: "Carpeta seleccionada", permissionDenied: "Permiso denegado", chooseAnotherFolder: "Elegir otra carpeta",
      authorizationRequired: "Se necesita autorización para volver a abrir esta biblioteca.", reconnectFolder: "Haz clic en seleccionar para reconectar la carpeta",
      confirmAccess: "El navegador debe confirmar el acceso nuevamente", authorizeFolder: "Autorizar carpeta", videoLesson: "Video-clase",
      unmark: "Desmarcar", mark: "Marcar", asWatched: "como vista", noCompatibleVideos: "No se encontraron videos compatibles en esta carpeta.",
      folderOpenError: "No se pudo abrir la carpeta. Prueba la selección alternativa.", advancedUnavailable: "Reproductor avanzado no disponible; se usarán los controles del navegador.",
      saveDenied: "El navegador no permitió guardar el progreso.", continuingAt: "Continuando en {time}.", markedUnwatched: "Clase marcada como no vista.", contentCompleted: "¡Muy bien! Contenido completado.",
      markedWatched: "Contenido marcado como visto.", progressReset: "Progreso reiniciado.", playerReset: "Reproductor restaurado.",
      settingsExported: "Copia de todas las bibliotecas exportada.", invalidSettings: "Archivo de configuración inválido.", settingsImported: "Configuración importada correctamente.",
      brandColorsRestored: "Colores de la marca restaurados.", videoPlaybackError: "El navegador no pudo reproducir este video.",
      unsupportedPersistence: "Selecciona la carpeta; este navegador no puede conservar la autorización", dragFolder: "Arrastra una carpeta usando el botón Seleccionar carpeta.", droppedFiles: "Archivos arrastrados", libraryAdded: "Biblioteca añadida.", libraryReady: "Biblioteca cargada.", reconnectLibrary: "Vuelve a conectar esta biblioteca para acceder a los videos.",
      importConfirm: "¿Importar esta copia y reemplazar todas las bibliotecas y progresos actuales?", resetConfirm: "¿Desmarcar todas las clases como vistas?", factoryConfirm: "¿Restaurar toda la configuración del reproductor?",
    },
    en: {
      pageDescription: "Local player for organizing and tracking any video lesson library.", skip: "Go to current lesson", goPlayer: "Go to player", settings: "Settings", openSettings: "Open settings", libraryProgress: "Library progress",
      continueWatching: "Continue watching", viewLessons: "View lessons", ready: "Ready to start?", chooseLibrary: "Choose video library",
      lessonDash: "LESSON —", selectFolderStart: "Select a folder to begin", markWatched: "Mark as watched", watchedLesson: "Lesson watched",
      previous: "Previous", next: "Next", libraryStart: "Start of library", libraryEnd: "End of library", videoLibrary: "Video library",
      lessonListAria: "Lesson list", contents: "Contents", closeLessons: "Close lesson list", activeLibrary: "Active library", addLibrary: "Add library", chooseFolder: "Choose a folder", searchPlaceholder: "Search lessons",
      emptyLibrary: "Your videos will appear here in alphabetical order.", noSearchResults: "No lessons match your search.", noFolderConnected: "No folder connected",
      backLessons: "Back to lessons", parameterization: "Settings", introLine1: "Your way,", introLine2: "at your pace.",
      introDescription: "Connect your video library and adjust how the platform tracks your learning.", videoFolder: "Video folder",
      videoFolderDescription: "Compatible videos will be sorted automatically by name.", noFolderSelected: "No folder selected",
      formats: "MP4, WebM, MOV, M4V, and OGV", selectFolder: "Select folder", privacy: "Your videos never leave your computer. When reopening, confirm access if the browser asks.", yourLibraries: "Your libraries", librariesDescription: "Switch folders without mixing progress.", add: "Add", noLibraries: "No libraries added.", open: "Open", active: "Active", reconnect: "Reconnect", libraryProgressSummary: "{completed} of {total} watched",
      playbackPreferences: "Playback preferences", playbackDescription: "Small adjustments to keep your pace.", autoplayNext: "Play next lesson",
      autoplayDescription: "Automatically advances when a lesson ends.", resumePlayback: "Resume where I stopped", resumeDescription: "Saves each video's position.",
      watchedThreshold: "Consider lesson watched", thresholdPrefix: "After reaching", thresholdSuffix: "of the video.", thresholdAria: "Percentage for considering a lesson watched", darkTheme: "Dark theme",
      darkDescription: "More comfortable studying at night.", enableDark: "Enable dark theme", enableAutoplay: "Enable autoplay",
      enableResume: "Enable playback resume", language: "Language", languageDescription: "Choose the interface and player language.", interfaceLanguage: "Interface language",
      interfaceColors: "Interface colors", colorsDescription: "Customize the player's main colors.", brandColors: "Use brand colors",
      primaryColor: "Primary color", accentColor: "Accent color", progress: "Progress", progressDescription: "Watch status is stored only in this browser.",
      noWatched: "No lessons watched", progressWillAppear: "Your progress will appear here.", unmarkAll: "Mark all as unwatched",
      factoryDescription: "Removes all libraries, progress, and saved preferences.", restorePlayer: "Restore player defaults",
      backup: "Backup and transfer", backupDescription: "Take all libraries and their progress to another browser.",
      backupBody: "The file includes libraries, preferences, watched lessons, and positions. Folder permissions are not exported and must be reconnected.",
      exportSettings: "Export settings", importSettings: "Import settings", resetProgressTitle: "Reset progress?",
      resetProgressBody: "All lessons in this folder will be marked unwatched and saved positions will be deleted.", cancel: "Cancel", yesRestart: "Yes, restart",
      factoryTitle: "Restore the entire player?", factoryBody: "All libraries, progress, positions, and preferences will be removed. This does not delete any videos.",
      yesRestore: "Yes, restore", importTitle: "Import settings?", importPrefix: "The file", importSuffix: "will replace all current libraries, preferences, and progress. Folders must be reconnected when needed.", selectedFile: "selected", yesImport: "Yes, import",
      videoFoundOne: "1 video found", videoFoundMany: "{count} videos found", automatically: "automatically", folderVideosOne: "{folder} · 1 video",
      folderVideosMany: "{folder} · {count} videos", changeFolder: "Change folder", videosSorted: "{count} videos sorted alphabetically.", lessonOf: "LESSON {current} OF {total}",
      lessonOne: "{completed} of {total} lesson", lessonsMany: "{completed} of {total} lessons", completedCount: "{completed} of {total} completed",
      watchedOne: "1 lesson watched", watchedMany: "{count} lessons watched", remainingOne: "1 lesson remaining.", remainingMany: "{count} lessons remaining.",
      selectedFolder: "Selected folder", permissionDenied: "Permission denied", chooseAnotherFolder: "Choose another folder",
      authorizationRequired: "Authorization is required to reopen this library.", reconnectFolder: "Click select to reconnect the folder",
      confirmAccess: "The browser needs to confirm access again", authorizeFolder: "Authorize folder", videoLesson: "Video lesson",
      unmark: "Unmark", mark: "Mark", asWatched: "as watched", noCompatibleVideos: "No compatible videos were found in this folder.",
      folderOpenError: "Could not open the folder. Try the alternative selection.", advancedUnavailable: "Advanced player unavailable; using browser controls.",
      saveDenied: "The browser did not allow progress to be saved.", continuingAt: "Resuming at {time}.", markedUnwatched: "Lesson marked as unwatched.", contentCompleted: "Well done! Content completed.",
      markedWatched: "Content marked as watched.", progressReset: "Progress reset.", playerReset: "Player restored to defaults.", settingsExported: "All-library backup exported.",
      invalidSettings: "Invalid settings file.", settingsImported: "Settings imported successfully.", brandColorsRestored: "Brand colors restored.",
      videoPlaybackError: "This video could not be played by the browser.", unsupportedPersistence: "Select the folder; this browser cannot retain authorization",
      dragFolder: "Drag a folder using the Select folder button.", droppedFiles: "Dropped files", libraryAdded: "Library added.", libraryReady: "Library loaded.", reconnectLibrary: "Reconnect this library to access its videos.", importConfirm: "Import this backup and replace all current libraries and progress?",
      resetConfirm: "Mark all lessons as unwatched?", factoryConfirm: "Restore all player settings?",
    },
  };

  const PLAYER_I18N = {
    pt: { restart: "Reiniciar", rewind: "Voltar {seektime}s", play: "Reproduzir", pause: "Pausar", fastForward: "Avançar {seektime}s", seek: "Buscar", seekLabel: "{currentTime} de {duration}", played: "Reproduzido", buffered: "Carregado", currentTime: "Tempo atual", duration: "Duração", volume: "Volume", mute: "Silenciar", unmute: "Ativar som", enableCaptions: "Ativar legendas", disableCaptions: "Desativar legendas", download: "Baixar", enterFullscreen: "Tela cheia", exitFullscreen: "Sair da tela cheia", frameTitle: "Player de {title}", captions: "Legendas", settings: "Configurações", pip: "Picture-in-Picture", menuBack: "Voltar ao menu anterior", speed: "Velocidade", normal: "Normal", quality: "Qualidade", loop: "Repetir" },
    es: { restart: "Reiniciar", rewind: "Retroceder {seektime}s", play: "Reproducir", pause: "Pausar", fastForward: "Avanzar {seektime}s", seek: "Buscar", seekLabel: "{currentTime} de {duration}", played: "Reproducido", buffered: "Cargado", currentTime: "Tiempo actual", duration: "Duración", volume: "Volumen", mute: "Silenciar", unmute: "Activar sonido", enableCaptions: "Activar subtítulos", disableCaptions: "Desactivar subtítulos", download: "Descargar", enterFullscreen: "Pantalla completa", exitFullscreen: "Salir de pantalla completa", frameTitle: "Reproductor de {title}", captions: "Subtítulos", settings: "Configuración", pip: "Picture-in-Picture", menuBack: "Volver al menú anterior", speed: "Velocidad", normal: "Normal", quality: "Calidad", loop: "Repetir" },
    en: { restart: "Restart", rewind: "Rewind {seektime}s", play: "Play", pause: "Pause", fastForward: "Forward {seektime}s", seek: "Seek", seekLabel: "{currentTime} of {duration}", played: "Played", buffered: "Buffered", currentTime: "Current time", duration: "Duration", volume: "Volume", mute: "Mute", unmute: "Unmute", enableCaptions: "Enable captions", disableCaptions: "Disable captions", download: "Download", enterFullscreen: "Enter fullscreen", exitFullscreen: "Exit fullscreen", frameTitle: "Player for {title}", captions: "Captions", settings: "Settings", pip: "Picture-in-Picture", menuBack: "Go back to previous menu", speed: "Speed", normal: "Normal", quality: "Quality", loop: "Loop" },
  };

  const defaults = {
    settings: {
      autoplayNext: true,
      resumePlayback: true,
      completionThreshold: 90,
      darkTheme: false,
      language: "pt",
      primaryColor: BRAND_COLORS.primary,
      accentColor: BRAND_COLORS.accent,
    },
    courses: {},
    libraries: {},
    activeLibraryId: "",
    lastFolderName: "",
  };

  const state = {
    data: loadStoredData(),
    videos: [],
    libraryId: "",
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
    pendingLibraryId: "",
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
      "threshold-setting", "threshold-value", "theme-setting", "language-setting", "primary-color-setting", "accent-color-setting", "primary-color-value", "accent-color-value", "reset-colors-button", "reset-progress-button", "reset-player-button", "reset-dialog",
      "factory-reset-dialog", "import-settings-dialog", "confirm-reset-button", "confirm-factory-reset-button", "mini-progress-ring", "settings-percent", "settings-progress-title",
      "settings-progress-copy", "export-settings-button", "import-settings-button", "import-settings-input", "confirm-import-settings-button", "import-file-name",
      "playlist-panel", "playlist-mobile-button", "playlist-close", "library-select", "add-library-button", "settings-add-library-button", "library-manager-list", "toast",
    ].map((id) => [id.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase()), document.getElementById(id)])
  );

  const staticTextBindings = [];
  const staticAttributeBindings = [];
  const portugueseTextKeys = new Map(Object.entries(TRANSLATIONS.pt).map(([key, value]) => [value, key]));

  function normalizeLanguage(value) {
    return SUPPORTED_LANGUAGES.has(value) ? value : defaults.settings.language;
  }

  function currentLanguage() {
    return normalizeLanguage(state.data.settings.language);
  }

  function t(key, variables = {}) {
    const language = currentLanguage();
    const template = TRANSLATIONS[language][key] ?? TRANSLATIONS.pt[key] ?? key;
    return String(template).replace(/\{(\w+)\}/g, (_, name) => String(variables[name] ?? `{${name}}`));
  }

  function captureStaticTranslations() {
    if (staticTextBindings.length || staticAttributeBindings.length) return;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node = walker.nextNode();
    while (node) {
      const value = node.nodeValue || "";
      const trimmed = value.trim();
      const key = portugueseTextKeys.get(trimmed);
      if (key) {
        staticTextBindings.push({ node, key, leading: value.match(/^\s*/)?.[0] || "", trailing: value.match(/\s*$/)?.[0] || "" });
      }
      node = walker.nextNode();
    }
    document.querySelectorAll("[aria-label], [placeholder], [title]").forEach((element) => {
      ["aria-label", "placeholder", "title"].forEach((attribute) => {
        const key = portugueseTextKeys.get(element.getAttribute(attribute));
        if (key) staticAttributeBindings.push({ element, attribute, key });
      });
    });
  }

  function applyLanguage() {
    state.data.settings.language = normalizeLanguage(state.data.settings.language);
    captureStaticTranslations();
    staticTextBindings.forEach(({ node, key, leading, trailing }) => {
      if (node.isConnected) node.nodeValue = `${leading}${t(key)}${trailing}`;
    });
    staticAttributeBindings.forEach(({ element, attribute, key }) => element.setAttribute(attribute, t(key)));
    document.documentElement.lang = LANGUAGE_TAGS[currentLanguage()];
    document.querySelector('meta[name="description"]').content = t("pageDescription");
    dom.languageSetting.value = currentLanguage();
  }

  function loadStoredData() {
    try {
      const storedValue = localStorage.getItem(STORAGE_KEY) ?? localStorage.getItem(LEGACY_STORAGE_KEY);
      const parsed = JSON.parse(storedValue);
      const data = {
        ...defaults,
        ...(parsed || {}),
        settings: { ...defaults.settings, ...(parsed?.settings || {}) },
        courses: parsed?.courses && typeof parsed.courses === "object" ? parsed.courses : {},
        libraries: parsed?.libraries && typeof parsed.libraries === "object" ? parsed.libraries : {},
      };
      if (!Object.keys(data.libraries).length && data.lastFolderName) {
        const courseId = simpleHash(data.lastFolderName.normalize("NFC").toLocaleLowerCase("pt-BR"));
        const libraryId = `legacy-${courseId}`;
        data.libraries[libraryId] = { id: libraryId, name: data.lastFolderName, courseId, videoCount: 0, lastOpened: data.courses[courseId]?.lastOpened || 0 };
        data.activeLibraryId = libraryId;
      }
      return data;
    } catch (error) {
      console.warn("Não foi possível ler o progresso salvo.", error);
      return structuredClone(defaults);
    }
  }

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.data));
      localStorage.removeItem(LEGACY_STORAGE_KEY);
    } catch (error) {
      showToast(t("saveDenied"));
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

  function createLibraryId() {
    return `library-${globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`}`;
  }

  function libraryEntries() {
    return Object.values(state.data.libraries || {})
      .filter((library) => library && library.id && library.name)
      .sort((a, b) => (b.lastOpened || 0) - (a.lastOpened || 0) || a.name.localeCompare(b.name, LANGUAGE_TAGS[currentLanguage()], { sensitivity: "base" }));
  }

  function libraryProgress(library) {
    const course = state.data.courses[library.courseId] || { completed: {} };
    const completed = Object.keys(course.completed || {}).length;
    return { completed, total: Math.max(completed, Number(library.videoCount || 0)) };
  }

  function ensureLibrary(libraryId, name, courseId = libraryId) {
    const existing = state.data.libraries[libraryId] || {};
    state.data.libraries[libraryId] = {
      ...existing,
      id: libraryId,
      name: name || existing.name || t("selectedFolder"),
      courseId: existing.courseId || courseId,
      videoCount: Number(existing.videoCount || 0),
      lastOpened: Number(existing.lastOpened || 0),
    };
    return state.data.libraries[libraryId];
  }

  function renderLibraryControls() {
    const libraries = libraryEntries();
    dom.librarySelect.innerHTML = libraries.length
      ? libraries.map((library) => `<option value="${escapeHtml(library.id)}">${escapeHtml(library.name)}</option>`).join("")
      : `<option value="">${escapeHtml(t("noLibraries"))}</option>`;
    dom.librarySelect.disabled = !libraries.length;
    dom.librarySelect.value = state.data.activeLibraryId && state.data.libraries[state.data.activeLibraryId] ? state.data.activeLibraryId : libraries[0]?.id || "";

    dom.libraryManagerList.innerHTML = libraries.length
      ? libraries.map((library) => {
          const progress = libraryProgress(library);
          const active = library.id === state.data.activeLibraryId;
          return `<button class="library-manager-item${active ? " active" : ""}" type="button" data-library-id="${escapeHtml(library.id)}"${active ? ' aria-current="true"' : ""}>
            <span class="library-manager-icon"><i class="fa-solid fa-folder${active ? "-open" : ""}" aria-hidden="true"></i></span>
            <span class="library-manager-copy"><strong>${escapeHtml(library.name)}</strong><small>${escapeHtml(t("libraryProgressSummary", progress))}</small></span>
            <span class="library-manager-action">${escapeHtml(t(active ? "active" : "open"))}</span>
          </button>`;
        }).join("")
      : `<div class="library-manager-empty">${escapeHtml(t("noLibraries"))}</div>`;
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
        i18n: PLAYER_I18N[currentLanguage()],
      });
    } else {
      state.player = dom.courseVideo;
      showToast(t("advancedUnavailable"));
    }
  }

  async function chooseFolder(forceNew = false) {
    const requestedLibraryId = forceNew ? "" : state.pendingLibraryId;
    if (forceNew) {
      state.pendingDirectoryHandle = null;
      state.pendingLibraryId = "";
      state.permissionDenied = false;
    }
    if (!forceNew && state.pendingDirectoryHandle && !state.permissionDenied) {
      try {
        if (typeof state.pendingDirectoryHandle.requestPermission !== "function") {
          state.permissionDenied = true;
        } else {
          const permission = await state.pendingDirectoryHandle.requestPermission({ mode: "read" });
          if (permission === "granted") {
            const handle = state.pendingDirectoryHandle;
            const libraryId = state.pendingLibraryId || await findLibraryIdForHandle(handle) || createLibraryId();
            state.pendingDirectoryHandle = null;
            state.pendingLibraryId = "";
            state.permissionDenied = false;
            await saveDirectoryHandle(handle, libraryId);
            const videos = await collectFromHandle(handle);
            await applyVideoCollection(handle.name, videos, libraryId, false, libraryId);
            return;
          }
          state.permissionDenied = true;
          dom.folderStatus.textContent = t("permissionDenied");
          dom.selectFolderButton.textContent = t("chooseAnotherFolder");
          showToast(t("authorizationRequired"));
          return;
        }
      } catch (error) {
        console.warn(error);
        state.permissionDenied = true;
        dom.selectFolderButton.textContent = t("chooseAnotherFolder");
      }
    }

    if (state.permissionDenied) {
      state.pendingDirectoryHandle = null;
      state.pendingLibraryId = "";
      state.permissionDenied = false;
    }

    if ("showDirectoryPicker" in window && window.isSecureContext) {
      try {
        const handle = await window.showDirectoryPicker({ mode: "read", id: "local-video-player-folder" });
        const libraryId = requestedLibraryId || await findLibraryIdForHandle(handle) || createLibraryId();
        await saveDirectoryHandle(handle, libraryId);
        const videos = await collectFromHandle(handle);
        await applyVideoCollection(handle.name, videos, libraryId, false, libraryId);
        state.pendingLibraryId = "";
      } catch (error) {
        if (error.name !== "AbortError") {
          console.warn(error);
          showToast(t("folderOpenError"));
          if (forceNew) state.pendingLibraryId = createLibraryId();
          dom.folderInput.click();
        }
      }
    } else {
      if (forceNew) state.pendingLibraryId = createLibraryId();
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
    const folderName = firstPath.split("/")[0] || t("selectedFolder");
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

  async function applyVideoCollection(folderName, videos, storageKey = folderName, automatic = false, libraryId = "") {
    if (!videos.length) {
      showToast(t("noCompatibleVideos"));
      return;
    }

    saveCurrentPosition();
    releaseObjectUrl();

    state.videos = videos.sort((a, b) =>
      a.relativePath.localeCompare(b.relativePath, "pt-BR", { numeric: true, sensitivity: "base" })
    );
    state.folderName = folderName;
    state.libraryId = libraryId || Object.values(state.data.libraries).find((library) => library.name === folderName)?.id || createLibraryId();
    const library = ensureLibrary(state.libraryId, folderName, libraryId ? state.libraryId : simpleHash(storageKey.normalize("NFC").toLocaleLowerCase("pt-BR")));
    state.courseId = library.courseId;
    library.videoCount = state.videos.length;
    library.lastOpened = Date.now();
    state.data.activeLibraryId = state.libraryId;
    state.pendingDirectoryHandle = null;
    state.pendingLibraryId = "";
    state.permissionDenied = false;
    state.data.lastFolderName = folderName;
    const course = currentCourse();
    course.lastOpened = Date.now();
    persist();
    renderLibraryControls();

    dom.folderName.textContent = folderName;
    dom.folderStatus.textContent = `${t(state.videos.length === 1 ? "videoFoundOne" : "videoFoundMany", { count: state.videos.length })}${automatic ? ` ${t("automatically")}` : ""}`;
    dom.folderFooter.textContent = t(state.videos.length === 1 ? "folderVideosOne" : "folderVideosMany", { folder: folderName, count: state.videos.length });
    dom.selectFolderButton.textContent = t("changeFolder");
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
    if (!automatic) showToast(t("videosSorted", { count: state.videos.length }));
  }

  async function switchLibrary(libraryId, announce = true) {
    const library = state.data.libraries[libraryId];
    if (!library) return;
    saveCurrentPosition();
    state.data.activeLibraryId = libraryId;
    library.lastOpened = Date.now();
    persist();
    renderLibraryControls();

    if (state.libraryId === libraryId && state.videos.length) {
      if (state.settingsOpen) setSettings(false);
      return;
    }

    const handle = await getSavedDirectoryHandle(libraryId);
    if (handle) {
      try {
        const permission = await handle.queryPermission({ mode: "read" });
        if (permission === "granted") {
          const videos = await collectFromHandle(handle);
          await applyVideoCollection(library.name || handle.name, videos, libraryId, true, libraryId);
          if (announce) showToast(t("libraryReady"));
          return;
        }
        state.pendingDirectoryHandle = handle;
        state.pendingLibraryId = libraryId;
        state.permissionDenied = false;
      } catch (error) {
        console.info("Library access must be restored.", error);
      }
    }

    state.pendingLibraryId = libraryId;
    state.pendingDirectoryHandle = handle || null;
    clearLoadedLibrary();
    dom.folderName.textContent = library.name;
    dom.folderStatus.textContent = t("reconnectLibrary");
    dom.selectFolderButton.textContent = handle ? t("authorizeFolder") : t("reconnect");
    setSettings(true);
  }

  function clearLoadedLibrary() {
    dom.courseVideo.pause();
    dom.courseVideo.removeAttribute("src");
    dom.courseVideo.load();
    releaseObjectUrl();
    state.videos = [];
    state.libraryId = "";
    state.courseId = "";
    state.currentIndex = -1;
    dom.emptyPlayer.classList.remove("hidden");
    dom.watchToggle.disabled = true;
    dom.watchToggle.classList.remove("watched");
    dom.previousButton.disabled = true;
    dom.nextButton.disabled = true;
    dom.resetProgressButton.disabled = true;
    refreshLocalizedUI();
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
          showToast(t("continuingAt", { time: formatTime(savedPosition) }));
        }
        if (autoplay) dom.courseVideo.play().catch(() => {});
      },
      { once: true }
    );

    dom.playerTitle.textContent = video.title;
    dom.lessonKicker.textContent = t("lessonOf", { current: String(index + 1).padStart(2, "0"), total: String(state.videos.length).padStart(2, "0") });
    dom.watchToggle.disabled = false;
    updateWatchToggle();
    updateNavigation();
    renderLessonList(dom.lessonSearch.value);
    scrollCurrentLessonIntoView();
    document.title = "Local Video Player";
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
      if (announce) showToast(t("markedUnwatched"));
    } else {
      course.completed[videoId] = Date.now();
      state.suppressedCompletionId = "";
      if (announce) showToast(t("contentCompleted"));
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
      showToast(t("markedWatched"));
    }
  }

  function updateWatchToggle() {
    const video = state.videos[state.currentIndex];
    const watched = Boolean(video && currentCourse()?.completed[video.id]);
    dom.watchToggle.classList.toggle("watched", watched);
    dom.watchToggleLabel.textContent = t(watched ? "watchedLesson" : "markWatched");
    dom.watchToggle.setAttribute("aria-pressed", String(watched));
  }

  function updateNavigation() {
    const previous = state.videos[state.currentIndex - 1];
    const next = state.videos[state.currentIndex + 1];
    dom.previousButton.disabled = !previous;
    dom.nextButton.disabled = !next;
    dom.previousTitle.textContent = previous ? shortTitle(previous.name, 35) : t("libraryStart");
    dom.nextTitle.textContent = next ? shortTitle(next.name, 35) : t("libraryEnd");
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
      dom.lessonList.innerHTML = `<div class="playlist-empty"><i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i><p>${escapeHtml(t("noSearchResults"))}</p></div>`;
      return;
    }

    dom.lessonList.innerHTML = items
      .map(({ video, index }) => {
        const watched = Boolean(course.completed[video.id]);
        const current = index === state.currentIndex;
        const subfolder = video.relativePath.includes("/") ? video.relativePath.split("/").slice(0, -1).join(" / ") : t("videoLesson");
        return `
          <button class="lesson-item${watched ? " watched" : ""}${current ? " current" : ""}"
            type="button" data-index="${index}" ${current ? 'aria-current="true"' : ""} title="${escapeHtml(video.title)}">
            <span class="lesson-number">${String(index + 1).padStart(2, "0")}</span>
            <span class="lesson-copy"><strong>${escapeHtml(video.title)}</strong><small>${escapeHtml(subfolder)}</small></span>
            <span class="lesson-state" data-toggle-watched="${escapeHtml(video.id)}" role="checkbox" aria-checked="${watched}" aria-label="${escapeHtml(t(watched ? "unmark" : "mark"))} ${escapeHtml(video.title)} ${escapeHtml(t("asWatched"))}"><i class="fa-solid fa-check" aria-hidden="true"></i></span>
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
    dom.headerProgressLabel.textContent = t(total === 1 ? "lessonOne" : "lessonsMany", { completed, total });
    dom.headerProgressBar.style.width = `${percent}%`;
    dom.progressPercent.textContent = `${percent}%`;
    dom.progressCopy.textContent = total ? t("completedCount", { completed, total }) : t("chooseFolder");
    dom.summaryProgressBar.style.width = `${percent}%`;
    updateSettingsSummary();
    renderLibraryControls();
  }

  function updateSettingsSummary() {
    const total = state.videos.length;
    const completed = completedCount();
    const percent = total ? Math.round((completed / total) * 100) : 0;
    dom.settingsPercent.textContent = `${percent}%`;
    dom.miniProgressRing.style.setProperty("--progress", `${percent * 3.6}deg`);
    dom.settingsProgressTitle.textContent = completed ? t(completed === 1 ? "watchedOne" : "watchedMany", { count: completed }) : t("noWatched");
    dom.settingsProgressCopy.textContent = total ? t(total - completed === 1 ? "remainingOne" : "remainingMany", { count: total - completed }) : t("progressWillAppear");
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
    showToast(t("progressReset"));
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
    state.libraryId = "";
    state.currentIndex = -1;
    state.courseId = "";
    state.folderName = "";
    state.pendingDirectoryHandle = null;
    state.pendingLibraryId = "";
    state.permissionDenied = false;
    state.suppressedCompletionId = "";
    state.pendingImport = null;

    dom.folderName.textContent = t("noFolderSelected");
    dom.folderStatus.textContent = t("formats");
    dom.folderFooter.textContent = t("noFolderConnected");
    dom.selectFolderButton.textContent = t("selectFolder");
    dom.folderInput.value = "";
    dom.importSettingsInput.value = "";
    dom.emptyPlayer.classList.remove("hidden");
    dom.playerTitle.textContent = t("selectFolderStart");
    dom.lessonKicker.textContent = t("lessonDash");
    dom.watchToggle.disabled = true;
    dom.watchToggle.classList.remove("watched");
    dom.watchToggle.setAttribute("aria-pressed", "false");
    dom.watchToggleLabel.textContent = t("markWatched");
    dom.previousButton.disabled = true;
    dom.nextButton.disabled = true;
    dom.previousTitle.textContent = t("libraryStart");
    dom.nextTitle.textContent = t("libraryEnd");
    dom.lessonSearch.value = "";
    dom.lessonList.innerHTML = `<div class="playlist-empty"><i class="fa-solid fa-film" aria-hidden="true"></i><p>${escapeHtml(t("emptyLibrary"))}</p></div>`;
    dom.resetProgressButton.disabled = true;
    renderLibraryControls();

    applySettingsToUI();
    refreshPlayerLanguage();
    updateProgress();
    document.title = "Local Video Player";
    setSettings(true);
    showToast(t("playerReset"));
  }

  function exportSettings() {
    saveCurrentPosition();
    const payload = {
      format: "local-video-player-settings",
      version: 3,
      exportedAt: new Date().toISOString(),
      data: state.data,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const date = new Date().toISOString().slice(0, 10);
    link.href = url;
    link.download = `local-video-player-settings-${date}.json`;
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(t("settingsExported"));
  }

  function normalizeHexColor(value, fallback) {
    return typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value) ? value.toLowerCase() : fallback;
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
      language: normalizeLanguage(importedSettings.language),
      primaryColor: normalizeHexColor(importedSettings.primaryColor, defaults.settings.primaryColor),
      accentColor: normalizeHexColor(importedSettings.accentColor, defaults.settings.accentColor),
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

    const libraries = {};
    if (raw.libraries && typeof raw.libraries === "object" && !Array.isArray(raw.libraries)) {
      Object.entries(raw.libraries).forEach(([libraryId, library]) => {
        if (!libraryId || ["__proto__", "constructor", "prototype"].includes(libraryId) || !library || typeof library !== "object") return;
        const courseId = typeof library.courseId === "string" && courses[library.courseId] ? library.courseId : libraryId;
        libraries[libraryId] = {
          id: libraryId,
          name: typeof library.name === "string" && library.name.trim() ? library.name.slice(0, 300) : t("selectedFolder"),
          courseId,
          videoCount: Number.isFinite(Number(library.videoCount)) ? Math.max(0, Math.floor(Number(library.videoCount))) : 0,
          lastOpened: Number.isFinite(Number(library.lastOpened)) ? Number(library.lastOpened) : 0,
        };
      });
    }

    const lastFolderName = typeof raw.lastFolderName === "string" ? raw.lastFolderName.slice(0, 300) : "";
    if (!Object.keys(libraries).length && lastFolderName) {
      const courseId = simpleHash(lastFolderName.normalize("NFC").toLocaleLowerCase("pt-BR"));
      const libraryId = `legacy-${courseId}`;
      libraries[libraryId] = { id: libraryId, name: lastFolderName, courseId, videoCount: 0, lastOpened: courses[courseId]?.lastOpened || 0 };
    }
    const activeLibraryId = typeof raw.activeLibraryId === "string" && libraries[raw.activeLibraryId]
      ? raw.activeLibraryId
      : Object.keys(libraries)[0] || "";

    return {
      settings,
      courses,
      libraries,
      activeLibraryId,
      lastFolderName,
    };
  }

  async function prepareSettingsImport(file) {
    try {
      const payload = JSON.parse(await file.text());
      const supportedFormat = payload?.format === "local-video-player-settings" || payload?.format === "nexo-player-settings";
      if (!supportedFormat || ![1, 2, 3].includes(payload.version) || !payload.data) {
        throw new Error("Arquivo incompatível");
      }
      state.pendingImport = normalizeImportedData(payload.data);
      dom.importFileName.textContent = file.name;
      if (typeof dom.importSettingsDialog.showModal === "function") {
        dom.importSettingsDialog.showModal();
      } else if (window.confirm(t("importConfirm"))) {
        applyImportedSettings();
      }
    } catch (error) {
      console.warn(error);
      state.pendingImport = null;
      dom.importSettingsInput.value = "";
      showToast(t("invalidSettings"));
    }
  }

  async function applyImportedSettings() {
    if (!state.pendingImport) return;
    const loadedCourseId = state.courseId;
    state.data = state.pendingImport;
    state.pendingImport = null;
    const loadedLibrary = Object.values(state.data.libraries).find((library) => library.courseId === loadedCourseId);
    if (state.videos.length && loadedLibrary) {
      state.libraryId = loadedLibrary.id;
      state.courseId = loadedLibrary.courseId;
      state.data.activeLibraryId = loadedLibrary.id;
      state.data.lastFolderName = state.folderName;
    }
    persist();
    applySettingsToUI();
    refreshPlayerLanguage();

    if (state.videos.length && loadedLibrary) {
      dom.folderName.textContent = state.folderName;
      dom.folderStatus.textContent = t(state.videos.length === 1 ? "videoFoundOne" : "videoFoundMany", { count: state.videos.length });
      dom.folderFooter.textContent = t(state.videos.length === 1 ? "folderVideosOne" : "folderVideosMany", { folder: state.folderName, count: state.videos.length });
      dom.courseVideo.pause();
      state.currentIndex = -1;
      const course = currentCourse();
      let index = state.videos.findIndex((video) => video.id === course.currentId);
      if (index < 0) index = state.videos.findIndex((video) => !course.completed[video.id]);
      if (index < 0) index = 0;
      loadVideo(index, false);
    } else {
      state.pendingDirectoryHandle = null;
      state.pendingLibraryId = "";
      clearLoadedLibrary();
      if (state.data.activeLibraryId) await switchLibrary(state.data.activeLibraryId, false);
    }

    dom.importSettingsInput.value = "";
    showToast(t("settingsImported"));
  }

  function applySettingsToUI() {
    const settings = state.data.settings;
    settings.language = normalizeLanguage(settings.language);
    settings.primaryColor = normalizeHexColor(settings.primaryColor, defaults.settings.primaryColor);
    settings.accentColor = normalizeHexColor(settings.accentColor, defaults.settings.accentColor);
    dom.autoplaySetting.checked = settings.autoplayNext;
    dom.resumeSetting.checked = settings.resumePlayback;
    dom.thresholdSetting.value = settings.completionThreshold;
    dom.thresholdValue.textContent = `${settings.completionThreshold}%`;
    dom.themeSetting.checked = settings.darkTheme;
    dom.languageSetting.value = settings.language;
    dom.primaryColorSetting.value = settings.primaryColor;
    dom.accentColorSetting.value = settings.accentColor;
    dom.primaryColorValue.textContent = settings.primaryColor.toUpperCase();
    dom.accentColorValue.textContent = settings.accentColor.toUpperCase();
    document.documentElement.style.setProperty("--primary", settings.primaryColor);
    document.documentElement.style.setProperty("--accent", settings.accentColor);
    document.body.classList.toggle("dark", settings.darkTheme);
    document.querySelector('meta[name="theme-color"]').content = settings.primaryColor;
    applyLanguage();
    if (state.data.lastFolderName) {
      dom.folderName.textContent = state.data.lastFolderName;
      dom.folderStatus.textContent = t("reconnectFolder");
    }
  }

  function refreshLocalizedUI() {
    applyLanguage();
    renderLibraryControls();
    updateProgress();
    updateSettingsSummary();
    if (state.videos.length) {
      dom.folderStatus.textContent = t(state.videos.length === 1 ? "videoFoundOne" : "videoFoundMany", { count: state.videos.length });
      dom.folderFooter.textContent = t(state.videos.length === 1 ? "folderVideosOne" : "folderVideosMany", { folder: state.folderName, count: state.videos.length });
      dom.selectFolderButton.textContent = t("changeFolder");
      if (state.currentIndex >= 0) {
        dom.lessonKicker.textContent = t("lessonOf", { current: String(state.currentIndex + 1).padStart(2, "0"), total: String(state.videos.length).padStart(2, "0") });
        updateWatchToggle();
        updateNavigation();
      }
      renderLessonList(dom.lessonSearch.value);
      return;
    }

    dom.playerTitle.textContent = t("selectFolderStart");
    dom.lessonKicker.textContent = t("lessonDash");
    dom.watchToggleLabel.textContent = t("markWatched");
    dom.previousTitle.textContent = t("libraryStart");
    dom.nextTitle.textContent = t("libraryEnd");
    dom.lessonList.innerHTML = `<div class="playlist-empty"><i class="fa-solid fa-film" aria-hidden="true"></i><p>${escapeHtml(t("emptyLibrary"))}</p></div>`;
    dom.folderFooter.textContent = t("noFolderConnected");
    if (state.pendingDirectoryHandle) {
      dom.folderName.textContent = state.pendingDirectoryHandle.name || state.data.lastFolderName || t("selectedFolder");
      dom.folderStatus.textContent = t("confirmAccess");
      dom.selectFolderButton.textContent = t("authorizeFolder");
    } else if (state.data.lastFolderName) {
      dom.folderName.textContent = state.data.lastFolderName;
      dom.folderStatus.textContent = t("reconnectFolder");
      dom.selectFolderButton.textContent = t("selectFolder");
    } else {
      dom.folderName.textContent = t("noFolderSelected");
      dom.folderStatus.textContent = t("formats");
      dom.selectFolderButton.textContent = t("selectFolder");
    }
  }

  function refreshPlayerLanguage() {
    if (!window.Plyr || !state.player || typeof state.player.destroy !== "function") return;
    const currentTime = dom.courseVideo.currentTime;
    const wasPaused = dom.courseVideo.paused;
    state.player.destroy();
    state.player = null;
    initializePlayer();
    if (Number.isFinite(currentTime)) dom.courseVideo.currentTime = currentTime;
    if (!wasPaused) dom.courseVideo.play().catch(() => {});
  }

  function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainder = Math.floor(seconds % 60);
    return `${minutes}:${String(remainder).padStart(2, "0")}`;
  }

  async function openDatabase(name = DB_NAME) {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(name, 1);
      request.onupgradeneeded = () => request.result.createObjectStore("handles");
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  async function getSavedDirectoryHandle(libraryId = "", databaseName = DB_NAME) {
    const db = await openDatabase(databaseName);
    const handle = await new Promise((resolve, reject) => {
      const request = db.transaction("handles", "readonly").objectStore("handles").get(libraryId ? `library:${libraryId}` : "last-directory");
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
    db.close();
    return handle;
  }

  async function getAllSavedDirectoryHandles() {
    try {
      const db = await openDatabase();
      const entries = await new Promise((resolve, reject) => {
        const transaction = db.transaction("handles", "readonly");
        const store = transaction.objectStore("handles");
        const keysRequest = store.getAllKeys();
        const valuesRequest = store.getAll();
        transaction.oncomplete = () => resolve({ keys: keysRequest.result || [], values: valuesRequest.result || [] });
        transaction.onerror = () => reject(transaction.error);
        keysRequest.onerror = () => reject(keysRequest.error);
        valuesRequest.onerror = () => reject(valuesRequest.error);
      });
      db.close();
      return entries.keys.map((key, index) => ({ key: String(key), handle: entries.values[index] })).filter((entry) => entry.key.startsWith("library:") && entry.handle);
    } catch (error) {
      console.info("Saved libraries could not be listed.", error);
      return [];
    }
  }

  async function findLibraryIdForHandle(handle) {
    if (!handle || typeof handle.isSameEntry !== "function") return "";
    for (const entry of await getAllSavedDirectoryHandles()) {
      try {
        if (await handle.isSameEntry(entry.handle)) return entry.key.slice("library:".length);
      } catch (error) {
        console.info("Directory identity could not be compared.", error);
      }
    }
    return "";
  }

  async function saveDirectoryHandle(handle, libraryId) {
    try {
      const db = await openDatabase();
      await new Promise((resolve, reject) => {
        const transaction = db.transaction("handles", "readwrite");
        transaction.objectStore("handles").put(handle, `library:${libraryId}`);
        transaction.oncomplete = resolve;
        transaction.onerror = () => reject(transaction.error);
      });
      db.close();
    } catch (error) {
      console.info("O navegador não permite salvar o acesso à pasta.", error);
    }
  }

  async function clearSavedDirectoryHandle() {
    await Promise.all([DB_NAME, LEGACY_DB_NAME].map(async (databaseName) => {
      try {
        const db = await openDatabase(databaseName);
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
    }));
  }

  async function restoreDirectoryHandle() {
    if (!("showDirectoryPicker" in window) || !window.isSecureContext) return "unsupported";
    try {
      let libraryId = state.data.activeLibraryId;
      let library = state.data.libraries[libraryId];
      let handle = libraryId ? await getSavedDirectoryHandle(libraryId) : null;

      if (!handle && libraryEntries().length === 1) {
        const legacyHandle = await getSavedDirectoryHandle("", DB_NAME) || await getSavedDirectoryHandle("", LEGACY_DB_NAME);
        if (legacyHandle) {
          library = libraryEntries()[0];
          libraryId = library.id;
          handle = legacyHandle;
          await saveDirectoryHandle(handle, libraryId);
        }
      }
      if (!library && libraryEntries().length) {
        library = libraryEntries()[0];
        libraryId = library.id;
        handle = await getSavedDirectoryHandle(libraryId);
      }
      renderLibraryControls();
      if (!library) return "missing";
      if (!handle) {
        state.pendingLibraryId = libraryId;
        dom.folderName.textContent = library.name;
        dom.folderStatus.textContent = t("reconnectLibrary");
        dom.selectFolderButton.textContent = t("reconnect");
        return "permission";
      }
      const permission = await handle.queryPermission({ mode: "read" });
      if (permission === "granted") {
        const videos = await collectFromHandle(handle);
        await applyVideoCollection(library.name || handle.name, videos, libraryId, true, libraryId);
        return "restored";
      }

      state.pendingDirectoryHandle = handle;
      state.pendingLibraryId = libraryId;
      state.permissionDenied = false;
      dom.folderName.textContent = library.name || handle.name || state.data.lastFolderName || t("selectedFolder");
      dom.folderStatus.textContent = t("confirmAccess");
      dom.selectFolderButton.textContent = t("authorizeFolder");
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
    dom.selectFolderButton.addEventListener("click", () => chooseFolder(false));
    dom.emptySelectButton.addEventListener("click", () => setSettings(true));
    dom.addLibraryButton.addEventListener("click", () => chooseFolder(true));
    dom.settingsAddLibraryButton.addEventListener("click", () => chooseFolder(true));
    dom.librarySelect.addEventListener("change", (event) => switchLibrary(event.target.value));
    dom.libraryManagerList.addEventListener("click", (event) => {
      const item = event.target.closest("[data-library-id]");
      if (item) switchLibrary(item.dataset.libraryId);
    });

    dom.folderInput.addEventListener("change", async (event) => {
      const { folderName, videos } = collectFromFileInput(event.target.files);
      const libraryId = state.pendingLibraryId;
      await applyVideoCollection(folderName, videos, libraryId || folderName, false, libraryId);
      state.pendingLibraryId = "";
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
      if (videos.length) await applyVideoCollection(t("droppedFiles"), videos);
      else showToast(t("dragFolder"));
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
    dom.languageSetting.addEventListener("change", (event) => {
      state.data.settings.language = normalizeLanguage(event.target.value);
      refreshLocalizedUI();
      refreshPlayerLanguage();
      persist();
    });
    dom.primaryColorSetting.addEventListener("input", (event) => {
      state.data.settings.primaryColor = normalizeHexColor(event.target.value, BRAND_COLORS.primary);
      applySettingsToUI();
      persist();
    });
    dom.accentColorSetting.addEventListener("input", (event) => {
      state.data.settings.accentColor = normalizeHexColor(event.target.value, BRAND_COLORS.accent);
      applySettingsToUI();
      persist();
    });
    dom.resetColorsButton.addEventListener("click", () => {
      state.data.settings.primaryColor = BRAND_COLORS.primary;
      state.data.settings.accentColor = BRAND_COLORS.accent;
      applySettingsToUI();
      persist();
      showToast(t("brandColorsRestored"));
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
      else if (window.confirm(t("resetConfirm"))) resetProgress();
    });
    dom.confirmResetButton.addEventListener("click", resetProgress);
    dom.resetPlayerButton.addEventListener("click", () => {
      if (typeof dom.factoryResetDialog.showModal === "function") dom.factoryResetDialog.showModal();
      else if (window.confirm(t("factoryConfirm"))) resetPlayerToDefaults();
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
      if (dom.courseVideo.error) showToast(t("videoPlaybackError"));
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
    persist();
    bindEvents();
    initializePlayer();
    updateProgress();
    const restoreStatus = await restoreDirectoryHandle();
    if (restoreStatus !== "restored") {
      if (restoreStatus === "unsupported") {
        dom.folderStatus.textContent = t("unsupportedPersistence");
      }
      setSettings(true);
    }
  }

  init();
})();
