const oracledb = require('oracledb');

// Set the TNS_ADMIN environment variable to locate tnsnames.ora
process.env.TNS_ADMIN = 'C:\\oracle\\instantclient_23_9\\network\\admin';

// Thick Mode initialization (Required for specific features or older DB versions)
// To use Thin Mode (standard for v6.x+), you can comment out the line below.
oracledb.initOracleClient({ libDir: 'C:\\oracle\\instantclient_23_9' });

const dbConfig = {
    user: 'scott',
    password: 'tiger',
    connectString: 'igmserver' // This should match your alias in tnsnames.ora
};

async function initializePool() {
    try {
        await oracledb.createPool({
            ...dbConfig,
            poolMin: 2,
            poolMax: 20,
            poolIncrement: 2
        });
        console.log('Oracle DB Connection Pool started.');
    } catch (err) {
        console.error('Error creating Oracle connection pool:', err);
        throw err; // Re-throw so the server knows initialization failed
    }
}

/**
 * Returns a connection from the default pool.
 */
async function getConnection() {
    // oracledb.getConnection() automatically retrieves from the pool if no config is passed
    return await oracledb.getConnection();
}

module.exports = {
    initializePool,
    getConnection
};