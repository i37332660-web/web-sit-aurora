
const crypto = require("crypto");
const bcrypt = require("bcryptjs");

const {
  generateSecret,
  generateURI,
  generateSync,
  verifySync
} = require("otplib");

function getTotpEncryptionKey() {
  const value = process.env.TOTP_ENCRYPTION_KEY;

  if (!value) {
    throw new Error("TOTP_ENCRYPTION_KEY не задан.");
  }

  const key = Buffer.from(value, "base64");

  if (key.length !== 32) {
    throw new Error("TOTP_ENCRYPTION_KEY должен содержать 32 байта.");
  }

  return key;
}

function encryptTotpSecret(secret) {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv(
    "aes-256-gcm",
    getTotpEncryptionKey(),
    iv
  );

  const encrypted = Buffer.concat([
    cipher.update(secret, "utf8"),
    cipher.final()
  ]);

  const tag = cipher.getAuthTag();

  return [
    "v1",
    iv.toString("base64url"),
    tag.toString("base64url"),
    encrypted.toString("base64url")
  ].join(".");
}

function decryptTotpSecret(value) {
  const parts = String(value).split(".");

  if (parts.length !== 4 || parts[0] !== "v1") {
    throw new Error("Некорректный формат TOTP-секрета.");
  }

  const [, ivValue, tagValue, encryptedValue] = parts;

  const decipher = crypto.createDecipheriv(
    "aes-256-gcm",
    getTotpEncryptionKey(),
    Buffer.from(ivValue, "base64url")
  );

  decipher.setAuthTag(Buffer.from(tagValue, "base64url"));

  return Buffer.concat([
    decipher.update(Buffer.from(encryptedValue, "base64url")),
    decipher.final()
  ]).toString("utf8");
}

function verifyTotp(secret, token) {
  if (typeof token !== "string" || !/^\d{6}$/.test(token)) {
    return null;
  }

  const result = verifySync({ secret, token });

  return result.valid ? result.timeStep : null;
}

function generateRecoveryCodes(count = 10) {
  return Array.from({ length: count }, () =>
    crypto.randomBytes(5).toString("hex").toUpperCase()
  );
}

const CODE_TTL_MINUTES = 10;
const MAX_CODE_ATTEMPTS = 5;

const USER_SESSION_DAYS = 30;
const USER_COOKIE_NAME = "aurora.user";

function generateSessionToken() {
  return crypto.randomBytes(32).toString("base64url");
}

function getClientIp(req) {
  return req.socket?.remoteAddress || null;
}

function getUserAgent(req) {
  const value = req.get("user-agent") || "";
  return value.slice(0, 500);
}

function setUserCookie(res, token) {
  res.cookie(USER_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: USER_SESSION_DAYS * 24 * 60 * 60 * 1000
  });
}

function clearUserCookie(res) {
  res.clearCookie(USER_COOKIE_NAME, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/"
  });
}
function setCsrfCookie(res, token) {
  res.cookie("aurora.csrf", token, {
    httpOnly: false,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: USER_SESSION_DAYS * 24 * 60 * 60 * 1000
  });
}

function clearCsrfCookie(res) {
  res.clearCookie("aurora.csrf", {
    httpOnly: false,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/"
  });
}

function generateCsrfToken() {
  return crypto.randomBytes(32).toString("hex");
}

async function createUserSession(req, res, db, userId) {
  const token = generateSessionToken();
  const tokenHash = hash(token);

  const expiresAt = new Date(
    Date.now() + USER_SESSION_DAYS * 24 * 60 * 60 * 1000
  );

  await db.query(
    `INSERT INTO sessions
      (user_id, session_token_hash, user_agent, ip_address, expires_at)
     VALUES ($1, $2, $3, $4, $5)`,
    [
      userId,
      tokenHash,
      getUserAgent(req),
      getClientIp(req),
      expiresAt
    ]
  );

  const csrfToken = generateCsrfToken();

  setUserCookie(res, token);
  setCsrfCookie(res, csrfToken);

  return {
    expiresAt,
    csrfToken
  };
}

function safeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string") {
    return false;
  }

  const first = Buffer.from(a);
  const second = Buffer.from(b);

  return first.length === second.length &&
    crypto.timingSafeEqual(first, second);
}

function requireCsrf(req, res, next) {
  const session = req.userSession;
  const token = req.get("x-maj-csrf");

  if (!session || !safeEqual(session.csrfToken, token)) {
    return res.status(403).json({
      code: "CSRF",
      message: "Защита запроса не пройдена. Обнови страницу."
    });
  }

  next();
}

async function getUserSession(req, db) {
  const token = req.cookies?.[USER_COOKIE_NAME];

  if (typeof token !== "string" || token.length !== 43) {
    return null;
  }

  const tokenHash = hash(token);

  const result = await db.query(
    `SELECT
       s.id AS session_id,
       s.user_id,
       u.username,
       u.email,
       u.email_verified_at,
       u.is_banned,
       u.ban_reason,
       u.banned_until,
       s.expires_at
     FROM sessions s
     JOIN users u ON u.id = s.user_id
     WHERE s.session_token_hash = $1
       AND s.revoked_at IS NULL
       AND s.expires_at > NOW()
     LIMIT 1`,
    [tokenHash]
  );

  if (!result.rowCount) {
    return null;
  }

  const user = result.rows[0];

  if (
    user.is_banned &&
    (!user.banned_until || new Date(user.banned_until) > new Date())
  ) {
    return null;
  }

  return user;
}
function normalize(value) {
  return String(value || "").trim().toLowerCase();
}

function hash(value) {
  return crypto.createHash("sha256").update(value).digest("hex");
}

function generateCode() {
  return crypto.randomInt(100000, 1000000).toString();
}

function validUsername(value) {
  return /^[a-zA-Z0-9_]{3,24}$/.test(value);
}

function validEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function validPassword(value) {
  return typeof value === "string" && value.length >= 8 && value.length <= 72;
}

