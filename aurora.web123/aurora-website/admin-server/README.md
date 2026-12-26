# Aurora RP — сервер сайта, авторизации и форума

## Локальный запуск на Windows

1. Открой PowerShell в папке `aurora.web123\aurora-website\admin-server`.
2. Установи зависимости именно здесь:

   ```powershell
   npm install
   ```

3. Создай файл `.env` в этой же папке (рядом с `server.js`). Минимально нужны:

   ```dotenv
   NODE_ENV=development
   PORT=3000
   DATABASE_URL=ВСТАВЬ_СВОЮ_NEON_CONNECTION_STRING
   ```

   Для регистрации с подтверждением почты также настрой SMTP:

   ```dotenv
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=465
   SMTP_SECURE=true
   SMTP_USER=ТВОЙ_EMAIL
   SMTP_PASS=ПАРОЛЬ_ПРИЛОЖЕНИЯ
   MAIL_FROM=ТВОЙ_EMAIL
   ```

   Не отправляй файл `.env`, строку подключения, SMTP-пароль или ключи в чат и не загружай их в GitHub.

4. Запусти сервер:

   ```powershell
   node server.js
   ```

5. Открой сайт по адресу `http://localhost:3000`, форум — `http://localhost:3000/forum/`.

На localhost фронтенд автоматически обращается к локальному API того же сервера. На обычном домене сайта адрес API остаётся `https://api.majdm.ru`. Это устраняет необходимость CORS между localhost и удалённым API при локальной проверке.

Сервер подключается к указанной в `DATABASE_URL` базе Neon. Используй тестовую ветку/базу, если не хочешь, чтобы локальные тесты создавали реальные записи в рабочей базе. Таблицы форума создаются автоматически при первом запросе к API форума.

При первом старте в режиме development, если не заданы `ADMIN_USERNAME` и `ADMIN_PASSWORD_HASH`, сервер создаёт случайный пароль администратора и выводит его в консоль. Не используй эти локальные учётные данные в production.

## Production

Production API продолжает работать по `https://api.majdm.ru`. Не меняй production `.env`, домены cookies, CORS или серверную конфигурацию ради локального теста. Для production нужны HTTPS, постоянное хранилище сессий, `SESSION_SECRET`, `ADMIN_USERNAME`, `ADMIN_PASSWORD_HASH`, `DATABASE_URL`, SMTP и `TOTP_ENCRYPTION_KEY` (Base64 от 32 случайных байт).
