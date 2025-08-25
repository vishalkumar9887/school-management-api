const pool = require('./src/db.js');

async function test() {
  try {
    const [rows] = await pool.query("SELECT 1 + 1 AS result");
    console.log(rows);
  } catch (err) {
    console.error('Connection failed:', err);
  }
}

test();


