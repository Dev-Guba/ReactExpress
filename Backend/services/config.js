import sql from "mssql";
import { ENV } from "./ENV.js";

const dbConfig = {
  user: ENV.DB_USER,
  password: ENV.DB_PASSWORD,
  server: ENV.DB_HOST,
  port: ENV.DB_PORT,
  database: ENV.DB_NAME,
  options: {
    encrypt: false,
    trustServerCertificate: true
  }
};

export const pool = new sql.ConnectionPool(dbConfig);

export async function connectDB() {
  try {
    await pool.connect();
    console.log("✅ Database Connected Successfully!");
  } catch (err) {
    console.error("❌ DB Connection Failed:", err);
    process.exit(1); // stop app if DB fails
  }
}
