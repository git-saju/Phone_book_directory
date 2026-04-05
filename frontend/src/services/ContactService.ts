import api from './api';
import type { ContactData, ContactsPageResponse, ContactStats, ApiResponse } from '../types';

export const ContactService = {
    // Create a new contact
    createContact: async (contactData: ContactData): Promise<ApiResponse<ContactData>> => {
        const response = await api.post('/contacts', contactData);
        return response.data;
    },

    // Create contact with image
    createContactWithImage: async (contactData: ContactData, image: File): Promise<ApiResponse<ContactData>> => {
        const formData = new FormData();
        formData.append('contact', new Blob([JSON.stringify(contactData)], { type: 'application/json' }));
        formData.append('image', image);

        const response = await api.post('/contacts/with-image', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    },

    // Get all contacts with pagination
    getContacts: async (
        page: number = 0,
        size: number = 10,
        sortBy: string = 'name',
        sortDir: string = 'asc'
    ): Promise<ApiResponse<ContactsPageResponse>> => {
        const response = await api.get(`/contacts?page=${page}&size=${size}&sortBy=${sortBy}&sortDir=${sortDir}`);
        return response.data;
    },

    // Get all contacts without pagination
    getAllContacts: async (): Promise<ApiResponse<ContactData[]>> => {
        const response = await api.get('/contacts/all');
        return response.data;
    },

    // Get contact by ID
    getContactById: async (contactId: string): Promise<ApiResponse<ContactData>> => {
        const response = await api.get(`/contacts/${contactId}`);
        return response.data;
    },

    // Update contact
    updateContact: async (contactId: string, contactData: ContactData): Promise<ApiResponse<ContactData>> => {
        const response = await api.put(`/contacts/${contactId}`, contactData);
        return response.data;
    },

    // Update contact image
    updateContactImage: async (contactId: string, image: File): Promise<ApiResponse<ContactData>> => {
        const formData = new FormData();
        formData.append('image', image);

        const response = await api.put(`/contacts/${contactId}/image`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    },

    // Delete contact
    deleteContact: async (contactId: string): Promise<ApiResponse<void>> => {
        const response = await api.delete(`/contacts/${contactId}`);
        return response.data;
    },

    // Toggle favorite status
    toggleFavorite: async (contactId: string): Promise<ApiResponse<ContactData>> => {
        const response = await api.put(`/contacts/${contactId}/favorite`);
        return response.data;
    },

    // Get favorite contacts with pagination
    getFavoriteContacts: async (
        page: number = 0,
        size: number = 10,
        sortBy: string = 'name',
        sortDir: string = 'asc'
    ): Promise<ApiResponse<ContactsPageResponse>> => {
        const response = await api.get(`/contacts/favorites?page=${page}&size=${size}&sortBy=${sortBy}&sortDir=${sortDir}`);
        return response.data;
    },

    // Get all favorite contacts
    getAllFavoriteContacts: async (): Promise<ApiResponse<ContactData[]>> => {
        const response = await api.get('/contacts/favorites/all');
        return response.data;
    },

    // Search contacts
    searchContacts: async (
        keyword: string,
        field: string = 'all',
        page: number = 0,
        size: number = 10,
        sortBy: string = 'name',
        sortDir: string = 'asc'
    ): Promise<ApiResponse<ContactsPageResponse>> => {
        const response = await api.get(
            `/contacts/search?keyword=${encodeURIComponent(keyword)}&field=${field}&page=${page}&size=${size}&sortBy=${sortBy}&sortDir=${sortDir}`
        );
        return response.data;
    },

    // Get contact statistics
    getStats: async (): Promise<ApiResponse<ContactStats>> => {
        const response = await api.get('/contacts/stats');
        return response.data;
    },
};

// Re-export types for convenience
export type { ContactData, ContactsPageResponse, ContactStats };
