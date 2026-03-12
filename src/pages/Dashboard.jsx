import { Link } from 'react-router-dom';
import { Armchair, MonitorPlay, Users, ArrowRight } from 'lucide-react';

const Dashboard = () => {
    const stats = [
        { name: 'Available Desks', value: '45', icon: Armchair, color: 'text-green-600', bg: 'bg-green-100' },
        { name: 'Booked Seats', value: '12', icon: Users, color: 'text-blue-600', bg: 'bg-blue-100' },
        { name: 'Available Meeting Rooms', value: '8', icon: MonitorPlay, color: 'text-purple-600', bg: 'bg-purple-100' },
    ];

    const recentBookings = [
        { id: 1, desk: 'A12', date: 'Today, 09:00 AM', status: 'Active' },
        { id: 2, desk: 'B04', date: 'Tomorrow, 10:00 AM', status: 'Upcoming' },
    ];

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard Overview</h2>
                    <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Welcome back! Here's your workspace summary.</p>
                </div>
                <Link
                    to="/seats"
                    className="inline-flex items-center gap-2 bg-primary-600 text-white px-5 py-2.5 rounded-lg hover:bg-primary-700 transition-colors font-medium shadow-sm"
                >
                    Book a Seat
                    <ArrowRight className="w-4 h-4" />
                </Link>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map((stat) => (
                    <div key={stat.name} className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center gap-4 transition-colors">
                        <div className={`p-4 rounded-lg ${stat.bg} ${stat.color} dark:bg-opacity-20`}>
                            <stat.icon className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{stat.name}</p>
                            <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{stat.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                {/* Quick Actions */}
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 transition-colors">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h3>
                    <div className="space-y-3">
                        <Link to="/rooms" className="flex items-center justify-between p-4 border dark:border-gray-700 rounded-lg hover:border-primary-500 dark:hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-gray-700/50 transition-all group">
                            <div className="flex items-center gap-4">
                                <div className="p-2 bg-gray-100 dark:bg-gray-700 rounded-md group-hover:bg-primary-100 dark:group-hover:bg-primary-900/30 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                                    <MonitorPlay className="w-5 h-5 dark:text-gray-300" />
                                </div>
                                <div>
                                    <p className="font-medium text-gray-900 dark:text-white">Book Meeting Room</p>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">Find spaces for your team</p>
                                </div>
                            </div>
                            <ArrowRight className="w-5 h-5 text-gray-400 dark:text-gray-500 group-hover:text-primary-600 dark:group-hover:text-primary-400" />
                        </Link>
                    </div>
                </div>

                {/* Recent Bookings */}
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 transition-colors">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Bookings</h3>
                    {recentBookings.length > 0 ? (
                        <div className="space-y-4">
                            {recentBookings.map((booking) => (
                                <div key={booking.id} className="flex items-center justify-between py-3 border-b dark:border-gray-700 last:border-0 last:pb-0">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 font-bold flex items-center justify-center text-sm">
                                            {booking.desk}
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-gray-900 dark:text-white">Seat Booking</p>
                                            <p className="text-xs text-gray-500 dark:text-gray-400">{booking.date}</p>
                                        </div>
                                    </div>
                                    <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${booking.status === 'Active' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
                                        }`}>
                                        {booking.status}
                                    </span>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-6 text-gray-500 dark:text-gray-400 text-sm">
                            No recent bookings found.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
export default Dashboard;
