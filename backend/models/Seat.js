const mongoose = require('mongoose');

const seatSchema = new mongoose.Schema({
    id: { type: String, required: true, unique: true }, // e.g. A1, B2
    status: { type: String, enum: ['Available', 'Booked', 'Occupied'], default: 'Available' },
    bookedBy: { type: String, default: null }
}, { timestamps: true });

module.exports = mongoose.model('Seat', seatSchema);
