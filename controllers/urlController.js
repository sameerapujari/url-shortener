
const urlService = require('../services/urlService');

const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';

// Validate and create a short URL
async function createUrl(req, res) {
    try {
        const { originalUrl } = req.body;

        if (!originalUrl || typeof originalUrl !== 'string') {
            return res.status(400).json({
                success: false,
                message: 'Please provide a valid URL'
            });
        }

        if (originalUrl.length > 2048) {
            return res.status(400).json({
                success: false,
                message: 'URL cannot exceed 2048 characters'
            });
        }

        let parsedUrl;

        try {
            parsedUrl = new URL(originalUrl);
        } catch {
            return res.status(400).json({
                success: false,
                message: 'Invalid URL format'
            });
        }

        if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
            return res.status(400).json({
                success: false,
                message: 'Only HTTP and HTTPS URLs are supported'
            });
        }

        const result = await urlService.createShortUrl(originalUrl);

        const shortUrl = `${BASE_URL}/${result.shortCode}`;

        return res.status(201).json({
            success: true,
            message: 'Short URL created successfully',
            data: {
                originalUrl: result.originalUrl,
                shortCode: result.shortCode,
                shortUrl
            }
        });

    } catch (error) {
        console.error('Create URL error:', error);

        return res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
}

// Redirect to original URL
async function redirectUrl(req, res) {
    try {
        const { shortCode } = req.params;

        const originalUrl = await urlService.getOriginalUrl(shortCode);

        if (!originalUrl) {
            return res.status(404).json({
                success: false,
                message: 'Short URL not found'
            });
        }

        await urlService.incrementClicks(shortCode);

        return res.redirect(302, originalUrl);

    } catch (error) {
        console.error('Redirect error:', error);

        return res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
}

// Retrieve URL statistics
async function getStats(req, res) {
    try {
        const { shortCode } = req.params;

        const stats = await urlService.getUrlStats(shortCode);

        if (!stats) {
            return res.status(404).json({
                success: false,
                message: 'Short URL not found'
            });
        }

        return res.status(200).json({
            success: true,
            data: stats
        });

    } catch (error) {
        console.error('Stats error:', error);

        return res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
}

module.exports = {
    createUrl,
    redirectUrl,
    getStats
};
