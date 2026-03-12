const express = require('express');
const router = express.Router();
const Seat = require('../models/Seat');

// Seed dummy seats (run once)
router.post('/seed', async (req, res) => {
    const rows = ['A', 'B', 'C', 'D'];
    const cols = [1, 2, 3, 4, 5, 6];
    const seats = [];

    rows.forEach(r => {
        cols.forEach(c => {
            seats.push({
                id: `${r}${c}`,
                status: 'Available'
            });
        });
    });

    try {
        await Seat.deleteMany({});
        await Seat.insertMany(seats);
        res.status(201).json({ message: 'Seats seeded successfully!' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get all seats
router.get('/', async (req, res) => {
    try {
        const seats = await Seat.find();
        res.json(seats);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Book a single seat
router.post('/book', async (req, res) => {
    const { seatId, userId } = req.body;

    if (!seatId || !userId) {
        return res.status(400).json({ error: 'Seat ID and User ID are required' });
    }

    try {
        // Check if user already has a booking
        const existingBooking = await Seat.findOne({ bookedBy: userId });
        if (existingBooking) {
            return res.status(400).json({ error: 'You already have an active booking' });
        }

        // Check if seat is available
        const seat = await Seat.findOne({ id: seatId });
        if (!seat || seat.status !== 'Available') {
            return res.status(400).json({ error: 'Seat is no longer available' });
        }

        // Book the seat
        seat.status = 'Booked';
        seat.bookedBy = userId;
        await seat.save();

        res.json({ message: 'Seat booked successfully', bookedSeat: seatId });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Release a booked seat
router.post('/release', async (req, res) => {
    const { userId } = req.body;

    if (!userId) {
        return res.status(400).json({ error: 'User ID is required' });
    }

    try {
        const seat = await Seat.findOne({ bookedBy: userId });
        if (!seat) {
            return res.status(400).json({ error: 'No active booking found for this user' });
        }

        seat.status = 'Available';
        seat.bookedBy = null;
        await seat.save();

        res.json({ message: 'Seat released successfully', releasedSeat: seat.id });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Confirm a booked seat (Occupied)
router.post('/confirm', async (req, res) => {
    const { seatId, userId } = req.body;

    if (!seatId || !userId) {
        return res.status(400).json({ error: 'Seat ID and User ID are required' });
    }

    try {
        const seat = await Seat.findOne({ id: seatId });
        if (!seat) {
            return res.status(404).json({ error: 'Seat not found' });
        }

        // Verify the user booked the seat
        if (seat.bookedBy !== userId) {
            return res.status(403).json({ error: 'You do not have a booking for this seat' });
        }

        // Change status to Occupied
        seat.status = 'Occupied';
        await seat.save();

        res.json({ message: 'Seat confirmed successfully', confirmedSeat: seat.id });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
