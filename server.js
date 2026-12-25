require("dotenv").config({ path: require("path").join(__dirname, ".env") });

const express = require("express");
const session = require("express-session");
const bcrypt = require("bcryptjs");
const helmet = require("helmet");
const { rateLimit } = require("express-rate-limit");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const nodemailer = require("nodemailer");

const { Pool } = require("pg");
const { createAuth } = require("./auth");

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL не задана в .env");
}

const db = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: true },
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000
});

db.on("error", (error) => {
  console.error("Ошибка соединения с Neon:", error.message);
});

const mailer = process.env.SMTP_USER && process.env.SMTP_PASS
  ? nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: Number(process.env.SMTP_PORT || 465),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS.replace(/\s/g, "")
      }
    })
  : null;

const app = express();

const PORT = Number(process.env.PORT || 3000);
const ROOT = path.resolve(__dirname, "..");
const PRIVATE_DIR = path.resolve(__dirname, "../../.aurora-private");
const PRIVATE_FILE = path.join(PRIVATE_DIR, "server-credentials.json");
const DATA = path.join(ROOT, "data", "site-config.json");



fs.mkdirSync(PRIVATE_DIR, { recursive: true });
let privateData = {};
try { privateData = JSON.parse(fs.readFileSync(PRIVATE_FILE, "utf8")); } catch {}

const firstPassword = !privateData.passwordHash && !process.env.ADMIN_PASSWORD_HASH
  ? crypto.randomBytes(9).toString("base64url") + "A7!"
  : null;
const sessionSecret = process.env.SESSION_SECRET || privateData.sessionSecret || crypto.randomBytes(48).toString("hex");
const passwordHash = process.env.ADMIN_PASSWORD_HASH || privateData.passwordHash || bcrypt.hashSync(firstPassword, 12);
const adminUsername = process.env.ADMIN_USERNAME || privateData.username || "owner";

privateData = { sessionSecret, passwordHash, username: adminUsername };

if (firstPassword) {
  console.log("====================================");
  console.log("AURORA CONTROL — ПЕРВОНАЧАЛЬНЫЙ ДОСТУП");
  console.log("Логин:", adminUsername);
  console.log("Пароль:", firstPassword);
  console.log("Сохраните эти данные!");
  console.log("====================================");
}

fs.writeFileSync(PRIVATE_FILE, JSON.stringify(privateData, null, 2), { mode: 0o600 });

if (process.env.NODE_ENV === "production" && (!process.env.SESSION_SECRET || !process.env.ADMIN_PASSWORD_HASH)) {
  throw new Error("Для production задайте SESSION_SECRET и ADMIN_PASSWORD_HASH в aurora-website/admin-server/.env");
}

app.disable("x-powered-by");
app.use(helmet({ contentSecurityPolicy: false, crossOriginEmbedderPolicy: false }));
app.use(express.json({ limit: "100kb" }));

app.use(session({
  name: "aurora.sid",
  secret: sessionSecret,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 8 * 60 * 60 * 1000
  }
}));

createAuth({
  app,
  db,
  mailer,
  mailFrom: process.env.MAIL_FROM || process.env.SMTP_USER
});

const defaults = {
  siteName: "Aurora RP",
  tagline: "Твоя история. Твой мир. Aurora RP.",
  discordUrl: "",
  telegramUrl: "",
  tiktokUrl: "",
  launcherUrl: "",
  announcement: "",
  theme: "aurora",
  maintenance: false,
  serverOpenAt: "",
  news: []
};

function readConfig() {
  try { return { ...defaults, ...JSON.parse(fs.readFileSync(DATA, "utf8")) }; }
  catch { return { ...defaults }; }
}

function writeConfig(value) {
  fs.mkdirSync(path.dirname(DATA), { recursive: true });
  const temp = DATA + ".tmp";
  fs.writeFileSync(temp, JSON.stringify(value, null, 2));
  fs.renameSync(temp, DATA);
}

function cleanUrl(value) {
  if (!value) return "";
  try {
    const url = new URL(value);
    return ["https:", "http:"].includes(url.protocol) ? url.toString() : "";
  } catch { return ""; }
}

const auth = (req, res, next) => req.session?.admin === true
  ? next()
  : res.status(401).json({ error: "Требуется вход администратора" });

const loginLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 8,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Слишком много попыток. Попробуйте позже." }
});

app.get("/api/public-config", (req, res) => {
  res.set("Cache-Control", "no-store");
  res.json(readConfig());
});

