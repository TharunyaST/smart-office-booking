require('dotenv').config();
const mongoose = require('mongoose');
const Seat = require('./models/Seat');
const Room = require('./models/Room');
const BookingHistory = require('./models/BookingHistory');

const seedDatabase = async () => {
    try {
        // Connect to MongoDB
        await mongoose.connect("mongodb+srv://tharunyathangaraj26_db_user:NWmJKrr84dnFi1fh@cluster0.hwu1ike.mongodb.net/?appName=Cluster0");
        console.log('Connected to MongoDB for seeding...');

        // Clear existing data
        await Seat.deleteMany({});
        await Room.deleteMany({});
        await BookingHistory.deleteMany({});
        console.log('Cleared existing data...');

        // Seed Seats
        const seats = [];
        for (let i = 1; i <= 10; i++) {
            seats.push({
                id: `A${i}`,
                status: 'Available',
                bookedBy: null
            });
        }
        await Seat.insertMany(seats);
        console.log('Seeded 10 seats...');

        // Seed Rooms
        const rooms = [
            { id: '101', name: 'Alpha Room', capacity: 4, status: 'Available', nextBooking: null, bookedBy: null },
            { id: '102', name: 'Beta Room', capacity: 6, status: 'Available', nextBooking: null, bookedBy: null },
            { id: '103', name: 'Gamma Room', capacity: 8, status: 'Available', nextBooking: null, bookedBy: null }
        ];
        await Room.insertMany(rooms);
        console.log('Seeded 3 rooms...');

        // Seed Booking History
        const bookingHistories = [
            {
                userId: 'user-1',
                resourceId: 'A1',
                resourceName: 'Seat A1',
                type: 'Seat',
                date: '2024-03-15',
                time: '09:00',
                status: 'Completed'
            },
            {
                userId: 'user-2',
                resourceId: '101',
                resourceName: 'Alpha Room',
                type: 'Room',
                date: '2024-03-16',
                time: '14:00',
                status: 'Confirmed'
            }
        ];
        await BookingHistory.insertMany(bookingHistories);
        console.log('Seeded booking history...');

        console.log('Database seeded successfully!');
    } catch (error) {
        console.error('Error seeding database:', error);
    } finally {
        mongoose.connection.close();
    }
};

seedDatabase();