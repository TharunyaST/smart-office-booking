import { useState, useEffect, useRef } from 'react';
import { Bell, UserCircle, CheckCircle2 } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

const Navbar = () => {
    const [user, setUser] = useState({ name: 'Guest User', email: 'Not logged in' });
    const [notifications, setNotifications] = useState([]);
    const [showDropdown, setShowDropdown] = useState(false);
    const dropdownRef = useRef(null);

    useEffect(() => {
        const storedUser = localStorage.getItem('smartOfficeUser');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }

        // Load existing notifications
        const savedNotifications = localStorage.getItem('smartOfficeNotifications');
        if (savedNotifications) {
            setNotifications(JSON.parse(savedNotifications));
        }

        // Listen for new notifications across the app
        const handleNewNotification = (e) => {
            const newNotif = {
                id: Date.now(),
                message: e.detail.message,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                read: false
            };
            setNotifications(prev => {
                const updated = [newNotif, ...prev].slice(0, 10); // keep max 10
                localStorage.setItem('smartOfficeNotifications', JSON.stringify(updated));
                return updated;
            });
        };

        window.addEventListener('new-notification', handleNewNotification);
        
        // Handle clicking outside to close
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setShowDropdown(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);

        return () => {
            window.removeEventListener('new-notification', handleNewNotification);
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const unreadCount = notifications.filter(n => !n.read).length;

    const handleToggleDropdown = () => {
        setShowDropdown(!showDropdown);
        if (!showDropdown && unreadCount > 0) {
            // Mark all as read when opening
            const updated = notifications.map(n => ({...n, read: true}));
            setNotifications(updated);
            localStorage.setItem('smartOfficeNotifications', JSON.stringify(updated));
        }
    };

    return (
        <header className="bg-white dark:bg-gray-900 border-b dark:border-gray-800 h-16 flex items-center justify-between px-6 shadow-sm transition-colors duration-200">
            <div className="font-semibold text-lg text-gray-800 dark:text-gray-100">
                Workspace Management
            </div>

            <div className="flex items-center space-x-4">
                <ThemeToggle />
                
                {/* Notifications Dropdown */}
                <div className="relative" ref={dropdownRef}>
                    <button 
                        onClick={handleToggleDropdown}
                        className="relative p-2 text-gray-400 dark:text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
                    >
                        <Bell className="w-5 h-5" />
                        {unreadCount > 0 && (
                            <span className="absolute top-1 right-1 flex h-3 w-3 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white ring-2 ring-white dark:ring-gray-900">
                                {unreadCount}
                            </span>
                        )}
                    </button>

                    {showDropdown && (
                        <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2">
                            <div className="p-4 border-b dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50 flex justify-between items-center">
                                <h3 className="font-semibold text-gray-900 dark:text-white">Notifications</h3>
                                {notifications.length > 0 && (
                                    <span className="text-xs text-primary-600 dark:text-primary-400 cursor-pointer hover:underline" onClick={() => {
                                        setNotifications([]);
                                        localStorage.removeItem('smartOfficeNotifications');
                                    }}>Clear All</span>
                                )}
                            </div>
                            <div className="max-h-[300px] overflow-y-auto">
                                {notifications.length > 0 ? (
                                    <div className="divide-y divide-gray-100 dark:divide-gray-700">
                                        {notifications.map((notif) => (
                                            <div key={notif.id} className={`p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors ${!notif.read ? 'bg-primary-50/50 dark:bg-primary-900/10' : ''}`}>
                                                <div className="flex gap-3">
                                                    <div className="mt-0.5">
                                                        <CheckCircle2 className="w-5 h-5 text-green-500" />
                                                    </div>
                                                    <div>
                                                        <p className="text-sm text-gray-800 dark:text-gray-200">{notif.message}</p>
                                                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{notif.time}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="p-6 text-center text-sm text-gray-500 dark:text-gray-400">
                                        No recent notifications
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>

                <div className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 p-2 rounded-lg transition-colors">
                    <UserCircle className="w-8 h-8 text-primary-600 dark:text-primary-400 shrink-0" />
                    <div className="hidden md:block text-sm overflow-hidden">
                        <p className="font-medium text-gray-700 dark:text-gray-200 leading-none truncate">{user.name}</p>
                        <p className="text-gray-500 dark:text-gray-400 text-xs mt-1 truncate max-w-[150px]">{user.email}</p>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