app.post("/api/admin/login", loginLimit, async (req, res) => {
  const { username, password } = req.body || {};
  if (typeof username !== "string" || typeof password !== "string" ||
      username !== adminUsername || !await bcrypt.compare(password, passwordHash)) {
    return res.status(401).json({ error: "Неверный логин или пароль" });
  }
  req.session.regenerate(error => {
    if (error) return res.status(500).json({ error: "Не удалось создать сессию" });
    req.session.admin = true;
    res.json({ ok: true });
  });
});

app.get("/api/admin/session", auth, (req, res) => res.json({ ok: true }));
app.get("/api/admin/health", auth, (req, res) => {
  res.set("Cache-Control", "no-store");
  res.json({ status: "online", uptime: process.uptime(), checkedAt: new Date().toISOString() });
});

const mailTestLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 3,
  standardHeaders: true,
  legacyHeaders: false
});

app.post("/api/admin/test-email", auth, mailTestLimit, async (req, res) => {
  if (!mailer) {
    return res.status(503).json({
      error: "SMTP не настроен. Проверьте .env"
    });
  }

  try {
    await mailer.sendMail({
      from: process.env.MAIL_FROM || process.env.SMTP_USER,
      to: process.env.SMTP_USER,
      subject: "Aurora RP — проверка почты",
      text: "Поздравляем! Почта Aurora RP успешно подключена."
    });

    res.json({ ok: true, message: "Тестовое письмо отправлено" });
  } catch (error) {
    console.error("SMTP error:", error.message);
    res.status(500).json({
      error: "Не удалось отправить письмо. Проверьте настройки SMTP."
    });
  }
});

app.post("/api/admin/logout", auth, (req, res) => {
  req.session.destroy(() => {
    res.clearCookie("aurora.sid");
    res.json({ ok: true });
  });
});
app.get("/api/admin/config", auth, (req, res) => res.json(readConfig()));

app.put("/api/admin/config", auth, (req, res) => {
  const body = req.body || {};
  const next = {
    ...readConfig(),
    siteName: String(body.siteName || "Aurora RP").slice(0, 80),
    tagline: String(body.tagline || "").slice(0, 180),
    discordUrl: cleanUrl(body.discordUrl),
    telegramUrl: cleanUrl(body.telegramUrl),
    tiktokUrl: cleanUrl(body.tiktokUrl),
    launcherUrl: cleanUrl(body.launcherUrl),
    announcement: String(body.announcement || "").slice(0, 1000),
    theme: ["aurora", "christmas", "halloween"].includes(body.theme) ? body.theme : (readConfig().theme || "aurora"),
    maintenance: body.maintenance === true,
    serverOpenAt: typeof body.serverOpenAt === "string" && body.serverOpenAt && Number.isFinite(Date.parse(body.serverOpenAt)) ? new Date(body.serverOpenAt).toISOString() : "",
    news: Array.isArray(body.news)
      ? body.news.slice(0, 30).map(item => ({
          title: String(item.title || "").slice(0, 120),
          text: String(item.text || "").slice(0, 1000)
        })).filter(item => item.title)
      : []
  };
  writeConfig(next);
  res.json({ ok: true });
});

app.get("/aurora-control", (req, res) => {
  res.set("X-Robots-Tag", "noindex, nofollow, noarchive");
  res.sendFile(path.join(ROOT, "admin", "index.html"));
});

// Не отдаём клиентам серверный код и приватные данные.
app.use((req, res, next) => {
  if (req.path.startsWith("/admin-server") || req.path.startsWith("/data")) {
    return res.sendStatus(404);
  }
  next();
});

app.use(express.static(ROOT, {
  index: "index.html",
  dotfiles: "deny",
  setHeaders(res, file) {
    if (file.endsWith("site-config.json")) res.set("Cache-Control", "no-store");
  }
}));

async function startServer() {
  try {
    const result = await db.query(
      "SELECT current_database() AS database"
    );

    console.log("Neon подключён:", result.rows[0].database);

    app.listen(PORT, "0.0.0.0", () => {
      console.log("AURORA RP WEBSITE");
      console.log("Сайт: http://localhost:" + PORT);
      console.log("Админ: http://localhost:" + PORT + "/aurora-control");
      console.log("Сервер успешно запущен.");
    });
  } catch (error) {
    console.error("Не удалось подключиться к Neon:", error.message);
    await db.end();
    process.exit(1);
  }
}

startServer();