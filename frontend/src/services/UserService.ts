import api from './api';
import type { UserRegisterData, LoginData, UserData, LoginResponse, ApiResponse } from '../types';

export const UserService = {
    // Register a new user
    registerUser: async (userData: UserRegisterData): Promise<ApiResponse<UserData>> => {
        const response = await api.post('/auth/signup', userData);
        return response.data;
    },

    // Login user and get JWT token
    loginUser: async (credentials: LoginData): Promise<LoginResponse> => {
        const response = await api.post('/auth/login', credentials);

        // Store token and user data
        if (response.data.success && response.data.data) {
            localStorage.setItem('token', response.data.data.token);
            localStorage.setItem('user_data', JSON.stringify(response.data.data.user));
        }

        return response.data;
    },

    // Logout user
    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user_data');
    },

    // Get current user from localStorage
    getCurrentUser: (): UserData | null => {
        const userData = localStorage.getItem('user_data');
        return userData ? JSON.parse(userData) : null;
    },

    // Check if user is logged in
    isLoggedIn: (): boolean => {
        return !!localStorage.getItem('token');
    },

    // Get current user from API
    getProfile: async (): Promise<ApiResponse<UserData>> => {
        const response = await api.get('/user/profile');
        return response.data;
    },

    // Update user profile
    updateProfile: async (data: { name?: string; phoneNumber?: string; about?: string }): Promise<ApiResponse<UserData>> => {
        const response = await api.put('/user/profile', data);

        // Update stored user data
        if (response.data.success && response.data.data) {
            localStorage.setItem('user_data', JSON.stringify(response.data.data));
        }

        return response.data;
    },

    // Upload profile picture
    uploadProfilePicture: async (file: File): Promise<ApiResponse<UserData>> => {
        const formData = new FormData();
        formData.append('file', file);

        const response = await api.post('/user/profile/picture', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });

        // Update stored user data
        if (response.data.success && response.data.data) {
            localStorage.setItem('user_data', JSON.stringify(response.data.data));
        }

        return response.data;
    },

    // Check if email exists
    checkEmail: async (email: string): Promise<ApiResponse<boolean>> => {
        const response = await api.get(`/auth/check-email?email=${email}`);
        return response.data;
    },

    // Resend verification email
    resendVerificationEmail: async (email: string): Promise<ApiResponse<void>> => {
        const response = await api.post(`/auth/resend-verification?email=${email}`);
        return response.data;
    },
};

// Re-export types for convenience
export type { UserData, UserRegisterData, LoginData, LoginResponse, ApiResponse };
