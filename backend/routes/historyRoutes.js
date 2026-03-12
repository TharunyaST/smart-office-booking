const express = require('express');
const router = express.Router();
const BookingHistory = require('../models/BookingHistory');

// Get all booking history for a specific user
router.get('/:userId', async (req, res) => {
    try {
        const history = await BookingHistory.find({ userId: req.params.userId }).sort({ createdAt: -1 });
        res.json(history);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
