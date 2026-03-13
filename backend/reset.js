require('dotenv').config();
const mongoose = require('mongoose');
const Seat = require('./models/Seat');
const Room = require('./models/Room');
const BookingHistory = require('./models/BookingHistory');

const resetDatabase = async () => {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB for resetting...');

        // Clear all data
        await Seat.deleteMany({});
        await Room.deleteMany({});
        await BookingHistory.deleteMany({});
        console.log('All data cleared successfully!');

    } catch (error) {
        console.error('Error resetting database:', error);
    } finally {
        mongoose.connection.close();
    }
};

resetDatabase();