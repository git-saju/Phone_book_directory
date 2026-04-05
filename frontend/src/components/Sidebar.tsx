
import { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
    FaAddressBook,
    FaUser,
    FaPlus,
    FaList,
    FaRightFromBracket
} from 'react-icons/fa6';
import type { UserData } from '../types';
import { UserService } from '../services/UserService';
import toast from 'react-hot-toast';

const Sidebar = ({ isOpen }: { isOpen: boolean }) => {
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

    const SidebarLink = ({ to, icon, label }: { to: string; icon: React.ReactNode; label: string }) => (
        <li>
            <NavLink
                to={to}
                className={({ isActive }) =>
                    `flex items-center p-2 rounded-lg group ${isActive
                        ? 'text-blue-600 bg-blue-100 dark:bg-blue-900 dark:text-blue-200'
                        : 'text-gray-900 hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700'}`
                }
            >
                <span className="w-5 h-5 transition duration-75 group-hover:text-gray-900 dark:group-hover:text-white">
                    {icon}
                </span>
                <span className="ms-3">{label}</span>
            </NavLink>
        </li>
    );

    return (
        <aside
            id="logo-sidebar"
            className={`fixed top-0 left-0 z-40 w-64 h-screen pt-20 transition-transform bg-white border-r border-gray-200 sm:translate-x-0 dark:bg-gray-800 dark:border-gray-700 ${isOpen ? 'translate-x-0' : '-translate-x-full'
                }`}
            aria-label="Sidebar"
        >
            <div className="h-full px-3 pb-4 overflow-y-auto bg-gray-50 dark:bg-gray-800">

                {/* User Info Section */}
                <div className="flex flex-col items-center ps-2.5 mb-8 pt-4">
                    <img
                        src={user?.profilePic || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || 'User')}&background=random&size=100`}
                        className="h-16 w-16 me-3 sm:h-24 sm:w-24 shadow-md rounded-full mb-2 object-cover bg-gray-100"
                        alt="User Profile"
                        onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.src = "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png";
                        }}
                    />
                    <span className="text-gray-500 font-medium dark:text-gray-300">{user?.name || 'User'}</span>
                    <span className="text-sm text-gray-400 dark:text-gray-500">{user?.email}</span>
                    <span className="self-center text-lg font-semibold whitespace-nowrap dark:text-white mt-1">
                        Welcome to SCM
                    </span>
                </div>

                <ul className="space-y-2 font-medium">
                    <SidebarLink to="/user/dashboard" icon={<FaList />} label="Dashboard" />
                    <SidebarLink to="/user/profile" icon={<FaUser />} label="Profile" />
                    <SidebarLink to="/user/contacts/add" icon={<FaPlus />} label="Add Contact" />
                    <SidebarLink to="/user/contacts" icon={<FaAddressBook />} label="Contacts" />

                    <li className="pt-4 border-t border-gray-200 dark:border-gray-700">
                        <button
                            onClick={handleLogout}
                            className="flex items-center p-2 text-red-600 rounded-lg dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 group w-full"
                        >
                            <FaRightFromBracket />
                            <span className="flex-1 ms-3 whitespace-nowrap text-left">Logout</span>
                        </button>
                    </li>
                </ul>
            </div>
        </aside>
    );
};

export default Sidebar;
