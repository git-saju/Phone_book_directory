package com.scm.services;

/**
 * Service interface for email operations
 */
public interface EmailService {

    /**
     * Send verification email to user
     */
    void sendVerificationEmail(String to, String name, String verificationLink);

    /**
     * Send direct email to contact
     */
    void sendDirectEmail(String to, String subject, String message, String fromUserName);

    /**
     * Send simple email
     */
    void sendSimpleEmail(String to, String subject, String body);
}
