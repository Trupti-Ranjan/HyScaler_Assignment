import dotenv from "dotenv";
dotenv.config();
import mysql from "mysql2";

const db = mysql.createConnection({
  // host: "localhost",
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
});

db.connect((err) => {
  if (err) {
    console.error("DB Connection Failed:", err);
  } else {
    console.log("MySQL Connected ✅");
  }
});

export default db;
