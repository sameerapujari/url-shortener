
require('dotenv').config();

const express = require('express');
const pool = require('./config/db');
const urlRoutes = require('./routes/urlRoutes');
const urlController = require('./controllers/urlController');

const app = express();

const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'URL Shortener API is running'
    });
});

// API routes
app.use('/api', urlRoutes);

// Redirect route
app.get('/:shortCode', urlController.redirectUrl);

// Handle unknown routes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});

// Start server after verifying database connection
async function startServer() {
    try {
        await pool.query('SELECT 1');

        console.log('MySQL connected successfully');

        const server = app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
        });

        // Graceful shutdown
        process.on('SIGTERM', () => {
            server.close(async () => {
                await pool.end();
                process.exit(0);
            });
        });

        process.on('SIGINT', () => {
            server.close(async () => {
                await pool.end();
                process.exit(0);
            });
        });

    } catch (error) {
        console.error('Unable to start server:', error.message);
        process.exit(1);
    }
}

startServer();
