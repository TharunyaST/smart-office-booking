import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import axios from 'axios';
import StatusBadge from '../components/StatusBadge';
import BookingModal from '../components/BookingModal';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const CURRENT_USER_ID = 'user-1'; // Mock user

const SeatBooking = () => {
    const navigate = useNavigate();
    const [seats, setSeats] = useState([]);
    const [selectedSeat, setSelectedSeat] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isConfirming, setIsConfirming] = useState(false);
    const [selectedDuration, setSelectedDuration] = useState('Full Day');
    const [timeLeft, setTimeLeft] = useState(null);

    const myBooking = seats.find(s => s.bookedBy === CURRENT_USER_ID);

    // Fetch seats from backend
    const fetchSeats = async () => {
        try {
            const { data } = await axios.get(`${API_URL}/api/seats`);
            setSeats(data);
        } catch (error) {
            console.error('Error fetching seats:', error);
        }
    };

    // Poll for updates every 10s
    useEffect(() => {
        fetchSeats();
        const interval = setInterval(() => {
            fetchSeats();
        }, 10000);

        return () => clearInterval(interval);
    }, []);

    // Timer countdown effect
    useEffect(() => {
        if (!myBooking || myBooking.status !== 'Booked' || !myBooking.updatedAt) {
            setTimeLeft(null);
            return;
        }

        const calculateTimeLeft = () => {
            const bookedTime = new Date(myBooking.updatedAt).getTime();
            const expiryTime = bookedTime + 5 * 60 * 1000; // 5 minutes
            const now = new Date().getTime();
            const difference = expiryTime - now;

            if (difference > 0) {
                setTimeLeft(Math.floor(difference / 1000));
            } else {
                setTimeLeft(0);
                fetchSeats(); // Refresh when timer expires
            }
        };

        calculateTimeLeft();
        const timer = setInterval(calculateTimeLeft, 1000);

        return () => clearInterval(timer);
    }, [myBooking]);

    const handleSeatClick = (seat) => {
        if (myBooking) {
            toast.error('You already have an active booking! Please release it before booking a new one.');
            return;
        }

        if (seat.status === 'Available') {
            setSelectedSeat(prev => prev?.id === seat.id ? null : seat);
        } else {
            toast.error(`Seat ${seat.id} is currently ${seat.status}`);
        }
    };

    const confirmBooking = async () => {
        setIsConfirming(true);
        try {
            await axios.post(`${API_URL}/api/seats/book`, {
                seatId: selectedSeat.id,
                userId: CURRENT_USER_ID,
                duration: selectedDuration
            });

            toast.success(`Successfully booked seat ${selectedSeat.id}!`);

            // Dispatch notification event
            window.dispatchEvent(new CustomEvent('new-notification', {
                detail: { message: `You successfully booked Seat ${selectedSeat.id}.` }
            }));

            // Refresh data
            await fetchSeats();

            setIsModalOpen(false);
            setSelectedSeat(null);
        } catch (error) {
            console.error('Booking failed:', error);
            const msg = error.response?.data?.error || 'Failed to book seat';
            toast.error(msg);
        } finally {
            setIsConfirming(false);
        }
    };

    const releaseBooking = async () => {
        try {
            await axios.post(`${API_URL}/api/seats/release`, { userId: CURRENT_USER_ID });
            toast.success('Successfully released your seat!');
            await fetchSeats();
        } catch (error) {
            console.error('Release failed:', error);
            const msg = error.response?.data?.error || 'Failed to release seat';
            toast.error(msg);
        }
    };

    const formatTime = (seconds) => {
        if (seconds === null) return '';
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    const getSeatColor = (seat) => {
        // Highlight their booked seat distinctly
        if (seat.bookedBy === CURRENT_USER_ID) {
            return 'bg-primary-600 border-primary-700 text-white shadow-lg ring-2 ring-primary-300 dark:ring-primary-900 ring-offset-2 dark:ring-offset-gray-900';
        }

        if (selectedSeat?.id === seat.id) {
            return 'bg-blue-500 border-blue-600 text-white shadow-md hover:bg-blue-600 translate-y-[-2px]';
        }

        switch (seat.status) {
            case 'Available': return 'bg-white dark:bg-gray-700/50 hover:bg-green-50 dark:hover:bg-green-900/30 border-green-200 dark:border-green-800/50 text-green-700 dark:text-green-400';
            case 'Booked': return 'bg-yellow-100 dark:bg-yellow-900/20 border-yellow-300 dark:border-yellow-700/50 text-yellow-800 dark:text-yellow-500 cursor-not-allowed';
            case 'Occupied': return 'bg-red-100 dark:bg-red-900/20 border-red-300 dark:border-red-700/50 text-red-800 dark:text-red-400 cursor-not-allowed';
            default: return 'bg-gray-100 dark:bg-gray-800 border-gray-300 dark:border-gray-700 text-gray-500 dark:text-gray-400';
        }
    };

    return (
        <div className="space-y-6 relative pb-20">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Seat Booking</h2>
                    <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Select an available desk to work from today.</p>
                </div>

                <div className="flex gap-4 bg-white dark:bg-gray-800 px-4 py-2 rounded-lg shadow-sm text-sm dark:text-gray-300 transition-colors">
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                        <span>Available</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                        <span>Booked</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <span>Occupied</span>
                    </div>
                    <div className="flex items-center gap-2 ml-2 border-l dark:border-gray-700 pl-4">
                        <div className="w-3 h-3 rounded-full bg-primary-600"></div>
                        <span className="font-medium text-gray-900 dark:text-white">Your Seat</span>
                    </div>
                </div>
            </div>

            <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-x-auto transition-colors">
                <div className="min-w-max grid grid-cols-6 gap-4 md:gap-6 justify-center mx-auto">
                    {seats.map((seat) => (
                        <button
                            key={seat.id}
                            onClick={() => handleSeatClick(seat)}
                            className={`
                                w-14 h-14 md:w-16 md:h-16 rounded-xl border-2 flex items-center justify-center font-semibold text-lg transition-all duration-200
                                ${getSeatColor(seat)}
                                ${seat.status === 'Available' && !myBooking && selectedSeat?.id !== seat.id ? 'hover:shadow-md hover:-translate-y-1' : ''}
                                ${seat.status !== 'Available' && seat.bookedBy !== CURRENT_USER_ID ? 'opacity-80' : ''}
                            `}
                            title={`${seat.id} - ${seat.status}`}
                        >
                            {seat.id}
                        </button>
                    ))}
                </div>
            </div>

            {/* Action Bar for Active Booking */}
            {myBooking && (
                <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 bg-white dark:bg-gray-800 px-6 py-4 rounded-full shadow-xl border border-gray-200 dark:border-gray-700 flex items-center gap-4 sm:gap-6 animate-in slide-in-from-bottom flex-wrap justify-center w-[95%] sm:w-auto z-40 transition-colors">
                    <div className="flex flex-col sm:flex-row items-center gap-3">
                        <div className="flex items-center gap-3">
                            <span className={`text-sm font-bold px-3 py-1 rounded-full ${myBooking.status === 'Booked' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' : 'bg-primary-100 text-primary-800 dark:bg-primary-900/30 dark:text-primary-400'}`}>
                                {myBooking.status === 'Booked' ? 'Awaiting Confirmation' : 'Active Slot'}
                            </span>
                            <span className="text-gray-600 dark:text-gray-300 text-sm font-medium">
                                Seat {myBooking.id}
                            </span>
                        </div>
                        {myBooking.status === 'Booked' && timeLeft !== null && timeLeft > 0 && (
                            <div className="flex items-center gap-2 text-red-600 dark:text-red-400 font-medium text-sm">
                                <svg className="w-4 h-4 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <span>{formatTime(timeLeft)}</span>
                            </div>
                        )}
                    </div>
                    
                    <div className="flex items-center gap-2">
                        {myBooking.status === 'Booked' ? (
                            <button
                                onClick={() => navigate('/scan')}
                                className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full font-medium text-sm transition-colors shadow-md"
                            >
                                Scan QR to Confirm
                            </button>
                        ) : (
                            <button
                                onClick={releaseBooking}
                                className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-full font-medium text-sm transition-colors shadow-md shadow-red-500/20"
                            >
                                End Slot / Release Space
                            </button>
                        )}
                        {myBooking.status === 'Booked' && (
                            <button
                                onClick={releaseBooking}
                                className="border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-full font-medium text-sm transition-colors"
                            >
                                Cancel
                            </button>
                        )}
                    </div>
                </div>
            )}

            {/* Action Bar for New Booking */}
            {selectedSeat && !myBooking && (
                <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 bg-white dark:bg-gray-800 px-6 py-4 rounded-full shadow-2xl border border-gray-200 dark:border-gray-700 flex items-center gap-6 animate-in slide-in-from-bottom flex-wrap justify-center w-[90%] sm:w-auto z-40 transition-colors">
                    <div className="flex items-center gap-3">
                        <span className="bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400 text-sm font-bold px-3 py-1 rounded-full">
                            1 Selected
                        </span>
                        <span className="text-gray-600 dark:text-gray-300 text-sm font-medium">
                            Seat {selectedSeat.id}
                        </span>
                    </div>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full font-medium transition-colors shadow-lg shadow-blue-500/30"
                    >
                        Confirm Booking
                    </button>
                </div>
            )}

            <BookingModal
                isOpen={isModalOpen}
                title={`Confirm Slot: Seat ${selectedSeat?.id}`}
                onClose={() => setIsModalOpen(false)}
                onConfirm={confirmBooking}
                isConfirming={isConfirming}
            >
                <div className="space-y-4">
                    <p className="text-gray-600">
                        You are about to book <strong className="text-gray-900">Seat {selectedSeat?.id}</strong>.
                    </p>
                    <div className="bg-blue-50 p-4 rounded-lg flex items-start gap-3">
                        <svg className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <p className="text-sm text-blue-800">
                            You can only make one booking per slot. Please remember to release your space when your slot is over to let others book it.
                        </p>
                    </div>

                    <div className="mt-4">
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Select Duration
                        </label>
                        <select 
                            value={selectedDuration}
                            onChange={(e) => setSelectedDuration(e.target.value)}
                            className="w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-gray-100 rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5"
                        >
                            <option value="Full Day">Full Day (9:00 AM - 5:00 PM)</option>
                            <option value="Morning (Half Day)">Morning Half Day (9:00 AM - 1:00 PM)</option>
                            <option value="Afternoon (Half Day)">Afternoon Half Day (1:00 PM - 5:00 PM)</option>
                        </select>
                    </div>
                </div>
            </BookingModal>
        </div>
    );
};
export default SeatBooking;
