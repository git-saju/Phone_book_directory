package com.scm.controllers;

import com.scm.dto.*;
import com.scm.entities.User;
import com.scm.security.JwtUtil;
import com.scm.services.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.DisabledException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

/**
 * Authentication controller for registration, login, and email verification
 */
@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@Slf4j
@CrossOrigin
public class AuthController {

    private final UserService userService;
    private final AuthenticationManager authenticationManager;
    private final JwtUtil jwtUtil;

    /**
     * Register a new user
     * POST /api/auth/signup
     */
    @PostMapping("/signup")
    public ResponseEntity<ApiResponse<UserResponseDto>> registerUser(@Valid @RequestBody UserRegisterDto registerDto) {
        log.info("Registration request received for email: {}", registerDto.getEmail());

        User user = userService.registerUser(registerDto);
        UserResponseDto responseDto = userService.toResponseDto(user);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success(
                        "Registration successful! Please check your email to verify your account.",
                        responseDto));
    }

    /**
     * Verify email with token
     * GET /api/auth/verify?token=xxx
     */
    @GetMapping("/verify")
    public ResponseEntity<String> verifyEmail(@RequestParam String token) {
        log.info("Email verification request received with token");

        boolean verified = userService.verifyEmail(token);

        if (verified) {
            // Return HTML page for successful verification
            String successHtml = """
                    <!DOCTYPE html>
                    <html>
                    <head>
                        <title>Email Verified</title>
                        <style>
                            body { font-family: Arial, sans-serif; display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); }
                            .container { text-align: center; background: white; padding: 50px; border-radius: 10px; box-shadow: 0 10px 30px rgba(0,0,0,0.2); }
                            h1 { color: #28a745; }
                            p { color: #666; }
                            a { display: inline-block; margin-top: 20px; padding: 15px 30px; background: #667eea; color: white; text-decoration: none; border-radius: 5px; }
                            a:hover { background: #5a67d8; }
                        </style>
                    </head>
                    <body>
                        <div class="container">
                            <h1>✅ Email Verified Successfully!</h1>
                            <p>Your email has been verified. You can now log in to your account.</p>
                            <a href="http://localhost:5173/login">Go to Login</a>
                        </div>
                    </body>
                    </html>
                    """;
            return ResponseEntity.ok().header("Content-Type", "text/html").body(successHtml);
        } else {
            String errorHtml = """
                    <!DOCTYPE html>
                    <html>
                    <head>
                        <title>Verification Failed</title>
                        <style>
                            body { font-family: Arial, sans-serif; display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); }
                            .container { text-align: center; background: white; padding: 50px; border-radius: 10px; box-shadow: 0 10px 30px rgba(0,0,0,0.2); }
                            h1 { color: #dc3545; }
                            p { color: #666; }
                            a { display: inline-block; margin-top: 20px; padding: 15px 30px; background: #667eea; color: white; text-decoration: none; border-radius: 5px; }
                        </style>
                    </head>
                    <body>
                        <div class="container">
                            <h1>❌ Verification Failed</h1>
                            <p>The verification link is invalid or has expired.</p>
                            <a href="http://localhost:5173/register">Register Again</a>
                        </div>
                    </body>
                    </html>
                    """;
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .header("Content-Type", "text/html")
                    .body(errorHtml);
        }
    }

    /**
     * Login user and return JWT token
     * POST /api/auth/login
     */
    @PostMapping("/login")
    public ResponseEntity<ApiResponse<JwtResponseDto>> loginUser(@Valid @RequestBody LoginDto loginDto) {
        log.info("Login request received for email: {}", loginDto.getEmail());

        try {
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(loginDto.getEmail(), loginDto.getPassword()));

            User user = (User) authentication.getPrincipal();

            // TODO: Re-enable email verification when SMTP is configured
            // Check if email is verified (disabled for development)
            if (!user.isEmailVerified()) {
                return ResponseEntity
                        .status(HttpStatus.FORBIDDEN)
                        .body(ApiResponse.error("Please verify your email before logging in"));
            }

            String token = jwtUtil.generateToken(user);
            UserResponseDto userDto = userService.toResponseDto(user);

            JwtResponseDto jwtResponse = new JwtResponseDto(token, userDto);

            log.info("Login successful for user: {}", user.getEmail());

            return ResponseEntity.ok(ApiResponse.success("Login successful", jwtResponse));

        } catch (DisabledException e) {
            log.warn("Login attempt for disabled account: {}", loginDto.getEmail());
            return ResponseEntity
                    .status(HttpStatus.FORBIDDEN)
                    .body(ApiResponse.error("Please verify your email before logging in"));
        } catch (BadCredentialsException e) {
            log.warn("Invalid login credentials for: {}", loginDto.getEmail());
            return ResponseEntity
                    .status(HttpStatus.UNAUTHORIZED)
                    .body(ApiResponse.error("Invalid email or password"));
        }
    }

    /**
     * Get current authenticated user
     * GET /api/auth/me
     */
    @GetMapping("/me")
    public ResponseEntity<ApiResponse<UserResponseDto>> getCurrentUser(Authentication authentication) {
        if (authentication == null || !authentication.isAuthenticated()) {
            return ResponseEntity
                    .status(HttpStatus.UNAUTHORIZED)
                    .body(ApiResponse.error("Not authenticated"));
        }

        User user = (User) authentication.getPrincipal();
        UserResponseDto userDto = userService.toResponseDto(user);

        return ResponseEntity.ok(ApiResponse.success("User retrieved successfully", userDto));
    }

    /**
     * Resend verification email
     * POST /api/auth/resend-verification
     */
    @PostMapping("/resend-verification")
    public ResponseEntity<ApiResponse<Void>> resendVerificationEmail(@RequestParam String email) {
        log.info("Resend verification email request for: {}", email);

        try {
            userService.resendVerificationEmail(email);
            return ResponseEntity.ok(ApiResponse.success("Verification email sent successfully"));
        } catch (IllegalStateException e) {
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body(ApiResponse.error(e.getMessage()));
        }
    }

    /**
     * Check if email exists
     * GET /api/auth/check-email
     */
    @GetMapping("/check-email")
    public ResponseEntity<ApiResponse<Boolean>> checkEmail(@RequestParam String email) {
        boolean exists = userService.existsByEmail(email);
        return ResponseEntity.ok(ApiResponse.success("Email check completed", exists));
    }
}
