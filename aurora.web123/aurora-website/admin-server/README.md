# Aurora RP — сервер сайта и панели управления

## Локальный запуск

Из корня репозитория:

```powershell
npm install
npm start
```

Сайт откроется на http://localhost:3000, панель — http://localhost:3000/aurora-control.

При первом старте генерируется случайный пароль администратора. Логин и пароль выводятся один раз в консоль. Данные для входа сохраняются в .aurora-private/server-credentials.json вне публичной папки сайта.

## Настройка production

Создайте файл aurora-website/admin-server/.env на сервере и задайте:

- NODE_ENV=production
- PORT=3000
- SESSION_SECRET — длинный случайный секрет
- ADMIN_USERNAME
- ADMIN_PASSWORD_HASH — bcrypt-хеш пароля

Для пользовательских аккаунтов дополнительно задайте:
- DATABASE_URL — строка подключения к Neon (лучше pooled URL для приложения)
- SMTP_USER и SMTP_PASS — учётные данные почтового ящика / пароль приложения
- SMTP_HOST (по умолчанию smtp.gmail.com), SMTP_PORT (по умолчанию 465), SMTP_SECURE=true
- MAIL_FROM — необязательный адрес отправителя
- TOTP_ENCRYPTION_KEY — base64 от случайных 32 байт. Сгенерировать в PowerShell: [Convert]::ToBase64String([Security.Cryptography.RandomNumberGenerator]::GetBytes(32))

Перед production примените миграцию admin-server/migrations/001-auth-profile.sql к нужной ветке Neon. Не используйте TOTP_ENCRYPTION_KEY повторно для других проектов и храните резервную копию ключа отдельно: без него существующие TOTP-секреты расшифровать нельзя.

Не публикуйте файл .env и не добавляйте его в Git. Перед production также замените стандартное хранилище сессий Express на постоянное (например Redis), включите HTTPS и настройте доверенный reverse proxy.
