require('dotenv').config();
const oracledb = require('oracledb');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const db = require('./config/db');
const winston = require('winston');
require('winston-daily-rotate-file');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// --- Logger Configuration ---
const logFormat = winston.format.combine(
    winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    winston.format.printf(({ timestamp, level, message }) => `${timestamp} [${level.toUpperCase()}]: ${message}`)
);

const transport = new winston.transports.DailyRotateFile({
    filename: path.join(__dirname, 'LOGS', 'application-%DATE%.log'),
    datePattern: 'YYYY-MM-DD',
    zippedArchive: true,
    maxSize: '20m',
    maxFiles: '14d'
});

const logger = winston.createLogger({
    level: 'info',
    format: logFormat,
    transports: [
        transport,
        new winston.transports.Console()
    ]
});
// ----------------------------

app.use(helmet());

app.use(cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:5500', 
    methods: ['GET', 'POST']
}));

app.use(express.json());

app.get('/', (req, res) => {
    logger.info('Root route accessed');
    res.send('Server is running. Database pool is active.');
});

app.get('/test-db', async (req, res) => {
    logger.info('Database test route triggered');
    let connection;
    try {
        connection = await db.getConnection();
        const result = await connection.execute('SELECT SYSDATE FROM DUAL');
        logger.info(`DB Query Successful. Date fetched: ${result.rows[0]}`);
        res.json({ success: true, oracleDate: result.rows[0] });
    } catch (err) {
        logger.error(`DB Test Error: ${err.message}`);
        res.status(500).json({ error: 'Internal Server Error' });
    } finally {
        if (connection) {
            await connection.close();
            logger.info('Database connection closed after test.');
        }
    }
});

async function startServer() {
    try {
        await db.initializePool();
        logger.info('Oracle DB Connection Pool started successfully.');

        app.listen(PORT, () => {
            logger.info(`Server is running on http://localhost:${PORT}`);
        });
    } catch (err) {
        logger.error(`Failed to start server: ${err.message}`);
        process.exit(1);
    }
}

startServer();

process.on('SIGINT', async () => {
    logger.info('SIGINT signal received: Gracefully shutting down...');
    try {
        const pool = oracledb.getPool();
        if (pool) {
            await pool.close(0);
            logger.info('Oracle DB Pool closed.');
        }
        process.exit(0);
    } catch (err) {
        logger.error(`Error during shutdown: ${err.message}`);
        process.exit(1);
    }
});