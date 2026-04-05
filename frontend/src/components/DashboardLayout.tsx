
import { useState, useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import UserNavbar from './UserNavbar';
import Sidebar from './Sidebar';
import { UserService } from '../services/UserService';

const DashboardLayout = () => {
    const [isSidebarOpen, setSidebarOpen] = useState(false);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        // Check if user is logged in
        if (UserService.isLoggedIn()) {
            setIsAuthenticated(true);
        } else {
            // Redirect to login if not authenticated
            navigate('/login');
        }
        setLoading(false);
    }, [navigate]);

    const toggleSidebar = () => {
        setSidebarOpen(!isSidebarOpen);
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900">
                <div className="text-xl dark:text-white">Loading...</div>
            </div>
        );
    }

    if (!isAuthenticated) {
        return null; // Will redirect to login
    }

    return (
        <div className="flex flex-col min-h-screen dark:bg-gray-900 dark:text-white bg-gray-50">
            <UserNavbar toggleSidebar={toggleSidebar} />

            <Sidebar isOpen={isSidebarOpen} />

            {/* Main Content Area */}
            <div className="sm:ml-64 pt-20 p-4 min-h-screen">
                <Outlet />
            </div>
        </div>
    );
};

export default DashboardLayout;
