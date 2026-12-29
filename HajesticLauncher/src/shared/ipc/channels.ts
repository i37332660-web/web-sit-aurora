export const APP_CHANNELS = {
  getVersion: "app:get-version",
  getReleaseChannel: "app:get-release-channel",
  quit: "app:quit",
  minimize: "app:minimize",
  maximize: "app:maximize",
  isMaximized: "app:is-maximized"
};

export const SYSTEM_CHANNELS = {
  openExternal: "system:open-external",
  copyToClipboard: "system:copy-to-clipboard",
  getRegion: "system:get-region",
  setRegion: "system:set-region",
  /** Событие: main → renderer, при каждой смене региона. */
  onRegion: "system:region",
  /**
   * Открыть известную папку в файловом менеджере ОС. Renderer выбирает
   * из фиксированного allowlist'а (`OpenableUserFolder` в shared/api/
   * system.ts) — произвольные пути через мост не ходят, так что
   * скомпрометированная страница не откроет что попало на диске.
   */
  openUserFolder: "system:open-user-folder",
  /** Нативный выбор папки — возвращает абсолютный путь или `null` при отмене. */
  chooseDirectory: "system:choose-directory"
};

export const UPDATER_CHANNELS = {
  getState: "updater:get-state",
  checkNow: "updater:check-now",
  startInstall: "updater:start-install",
  /** Событие: main → renderer, на каждую смену состояния апдейтера. */
  onState: "updater:state"
};

export const AUTH_CHANNELS = {
  /** Триггерится из Аккаунт → «Выйти» — сбрасывает user state, переход main → auth. */
  logout: "auth:logout",
  login: "auth:login",
  confirm2fa: "auth:confirm-2fa",
  cancel2fa: "auth:cancel-2fa",
  register: "auth:register",
  registerCheckAvailability: "auth:register-check-availability",
  registerConfirmEmail: "auth:register-confirm-email",
  registerResendEmailCode: "auth:register-resend-email-code",
  loginResendCode: "auth:login-resend-code",
  requestPasswordReset: "auth:request-password-reset",
  confirmPasswordReset: "auth:confirm-password-reset",
  getCurrentUser: "auth:get-current-user",
  getAuthState: "auth:get-state",
  getCaptchaType: "auth:get-captcha-type",
  changeEmailRequest: "auth:change-email-request",
  changeEmailConfirm: "auth:change-email-confirm",
  requestPasswordChange: "auth:request-password-change",
  confirmPasswordChange: "auth:confirm-password-change",
  totpEnable: "auth:totp-enable",
  totpConfirm: "auth:totp-confirm",
  totpDisable: "auth:totp-disable",
  sessions: "auth:sessions",
  sessionDelete: "auth:session-delete",
  sessionsDeleteOthers: "auth:sessions-delete-others",
  loginHistory: "auth:login-history",
  uploadAvatar: "auth:upload-avatar",
  handoffCreate: "auth:handoff-create",
  /** Событие: main → renderer, при каждой смене снапшота AuthService. */
  onAuthState: "auth:state"
};

export const STORAGE_CHANNELS = {
  getPref: "storage:get-pref",
  setPref: "storage:set-pref",
  hasPref: "storage:has-pref",
  deletePref: "storage:delete-pref"
};

export const PROJECT_CHANNELS = {
  get: "project:get",
  set: "project:set",
  /** Событие: main → renderer, при каждой смене выбранного проекта. */
  onChange: "project:change"
};

export const MASTERLIST_CHANNELS = {
  getSnapshot: "masterlist:get-snapshot",
  refresh: "masterlist:refresh",
  /** Событие: main → renderer, на каждый успешный poll. */
  onSnapshot: "masterlist:snapshot"
};

export const GAME_INSTALL_CHANNELS = {
  /** Прощупать все известные источники (Steam, custom) и вернуть найденное. */
  detect: "gameinstall:detect",
  /** Проверить, что путь от юзера действительно указывает на установку GTA V. */
  validate: "gameinstall:validate",
  /** Сохранить путь как выбранное место установки. */
  setPath: "gameinstall:set-path",
  /** Текущая сохранённая установка (путь + источник) или `null`, если её нет. */
  get: "gameinstall:get",
  /** Сбросить сохранённую установку — когда юзер хочет выбрать заново. */
  clear: "gameinstall:clear",
  /** Событие: main → renderer, при каждой смене сохранённой установки. */
  onChange: "gameinstall:change"
};

export const DOWNLOADS_CHANNELS = {
  /** Начать скачивание всех файлов манифеста. */
  start: "downloads:start",
  /** Отменить текущую загрузку (если идёт). */
  cancel: "downloads:cancel",
  /** Событие: тротлённые эмиты прогресса. */
  onProgress: "downloads:progress",
  /** Событие: ровно один раз на start, когда прогон завершился. */
  onComplete: "downloads:complete"
};

export const GAME_CHANNELS = {
  /** Запустить попытку входа на сервер. */
  play: "game:play",
  /** Прервать запуск, который сейчас в полёте. */
  cancel: "game:cancel",
  /** Синхронный геттер текущего состояния. */
  getState: "game:get-state",
  /** Жив ли сейчас сам процесс игры (GTA5.exe)? */
  isProcessAlive: "game:is-process-alive",
  /** Прибить семейство процессов игры / RGL (после подтверждения юзера). */
  killProcesses: "game:kill-processes",
  /** Событие: бродкаст перехода state machine. */
  onState: "game:state"
};

export const FIVEM_CHANNELS = {
  getStatus: "fivem:get-status",
  setServerAddress: "fivem:set-server-address",
  launch: "fivem:launch"
};

