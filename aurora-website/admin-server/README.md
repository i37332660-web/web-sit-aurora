# Aurora RP — сайт и закрытая админ-панель

## Запуск
Требуется Node.js 18+.

1. Перейдите в `aurora-website/admin-server`.
2. Выполните `npm install`.
3. Скопируйте `.env.example` в `.env`.
4. Сгенерируйте bcrypt-хеш пароля:
   ```bash
   node -e "const b=require('bcryptjs');const p=process.argv[1];console.log(b.hashSync(p,12))" "ВАШ_СЛОЖНЫЙ_ПАРОЛЬ"
   ```
5. Впишите хеш в `ADMIN_PASSWORD_HASH`, задайте свой `ADMIN_USERNAME` и длинный случайный `SESSION_SECRET`. Не публикуйте .env.
6. Запустите `npm start`.

Сайт откроется на порту 3000, панель — по адресу `/aurora-control`.

## Безопасность
- Панель не имеет ссылки в публичной навигации и помечена noindex.
- Вход проверяет bcrypt-хеш на сервере; пароль не хранится в браузере или репозитории.
- Сессия в HttpOnly/SameSite=Strict cookie, попытки входа ограничены.
- Используйте HTTPS и постоянное хранилище сессий (например Redis) в production; встроенное хранилище Express MemoryStore подходит только для тестового запуска.
- Не размещайте `.env` в публичной папке и не используйте статический хостинг для API.
- Если хостинг — только GitHub Pages, админ API работать не будет: нужен Node-хостинг/VPS.

Настройки сайта сохраняются в `data/site-config.json`.