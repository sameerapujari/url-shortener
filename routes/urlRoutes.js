
const express = require('express');
const router = express.Router();

const urlController = require('../controllers/urlController');

// Create a shortened URL
router.post('/urls', urlController.createUrl);

// Get URL statistics
router.get('/urls/:shortCode/stats', urlController.getStats);

module.exports = router;
