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

Не публикуйте файл .env и не добавляйте его в Git. Перед production также замените стандартное хранилище сессий Express на постоянное (например Redis), включите HTTPS и настройте доверенный reverse proxy.
