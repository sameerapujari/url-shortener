
const crypto = require('crypto');
const pool = require('../config/db');

const MAX_RETRIES = 5;

// Generate a random 10-character short code
function generateShortCode() {
    return crypto.randomBytes(5).toString('hex');
}

// Create a shortened URL
async function createShortUrl(originalUrl) {
    for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
        const shortCode = generateShortCode();

        try {
            await pool.execute(
                `INSERT INTO urls (original_url, short_code)
                 VALUES (?, ?)`,
                [originalUrl, shortCode]
            );

            return {
                shortCode,
                originalUrl
            };

        } catch (error) {
            // Retry only if the generated code already exists
            if (error.code === 'ER_DUP_ENTRY') {
                continue;
            }

            throw error;
        }
    }

    throw new Error('Unable to generate a unique short code');
}

// Find original URL using short code
async function getOriginalUrl(shortCode) {
    const [rows] = await pool.execute(
        `SELECT original_url
         FROM urls
         WHERE short_code = ?`,
        [shortCode]
    );

    if (rows.length === 0) {
        return null;
    }

    return rows[0].original_url;
}

// Increment click count
async function incrementClicks(shortCode) {
    const [result] = await pool.execute(
        `UPDATE urls
         SET clicks = clicks + 1
         WHERE short_code = ?`,
        [shortCode]
    );

    return result.affectedRows > 0;
}

// Get URL statistics
async function getUrlStats(shortCode) {
    const [rows] = await pool.execute(
        `SELECT
            original_url,
            short_code,
            clicks,
            created_at
         FROM urls
         WHERE short_code = ?`,
        [shortCode]
    );

    if (rows.length === 0) {
        return null;
    }

    return rows[0];
}

module.exports = {
    createShortUrl,
    getOriginalUrl,
    incrementClicks,
    getUrlStats
};
