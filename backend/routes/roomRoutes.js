const express = require('express');
const router = express.Router();
const Room = require('../models/Room');
const BookingHistory = require('../models/BookingHistory');

// Seed dummy rooms (run once)
router.post('/seed', async (req, res) => {
    const rooms = [
        { id: '101', name: 'Alpha Room', capacity: 4, status: 'Available', nextBooking: '2:00 PM', bookedBy: null },
        { id: '102', name: 'Beta Brainstorm', capacity: 8, status: 'Occupied', nextBooking: '3:30 PM', bookedBy: 'user-2' },
        { id: '103', name: 'Gamma Boardroom', capacity: 12, status: 'Available', nextBooking: 'Tomorrow, 9:00 AM', bookedBy: null },
        { id: '104', name: 'Delta Pod', capacity: 6, status: 'Booked', nextBooking: '11:00 AM', bookedBy: 'user-3' },
    ];

    try {
        await Room.deleteMany({});
        await Room.insertMany(rooms);
        res.status(201).json({ message: 'Rooms seeded successfully!' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get all rooms
router.get('/', async (req, res) => {
    try {
        const rooms = await Room.find();
        res.json(rooms);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Book a single room
router.post('/book', async (req, res) => {
    const { roomId, userId, date, time } = req.body;

    if (!roomId || !userId) {
        return res.status(400).json({ error: 'Room ID and User ID are required' });
    }

    try {
        // Check if user already has an active room booking
        const existingBooking = await Room.findOne({ bookedBy: userId });
        if (existingBooking) {
            return res.status(400).json({ error: 'You already have an active meeting room booking. Please cancel it before booking another.' });
        }

        // Check if room is available
        const room = await Room.findOne({ id: roomId });
        if (!room || room.status === 'Occupied') { // Allowing "Booked" for future, but basic check is here
            // If strictly cannot book an Occupied room:
            return res.status(400).json({ error: 'Room is currently occupied or unavailable' });
        }

        // Book the room
        room.status = 'Booked';
        room.bookedBy = userId;
        room.nextBooking = date && time ? `${date} ${time}` : 'Upcoming';
        
        await room.save();

        // Log to BookingHistory
        await BookingHistory.create({
            userId,
            resourceId: room.id,
            resourceName: room.name,
            type: 'Room',
            date: date || 'Upcoming',
            time: time || 'Scheduled',
            status: 'Confirmed'
        });

        res.json({ message: 'Room booked successfully', bookedRoom: room });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Release / Cancel a room booking
router.post('/release', async (req, res) => {
    const { userId } = req.body;

    if (!userId) {
        return res.status(400).json({ error: 'User ID is required' });
    }

    try {
        const room = await Room.findOne({ bookedBy: userId });
        if (!room) {
            return res.status(400).json({ error: 'No active room booking found for this user' });
        }

        room.status = 'Available';
        room.bookedBy = null;
        room.nextBooking = null; // Clear next booking or reset it based on your logic
        await room.save();

        // Update BookingHistory to Cancelled
        await BookingHistory.findOneAndUpdate(
            { userId, resourceId: room.id, type: 'Room', status: 'Confirmed' },
            { $set: { status: 'Cancelled' } },
            { sort: { createdAt: -1 } } // Get latest
        );

        res.json({ message: 'Room released successfully', releasedRoom: room.id });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
