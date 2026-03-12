const mongoose = require('mongoose');

const bookingHistorySchema = new mongoose.Schema({
    userId: { type: String, required: true },
    resourceId: { type: String, required: true }, // The actual seat/room ID (e.g. A1, 101)
    resourceName: { type: String, required: true }, // Display name (e.g. Seat A1, Alpha Room)
    type: { type: String, enum: ['Seat', 'Room'], required: true },
    date: { type: String, required: true },
    time: { type: String, required: true },
    status: { type: String, enum: ['Confirmed', 'Cancelled', 'Completed'], default: 'Confirmed' }
}, { timestamps: true });

module.exports = mongoose.model('BookingHistory', bookingHistorySchema);
