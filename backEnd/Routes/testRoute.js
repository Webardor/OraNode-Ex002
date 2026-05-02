const express = require('express');
const router = express.Router();
const oracledb = require('oracledb');
const db = require('../config/db'); // db.js ka reference

// GET endpoint: http://localhost:3000/api/test-emp
router.get('/test-emp', async (req, res) => {
  let connection;

  try {
    // Pool se connection hasil karen
    const pool = db.getPool();
    connection = await pool.getConnection();

    const sql = "select empno, ename, sal, deptno from scott.emp";
    
    // Query execute karen
    const result = await connection.execute(sql, [], { 
      outFormat: oracledb.OUT_FORMAT_OBJECT 
    });

    res.json({
      success: true,
      data: result.rows
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message
    });
  } finally {
    if (connection) {
      try {
        await connection.close(); // Connection release karna lazmi hai
      } catch (err) {
        console.error(err);
      }
    }
  }
});

module.exports = router;