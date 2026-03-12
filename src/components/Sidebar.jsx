import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Armchair, MonitorPlay, QrCode, CalendarDays, BarChart3, LogOut } from 'lucide-react';

const Sidebar = () => {
    const menus = [
        { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
        { name: 'Seat Booking', icon: Armchair, path: '/seats' },
        { name: 'Meeting Rooms', icon: MonitorPlay, path: '/rooms' },
        { name: 'Scan QR', icon: QrCode, path: '/scan' },
        { name: 'My Bookings', icon: CalendarDays, path: '/my-bookings' },
        { name: 'Analytics', icon: BarChart3, path: '/analytics' },
    ];

    return (
        <div className="w-64 bg-white dark:bg-gray-900 border-r dark:border-gray-800 h-full flex flex-col shadow-sm transition-colors duration-200">
            <div className="p-6 border-b dark:border-gray-800 flex items-center justify-center">
                <h1 className="text-xl font-bold text-primary-600 dark:text-primary-400 tracking-tight">SmartOffice</h1>
            </div>

            <div className="flex-1 py-6 px-4 space-y-2">
                {menus.map((menu) => (
                    <NavLink
                        key={menu.path}
                        to={menu.path}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors font-medium ${isActive
                                ? 'bg-primary-50 dark:bg-gray-800 text-primary-600 dark:text-primary-400'
                                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-200'
                            }`
                        }
                    >
                        <menu.icon className="w-5 h-5" />
                        {menu.name}
                    </NavLink>
                ))}
            </div>

            <div className="p-4 border-t dark:border-gray-800">
                <NavLink
                    to="/login"
                    className="flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 transition-colors font-medium"
                >
                    <LogOut className="w-5 h-5" />
                    Logout
                </NavLink>
            </div>
        </div>
    );
};

export default Sidebar;
