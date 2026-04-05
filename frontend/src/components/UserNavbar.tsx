
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaCircleHalfStroke } from 'react-icons/fa6';
import { HiMenu } from 'react-icons/hi';
import { useTheme } from '../context/ThemeContext';
import type { UserData } from '../types';
import { UserService } from '../services/UserService';
import toast from 'react-hot-toast';

const UserNavbar = ({ toggleSidebar }: { toggleSidebar: () => void }) => {
    const { theme, toggleTheme } = useTheme();
    const navigate = useNavigate();
    const [user, setUser] = useState<UserData | null>(null);

    useEffect(() => {
        const userData = UserService.getCurrentUser();
        if (userData) {
            setUser(userData);
        }
    }, []);

    const handleLogout = () => {
        UserService.logout();
        toast.success('Logged out successfully');
        navigate('/');
    };

    return (
        <nav className="bg-white border-gray-200 border-b shadow-sm dark:bg-gray-900 fixed w-full top-0 left-0 right-0 z-50">
            <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">

                {/* Mobile Sidebar Toggle & Brand */}
                <div className="flex items-center gap-3">
                    <button
                        onClick={toggleSidebar}
                        type="button"
                        className="inline-flex items-center p-2 text-sm text-gray-500 rounded-lg sm:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
                    >
                        <span className="sr-only">Open sidebar</span>
                        <HiMenu className="w-6 h-6" />
                    </button>

                    <Link to="/" className="flex items-center space-x-3 rtl:space-x-reverse">
                        <img
                            src="/images/telephone.png"
                            className="h-8 shadow rounded-full"
                            alt="SCM Logo"
                            onError={(e) => (e.currentTarget.src = "https://static-00.iconduck.com/assets.00/profile-default-icon-2048x2045-u3j7s5nj.png")}
                        />
                        <span className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white">
                            SCM2.0
                        </span>
                    </Link>
                </div>

                {/* Right Side Actions */}
                <div className="flex gap-2 items-center md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">
                    {/* Theme Toggle */}
                    <button
                        onClick={toggleTheme}
                        className="bg-gray-200 px-3 py-2 rounded-lg dark:bg-gray-600 dark:text-gray-200"
                    >
                        <FaCircleHalfStroke className="inline mr-1" />
                        <span className="hidden md:inline">{theme === 'dark' ? 'Light' : 'Dark'}</span>
                    </button>

                    {/* Profile & Logout (Desktop) */}
                    <div className="hidden md:flex gap-2">
                        <Link
                            to="/user/profile"
                            className="text-white bg-green-700 hover:bg-green-800 focus:ring-4 focus:outline-none focus:ring-green-300 font-medium rounded-lg text-sm px-4 py-2 text-center dark:bg-green-600 dark:hover:bg-green-700 dark:focus:ring-green-800 flex items-center gap-2"
                        >
                            {user?.profilePic && (
                                <img
                                    src={user.profilePic}
                                    alt="Profile"
                                    className="w-6 h-6 rounded-full object-cover"
                                    onError={(e) => (e.currentTarget.style.display = 'none')}
                                />
                            )}
                            {user?.name || 'Profile'}
                        </Link>
                        <button
                            onClick={handleLogout}
                            className="text-white bg-red-700 hover:bg-red-800 focus:ring-4 focus:outline-none focus:ring-red-300 font-medium rounded-lg text-sm px-4 py-2 text-center dark:bg-red-600 dark:hover:bg-red-700 dark:focus:ring-red-900"
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default UserNavbar;
