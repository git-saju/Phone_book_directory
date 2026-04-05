package com.scm.exceptions;

/**
 * Exception for email verification failures
 */
public class EmailVerificationException extends RuntimeException {

    public EmailVerificationException(String message) {
        super(message);
    }
}
