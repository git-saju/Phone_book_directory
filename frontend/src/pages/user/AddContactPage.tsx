
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { ContactData } from '../../types';
import { ContactService } from '../../services/ContactService';
import { FaUserPlus, FaCamera, FaStar } from "react-icons/fa";
import toast from 'react-hot-toast';

const AddContactPage = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);

    const [formData, setFormData] = useState<ContactData>({
        name: '',
        email: '',
        phoneNumber: '',
        address: '',
        description: '',
        websiteLink: '',
        linkedInLink: '',
        favorite: false,
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;
        setFormData({
            ...formData,
            [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
        });
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setImageFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            let response;
            if (imageFile) {
                response = await ContactService.createContactWithImage(formData, imageFile);
            } else {
                response = await ContactService.createContact(formData);
            }

            if (response.success) {
                toast.success('Contact added successfully!');
                navigate('/user/contacts');
            } else {
                toast.error(response.message || 'Failed to add contact');
            }
        } catch (error: any) {
            console.error('Error adding contact:', error);
            toast.error(error.response?.data?.message || 'Failed to add contact');
        } finally {
            setLoading(false);
        }
    };

    const handleReset = () => {
        setFormData({
            name: '',
            email: '',
            phoneNumber: '',
            address: '',
            description: '',
            websiteLink: '',
            linkedInLink: '',
            favorite: false,
        });
        setImageFile(null);
        setImagePreview(null);
    };

    return (
        <div className="p-6">
            <div className="max-w-3xl mx-auto">
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                    <h2 className="text-2xl font-bold mb-6 dark:text-white flex items-center gap-2">
                        <FaUserPlus className="text-blue-500" /> Add New Contact
                    </h2>

                    <form onSubmit={handleSubmit}>
                        {/* Image Upload */}
                        <div className="mb-6 flex justify-center">
                            <div className="relative">
                                <img
                                    src={imagePreview || (formData.name ? `https://ui-avatars.com/api/?name=${encodeURIComponent(formData.name)}&background=random&size=200` : "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png")}
                                    alt="Contact"
                                    className="w-32 h-32 rounded-full object-cover border-4 border-gray-200 dark:border-gray-600 bg-gray-100"
                                    onError={(e) => {
                                        const target = e.target as HTMLImageElement;
                                        target.src = "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png";
                                    }}
                                />
                                <label className="absolute bottom-0 right-0 bg-blue-500 hover:bg-blue-600 text-white rounded-full p-2 cursor-pointer shadow-lg transition">
                                    <input
                                        type="file"
                                        accept="image/*"
                                        className="hidden"
                                        onChange={handleImageChange}
                                    />
                                    <FaCamera />
                                </label>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* Name */}
                            <div>
                                <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Name *</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                    placeholder="Contact name"
                                    required
                                />
                            </div>

                            {/* Email */}
                            <div>
                                <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                    placeholder="contact@example.com"
                                />
                            </div>

                            {/* Phone */}
                            <div>
                                <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Phone Number</label>
                                <input
                                    type="text"
                                    name="phoneNumber"
                                    value={formData.phoneNumber || ''}
                                    onChange={handleChange}
                                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                    placeholder="9876543210"
                                />
                            </div>

                            {/* Address */}
                            <div>
                                <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Address</label>
                                <input
                                    type="text"
                                    name="address"
                                    value={formData.address || ''}
                                    onChange={handleChange}
                                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                    placeholder="City, Country"
                                />
                            </div>

                            {/* Website */}
                            <div>
                                <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Website</label>
                                <input
                                    type="url"
                                    name="websiteLink"
                                    value={formData.websiteLink || ''}
                                    onChange={handleChange}
                                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                    placeholder="https://example.com"
                                />
                            </div>

                            {/* LinkedIn */}
                            <div>
                                <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">LinkedIn</label>
                                <input
                                    type="url"
                                    name="linkedInLink"
                                    value={formData.linkedInLink || ''}
                                    onChange={handleChange}
                                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                    placeholder="https://linkedin.com/in/username"
                                />
                            </div>
                        </div>

                        {/* Description */}
                        <div className="mt-4">
                            <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Description</label>
                            <textarea
                                name="description"
                                rows={3}
                                value={formData.description || ''}
                                onChange={handleChange}
                                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                placeholder="Notes about this contact..."
                            />
                        </div>

                        {/* Favorite Checkbox */}
                        <div className="mt-4 flex items-center">
                            <input
                                type="checkbox"
                                name="favorite"
                                id="favorite"
                                checked={formData.favorite || false}
                                onChange={handleChange}
                                className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                            />
                            <label htmlFor="favorite" className="ml-2 text-sm font-medium text-gray-900 dark:text-white flex items-center gap-1">
                                <FaStar className="text-yellow-400" /> Add to favorites
                            </label>
                        </div>

                        {/* Buttons */}
                        <div className="mt-6 flex justify-center gap-4">
                            <button
                                type="submit"
                                disabled={loading}
                                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg disabled:opacity-50"
                            >
                                {loading ? 'Adding...' : 'Add Contact'}
                            </button>
                            <button
                                type="button"
                                onClick={handleReset}
                                className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-2 rounded-lg"
                            >
                                Reset
                            </button>
                            <button
                                type="button"
                                onClick={() => navigate('/user/contacts')}
                                className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-2 rounded-lg"
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AddContactPage;
