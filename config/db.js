const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

const connectDB = async () => {
  try {
    const res = await pool.query('SELECT NOW()');
    console.log(`✅ PostgreSQL Connected: ${res.rows[0].now}`);
  } catch (err) {
    console.error(`❌ Database Error: ${err.message}`);
    process.exit(1);
  }
};

module.exports = {
  query: (text, params) => pool.query(text, params),
  connectDB
};