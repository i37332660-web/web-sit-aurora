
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
  const cookies = parseCookies(req);
  const cookie = cookies["aurora.csrf"];
  const header = req.get("x-maj-csrf");
  if (typeof cookie !== "string" || !/^[a-f0-9]{64}$/.test(cookie) ||
      !safeEqual(cookie, header)) {
    return res.status(403).json({code:"CSRF",message:"Защита запроса не пройдена. Обнови страницу."});
  }
  next();
}

async function getUserSession(req, db) {
  const cookies = parseCookies(req);
  const token = cookies[USER_COOKIE_NAME];
  if (typeof token !== "string" || token.length !== 43) return null;
  const result = await db.query(
    "SELECT s.id AS session_id,s.user_id,s.expires_at,u.username,u.email,u.email_verified_at," +
    "u.is_banned,u.ban_reason,u.banned_until FROM sessions s JOIN users u ON u.id=s.user_id " +
    "WHERE s.session_token_hash=$1 AND s.revoked_at IS NULL AND s.expires_at>NOW() LIMIT 1",
    [hash(token)]
  );
  if (!result.rowCount) return null;
  const user = result.rows[0];
  if (user.is_banned && (!user.banned_until || new Date(user.banned_until) > new Date())) return null;
  user.csrfToken = cookies["aurora.csrf"] || null;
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


function parseCookies(req) {
  const out = {};
  for (const part of String(req.headers.cookie || "").split(";")) {
    const i = part.indexOf("=");
    if (i < 0) continue;
    const key = part.slice(0, i).trim();
    const value = part.slice(i + 1).trim();
    try { out[key] = decodeURIComponent(value); } catch { out[key] = value; }
  }
  return out;
}

async function getPublicUser(db, userId) {
  const r = await db.query(
    "SELECT u.id,u.username,u.email,u.email_verified_at,u.avatar_url,u.signature_data,u.card_style,u.created_at," +
    "EXISTS(SELECT 1 FROM user_totp t WHERE t.user_id=u.id AND t.enabled_at IS NOT NULL) AS two_factor " +
    "FROM users u WHERE u.id=$1", [userId]
  );
  if (!r.rowCount) return null;
  const u = r.rows[0];
  return {
    id:u.id, login:u.username, email:u.email, emailVerified:!!u.email_verified_at,
    twoFactor:!!u.two_factor, staticId:null, cash:null, coins:null, kills:null, deaths:null,
    hoursPlayed:null, characterList:[], promoStatistics:null, premiumTier:"none",
    cardStyle:u.card_style || "rose", avatar:u.avatar_url || null,
    signature:u.signature_data || null, created:u.created_at
  };
}

async function verifySecondFactor(db, userId, token) {
  const r = await db.query("SELECT secret_ciphertext,enabled_at,last_used_step FROM user_totp WHERE user_id=$1", [userId]);
  if (!r.rowCount || !r.rows[0].enabled_at) return !token;
  const row = r.rows[0], value = String(token || "").trim();
  if (/^\d{6}$/.test(value)) {
    const result = verifySync({secret:decryptTotpSecret(row.secret_ciphertext),token:value});
    if (!result.valid || (row.last_used_step !== null && BigInt(result.timeStep) <= BigInt(row.last_used_step))) return false;
    const advanced = await db.query("UPDATE user_totp SET last_used_step=$2,updated_at=NOW() WHERE user_id=$1 AND enabled_at IS NOT NULL AND (last_used_step IS NULL OR last_used_step<$2) RETURNING user_id", [userId,result.timeStep]);
    return advanced.rowCount === 1;
  }
  const recovery = value.toUpperCase().replace(/[^A-Z0-9]/g,"");
  if (!/^[A-F0-9]{20}$/.test(recovery)) return false;
  const used = await db.query(
    "UPDATE user_totp_recovery_codes SET used_at=NOW() WHERE user_id=$1 AND code_hash=$2 AND used_at IS NULL RETURNING id",
    [userId,hash(recovery)]
  );
  return used.rowCount === 1;
}

function sendAuthCode(mailer, mailFrom, to, subject, code, intro) {
  if (!mailer) throw new Error("MAIL_UNAVAILABLE");
  return mailer.sendMail({
    from:mailFrom, to, subject,
    text:intro + "\n\nТвой код: " + code + "\n\nКод действует 10 минут. Если ты не запрашивал это действие, проигнорируй письмо."
  });
}


function createAuth({ app, db, mailer, mailFrom }) {
  const { rateLimit } = require("express-rate-limit");
  const registrationLimit = rateLimit({windowMs:15*60*1000,limit:5,standardHeaders:true,legacyHeaders:false,message:{message:"Слишком много попыток. Попробуй позже."}});
  const availabilityLimit = rateLimit({windowMs:15*60*1000,limit:40,standardHeaders:true,legacyHeaders:false,message:{message:"Слишком много проверок. Попробуй позже."}});
  const loginLimit = rateLimit({windowMs:15*60*1000,limit:10,standardHeaders:true,legacyHeaders:false,message:{message:"Слишком много попыток входа. Попробуй позже."}});
  const codeLimit = rateLimit({windowMs:15*60*1000,limit:8,standardHeaders:true,legacyHeaders:false,message:{message:"Слишком много запросов кода. Попробуй позже."}});
  const challenges = new Map();

  app.use("/api", async (req,res,next) => {
    if (req.path.startsWith("/admin/") || req.path === "/public-config") return next();
    try { req.userSession = await getUserSession(req,db); next(); }
    catch (error) { next(error); }
  });

  function needUser(req,res) {
    if (!req.userSession) {
      res.status(401).json({code:"AUTH",message:"Войди в аккаунт и повтори действие."});
      return null;
    }
    return req.userSession;
  }

  app.get("/api/session", async (req,res) => {
    try {
      let csrf = req.userSession && req.userSession.csrfToken;
      if (!csrf) {
        csrf = parseCookies(req)["aurora.csrf"];
        if (typeof csrf !== "string" || !/^[a-f0-9]{64}$/.test(csrf)) csrf = generateCsrfToken();
        setCsrfCookie(res,csrf);
      }
      const user = req.userSession ? await getPublicUser(db,req.userSession.user_id) : null;
      res.set("Cache-Control","no-store");
      res.json({csrf,user});
    } catch (error) {
      console.error("Session error:",error.message);
      res.status(500).json({message:"Не удалось получить сессию."});
    }
  });

  app.post("/api/register/check-availability",availabilityLimit,requireCsrf,async (req,res) => {
    try {
      const body=req.body||{},login=typeof body.login==="string"?body.login.trim():"",email=typeof body.email==="string"?body.email.trim():"";
      let loginAvailable=true,emailAvailable=true;
      if(login){if(!validUsername(login))loginAvailable=false;else{const found=await db.query("SELECT 1 FROM users WHERE username_normalized=$1 LIMIT 1",[normalize(login)]);loginAvailable=!found.rowCount;}}
      if(email){if(!validEmail(email))emailAvailable=false;else{const found=await db.query("SELECT 1 FROM users WHERE email_normalized=$1 LIMIT 1",[normalize(email)]);emailAvailable=!found.rowCount;}}
      res.set("Cache-Control","no-store");res.json({loginAvailable,emailAvailable});
    }catch(error){console.error("Registration availability error:",error.message);res.status(500).json({message:"Не удалось проверить доступность логина и почты."});}
  });

  app.post("/api/register",registrationLimit,requireCsrf,async (req,res) => {
    try {
      const body=req.body||{}, login=typeof body.login==="string"?body.login.trim():"";
      const email=typeof body.email==="string"?body.email.trim():"";
      const password=body.password;
      if (!validUsername(login)||!validEmail(email)||!validPassword(password)||password!==body.repeatPassword)
        return res.status(400).json({message:"Проверь логин, почту и пароль. Логин: 3–24 символа, пароль: от 8 символов."});
      if (!mailer) return res.status(503).json({message:"Отправка почты временно недоступна."});
      const client=await db.connect(); let userId, code=generateCode();
      try {
        await client.query("BEGIN");
        const inserted=await client.query(
          "INSERT INTO users(username,username_normalized,email,email_normalized,password_hash) VALUES($1,$2,$3,$4,$5) RETURNING id",
          [login,normalize(login),email,normalize(email),await bcrypt.hash(password,12)]
        );
        userId=inserted.rows[0].id;
        await client.query(
          "INSERT INTO email_verifications(user_id,code_hash,purpose,expires_at,attempts) VALUES($1,$2,'registration',NOW()+INTERVAL '10 minutes',0)",
          [userId,hash(code)]
        );
        await client.query("COMMIT");
      } catch(error) {
        await client.query("ROLLBACK");
        if(error.code==="23505") return res.status(409).json({message:"Этот логин или адрес электронной почты уже занят."});
        throw error;
      } finally { client.release(); }
      try {
        await sendAuthCode(mailer,mailFrom,email,"Aurora RP — подтверждение регистрации",code,"Привет, "+login+"! Подтверди адрес электронной почты.");
      } catch(error) {
        console.error("Registration email error:",error.message);
        await db.query("DELETE FROM users WHERE id=$1 AND email_verified_at IS NULL",[userId]);
        return res.status(503).json({message:"Не удалось отправить письмо. Попробуй позже."});
      }
      res.status(201).json({pending:{challenge:userId,purpose:"registration",email,message:"Мы отправили код подтверждения на твою почту.",resendAt:Date.now()+60000}});
    } catch(error) {
      console.error("Registration error:",error.message);
      res.status(500).json({message:"Не удалось зарегистрировать аккаунт."});
    }
  });

  app.post("/api/login",loginLimit,requireCsrf,async (req,res) => {
    try {
      const body=req.body||{};
      if(typeof body.login!=="string"||typeof body.password!=="string"||body.login.length>254||body.password.length>72)
        return res.status(400).json({message:"Введи логин и пароль."});
      const identity=normalize(body.login);
      const found=await db.query(
        "SELECT id,username,email,password_hash,email_verified_at,is_banned,ban_reason,banned_until FROM users WHERE username_normalized=$1 OR email_normalized=$1 LIMIT 1",
        [identity]
      );
      if(!found.rowCount||!await bcrypt.compare(body.password,found.rows[0].password_hash))
        return res.status(401).json({message:"Неверный логин или пароль."});
      const u=found.rows[0];
      if(u.is_banned&&(!u.banned_until||new Date(u.banned_until)>new Date()))
        return res.status(403).json({message:u.ban_reason||"Доступ к аккаунту ограничен."});
      if(!u.email_verified_at) {
        const pending=await db.query(
          "SELECT id FROM email_verifications WHERE user_id=$1 AND purpose='registration' AND consumed_at IS NULL ORDER BY created_at DESC LIMIT 1",[u.id]
        );
        if(!pending.rowCount) {
          if(!mailer) return res.status(503).json({message:"Почта не подтверждена, отправка писем временно недоступна."});
          const code=generateCode();
          await db.query("INSERT INTO email_verifications(user_id,code_hash,purpose,expires_at,attempts) VALUES($1,$2,'registration',NOW()+INTERVAL '10 minutes',0)",[u.id,hash(code)]);
          await sendAuthCode(mailer,mailFrom,u.email,"Aurora RP — подтверждение регистрации",code,"Подтверди адрес электронной почты.");
        }
        return res.json({pending:{challenge:u.id,purpose:"registration",email:u.email,message:"Подтверди адрес электронной почты.",resendAt:Date.now()+60000}});
      }
      const totp=await db.query("SELECT 1 FROM user_totp WHERE user_id=$1 AND enabled_at IS NOT NULL",[u.id]);
      if(totp.rowCount) {
        const challenge=crypto.randomBytes(32).toString("base64url");
        challenges.set(challenge,{userId:u.id,expiresAt:Date.now()+5*60*1000});
        return res.json({twoFactor:{challenge,expiresAt:Date.now()+5*60*1000}});
      }
      await createUserSession(req,res,db,u.id);
      res.json({user:await getPublicUser(db,u.id)});
    } catch(error) {
      console.error("Login error:",error.message);
      res.status(500).json({message:"Не удалось выполнить вход."});
    }
  });

  app.post("/api/login-factor",loginLimit,requireCsrf,async (req,res) => {
    try {
      const body=req.body||{}, item=challenges.get(body.challenge);
      if(!item||item.expiresAt<=Date.now()) {
        challenges.delete(body.challenge);
        return res.status(400).json({message:"Время подтверждения истекло. Вернись ко входу."});
      }
      if(!await verifySecondFactor(db,item.userId,body.code))
        return res.status(401).json({message:"Неверный код или резервный код уже использован."});
      challenges.delete(body.challenge);
      await createUserSession(req,res,db,item.userId);
      res.json({user:await getPublicUser(db,item.userId)});
    } catch(error) {
      console.error("Factor login error:",error.message);
      res.status(500).json({message:"Не удалось подтвердить вход."});
    }
  });

  app.post("/api/verify",codeLimit,requireCsrf,async (req,res) => {
    try {
      const body=req.body||{}, challenge=body.challenge, code=body.code;
      if(typeof challenge!=="string"||typeof code!=="string"||!/^\d{6}$/.test(code))
        return res.status(400).json({message:"Введи шестизначный код."});

      const registration=await db.query(
        "SELECT id,code_hash,attempts,expires_at,user_id FROM email_verifications WHERE user_id=$1 AND purpose='registration' AND consumed_at IS NULL ORDER BY created_at DESC LIMIT 1",
        [challenge]
      );
      if(registration.rowCount) {
        const v=registration.rows[0];
        if(new Date(v.expires_at)<=new Date()) return res.status(400).json({message:"Срок действия кода истёк. Запроси новый."});
        if(v.attempts>=MAX_CODE_ATTEMPTS) return res.status(429).json({message:"Слишком много попыток. Запроси новый код."});
        if(!safeEqual(hash(code),v.code_hash)) {
          await db.query("UPDATE email_verifications SET attempts=attempts+1 WHERE id=$1",[v.id]);
          return res.status(400).json({message:"Неверный код подтверждения."});
        }
        const consumed = await db.query("UPDATE email_verifications SET consumed_at=NOW() WHERE id=$1 AND consumed_at IS NULL RETURNING id",[v.id]);
        if(!consumed.rowCount) return res.status(400).json({message:"Код уже использован. Запроси новый."});
        await db.query("UPDATE users SET email_verified_at=NOW(),updated_at=NOW() WHERE id=$1",[v.user_id]);
        await createUserSession(req,res,db,v.user_id);
        return res.json({ok:true,message:"Электронная почта успешно подтверждена."});
      }

      const reset=await db.query("SELECT id,user_id,token_hash,expires_at,attempts FROM password_resets WHERE id=$1 AND used_at IS NULL LIMIT 1",[challenge]);
      if(reset.rowCount) {
        const v=reset.rows[0];
        if(new Date(v.expires_at)<=new Date()) return res.status(400).json({message:"Срок действия кода истёк. Запроси новый."});
        if(v.attempts>=MAX_CODE_ATTEMPTS) return res.status(429).json({message:"Слишком много попыток. Запроси новый код."});
        if(!safeEqual(hash(v.user_id + ":" + code),v.token_hash)) {
          await db.query("UPDATE password_resets SET attempts=attempts+1 WHERE id=$1",[v.id]);
          return res.status(400).json({message:"Неверный код подтверждения."});
        }
        if(!validPassword(body.password)||body.password!==body.repeatPassword)
          return res.status(400).json({message:"Пароль должен содержать от 8 до 72 символов, а оба поля должны совпадать."});
        if(!await verifySecondFactor(db,v.user_id,body.otp))
          return res.status(401).json({message:"Для этого аккаунта требуется действующий код Authenticator или резервный код."});
        const client=await db.connect();
        try {
          await client.query("BEGIN");
          const consumed=await client.query("UPDATE password_resets SET used_at=NOW() WHERE id=$1 AND used_at IS NULL RETURNING id",[v.id]);
          if(!consumed.rowCount) { await client.query("ROLLBACK"); return res.status(400).json({message:"Код уже использован. Запроси новый."}); }
          await client.query("UPDATE users SET password_hash=$2,updated_at=NOW() WHERE id=$1",[v.user_id,await bcrypt.hash(body.password,12)]);
          await client.query("UPDATE password_resets SET used_at=NOW() WHERE user_id=$1 AND used_at IS NULL",[v.user_id]);
          await client.query("UPDATE sessions SET revoked_at=NOW() WHERE user_id=$1 AND revoked_at IS NULL",[v.user_id]);
          await client.query("COMMIT");
        } catch(error) { await client.query("ROLLBACK"); throw error; }
        finally { client.release(); }
        clearUserCookie(res); clearCsrfCookie(res);
        return res.json({ok:true,message:"Пароль успешно изменён."});
      }

      if(!req.userSession) return res.status(400).json({message:"Код не найден или уже использован."});
      const session=req.userSession;
      const emailChange=await db.query(
        "SELECT id,code_hash,attempts,expires_at,pending_email FROM email_verifications WHERE id=$1 AND user_id=$2 AND purpose='email_change' AND consumed_at IS NULL LIMIT 1",
        [challenge,session.user_id]
      );
      if(emailChange.rowCount) {
        const v=emailChange.rows[0];
        if(new Date(v.expires_at)<=new Date()) return res.status(400).json({message:"Срок действия кода истёк. Запроси новый."});
        if(v.attempts>=MAX_CODE_ATTEMPTS) return res.status(429).json({message:"Слишком много попыток. Запроси новый код."});
        if(!safeEqual(hash(code),v.code_hash)) {
          await db.query("UPDATE email_verifications SET attempts=attempts+1 WHERE id=$1",[v.id]);
          return res.status(400).json({message:"Неверный код подтверждения."});
        }
        const client=await db.connect();
        try {
          await client.query("BEGIN");
          const consumed=await client.query("UPDATE email_verifications SET consumed_at=NOW() WHERE id=$1 AND consumed_at IS NULL RETURNING id",[v.id]);
          if(!consumed.rowCount) { await client.query("ROLLBACK"); return res.status(400).json({message:"Код уже использован. Запроси новый."}); }
          await client.query("UPDATE users SET email=$2,email_normalized=$3,updated_at=NOW() WHERE id=$1",[session.user_id,v.pending_email,normalize(v.pending_email)]);
          await client.query("UPDATE sessions SET revoked_at=NOW() WHERE user_id=$1 AND revoked_at IS NULL",[session.user_id]);
          await client.query("COMMIT");
        } catch(error) { await client.query("ROLLBACK"); throw error; }
        finally { client.release(); }
        clearUserCookie(res); clearCsrfCookie(res);
        return res.json({ok:true,message:"Адрес электронной почты изменён."});
      }

      if(!validPassword(body.password)||body.password!==body.repeatPassword)
        return res.status(400).json({message:"Пароль должен содержать от 8 до 72 символов, а оба поля должны совпадать."});
      const change=await db.query("SELECT id,token_hash,expires_at,attempts FROM password_resets WHERE id=$1 AND user_id=$2 AND used_at IS NULL LIMIT 1",[challenge,session.user_id]);
      if(!change.rowCount) return res.status(400).json({message:"Код не найден или уже использован."});
      const v=change.rows[0];
      if(new Date(v.expires_at)<=new Date()) return res.status(400).json({message:"Срок действия кода истёк. Запроси новый."});
      if(v.attempts>=MAX_CODE_ATTEMPTS) return res.status(429).json({message:"Слишком много попыток. Запроси новый код."});
      if(!safeEqual(hash(session.user_id + ":" + code),v.token_hash)) {
        await db.query("UPDATE password_resets SET attempts=attempts+1 WHERE id=$1",[v.id]);
        return res.status(400).json({message:"Неверный код подтверждения."});
      }
      if(!await verifySecondFactor(db,session.user_id,body.otp))
        return res.status(401).json({message:"Неверный код Authenticator или резервный код."});
      const client=await db.connect();
      try {
        await client.query("BEGIN");
        const consumed=await client.query("UPDATE password_resets SET used_at=NOW() WHERE id=$1 AND used_at IS NULL RETURNING id",[v.id]);
        if(!consumed.rowCount) { await client.query("ROLLBACK"); return res.status(400).json({message:"Код уже использован. Запроси новый."}); }
        await client.query("UPDATE users SET password_hash=$2,updated_at=NOW() WHERE id=$1",[session.user_id,await bcrypt.hash(body.password,12)]);
        await client.query("UPDATE password_resets SET used_at=NOW() WHERE user_id=$1 AND used_at IS NULL",[session.user_id]);
        await client.query("UPDATE sessions SET revoked_at=NOW() WHERE user_id=$1 AND revoked_at IS NULL",[session.user_id]);
        await client.query("COMMIT");
      } catch(error) { await client.query("ROLLBACK"); throw error; }
      finally { client.release(); }
      clearUserCookie(res); clearCsrfCookie(res);
      res.json({ok:true,message:"Пароль изменён."});
    } catch(error) {
      console.error("Verification error:",error.message);
      if(error.code==="23505") return res.status(409).json({message:"Этот адрес электронной почты уже используется."});
      res.status(500).json({message:"Не удалось подтвердить код."});
    }
  });

  app.post("/api/resend",codeLimit,requireCsrf,async (req,res) => {
    try {
      const challenge=req.body&&req.body.challenge;
      if(typeof challenge!=="string") return res.status(400).json({message:"Запрос кода некорректен."});
      if(!mailer) return res.status(503).json({message:"Отправка почты временно недоступна."});
      const registration=await db.query("SELECT id,username,email FROM users WHERE id=$1 AND email_verified_at IS NULL",[challenge]);
      if(registration.rowCount) {
        const u=registration.rows[0],code=generateCode();
        await db.query("UPDATE email_verifications SET consumed_at=NOW() WHERE user_id=$1 AND purpose='registration' AND consumed_at IS NULL",[u.id]);
        await db.query("INSERT INTO email_verifications(user_id,code_hash,purpose,expires_at,attempts) VALUES($1,$2,'registration',NOW()+INTERVAL '10 minutes',0)",[u.id,hash(code)]);
        await sendAuthCode(mailer,mailFrom,u.email,"Aurora RP — подтверждение регистрации",code,"Подтверди адрес электронной почты.");
        return res.json({challenge:u.id,purpose:"registration",email:u.email,message:"Новый код отправлен.",resendAt:Date.now()+60000});
      }
      const reset=await db.query("SELECT pr.id,pr.user_id,u.email FROM password_resets pr JOIN users u ON u.id=pr.user_id WHERE pr.id=$1 AND pr.used_at IS NULL",[challenge]);
      if(reset.rowCount) {
        const v=reset.rows[0],code=generateCode();
        await db.query("UPDATE password_resets SET used_at=NOW() WHERE user_id=$1 AND used_at IS NULL",[v.user_id]);
        const next=await db.query("INSERT INTO password_resets(user_id,token_hash,expires_at,attempts) VALUES($1,$2,NOW()+INTERVAL '10 minutes',0) RETURNING id",[v.user_id,hash(v.user_id + ":" + code)]);
        await sendAuthCode(mailer,mailFrom,v.email,"Aurora RP — новый код восстановления",code,"Ты запросил новый код восстановления пароля.");
        return res.json({challenge:next.rows[0].id,purpose:"reset",email:v.email,message:"Новый код отправлен.",resendAt:Date.now()+60000});
      }
      if(req.userSession) {
        const change=await db.query("SELECT pending_email FROM email_verifications WHERE id=$1 AND user_id=$2 AND purpose='email_change' AND consumed_at IS NULL",[challenge,req.userSession.user_id]);
        if(change.rowCount) {
          const code=generateCode();
          await db.query("UPDATE email_verifications SET consumed_at=NOW() WHERE id=$1",[challenge]);
          const next=await db.query("INSERT INTO email_verifications(user_id,code_hash,purpose,pending_email,expires_at,attempts) VALUES($1,$2,'email_change',$3,NOW()+INTERVAL '10 minutes',0) RETURNING id",[req.userSession.user_id,hash(code),change.rows[0].pending_email]);
          await sendAuthCode(mailer,mailFrom,change.rows[0].pending_email,"Aurora RP — подтверждение новой почты",code,"Подтверди новый адрес электронной почты.");
          return res.json({challenge:next.rows[0].id,purpose:"email_change",email:change.rows[0].pending_email,message:"Новый код отправлен.",resendAt:Date.now()+60000});
        }
        const pw=await db.query("SELECT id FROM password_resets WHERE id=$1 AND user_id=$2 AND used_at IS NULL",[challenge,req.userSession.user_id]);
        if(pw.rowCount) {
          const user=await db.query("SELECT email FROM users WHERE id=$1",[req.userSession.user_id]),code=generateCode();
          await db.query("UPDATE password_resets SET used_at=NOW() WHERE user_id=$1 AND used_at IS NULL",[req.userSession.user_id]);
          const next=await db.query("INSERT INTO password_resets(user_id,token_hash,expires_at,attempts) VALUES($1,$2,NOW()+INTERVAL '10 minutes',0) RETURNING id",[req.userSession.user_id,hash(req.userSession.user_id + ":" + code)]);
          await sendAuthCode(mailer,mailFrom,user.rows[0].email,"Aurora RP — подтверждение смены пароля",code,"Подтверди смену пароля.");
          return res.json({challenge:next.rows[0].id,purpose:"password",email:user.rows[0].email,message:"Новый код отправлен.",resendAt:Date.now()+60000});
        }
      }
      res.json({challenge,purpose:"reset",email:"",message:"Если запрос действителен, новый код отправлен.",resendAt:Date.now()+60000});
    } catch(error) {
      console.error("Resend error:",error.message);
      res.status(500).json({message:"Не удалось отправить новый код."});
    }
  });

  app.post("/api/reset",codeLimit,requireCsrf,async (req,res) => {
    try {
      const email=typeof req.body?.email==="string"?req.body.email.trim():"";
      if(!validEmail(email)) return res.status(400).json({message:"Введи корректный адрес электронной почты."});
      const found=await db.query("SELECT id,email FROM users WHERE email_normalized=$1 AND email_verified_at IS NOT NULL LIMIT 1",[normalize(email)]);
      if(!found.rowCount) return res.json({challenge:crypto.randomUUID(),purpose:"reset",email,message:"Если аккаунт с таким адресом существует, код отправлен.",resendAt:Date.now()+60000});
      if(!mailer) return res.status(503).json({message:"Отправка почты временно недоступна."});
      const u=found.rows[0],code=generateCode();
      await db.query("UPDATE password_resets SET used_at=NOW() WHERE user_id=$1 AND used_at IS NULL",[u.id]);
      const row=await db.query("INSERT INTO password_resets(user_id,token_hash,expires_at,attempts) VALUES($1,$2,NOW()+INTERVAL '10 minutes',0) RETURNING id",[u.id,hash(u.id + ":" + code)]);
      try { await sendAuthCode(mailer,mailFrom,u.email,"Aurora RP — восстановление пароля",code,"Ты запросил восстановление пароля."); }
      catch(error) { await db.query("UPDATE password_resets SET used_at=NOW() WHERE id=$1",[row.rows[0].id]); throw error; }
      res.json({challenge:row.rows[0].id,purpose:"reset",email:u.email,message:"Если аккаунт с таким адресом существует, код отправлен.",resendAt:Date.now()+60000});
    } catch(error) {
      console.error("Reset request error:",error.message);
      res.status(503).json({message:"Не удалось отправить письмо. Попробуй позже."});
    }
  });

  app.post("/api/email",codeLimit,requireCsrf,async (req,res) => {
    try {
      const s=needUser(req,res); if(!s)return;
      const body=req.body||{}, email=typeof body.email==="string"?body.email.trim():"";
      if(!validEmail(email)) return res.status(400).json({message:"Введи корректный адрес электронной почты."});
      const user=await db.query("SELECT password_hash,email FROM users WHERE id=$1",[s.user_id]);
      if(!user.rowCount||!await bcrypt.compare(String(body.password||""),user.rows[0].password_hash)) return res.status(401).json({message:"Неверный текущий пароль."});
      if(!await verifySecondFactor(db,s.user_id,body.otp)) return res.status(401).json({message:"Неверный код Authenticator или резервный код."});
      if(normalize(email)===normalize(user.rows[0].email)) return res.status(400).json({message:"Это уже текущий адрес электронной почты."});
      const taken=await db.query("SELECT 1 FROM users WHERE email_normalized=$1 AND id<>$2",[normalize(email),s.user_id]);
      if(taken.rowCount) return res.status(409).json({message:"Этот адрес электронной почты уже используется."});
      if(!mailer) return res.status(503).json({message:"Отправка почты временно недоступна."});
      const code=generateCode();
      const row=await db.query("INSERT INTO email_verifications(user_id,code_hash,purpose,pending_email,expires_at,attempts) VALUES($1,$2,'email_change',$3,NOW()+INTERVAL '10 minutes',0) RETURNING id",[s.user_id,hash(code),email]);
      await sendAuthCode(mailer,mailFrom,email,"Aurora RP — подтверждение новой почты",code,"Подтверди новый адрес электронной почты.");
      res.json({challenge:row.rows[0].id,purpose:"email_change",email,message:"Мы отправили код на новый адрес.",resendAt:Date.now()+60000});
    } catch(error) {
      console.error("Email change error:",error.message);
      res.status(500).json({message:"Не удалось изменить адрес электронной почты."});
    }
  });

  app.post("/api/password",codeLimit,requireCsrf,async (req,res) => {
    try {
      const s=needUser(req,res); if(!s)return;
      const b=req.body||{};
      if(!validPassword(b.password)||b.password!==b.repeatPassword) return res.status(400).json({message:"Пароль должен содержать от 8 до 72 символов, а оба поля должны совпадать."});
      const u=await db.query("SELECT password_hash,email FROM users WHERE id=$1",[s.user_id]);
      if(!u.rowCount||!await bcrypt.compare(String(b.current||""),u.rows[0].password_hash)) return res.status(401).json({message:"Неверный текущий пароль."});
      if(!await verifySecondFactor(db,s.user_id,b.otp)) return res.status(401).json({message:"Неверный код Authenticator или резервный код."});
      if(!mailer) return res.status(503).json({message:"Отправка почты временно недоступна."});
      const code=generateCode();
      const row=await db.query("INSERT INTO password_resets(user_id,token_hash,expires_at,attempts) VALUES($1,$2,NOW()+INTERVAL '10 minutes',0) RETURNING id",[s.user_id,hash(s.user_id + ":" + code)]);
      await sendAuthCode(mailer,mailFrom,u.rows[0].email,"Aurora RP — подтверждение смены пароля",code,"Подтверди смену пароля.");
      res.json({challenge:row.rows[0].id,purpose:"password",email:u.rows[0].email,message:"Мы отправили код подтверждения на твою почту.",resendAt:Date.now()+60000});
    } catch(error) {
      console.error("Password change error:",error.message);
      res.status(500).json({message:"Не удалось изменить пароль."});
    }
  });

  app.post("/api/revoke",requireCsrf,async (req,res) => {
    try {
      const s=needUser(req,res); if(!s)return;
      const u=await db.query("SELECT password_hash FROM users WHERE id=$1",[s.user_id]);
      if(!u.rowCount||!await bcrypt.compare(String(req.body?.password||""),u.rows[0].password_hash)) return res.status(401).json({message:"Неверный текущий пароль."});
      if(!await verifySecondFactor(db,s.user_id,req.body?.otp)) return res.status(401).json({message:"Неверный код Authenticator или резервный код."});
      await db.query("UPDATE sessions SET revoked_at=NOW() WHERE user_id=$1 AND revoked_at IS NULL",[s.user_id]);
      clearUserCookie(res); clearCsrfCookie(res);
      res.json({ok:true});
    } catch(error) {
      console.error("Session revoke error:",error.message);
      res.status(500).json({message:"Не удалось завершить сессии."});
    }
  });

  app.post("/api/logout",requireCsrf,async (req,res) => {
    try {
      if(req.userSession) await db.query("UPDATE sessions SET revoked_at=NOW() WHERE id=$1 AND revoked_at IS NULL",[req.userSession.session_id]);
      clearUserCookie(res); clearCsrfCookie(res);
      res.json({ok:true});
    } catch(error) {
      console.error("Logout error:",error.message);
      res.status(500).json({message:"Не удалось завершить сеанс."});
    }
  });

  app.post("/api/profile",requireCsrf,async (req,res) => {
    try {
      const s=needUser(req,res); if(!s)return;
      const field=req.body?.field,value=req.body?.value;
      if(field==="avatar") {
        if(value!==null&&(typeof value!=="string"||value.length>600000||!/^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(value)))
          return res.status(400).json({message:"Аватар должен быть PNG-изображением допустимого размера."});
        await db.query("UPDATE users SET avatar_url=$2,updated_at=NOW() WHERE id=$1",[s.user_id,value||null]);
      } else if(field==="signature") {
        if(value!==null&&(typeof value!=="string"||value.length>250000||!/^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(value)))
          return res.status(400).json({message:"Подпись должна быть PNG-изображением допустимого размера."});
        await db.query("UPDATE users SET signature_data=$2,updated_at=NOW() WHERE id=$1",[s.user_id,value||null]);
      } else if(field==="cardStyle") {
        const styles=["rose","chrome","grid","pulse","orbit","copper","argent","crown"];
        if(!styles.includes(value)) return res.status(400).json({message:"Неизвестный стиль карточки."});
        if(["copper","argent","crown"].includes(value)) return res.status(403).json({message:"Этот стиль доступен только с соответствующим премиум-уровнем."});
        await db.query("UPDATE users SET card_style=$2,updated_at=NOW() WHERE id=$1",[s.user_id,value]);
      } else return res.status(400).json({message:"Неизвестное поле профиля."});
      res.json({user:await getPublicUser(db,s.user_id)});
    } catch(error) {
      console.error("Profile update error:",error.message);
      res.status(500).json({message:"Не удалось сохранить профиль."});
    }
  });

  app.post("/api/totp-begin",requireCsrf,async (req,res) => {
    try {
      const s=needUser(req,res); if(!s)return;
      const u=await db.query("SELECT password_hash FROM users WHERE id=$1",[s.user_id]);
      if(!u.rowCount||!await bcrypt.compare(String(req.body?.password||""),u.rows[0].password_hash)) return res.status(401).json({message:"Неверный текущий пароль."});
      const enabled=await db.query("SELECT 1 FROM user_totp WHERE user_id=$1 AND enabled_at IS NOT NULL",[s.user_id]);
      if(enabled.rowCount) return res.status(409).json({message:"Google Authenticator уже подключён."});
      const secret=generateSecret();
      await db.query(
        "INSERT INTO user_totp(user_id,secret_ciphertext,enabled_at,last_used_step) VALUES($1,$2,NULL,NULL) " +
        "ON CONFLICT(user_id) DO UPDATE SET secret_ciphertext=EXCLUDED.secret_ciphertext,enabled_at=NULL,last_used_step=NULL,created_at=NOW(),updated_at=NOW()",
        [s.user_id,encryptTotpSecret(secret)]
      );
      res.json({secret,url:generateURI({issuer:"Aurora RP",label:s.username,secret})});
    } catch(error) {
      console.error("TOTP setup error:",error.message);
      res.status(500).json({message:"Не удалось подготовить Google Authenticator."});
    }
  });

  app.post("/api/totp-enable",requireCsrf,async (req,res) => {
    try {
      const s=needUser(req,res); if(!s)return;
      const u=await db.query("SELECT password_hash FROM users WHERE id=$1",[s.user_id]);
      if(!u.rowCount||!await bcrypt.compare(String(req.body?.password||""),u.rows[0].password_hash)) return res.status(401).json({message:"Неверный текущий пароль."});
      const pending=await db.query("SELECT secret_ciphertext,created_at FROM user_totp WHERE user_id=$1 AND enabled_at IS NULL",[s.user_id]);
      if(!pending.rowCount||Date.now()-new Date(pending.rows[0].created_at).getTime()>600000) return res.status(400).json({message:"Срок настройки истёк. Начни подключение заново."});
      const secret=decryptTotpSecret(pending.rows[0].secret_ciphertext);
      const result=verifySync({secret,token:String(req.body?.otp||"").trim()});
      if(!result.valid) return res.status(400).json({message:"Неверный код. Проверь время на устройстве и попробуй ещё раз."});
      const codes=Array.from({length:10},()=>crypto.randomBytes(5).toString("hex").toUpperCase());
      const client=await db.connect();
      try {
        await client.query("BEGIN");
        await client.query("UPDATE user_totp SET enabled_at=NOW(),last_used_step=$2,updated_at=NOW() WHERE user_id=$1",[s.user_id,result.timeStep]);
        await client.query("DELETE FROM user_totp_recovery_codes WHERE user_id=$1",[s.user_id]);
        for(const code of codes) await client.query("INSERT INTO user_totp_recovery_codes(user_id,code_hash) VALUES($1,$2)",[s.user_id,hash(code)]);
        await client.query("COMMIT");
      } catch(error) { await client.query("ROLLBACK"); throw error; }
      finally { client.release(); }
      res.json({changed:false,codes});
    } catch(error) {
      console.error("TOTP enable error:",error.message);
      res.status(500).json({message:"Не удалось подключить Google Authenticator."});
    }
  });

  app.post("/api/totp-disable",requireCsrf,async (req,res) => {
    try {
      const s=needUser(req,res); if(!s)return;
      const u=await db.query("SELECT password_hash FROM users WHERE id=$1",[s.user_id]);
      if(!u.rowCount||!await bcrypt.compare(String(req.body?.password||""),u.rows[0].password_hash)) return res.status(401).json({message:"Неверный текущий пароль."});
      if(!await verifySecondFactor(db,s.user_id,req.body?.otp)) return res.status(401).json({message:"Неверный код Authenticator или резервный код."});
      await db.query("DELETE FROM user_totp_recovery_codes WHERE user_id=$1",[s.user_id]);
      await db.query("DELETE FROM user_totp WHERE user_id=$1",[s.user_id]);
      res.json({changed:false});
    } catch(error) {
      console.error("TOTP disable error:",error.message);
      res.status(500).json({message:"Не удалось отключить Google Authenticator."});
    }
  });

  app.post("/api/promo-stats",requireCsrf,async (req,res) => {
    if(!needUser(req,res)) return;
    res.status(503).json({code:"PROMO_STATS_UNAVAILABLE",message:"Статистика промокодов пока недоступна: игровой источник данных не подключён."});
  });

  app.use("/api",(error,req,res,next) => {
    if (req.path.startsWith("/admin/") || req.path === "/public-config") return next(error);
    console.error("Auth API error:",error.message);
    if(res.headersSent) return next(error);
    if(error.code==="23505") return res.status(409).json({message:"Эти данные уже используются."});
    res.status(500).json({message:"Не удалось выполнить запрос. Попробуй позже."});
  });

  const cleanup=setInterval(()=>{const now=Date.now();for(const [key,value] of challenges) if(value.expiresAt<=now) challenges.delete(key);},60000);
  cleanup.unref?.();
}

module.exports = { createAuth };
