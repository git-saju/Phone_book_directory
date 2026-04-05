
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import type { ContactData } from '../../types';
import { ContactService } from '../../services/ContactService';
import { EmailService } from '../../services/EmailService';
import { FaStar, FaRegStar, FaPen, FaTrash, FaEnvelope, FaGlobe, FaLinkedin } from "react-icons/fa";
import toast from 'react-hot-toast';

const ContactsPage = () => {
    const navigate = useNavigate();
    const [contacts, setContacts] = useState<ContactData[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchKeyword, setSearchKeyword] = useState('');
    const [currentPage, setCurrentPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [sortBy, setSortBy] = useState('name');
    const [sortDir, setSortDir] = useState('asc');
    const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
    const pageSize = 10;

    // Email modal state
    const [showEmailModal, setShowEmailModal] = useState(false);
    const [emailTo, setEmailTo] = useState('');
    const [emailSubject, setEmailSubject] = useState('');
    const [emailMessage, setEmailMessage] = useState('');
    const [sendingEmail, setSendingEmail] = useState(false);
    const [selectedContactName, setSelectedContactName] = useState('');

    useEffect(() => {
        loadContacts();
    }, [currentPage, sortBy, sortDir, showFavoritesOnly]);

    const loadContacts = async () => {
        setLoading(true);
        try {
            let response;
            if (showFavoritesOnly) {
                response = await ContactService.getFavoriteContacts(currentPage, pageSize, sortBy, sortDir);
            } else {
                response = await ContactService.getContacts(currentPage, pageSize, sortBy, sortDir);
            }

            if (response.success && response.data) {
                setContacts(response.data.contacts);
                setTotalPages(response.data.totalPages);
            }
        } catch (error) {
            console.error('Failed to load contacts:', error);
            toast.error('Failed to load contacts');
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = async () => {
        if (!searchKeyword.trim()) {
            loadContacts();
            return;
        }

        setLoading(true);
        try {
            const response = await ContactService.searchContacts(searchKeyword, 'all', 0, pageSize, sortBy, sortDir);
            if (response.success && response.data) {
                setContacts(response.data.contacts);
                setTotalPages(response.data.totalPages);
                setCurrentPage(0);
            }
        } catch (error) {
            console.error('Search failed:', error);
            toast.error('Search failed');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (contactId: string) => {
        if (!confirm('Are you sure you want to delete this contact?')) return;

        try {
            const response = await ContactService.deleteContact(contactId);
            if (response.success) {
                toast.success('Contact deleted');
                loadContacts();
            }
        } catch (error) {
            console.error('Delete failed:', error);
            toast.error('Failed to delete contact');
        }
    };

    const handleToggleFavorite = async (contactId: string) => {
        try {
            const response = await ContactService.toggleFavorite(contactId);
            if (response.success) {
                toast.success(response.message);
                loadContacts();
            }
        } catch (error) {
            console.error('Toggle favorite failed:', error);
            toast.error('Failed to update favorite status');
        }
    };

    const openEmailModal = (contact: ContactData) => {
        if (!contact.email) {
            toast.error('This contact has no email address');
            return;
        }
        setEmailTo(contact.email);
        setSelectedContactName(contact.name);
        setEmailSubject('');
        setEmailMessage('');
        setShowEmailModal(true);
    };

    const handleSendEmail = async () => {
        if (!emailSubject.trim() || !emailMessage.trim()) {
            toast.error('Please enter subject and message');
            return;
        }

        setSendingEmail(true);
        try {
            await EmailService.sendEmail({
                to: emailTo,
                subject: emailSubject,
                message: emailMessage,
            });
            toast.success(`Email sent to ${selectedContactName}!`);
            setShowEmailModal(false);
            setEmailSubject('');
            setEmailMessage('');
        } catch (error) {
            console.error('Failed to send email:', error);
            toast.error('Failed to send email');
        } finally {
            setSendingEmail(false);
        }
    };

    return (
        <div className="p-6">
            {/* Header */}
            <div className="flex flex-wrap justify-between items-center mb-6 gap-4">
                <h1 className="text-2xl font-bold dark:text-white">
                    {showFavoritesOnly ? '⭐ Favorite Contacts' : '📋 All Contacts'}
                </h1>
                <button
                    onClick={() => navigate('/user/contacts/add')}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2"
                >
                    ➕ Add Contact
                </button>
            </div>

            {/* Filters and Search */}
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 mb-6 shadow-lg">
                <div className="flex flex-wrap gap-4 items-center">
                    {/* Search */}
                    <div className="flex-1 min-w-[200px]">
                        <input
                            type="text"
                            placeholder="Search contacts..."
                            value={searchKeyword}
                            onChange={(e) => setSearchKeyword(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                        />
                    </div>
                    <button
                        onClick={handleSearch}
                        className="bg-green-600 hover:bg-green-700 text-white px-4 py-2.5 rounded-lg"
                    >
                        🔍 Search
                    </button>

                    {/* Sort */}
                    <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    >
                        <option value="name">Sort by Name</option>
                        <option value="email">Sort by Email</option>
                        <option value="phoneNumber">Sort by Phone</option>
                    </select>

                    <button
                        onClick={() => setSortDir(sortDir === 'asc' ? 'desc' : 'asc')}
                        className="bg-gray-500 hover:bg-gray-600 text-white px-3 py-2.5 rounded-lg"
                    >
                        {sortDir === 'asc' ? '↑ Asc' : '↓ Desc'}
                    </button>

                    {/* Favorites Toggle */}
                    <button
                        onClick={() => {
                            setShowFavoritesOnly(!showFavoritesOnly);
                            setCurrentPage(0);
                        }}
                        className={`px-4 py-2.5 rounded-lg ${showFavoritesOnly ? 'bg-yellow-500 hover:bg-yellow-600' : 'bg-gray-400 hover:bg-gray-500'} text-white`}
                    >
                        ⭐ Favorites
                    </button>
                </div>
            </div>

            {/* Contacts Table */}
            {loading ? (
                <div className="text-center py-10 dark:text-white">Loading...</div>
            ) : contacts.length === 0 ? (
                <div className="text-center py-10 bg-white dark:bg-gray-800 rounded-lg shadow">
                    <p className="text-xl text-gray-500 dark:text-gray-400">No contacts found</p>
                    <button
                        onClick={() => navigate('/user/contacts/add')}
                        className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
                    >
                        Add your first contact
                    </button>
                </div>
            ) : (
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
                    <table className="w-full">
                        <thead className="bg-gray-50 dark:bg-gray-700">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Contact</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Email</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Phone</th>
                                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                            {contacts.map((contact) => (
                                <tr key={contact.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <img
                                                src={contact.picture || `https://ui-avatars.com/api/?name=${encodeURIComponent(contact.name)}&background=random`}
                                                alt={contact.name}
                                                className="w-10 h-10 rounded-full object-cover mr-3 bg-gray-100"
                                                onError={(e) => {
                                                    const target = e.target as HTMLImageElement;
                                                    target.src = "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png";
                                                }}
                                            />
                                            <div>
                                                <div className="text-sm font-medium text-gray-900 dark:text-white flex items-center gap-2">
                                                    {contact.name}
                                                    {contact.favorite && <FaStar className="text-yellow-400" />}
                                                </div>
                                                <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">{contact.address || 'No address'}</div>
                                                <div className="flex items-center gap-3">
                                                    {contact.websiteLink && (
                                                        <a
                                                            href={contact.websiteLink}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="text-gray-400 hover:text-blue-500 transition-colors"
                                                            title="Website"
                                                        >
                                                            <FaGlobe />
                                                        </a>
                                                    )}
                                                    {contact.linkedInLink && (
                                                        <a
                                                            href={contact.linkedInLink}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="text-gray-400 hover:text-blue-700 transition-colors"
                                                            title="LinkedIn"
                                                        >
                                                            <FaLinkedin />
                                                        </a>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                                        {contact.email || '-'}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                                        {contact.phoneNumber || '-'}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-center">
                                        <div className="flex justify-center gap-2">
                                            <button
                                                onClick={() => handleToggleFavorite(contact.id!)}
                                                className="text-yellow-500 hover:text-yellow-600 transition-colors p-1 rounded hover:bg-yellow-50 dark:hover:bg-gray-700"
                                                title={contact.favorite ? "Remove from favorites" : "Add to favorites"}
                                            >
                                                {contact.favorite ? <FaStar size={18} /> : <FaRegStar size={18} />}
                                            </button>
                                            <button
                                                onClick={() => navigate(`/user/contacts/edit/${contact.id}`)}
                                                className="text-blue-500 hover:text-blue-600 transition-colors p-1 rounded hover:bg-blue-50 dark:hover:bg-gray-700"
                                                title="Edit"
                                            >
                                                <FaPen size={16} />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(contact.id!)}
                                                className="text-red-500 hover:text-red-600 transition-colors p-1 rounded hover:bg-red-50 dark:hover:bg-gray-700"
                                                title="Delete"
                                            >
                                                <FaTrash size={16} />
                                            </button>
                                            <button
                                                onClick={() => openEmailModal(contact)}
                                                className="text-green-500 hover:text-green-600 transition-colors p-1 rounded hover:bg-green-50 dark:hover:bg-gray-700"
                                                title="Send Email"
                                            >
                                                <FaEnvelope size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="flex justify-center items-center gap-4 mt-6">
                    <button
                        onClick={() => setCurrentPage(Math.max(0, currentPage - 1))}
                        disabled={currentPage === 0}
                        className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg disabled:opacity-50"
                    >
                        ← Previous
                    </button>
                    <span className="text-gray-700 dark:text-gray-300">
                        Page {currentPage + 1} of {totalPages}
                    </span>
                    <button
                        onClick={() => setCurrentPage(Math.min(totalPages - 1, currentPage + 1))}
                        disabled={currentPage === totalPages - 1}
                        className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg disabled:opacity-50"
                    >
                        Next →
                    </button>
                </div>
            )}

            {/* Email Modal */}
            {showEmailModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl p-6 w-full max-w-lg mx-4">
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                            📧 Send Email to {selectedContactName}
                        </h2>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                    To
                                </label>
                                <input
                                    type="email"
                                    value={emailTo}
                                    disabled
                                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                    Subject *
                                </label>
                                <input
                                    type="text"
                                    value={emailSubject}
                                    onChange={(e) => setEmailSubject(e.target.value)}
                                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                                    placeholder="Enter email subject"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                    Message *
                                </label>
                                <textarea
                                    value={emailMessage}
                                    onChange={(e) => setEmailMessage(e.target.value)}
                                    rows={6}
                                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                                    placeholder="Enter your message"
                                />
                            </div>
                        </div>

                        <div className="flex gap-4 mt-6">
                            <button
                                onClick={() => setShowEmailModal(false)}
                                className="flex-1 px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleSendEmail}
                                disabled={sendingEmail}
                                className="flex-1 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {sendingEmail ? 'Sending...' : 'Send Email'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ContactsPage;

