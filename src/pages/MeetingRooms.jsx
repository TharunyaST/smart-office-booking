import { useState } from 'react';
import toast from 'react-hot-toast';
import { Users, Clock } from 'lucide-react';
import StatusBadge from '../components/StatusBadge';
import BookingModal from '../components/BookingModal';

const MeetingRooms = () => {
    const [rooms, setRooms] = useState([
        { id: '101', name: 'Alpha Room', capacity: 4, status: 'Available', nextBooking: '2:00 PM' },
        { id: '102', name: 'Beta Brainstorm', capacity: 8, status: 'Occupied', nextBooking: '3:30 PM' },
        { id: '103', name: 'Gamma Boardroom', capacity: 12, status: 'Available', nextBooking: 'Tomorrow, 9:00 AM' },
        { id: '104', name: 'Delta Pod', capacity: 6, status: 'Booked', nextBooking: '11:00 AM' },
    ]);

    const [selectedRoom, setSelectedRoom] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isConfirming, setIsConfirming] = useState(false);

    // Form state for booking
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');

    const handleBook = (room) => {
        setSelectedRoom(room);
        setIsModalOpen(true);
    };

    const confirmBooking = () => {
        if (!date || !time) {
            toast.error('Please select date and time.');
            return;
        }

        setIsConfirming(true);
        // Simulate API call
        setTimeout(() => {
            setRooms(prev => prev.map(r =>
                r.id === selectedRoom.id ? { ...r, status: 'Booked', nextBooking: `${date} ${time}` } : r
            ));
            toast.success(`Room ${selectedRoom.name} booked successfully!`);

            // Dispatch notification event
            window.dispatchEvent(new CustomEvent('new-notification', {
                detail: { message: `You booked ${selectedRoom.name} for ${date} at ${time}.` }
            }));

            setIsConfirming(false);
            setIsModalOpen(false);
            setSelectedRoom(null);
            setDate('');
            setTime('');
        }, 1000);
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Meeting Rooms</h2>
                    <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Browse and book available meeting spaces.</p>
                </div>
            </div>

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
