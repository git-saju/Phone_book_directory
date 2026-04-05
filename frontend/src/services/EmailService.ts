import api from './api';
import type { EmailData, ApiResponse } from '../types';

export const EmailService = {
    // Send direct email to a contact
    sendEmail: async (emailData: EmailData): Promise<ApiResponse<void>> => {
        const response = await api.post('/email/send', emailData);
        return response.data;
    },

    // Send simple email
    sendSimpleEmail: async (to: string, subject: string, body: string): Promise<ApiResponse<void>> => {
        const response = await api.post(`/email/send-simple?to=${encodeURIComponent(to)}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
        return response.data;
    },
};

// Re-export types for convenience
export type { EmailData };