export const GAME_FOLDER_CHANNELS = {
  // Wire-имена строго lowercase — `CHANNEL_PATTERN` шины
  // (`^[a-z][a-z0-9]*:[a-z][a-z0-9-]*$`) запрещает заглавные в неймспейсе,
  // поэтому канал `gamefolder:*`, хотя TS-константа называется camelCase'ом
  // `GAME_FOLDER_CHANNELS`. Та же конвенция, что у `gameinstall:*` /
  // `masterlist:*`.
  /** Текущий снапшот `{ disk, folder }`. */
  get: "gamefolder:get",
  /** Переключить активный игровой диск. Валидирует формат + записываемость. */
  setDisk: "gamefolder:set-disk",
  /** Событие: диск/папка сменились через `setDisk()`. */
  onChange: "gamefolder:change",
  /** Буквы дисков с доступным корнем (дропдаун дисков в настройках). */
  listDisks: "gamefolder:list-disks",
  /** Диски-кандидаты под установку: буква + место + пригодность + системный. */
  listInstallableDisks: "gamefolder:list-installable-disks",
  /** Оценить смену диска: какие файлы переносить + свободное место на цели. */
  migrationPlan: "gamefolder:migration-plan",
  /** Перенести файлы игры на новый диск и переключиться (ориг. migrateGameFiles). */
  migrationStart: "gamefolder:migration-start",
  /** Отменить миграцию в полёте (откатывает частичную копию). */
  migrationCancel: "gamefolder:migration-cancel",
  /** Маркер миграции, прерванной крашем в прошлой сессии. */
  migrationPending: "gamefolder:migration-pending",
  /** Событие: прогресс копирования миграции (тротлится). */
  onMigrationProgress: "gamefolder:migration-progress"
};

export const MODS_CHANNELS = {
  /** Вернуть закэшированный каталог (in-memory; до первого refresh может быть пуст). */
  listCatalog: "mods:list-catalog",
  /** Принудительно обновить каталог с CDN и вернуть новый список. */
  refreshCatalog: "mods:refresh-catalog",
  /** Вернуть закэшированный список категорий (пуст до первого фетча). */
  listCategories: "mods:list-categories",
  /** Принудительно обновить список категорий с CDN. */
  refreshCategories: "mods:refresh-categories",
  /** Прочитать установленные моды из prefs-хранилища. */
  listInstalled: "mods:list-installed",
  /** Установить мод по ID — качает файлы + записывает состояние. */
  install: "mods:install",
  /** Удалить мод по ID — стирает файлы + убирает состояние. */
  uninstall: "mods:uninstall",
  /** Отменить идущую загрузку установки. */
  cancel: "mods:cancel",
  /** Ручной триггер автообновления (также крутится в GameService.preflight). */
  checkAndUpdate: "mods:check-and-update",
  /** Перечитать reaction-состояние юзера по модам (лайки) из Mods API. */
  refreshState: "mods:refresh-state",
  /** Поставить или снять (null) реакцию юзера на один мод. */
  setReaction: "mods:set-reaction",
  /** Событие: прогресс загрузки по конкретному моду. */
  onProgress: "mods:progress",
  /** Событие: список установленных изменился (install/uninstall/update). */
  onInstalledChange: "mods:installed-change",
  /** Событие: кэш каталога/категорий инвалидирован (напр. смена проекта). */
  onCatalogInvalidated: "mods:catalog-invalidated"
};

export const NEWS_CHANNELS = {
  /** Лента новостей: поиск + сортировка + фильтр по тегу + пагинация. */
  list: "news:list",
  /** Полная статья по id. */
  get: "news:get",
  /** Поставить (POST) или снять (DELETE) лайк текущего юзера на посте. */
  setLike: "news:set-like"
};

export const CRASH_CHANNELS = {
  /**
   * Принудительный проход скан + аплоад крашдампов. Нужен renderer-действию
   * «Перезалить незагруженные краши» (будущий UI настроек). Автоматическим
   * триггерам (bootstrap + выход из игры) этот канал не нужен.
   */
  scanNow: "crash:scan-now",
  /**
   * Открыть связанное с крашем место в проводнике ОС. Renderer передаёт
   * enum-цель ('logs' | 'gameFolder' | 'reportFile'); реальный путь
   * резолвит main — произвольные пути от renderer'а не принимаются.
   */
  openCrashLocation: "crash:open-location",
  /**
   * Событие: один раз на каждый обработанный краш (залит или нет). Несёт
   * Sentry event ID (или 'unknown'), крашнувший модуль и offset краша
   * для critical-error экрана.
   */
  onCrashUploaded: "crash:uploaded"
};

export const MAINTENANCE_CHANNELS = {
  /** Снести бэкапы + временные данные (логи, крашдампы, majestic.json). */
  clearCache: "maintenance:clear-cache",
  /** Снести дисковый кэш UI-ассетов (картинки/иконки/звуки) — перекачаются. */
  clearAssetCache: "maintenance:clear-asset-cache",
  /** Take ownership + full control на игровые папки (через UAC). */
  fixPermissions: "maintenance:fix-permissions",
  /** Стереть хэш-кэш, чтобы следующий запуск перепроверил все файлы. */
  forceReverify: "maintenance:force-reverify"
};

export const DEVELOPER_CHANNELS = {
  /** Текущие developer-флаги (на прод-каналах — дефолты). */
  getFlags: "developer:get-flags",
  /** Сохранить один developer-флаг (на проде игнорируется). */
  setFlag: "developer:set-flag"
};

export const PROTOCOL_CHANNELS = {
  consumePendingJoin: "protocol:consume-pending-join",
  onJoin: "protocol:join"
};
