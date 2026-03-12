const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
    id: { type: String, required: true, unique: true }, // e.g. 101, 102
    name: { type: String, required: true },
    capacity: { type: Number, required: true },
    status: { type: String, enum: ['Available', 'Booked', 'Occupied'], default: 'Available' },
    nextBooking: { type: String, default: null }, // Simple string for now, could be Date
    bookedBy: { type: String, default: null }
}, { timestamps: true });

module.exports = mongoose.model('Room', roomSchema);
