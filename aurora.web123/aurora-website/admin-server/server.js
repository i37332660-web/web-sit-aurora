require("dotenv").config({ path: require("path").join(__dirname, ".env") });

const express = require("express");
const session = require("express-session");
const bcrypt = require("bcryptjs");
const helmet = require("helmet");
const { rateLimit } = require("express-rate-limit");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { generateSecret, generateURI, verifySync } = require("otplib");
const QRCode = require("qrcode");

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


function savePrivateData() {
  const temp = PRIVATE_FILE + ".tmp";
  fs.writeFileSync(temp, JSON.stringify(privateData, null, 2), { mode: 0o600 });
  try { fs.chmodSync(temp, 0o600); } catch {}
  fs.renameSync(temp, PRIVATE_FILE);
  try { fs.chmodSync(PRIVATE_FILE, 0o600); } catch {}
}
function totpKey() {
  const value = process.env.TOTP_ENCRYPTION_KEY;
  if (!value) throw new Error("TOTP_ENCRYPTION_KEY не задан в .env");
  const key = Buffer.from(value, "base64");
  if (key.length !== 32) throw new Error("TOTP_ENCRYPTION_KEY должен содержать 32 байта в Base64");
  return key;
}
function encryptAdminSecret(secret) {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", totpKey(), iv);
  const encrypted = Buffer.concat([cipher.update(secret, "utf8"), cipher.final()]);
  return ["v1", iv.toString("base64url"), cipher.getAuthTag().toString("base64url"), encrypted.toString("base64url")].join(".");
}
function decryptAdminSecret(value) {
  const p = String(value || "").split(".");
  if (p.length !== 4 || p[0] !== "v1") throw new Error("Некорректный секрет администратора");
  const decipher = crypto.createDecipheriv("aes-256-gcm", totpKey(), Buffer.from(p[1], "base64url"));
  decipher.setAuthTag(Buffer.from(p[2], "base64url"));
  return Buffer.concat([decipher.update(Buffer.from(p[3], "base64url")), decipher.final()]).toString("utf8");
}
function safeEqual(a, b) {
  const x = Buffer.from(String(a || ""));
  const y = Buffer.from(String(b || ""));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}
function csrfToken() { return crypto.randomBytes(32).toString("hex"); }
function requireAdminCsrf(req, res, next) {
  if (typeof req.session?.adminCsrf !== "string" || typeof req.get("x-aurora-csrf") !== "string" || !safeEqual(req.session.adminCsrf, req.get("x-aurora-csrf"))) {
    return res.status(403).json({ error: "Сессия устарела. Обновите страницу и войдите снова." });
  }
  next();
}
function regenerateSession(req) {
  return new Promise((resolve, reject) => req.session.regenerate(error => error ? reject(error) : resolve()));
}
function establishAdminSession(req) {
  req.session.admin = true;
  req.session.adminCsrf = csrfToken();
}
function verifyAdminOtp(token) {
  if (typeof token !== "string" || !/^\d{6}$/.test(token) || !privateData.adminTotpCiphertext) return null;
  const secret = decryptAdminSecret(privateData.adminTotpCiphertext);
  const result = verifySync({ secret, token });
  if (!result.valid || !Number.isInteger(result.timeStep)) return null;
  if (Number.isInteger(privateData.adminTotpLastStep) && result.timeStep <= privateData.adminTotpLastStep) return null;
  return result.timeStep;
}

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

privateData = { ...privateData, sessionSecret, passwordHash, username: adminUsername };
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

const adminFactorLimit = rateLimit({
  windowMs: 15 * 60 * 1000, limit: 10,
  standardHeaders: true, legacyHeaders: false,
  message: { error: "Слишком много попыток подтверждения. Попробуйте позже." }
});

const loginLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 8,
  standardHeaders: true,
  legacyHeaders: false,
  // Учитываем только неудачные входы. Успешная авторизация
  // не должна расходовать лимит и блокировать дальнейшую работу.
  skipSuccessfulRequests: true,
  message: { error: "Слишком много неудачных попыток входа. Подождите 15 минут и попробуйте снова." }
});

app.get("/api/public-config", (req, res) => {
  res.set("Cache-Control", "no-store");
  res.json(readConfig());
});

app.post("/api/admin/login", loginLimit, async (req, res) => {
  const { username, password } = req.body || {};
  if (typeof username !== "string" || typeof password !== "string" ||
      !safeEqual(username, adminUsername) || !await bcrypt.compare(password, passwordHash)) {
    return res.status(401).json({ error: "Неверный логин или пароль" });
  }
  try {
    await regenerateSession(req);
    if (privateData.adminTotpCiphertext) {
      req.session.adminFactorPending = true;
      req.session.adminFactorExpires = Date.now() + 5 * 60 * 1000;
      return res.json({ factorRequired: true });
    }
    req.session.adminSetupRequired = true;
    req.session.adminSetupExpires = Date.now() + 10 * 60 * 1000;
    req.session.adminSetupSecret = generateSecret();
    return res.json({ setupRequired: true });
  } catch (error) {
    console.error("Admin session error:", error.message);
    res.status(500).json({ error: "Не удалось создать сессию" });
  }
});

