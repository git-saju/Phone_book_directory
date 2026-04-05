package com.scm.controllers;

import com.scm.dto.ApiResponse;
import com.scm.dto.UserResponseDto;
import com.scm.dto.UserUpdateDto;
import com.scm.entities.User;
import com.scm.services.UserService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

/**
 * User controller for profile management
 */
@RestController
@RequestMapping("/api/user")
@RequiredArgsConstructor
@Slf4j
@CrossOrigin
public class UserController {

    private final UserService userService;

    /**
     * Get current user profile
     * GET /api/user/profile
     */
    @GetMapping("/profile")
    public ResponseEntity<ApiResponse<UserResponseDto>> getProfile(Authentication authentication) {
        User user = (User) authentication.getPrincipal();
        UserResponseDto userDto = userService.toResponseDto(user);
        return ResponseEntity.ok(ApiResponse.success("Profile retrieved successfully", userDto));
    }

    /**
     * Update user profile
     * PUT /api/user/profile
     */
    @PutMapping("/profile")
    public ResponseEntity<ApiResponse<UserResponseDto>> updateProfile(
            Authentication authentication,
            @RequestBody UserUpdateDto updateDto) {

        User currentUser = (User) authentication.getPrincipal();
        log.info("Profile update request for user: {}", currentUser.getEmail());

        User updatedUser = userService.updateUser(currentUser.getUserId(), updateDto);
        UserResponseDto userDto = userService.toResponseDto(updatedUser);

        return ResponseEntity.ok(ApiResponse.success("Profile updated successfully", userDto));
    }

    /**
     * Upload profile picture
     * POST /api/user/profile/picture
     */
    @PostMapping("/profile/picture")
    public ResponseEntity<ApiResponse<UserResponseDto>> uploadProfilePicture(
            Authentication authentication,
            @RequestParam("file") MultipartFile file) {

        User currentUser = (User) authentication.getPrincipal();
        log.info("Profile picture upload request for user: {}", currentUser.getEmail());

        User updatedUser = userService.uploadProfilePicture(currentUser.getUserId(), file);
        UserResponseDto userDto = userService.toResponseDto(updatedUser);

        return ResponseEntity.ok(ApiResponse.success("Profile picture uploaded successfully", userDto));
    }

    /**
     * Get user by ID (for admin purposes)
     * GET /api/user/{userId}
     */
    @GetMapping("/{userId}")
    public ResponseEntity<ApiResponse<UserResponseDto>> getUserById(@PathVariable String userId) {
        User user = userService.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        UserResponseDto userDto = userService.toResponseDto(user);
        return ResponseEntity.ok(ApiResponse.success("User retrieved successfully", userDto));
    }
}
