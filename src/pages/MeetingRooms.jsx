import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { Users, Clock } from 'lucide-react';
import StatusBadge from '../components/StatusBadge';
import BookingModal from '../components/BookingModal';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const CURRENT_USER_ID = 'user-1';

const MeetingRooms = () => {
    const [rooms, setRooms] = useState([]);

    useEffect(() => {
        fetchRooms();
    }, []);

    const fetchRooms = async () => {
        try {
            const res = await fetch(`${API_URL}/api/rooms`);
            if (res.ok) {
                const data = await res.json();
                setRooms(data);
            }
        } catch (error) {
            console.error('Error fetching rooms:', error);
        }
    };

    const activeBooking = rooms.find(r => r.bookedBy === CURRENT_USER_ID);

    const [selectedRoom, setSelectedRoom] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isConfirming, setIsConfirming] = useState(false);

    // Form state for booking
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');

    const handleBook = (room) => {
        if (activeBooking) {
            toast.error('You already have an active meeting room booking. Please cancel it before booking another.');
            return;
        }
        setSelectedRoom(room);
        setIsModalOpen(true);
    };

    const confirmBooking = async () => {
        if (!date || !time) {
            toast.error('Please select date and time.');
            return;
        }

        setIsConfirming(true);
        try {
            const response = await fetch(`${API_URL}/api/rooms/book`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    roomId: selectedRoom.id,
                    userId: CURRENT_USER_ID,
                    date,
                    time
                })
            });

            const data = await response.json();

            if (response.ok) {
                toast.success(`Room ${selectedRoom.name} booked successfully!`);
                fetchRooms(); // refresh rooms data

                // Dispatch notification event
                window.dispatchEvent(new CustomEvent('new-notification', {
                    detail: { message: `You booked ${selectedRoom.name} for ${date} at ${time}.` }
                }));

                setIsModalOpen(false);
                setSelectedRoom(null);
                setDate('');
                setTime('');
            } else {
                toast.error(data.error || 'Failed to book room');
            }
        } catch (error) {
            toast.error('Network error while booking room.');
        } finally {
            setIsConfirming(false);
        }
    };

    const cancelBooking = async () => {
        try {
            const response = await fetch(`${API_URL}/api/rooms/release`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId: CURRENT_USER_ID })
            });

            const data = await response.json();
            if (response.ok) {
                toast.success('Meeting room booking cancelled successfully.');
                fetchRooms();
                window.dispatchEvent(new CustomEvent('new-notification', {
                    detail: { message: `You cancelled your meeting room booking.` }
                }));
            } else {
                toast.error(data.error || 'Failed to cancel booking');
            }
        } catch (error) {
            toast.error('Network error while cancelling booking.');
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Meeting Rooms</h2>
                    <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Browse and book available meeting spaces.</p>
                </div>
            </div>

            {activeBooking && (
                <div className="bg-primary-50 dark:bg-primary-900/40 border border-primary-200 dark:border-primary-800 rounded-xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm transition-all hover:shadow-md">
                    <div>
                        <h3 className="text-primary-800 dark:text-primary-300 font-bold text-lg">Your Active Booking: {activeBooking.name}</h3>
                        <div className="flex items-center gap-2 mt-2 text-primary-600 dark:text-primary-400">
                            <Clock className="w-4 h-4" />
                            <span>{activeBooking.nextBooking}</span>
                        </div>
                    </div>
                    <button
                        onClick={cancelBooking}
                        className="w-full sm:w-auto px-5 py-2.5 bg-white dark:bg-gray-800 border border-red-200 dark:border-red-800/50 text-red-600 dark:text-red-400 font-medium rounded-lg shadow-sm hover:bg-red-50 dark:hover:bg-red-900/30 hover:border-red-300 dark:hover:border-red-700 transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                    >
                        Cancel Booking
                    </button>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {rooms.map((room) => (
                    <div key={room.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden hover:shadow-md transition-all">
                        <div className="h-40 bg-gray-200 relative">
                            {/* Placeholder for room image */}
                            <img
                                src={'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'}
                                alt="Room"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute top-3 right-3">
                                <StatusBadge status={room.status} />
                            </div>
                        </div>

                        <div className="p-5">
                            <h3 className="text-lg font-bold text-gray-900 dark:text-white">{room.name}</h3>

                            <div className="mt-4 flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                                <div className="flex items-center gap-1.5">
                                    <Users className="w-4 h-4 text-gray-400 dark:text-gray-500" />
                                    <span>{room.capacity} people</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <Clock className="w-4 h-4 text-gray-400 dark:text-gray-500" />
                                    <span>{room.nextBooking}</span>
                                </div>
                            </div>

                            <div className="mt-6">
                                <button
                                    onClick={() => handleBook(room)}
                                    disabled={room.status === 'Occupied'}
                                    className="w-full py-2 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {room.status === 'Occupied' ? 'Currently Occupied' : 'Book Room'}
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <BookingModal
                isOpen={isModalOpen}
                title={`Book ${selectedRoom?.name}`}
                onClose={() => setIsModalOpen(false)}
                onConfirm={confirmBooking}
                isConfirming={isConfirming}
            >
                <div className="space-y-4">
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                        Please specify the date and time for booking <strong className="text-gray-900 dark:text-white">{selectedRoom?.name}</strong>.
                    </p>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Date</label>
                        <input
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm transition-colors"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Time</label>
                        <input
                            type="time"
                            value={time}
                            onChange={(e) => setTime(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm transition-colors"
                        />
                    </div>
                </div>
            </BookingModal>
        </div>
    );
};
export default MeetingRooms;
