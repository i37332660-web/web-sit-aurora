require("dotenv").config({
  path: require("path").join(__dirname, ".env")
});

const { Pool } = require("pg");

console.log("DATABASE_URL задана:", Boolean(process.env.DATABASE_URL));
console.log(
  "Начинается с postgresql:// или postgres://:",
  /^postgres(?:ql)?:\/\//i.test(process.env.DATABASE_URL || "")
);

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: true },
  connectionTimeoutMillis: 10000
});

(async () => {
  try {
    const result = await pool.query(
      "SELECT current_database() AS database, current_user AS role"
    );
    console.log("Подключение успешно:", result.rows[0]);
  } catch (error) {
    console.error("Тип ошибки:", error.name);
    console.error("Код ошибки:", error.code || "не указан");
    console.error("Сообщение:", error.message || "(пустое)");
  } finally {
    await pool.end();
  }
})();