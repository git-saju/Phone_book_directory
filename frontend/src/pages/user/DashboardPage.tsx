
import { useState, useEffect } from 'react';
import { UserService } from '../../services/UserService';
import { ContactService } from '../../services/ContactService';
import { useNavigate } from 'react-router-dom';

const DashboardPage = () => {
    const [userName, setUserName] = useState('');
    const [stats, setStats] = useState({ totalContacts: 0, favoriteContacts: 0 });
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            // Get user name
            const user = UserService.getCurrentUser();
            if (user) {
                setUserName(user.name);
            }

            // Get contact stats
            const response = await ContactService.getStats();
            if (response.success && response.data) {
                setStats(response.data);
            }
        } catch (error) {
            console.error('Failed to load dashboard data:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-[80vh]">
                <div className="text-xl dark:text-white">Loading...</div>
            </div>
        );
    }

    return (
        <div className="p-6">
            {/* Welcome Banner */}
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-8 mb-8 text-white shadow-lg">
                <h1 className="text-4xl font-bold mb-2">Welcome back, {userName || 'User'}! 👋</h1>
                <p className="text-lg opacity-90">Manage your contacts with ease.</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-500 dark:text-gray-400 text-sm">Total Contacts</p>
                            <p className="text-3xl font-bold text-blue-600">{stats.totalContacts}</p>
                        </div>
                        <div className="bg-blue-100 dark:bg-blue-900 p-4 rounded-full">
                            <span className="text-3xl">👥</span>
                        </div>
                    </div>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-500 dark:text-gray-400 text-sm">Favorite Contacts</p>
                            <p className="text-3xl font-bold text-yellow-500">{stats.favoriteContacts}</p>
                        </div>
                        <div className="bg-yellow-100 dark:bg-yellow-900 p-4 rounded-full">
                            <span className="text-3xl">⭐</span>
                        </div>
                    </div>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-500 dark:text-gray-400 text-sm">Regular Contacts</p>
                            <p className="text-3xl font-bold text-green-600">{stats.totalContacts - stats.favoriteContacts}</p>
                        </div>
                        <div className="bg-green-100 dark:bg-green-900 p-4 rounded-full">
                            <span className="text-3xl">📇</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
                <h2 className="text-xl font-bold mb-4 dark:text-white">Quick Actions</h2>
                <div className="flex flex-wrap gap-4">
                    <button
                        onClick={() => navigate('/user/contacts/add')}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition-colors"
                    >
                        <span>➕</span> Add New Contact
                    </button>
                    <button
                        onClick={() => navigate('/user/contacts')}
                        className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition-colors"
                    >
                        <span>📋</span> View All Contacts
                    </button>
                    <button
                        onClick={() => navigate('/user/profile')}
                        className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition-colors"
                    >
                        <span>👤</span> My Profile
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;
