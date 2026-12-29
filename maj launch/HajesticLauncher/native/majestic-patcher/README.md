# majestic-patcher

Нативный Node-аддон (N-API), который запускает GTA V и внедряет в неё клиент
Majestic Multiplayer. Загружается лениво через `createRequire` в
`src/main/patcher/native.ts` и вызывается из отдельного процесса-воркера
(`src/main/patcher/patcherWorker.ts`), чтобы падение в нативном коде не уронило
главный процесс лаунчера.

```
binaries/majestic-patcher.node   PE32+ DLL, x86-64, 1.36 МБ
index.js                         require() обёртка
```

**Исходный код (C++) восстановить нельзя** — это скомпилированный машинный код,
а не JavaScript. Ниже задокументирован фактический интерфейс: он получен
загрузкой аддона и вызовом функций, плюс разбором строк и таблиц PE-файла.

## Экспортируемые функции

| Функция | Тип | Назначение |
|---|---|---|
| `patchMultiplayer(launchConfigPath)` | sync | Основная операция: запуск игры + инъекция клиента |
| `patchMultiplayerAsync(launchConfigPath)` | async | То же, но не блокирует поток |
| `patchMultiplayerWithProgress(path, cb)` | async | То же + колбэк смены фазы |
| `getCPUInfo()` | sync | `{ description, cores, isLaptop }` |
| `getMemoryInfo()` | sync | `{ physical }` — МБ |
| `getGPUInfo()` | sync | `{ name, vendor, vendorId, count, memory }` |
| `doesSliEnabled()` | sync | `boolean` — включён ли SLI/CrossFire |
| `getSystemInfoAsync()` | async | `{ gpu, cpu, memory, sli }` — всё сразу |
| `IsFileOnSsd(path)` | sync | `boolean` |
| `isFileOnSsdAsync(path)` | async | то же |
| `getFileVersionInfo(path)` | sync | версия PE-файла; `{}` если недоступна |

Проверено на живом аддоне:

```js
getCPUInfo()    // { description: 'AMD Ryzen 7 7700 8-Core Processor', cores: 16, isLaptop: false }
getGPUInfo()    // { name: 'NVIDIA GeForce RTX 4060 Ti', vendor: 'NVIDIA', vendorId: 4318, count: 2, memory: 7949 }
getMemoryInfo() // { physical: 31621 }
```

## Что делает `patchMultiplayer`

Читает JSON-файл, который лаунчер формирует в
`src/main/game/launchConfig.ts` (`buildLaunchConfig`). Аддон обращается к полям
`gtaPath`, `gtaPlatform`, `launcherPath`, `cefEngineName`, `cefFolder`,
`configFileName`, `serverId`, `serverIp`, `serverName`, `serverPwd`, `graphics`,
`mods` — все они присутствуют в восстановленном `buildLaunchConfig`.

Последовательность (по строкам логов внутри бинарника):

1. Проверка запущенных процессов.
2. Определение платформы — Steam / Epic Games Store / Rockstar Games Launcher.
   Ищет установку, проверяет `steam_api64.dll`, `EOSSDK-Win64-Shipping.dll`,
   `GTAVLauncher.exe`. Пиратские сборки (`7launcher`, `Run_GTAV.exe`,
   `steam_api.ini`, `7lcfg_gtav.ini`) отбрасываются с `ERR_PIRATE_GAME_PLATFORM`.
3. Запуск игры через платформу.
4. Ожидание процесса `GTA5.exe`, приостановка через `NtSuspendProcess`.
5. Смена DLL-директории в удалённом процессе, инъекция клиента и графических
   модов через `CreateRemoteThread`, возобновление `NtResumeProcess`.
6. Ожидание окна игры; привязка `GTAV.exe` к job-объекту, который убивает игру
   при закрытии лаунчера.

Фазы, о которых аддон сообщает наружу: `checking_processes`,
`starting_game`, `injecting_launcher`, `waiting_for_process`, `injecting_dll`,
`waiting_for_window`. Они совпадают с `PatcherPhaseSchema` в
`src/shared/api/game.ts` (`validating_platform` и `validating_mods` добавляет
уже JS-сторона).

## Коды ошибок

Возвращаются в поле `error`; `src/main/game/patcherErrors.ts` переводит их в
состояния UI.

```
ERR_INVALID_SELECTED_GAME_PATH   ERR_INVALID_GAME_PLATFORM
ERR_PIRATE_GAME_PLATFORM         ERR_EXTERNAL_MODS_FOUND
ERR_FAILED_TO_LAUNCH_PLATFORM    ERR_GAME_START
ERR_GAME_START_TIMEOUT           ERR_GAME_CRASHED
ERR_FAILED_TO_ACCESS_GTAV_PROCESS
ERR_FAILED_TO_INJECT             ERR_FAILED_TO_PATCH_LAUNCHER
ERR_CLIENT_LOAD_TIMEOUT          ERR_FAILED_TO_READ_CONFIG
ERR_FAILED_TO_SAVE_CONFIG        ERR_INVALID_FILE_HANDLE_RECEIVED
ERR_UNABLE_CALL_DEVICE_IO
```

Свой лог аддон пишет в `majestic-patcher.log` и дублирует в stdout с префиксом
`MAJESTIC:` и ANSI-цветами — их снимает `PatcherService` (константа
`ANSI_ESCAPE`).

## Ограничения

- Только Windows x64: внутри WinAPI и недокументированные вызовы `ntdll`
  (`NtSuspendProcess` / `NtResumeProcess`).
- Инъекция в чужой процесс требует прав; без них — `ERR_FAILED_TO_INJECT`.
- Без установленной GTA V вызывать `patchMultiplayer` бессмысленно: он
  завершится `ERR_INVALID_SELECTED_GAME_PATH`.
