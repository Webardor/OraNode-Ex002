const oracledb = require('oracledb');
const express = require('express');
const cors = require('cors');
const db = require('./config/db');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Basic Health Check
app.get('/', (req, res) => {
    res.send('Server is running. Database pool is active.');
});

// Direct Database Test Route
app.get('/test-db', async (req, res) => {
    let connection;
    try {
        connection = await db.getConnection();
        const result = await connection.execute('SELECT SYSDATE FROM DUAL');
        res.json({ success: true, oracleDate: result.rows[0] });
    } catch (err) {
        res.status(500).json({ error: 'Database connection failed', details: err.message });
    } finally {
        if (connection) await connection.close();
    }
});

async function startServer() {
    try {
        // Initialize the Oracle Connection Pool before starting the server
        await db.initializePool();

        app.listen(PORT, () => {
            console.log(`Server is running on http://localhost:${PORT}`);
        });
    } catch (err) {
        console.error('Failed to start server due to database error:', err);
        process.exit(1);
    }
}

startServer();

// Graceful shutdown logic to close the Oracle pool on process exit (Ctrl+C)
process.on('SIGINT', async () => {
    console.log('\nGracefully shutting down...');
    try {
        const pool = oracledb.getPool();
        if (pool) {
            await pool.close(0);
            console.log('Oracle DB Pool closed.');
        }
        process.exit(0);
    } catch (err) {
        console.error('Error during shutdown:', err);
        process.exit(1);
    }
});