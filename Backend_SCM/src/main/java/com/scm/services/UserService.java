package com.scm.services;

import com.scm.dto.UserRegisterDto;
import com.scm.dto.UserResponseDto;
import com.scm.dto.UserUpdateDto;
import com.scm.entities.User;
import org.springframework.web.multipart.MultipartFile;

import java.util.Optional;

/**
 * Service interface for User operations
 */
public interface UserService {

    /**
     * Register a new user
     */
    User registerUser(UserRegisterDto registerDto);

    /**
     * Find user by email
     */
    Optional<User> findByEmail(String email);

    /**
     * Find user by ID
     */
    Optional<User> findById(String userId);

    /**
     * Verify user email with token
     */
    boolean verifyEmail(String token);

    /**
     * Update user profile
     */
    User updateUser(String userId, UserUpdateDto updateDto);

    /**
     * Upload user profile picture
     */
    User uploadProfilePicture(String userId, MultipartFile file);

    /**
     * Convert User entity to UserResponseDto
     */
    UserResponseDto toResponseDto(User user);

    /**
     * Check if user exists by email
     */
    boolean existsByEmail(String email);

    /**
     * Resend verification email
     */
    void resendVerificationEmail(String email);
}
