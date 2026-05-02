const oracledb = require('oracledb');

// 👇 ADD THIS LINE
// oracledb.initOracleClient({ libDir: 'D:\instantclient_23_9' });
oracledb.initOracleClient({ libDir: 'D:\\instantclient_23_9' });

let pool;

async function initializePool() {
  try {
    pool = await oracledb.createPool({
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      connectString: process.env.DB_CONNECT_STRING,
      poolMin: 2,
      poolMax: 10,
      poolIncrement: 1
    });

    console.log('✅ Oracle DB Connected');
  } catch (err) {
    console.error('❌ DB Connection Error:', err);
    throw err;
  }
}

function getPool() {
  return pool;
}

module.exports = {
  initializePool,
  getPool
};