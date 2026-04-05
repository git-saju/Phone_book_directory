package com.scm.exceptions;

/**
 * Exception for user already exists scenarios
 */
public class UserAlreadyExistsException extends RuntimeException {

    public UserAlreadyExistsException(String message) {
        super(message);
    }
}
