// User related types
export interface UserRegisterData {
    name: string;
    email: string;
    password: string;
    phoneNumber?: string;
    about?: string;
}

export interface LoginData {
    email: string;
    password: string;
}

export interface UserData {
    userId: string;
    name: string;
    email: string;
    about?: string;
    profilePic?: string;
    phoneNumber?: string;
    enabled: boolean;
    emailVerified: boolean;
    phoneVerified: boolean;
    provider: string;
}

export interface LoginResponse {
    success: boolean;
    message: string;
    data: {
        token: string;
        tokenType: string;
        user: UserData;
    };
}

// Contact related types
export interface SocialLink {
    id?: number;
    link: string;
    title: string;
}

export interface ContactData {
    id?: string;
    name: string;
    email?: string;
    phoneNumber?: string;
    address?: string;
    picture?: string;
    description?: string;
    favorite?: boolean;
    websiteLink?: string;
    linkedInLink?: string;
    links?: SocialLink[];
}

export interface ContactsPageResponse {
    contacts: ContactData[];
    currentPage: number;
    totalItems: number;
    totalPages: number;
    size: number;
    hasNext: boolean;
    hasPrevious: boolean;
}

export interface ContactStats {
    totalContacts: number;
    favoriteContacts: number;
}

// Email related types
export interface EmailData {
    to: string;
    subject: string;
    message: string;
}

// Generic API Response
export interface ApiResponse<T> {
    success: boolean;
    message: string;
    data?: T;
}
