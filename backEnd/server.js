require('dotenv').config();
const express = require('express');
const cors = require('cors'); // <--- Ye line missing thi
const app = express();
const db = require('./config/db');

// Middlewares
app.use(cors()); //[cite: 3]
app.use(express.json());

// Routes
const testRoute = require('./routes/testRoute');
app.use('/api', testRoute);

const PORT = process.env.PORT || 3000;

async function startServer() {
  try {
    await db.initializePool();
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error('❌ Server failed to start:', err);
  }
}
console.log("Galti ho gayi!");
startServer();