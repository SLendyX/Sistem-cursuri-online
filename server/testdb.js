import mariadb from "mariadb";
import dotenv from "dotenv";
dotenv.config();

const pool = mariadb.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT || 3306
});

(async () => {
  let conn;
  try {
    conn = await pool.getConnection();
    console.log("✅ Connected to MariaDB!");
  } catch (err) {
    console.error("❌ Connection failed:", err);
    process.exitCode = 1;
  } finally {
    if (conn) conn.release();
    await pool.end();
  }
})();