function createAuth({ app, db, mailer, mailFrom }) {
  const registrationLimit = new Map();

  app.post("/api/register", async (req, res) => {
    try {
      const { login, password, repeatPassword, email } = req.body || {};

      if (
        typeof login !== "string" ||
        typeof email !== "string" ||
        !validUsername(login.trim()) ||
        !validEmail(email.trim()) ||
        !validPassword(password) ||
        password !== repeatPassword
      ) {
        return res.status(400).json({
          message: "Проверь логин, почту и пароль."
        });
      }

      if (!mailer) {
        return res.status(503).json({
          message: "Отправка почты временно недоступна."
        });
      }

      const username = login.trim();
      const emailAddress = email.trim();
      const usernameNormalized = normalize(username);
      const emailNormalized = normalize(emailAddress);

      const existing = await db.query(
        `SELECT id FROM users
         WHERE username_normalized = $1
            OR email_normalized = $2
         LIMIT 1`,
        [usernameNormalized, emailNormalized]
      );

      if (existing.rowCount) {
        return res.status(409).json({
          message: "Этот логин или адрес электронной почты уже занят."
        });
      }

      const passwordHash = await bcrypt.hash(password, 12);
      const code = generateCode();

      const client = await db.connect();
      let userId;

      try {
        await client.query("BEGIN");

        const userResult = await client.query(
          `INSERT INTO users
            (username, username_normalized, email, email_normalized, password_hash)
           VALUES ($1, $2, $3, $4, $5)
           RETURNING id`,
          [
            username,
            usernameNormalized,
            emailAddress,
            emailNormalized,
            passwordHash
          ]
        );

        userId = userResult.rows[0].id;

        await client.query(
          `UPDATE email_verifications
           SET consumed_at = NOW()
           WHERE user_id = $1
             AND purpose = 'registration'
             AND consumed_at IS NULL`,
          [userId]
        );

        await client.query(
          `INSERT INTO email_verifications
            (user_id, code_hash, purpose, expires_at, attempts)
           VALUES ($1, $2, 'registration',
                   NOW() + INTERVAL '10 minutes', 0)`,
          [userId, hash(code)]
        );

        await client.query("COMMIT");
      } catch (error) {
        await client.query("ROLLBACK");
        throw error;
      } finally {
        client.release();
      }

      try {
        await mailer.sendMail({
          from: mailFrom,
          to: emailAddress,
          subject: "Aurora RP — подтверждение регистрации",
          text:
            `Привет, ${username}!\n\n` +
            `Твой код подтверждения: ${code}\n\n` +
            `Код действует 10 минут.\n` +
            `Если ты не регистрировался, проигнорируй письмо.`
        });
      } catch (error) {
        console.error("Registration email error:", error.message);

        await db.query(
          `DELETE FROM email_verifications
           WHERE user_id = $1
             AND purpose = 'registration'
             AND consumed_at IS NULL`,
          [userId]
        );

        await db.query(
          `DELETE FROM users
           WHERE id = $1 AND email_verified_at IS NULL`,
          [userId]
        );

        return res.status(503).json({
          message: "Не удалось отправить письмо. Попробуй позже."
        });
      }

      return res.status(201).json({
        pending: {
          challenge: userId,
          purpose: "registration",
          email: emailAddress,
          message: "Мы отправили код подтверждения на твою почту.",
          resendAt: Date.now() + 60000
        }
      });
    } catch (error) {
      console.error("Registration error:", error.message);

      return res.status(500).json({
        message: "Не удалось зарегистрировать аккаунт."
      });
    }
  });

  app.post("/api/verify", async (req, res) => {
    const { challenge, code } = req.body || {};

    if (
      typeof challenge !== "string" ||
      typeof code !== "string" ||
      !/^\d{6}$/.test(code)
    ) {
      return res.status(400).json({
        message: "Введи шестизначный код."
      });
    }

    try {
      const client = await db.connect();

      try {
        await client.query("BEGIN");

        const result = await client.query(
          `SELECT ev.id, ev.code_hash, ev.attempts, ev.expires_at,
                  u.id AS user_id
           FROM email_verifications ev
           JOIN users u ON u.id = ev.user_id
           WHERE ev.user_id = $1
             AND ev.purpose = 'registration'
             AND ev.consumed_at IS NULL
           ORDER BY ev.created_at DESC
           LIMIT 1
           FOR UPDATE OF ev`,
          [challenge]
        );

        if (!result.rowCount) {
          await client.query("ROLLBACK");
          return res.status(400).json({
            message: "Код не найден или уже использован."
          });
        }

        const verification = result.rows[0];

        if (new Date(verification.expires_at) <= new Date()) {
          await client.query("ROLLBACK");
          return res.status(400).json({
            message: "Срок действия кода истёк. Запроси новый."
          });
        }

        if (verification.attempts >= MAX_CODE_ATTEMPTS) {
          await client.query("ROLLBACK");
          return res.status(429).json({
            message: "Слишком много попыток. Запроси новый код."
          });
        }

        if (hash(code) !== verification.code_hash) {
          await client.query(
            `UPDATE email_verifications
             SET attempts = attempts + 1
             WHERE id = $1`,
            [verification.id]
          );

          await client.query("COMMIT");

          return res.status(400).json({
            message: "Неверный код подтверждения."
          });
        }

        await client.query(
          `UPDATE email_verifications
           SET consumed_at = NOW()
           WHERE id = $1`,
          [verification.id]
        );

        await client.query(
          `UPDATE users
           SET email_verified_at = NOW(), updated_at = NOW()
           WHERE id = $1`,
          [verification.user_id]
        );

        await client.query("COMMIT");

        return res.json({
          ok: true,
          message: "Электронная почта успешно подтверждена."
        });
      } catch (error) {
        await client.query("ROLLBACK");
        throw error;
      } finally {
        client.release();
      }
    } catch (error) {
      console.error("Verification error:", error.message);

      return res.status(500).json({
        message: "Не удалось подтвердить почту."
      });
    }
  });
}

module.exports = { createAuth };
