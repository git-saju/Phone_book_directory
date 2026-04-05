
import { useState, useEffect } from 'react';
import type { UserData } from '../../types';
import { UserService } from '../../services/UserService';
import { ContactService } from '../../services/ContactService';
import toast from 'react-hot-toast';

const ProfilePage = () => {
    const [user, setUser] = useState<UserData | null>(null);
    const [stats, setStats] = useState({ totalContacts: 0, favoriteContacts: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadProfile();
        loadStats();
    }, []);

    const loadProfile = async () => {
        try {
            // First try to get from localStorage
            const localUser = UserService.getCurrentUser();
            if (localUser) {
                setUser(localUser);
            }

            // Then refresh from API
            const response = await UserService.getProfile();
            if (response.success && response.data) {
                setUser(response.data);
            }
        } catch (error) {
            console.error('Failed to load profile:', error);
            // Fallback to localStorage data
            const localUser = UserService.getCurrentUser();
            if (localUser) {
                setUser(localUser);
            }
        } finally {
            setLoading(false);
        }
    };

    const loadStats = async () => {
        try {
            const response = await ContactService.getStats();
            if (response.success && response.data) {
                setStats(response.data);
            }
        } catch (error) {
            console.error('Failed to load stats:', error);
        }
    };

    const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        try {
            toast.loading('Uploading picture...');
            const response = await UserService.uploadProfilePicture(file);
            if (response.success && response.data) {
                setUser(response.data);
                toast.dismiss();
                toast.success('Profile picture updated!');
            }
        } catch (error) {
            toast.dismiss();
            toast.error('Failed to upload picture');
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center pt-10">
                <div className="text-xl dark:text-white">Loading...</div>
            </div>
        );
    }

    if (!user) {
        return (
            <div className="flex items-center justify-center pt-10">
                <div className="text-xl dark:text-white">Please login to view profile</div>
            </div>
        );
    }

    return (
        <div className="flex items-center justify-center pt-10">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg max-w-2xl w-full">
                <div className="flex flex-col items-center">
                    {/* Profile Picture with Upload */}
                    <div className="relative group">
                        <img
                            src={user.profilePic || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name || 'User')}&background=random&size=200`}
                            alt={user.name}
                            className="w-44 h-44 rounded-full shadow-lg object-cover mb-4 bg-gray-100"
                            onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                target.src = "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png";
                            }}
                        />
                        <label className="absolute bottom-4 right-0 bg-blue-500 hover:bg-blue-600 text-white rounded-full p-2 cursor-pointer shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
                            <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={handleImageUpload}
                            />
                            📷
                        </label>
                    </div>

                    <h2 className="text-2xl font-semibold mb-2 dark:text-white">{user.name}</h2>
                    <p className="text-gray-600 dark:text-gray-300 mb-2">{user.email}</p>
                    <p className="text-gray-600 dark:text-gray-300 mb-2">{user.phoneNumber || 'No phone number'}</p>
                    <p className="text-gray-600 dark:text-gray-400 mb-4 text-center">{user.about || 'No bio added yet'}</p>

                    <div className="w-full flex justify-between px-10 mb-4">
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            Email Verified: <span className={`font-medium ${user.emailVerified ? 'text-green-600' : 'text-red-600'}`}>{user.emailVerified ? 'YES' : 'NO'}</span>
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            Phone Verified: <span className={`font-medium ${user.phoneVerified ? 'text-green-600' : 'text-red-600'}`}>{user.phoneVerified ? 'YES' : 'NO'}</span>
                        </p>
                    </div>

                    {/* Stats */}
                    <div className="w-full flex justify-around mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                        <div className="text-center">
                            <p className="text-2xl font-bold text-blue-600">{stats.totalContacts}</p>
                            <p className="text-sm text-gray-500">Total Contacts</p>
                        </div>
                        <div className="text-center">
                            <p className="text-2xl font-bold text-yellow-500">{stats.favoriteContacts}</p>
                            <p className="text-sm text-gray-500">Favorites</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;
