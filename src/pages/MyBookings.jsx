import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import StatusBadge from '../components/StatusBadge';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const CURRENT_USER_ID = 'user-1';

const MyBookings = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchBookings();
    }, []);

    const fetchBookings = async () => {
        try {
            setLoading(true);
            const res = await fetch(`${API_URL}/api/history/${CURRENT_USER_ID}`);
            
            if (res.ok) {
                const history = await res.json();
                
                const formattedHistory = history.map(item => {
                    let timeOutput = item.time;
                    
                    // Add end time for rooms
                    if (item.type === 'Room' && item.time !== 'Scheduled') {
                        const timeMatch = item.time.match(/(\d+):(\d+)\s*(AM|PM)/i);
                        if (timeMatch) {
                            let [, hourStr, minStr, period] = timeMatch;
                            let hour = parseInt(hourStr, 10);
                            let endHour = hour + 1;
                            let endPeriod = period.toUpperCase();
                            
                            if (endHour === 12) {
                                endPeriod = endPeriod === 'AM' ? 'PM' : 'AM';
                            } else if (endHour > 12) {
                                endHour -= 12;
                            }
                            
                            const endTimeStr = `${endHour}:${minStr} ${endPeriod}`;
                            timeOutput = `${item.time} - ${endTimeStr}`;
                        }
                    }

                    return {
                        id: item._id, // MongoDB object ID
                        type: item.type,
                        resource: item.resourceName || `${item.type} ${item.resourceId}`,
                        date: item.date,
                        time: timeOutput,
                        status: item.status,
                        isCancelable: item.status === 'Confirmed',
                        cancelType: item.type.toLowerCase()
                    };
                });
                
                setBookings(formattedHistory);
            }
        } catch (error) {
            console.error('Failed to fetch bookings', error);
            toast.error('Failed to load your active bookings.');
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = async (cancelType) => {
        try {
            const endpoint = cancelType === 'seat' 
                ? `${API_URL}/api/seats/release` 
                : `${API_URL}/api/rooms/release`;

            const response = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId: CURRENT_USER_ID })
            });

            if (response.ok) {
                toast.success(`${cancelType === 'seat' ? 'Seat' : 'Room'} booking cancelled successfully.`);
                fetchBookings();
                window.dispatchEvent(new CustomEvent('new-notification', {
                    detail: { message: `You cancelled your ${cancelType} booking.` }
                }));
            } else {
                const data = await response.json();
                toast.error(data.error || 'Failed to cancel booking');
            }
        } catch (error) {
            toast.error('Network error while cancelling booking.');
        }
    };

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">My Bookings</h2>
                <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">View and manage all your past and upcoming reservations.</p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden transition-colors">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                        <thead className="bg-gray-50 dark:bg-gray-900/50">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                    Resource
                                </th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                    Type
                                </th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                    Date & Time
                                </th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                    Status
                                </th>
                                <th scope="col" className="relative px-6 py-3">
                                    <span className="sr-only">Actions</span>
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                            {loading ? (
                                <tr>
                                    <td colSpan="5" className="px-6 py-4 whitespace-nowrap text-center text-sm text-gray-500">
                                        Loading your active bookings...
                                    </td>
                                </tr>
                            ) : bookings.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="px-6 py-4 whitespace-nowrap text-center text-sm text-gray-500">
                                        You don't have any active bookings right now.
                                    </td>
                                </tr>
                            ) : (
                                bookings.map((booking) => (
                                    <tr key={booking.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-medium text-gray-900 dark:text-white">{booking.resource}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-500 dark:text-gray-400">{booking.type}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-900 dark:text-white">{booking.date}</div>
                                            <div className="text-sm text-gray-500 dark:text-gray-400">{booking.time}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <StatusBadge status={booking.status} />
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            {booking.isCancelable && (
                                                <button 
                                                    onClick={() => handleCancel(booking.cancelType)}
                                                    className="text-red-600 dark:text-red-400 hover:text-red-900 dark:hover:text-red-300 transition-colors px-3 py-1 bg-red-50 dark:bg-red-900/20 rounded-md"
                                                >
                                                    Cancel
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};
export default MyBookings;