app.post("/api/admin/login-factor", adminFactorLimit, async (req, res) => {
  if (req.session?.adminFactorPending !== true || req.session.adminFactorExpires < Date.now()) {
    return res.status(401).json({ error: "Срок подтверждения истёк. Войдите заново." });
  }
  const token = String(req.body?.code || "").trim();
  try {
    let step = verifyAdminOtp(token);
    if (step !== null) {
      privateData.adminTotpLastStep = step;
      savePrivateData();
    } else {
      const recovery = token.toUpperCase().replace(/[^A-Z0-9]/g, "");
      if (!/^[A-F0-9]{20}$/.test(recovery) || !Array.isArray(privateData.adminRecoveryHashes)) {
        return res.status(401).json({ error: "Неверный код Authenticator или резервный код." });
      }
      const index = privateData.adminRecoveryHashes.findIndex(item => safeEqual(item, crypto.createHash("sha256").update(recovery).digest("hex")));
      if (index < 0) return res.status(401).json({ error: "Неверный код Authenticator или резервный код." });
      privateData.adminRecoveryHashes.splice(index, 1);
      savePrivateData();
    }
    await regenerateSession(req);
    establishAdminSession(req);
    res.json({ ok: true, csrf: req.session.adminCsrf });
  } catch (error) {
    console.error("Admin factor error:", error.message);
    res.status(500).json({ error: "Не удалось проверить второй фактор." });
  }
});

app.get("/api/admin/session", (req, res) => {
  res.set("Cache-Control", "no-store");
  if (req.session?.admin === true) return res.json({ ok: true, csrf: req.session.adminCsrf });
  if (req.session?.adminSetupRequired === true && req.session.adminSetupExpires >= Date.now()) return res.json({ setupRequired: true });
  if (req.session?.adminFactorPending === true && req.session.adminFactorExpires >= Date.now()) return res.json({ factorRequired: true });
  res.status(401).json({ error: "Требуется вход администратора" });
});

app.get("/api/admin/totp/setup", async (req, res) => {
  if (req.session?.adminSetupRequired !== true || req.session.adminSetupExpires < Date.now() || !req.session.adminSetupSecret) {
    return res.status(401).json({ error: "Сначала войдите по логину и паролю." });
  }
  try {
    totpKey();
    const secret = req.session.adminSetupSecret;
    res.set("Cache-Control", "no-store");
    const url = generateURI({ issuer: "Aurora Control", label: adminUsername, secret });
    const qrDataUrl = await QRCode.toDataURL(url, { errorCorrectionLevel: "M", margin: 2, width: 240 });
    res.json({ secret, url, qrDataUrl });
  } catch (error) {
    res.status(503).json({ error: error.message || "Не удалось подготовить Authenticator." });
  }
});

app.post("/api/admin/totp/confirm", adminFactorLimit, (req, res) => {
  if (req.session?.adminSetupRequired !== true || req.session.adminSetupExpires < Date.now() || !req.session.adminSetupSecret) {
    return res.status(401).json({ error: "Срок настройки истёк. Войдите заново." });
  }
  try {
    const token = String(req.body?.code || "").trim();
    if (!/^\d{6}$/.test(token)) return res.status(400).json({ error: "Введите 6-значный код из приложения." });
    const result = verifySync({ secret: req.session.adminSetupSecret, token });
    if (!result.valid) return res.status(400).json({ error: "Неверный код. Проверьте время на телефоне." });
    const recoveryCodes = Array.from({ length: 10 }, () => crypto.randomBytes(5).toString("hex").toUpperCase());
    privateData.adminTotpCiphertext = encryptAdminSecret(req.session.adminSetupSecret);
    privateData.adminTotpLastStep = result.timeStep;
    privateData.adminRecoveryHashes = recoveryCodes.map(code => crypto.createHash("sha256").update(code).digest("hex"));
    savePrivateData();
    delete req.session.adminSetupRequired;
    delete req.session.adminSetupExpires;
    delete req.session.adminSetupSecret;
    establishAdminSession(req);
    res.set("Cache-Control", "no-store");
    res.json({ ok: true, csrf: req.session.adminCsrf, recoveryCodes });
  } catch (error) {
    console.error("Admin TOTP setup error:", error.message);
    res.status(503).json({ error: error.message || "Не удалось сохранить настройки 2FA." });
  }
});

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

app.post("/api/admin/test-email", auth, requireAdminCsrf, mailTestLimit, async (req, res) => {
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

app.post("/api/admin/logout", auth, requireAdminCsrf, (req, res) => {
  req.session.destroy(() => {
    res.clearCookie("aurora.sid");
    res.json({ ok: true });
  });
});
app.get("/api/admin/config", auth, (req, res) => res.json(readConfig()));

app.put("/api/admin/config", auth, requireAdminCsrf, (req, res) => {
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