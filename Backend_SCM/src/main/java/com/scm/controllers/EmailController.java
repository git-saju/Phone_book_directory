package com.scm.controllers;

import com.scm.dto.ApiResponse;
import com.scm.dto.EmailDto;
import com.scm.entities.User;
import com.scm.services.EmailService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

/**
 * Email controller for sending direct emails to contacts
 */
@RestController
@RequestMapping("/api/email")
@RequiredArgsConstructor
@Slf4j
@CrossOrigin
public class EmailController {

    private final EmailService emailService;

    /**
     * Send direct email to a contact
     * POST /api/email/send
     */
    @PostMapping("/send")
    public ResponseEntity<ApiResponse<Void>> sendEmail(
            Authentication authentication,
            @Valid @RequestBody EmailDto emailDto) {

        User user = (User) authentication.getPrincipal();
        log.info("Send email request from user: {} to: {}", user.getEmail(), emailDto.getTo());

        try {
            emailService.sendDirectEmail(
                    emailDto.getTo(),
                    emailDto.getSubject(),
                    emailDto.getMessage(),
                    user.getName());

            return ResponseEntity.ok(ApiResponse.success("Email sent successfully"));

        } catch (Exception e) {
            log.error("Failed to send email to: {}", emailDto.getTo(), e);
            return ResponseEntity
                    .internalServerError()
                    .body(ApiResponse.error("Failed to send email: " + e.getMessage()));
        }
    }

    /**
     * Send simple text email
     * POST /api/email/send-simple
     */
    @PostMapping("/send-simple")
    public ResponseEntity<ApiResponse<Void>> sendSimpleEmail(
            Authentication authentication,
            @RequestParam String to,
            @RequestParam String subject,
            @RequestParam String body) {

        User user = (User) authentication.getPrincipal();
        log.info("Simple email request from user: {} to: {}", user.getEmail(), to);

        try {
            emailService.sendSimpleEmail(to, subject, body);
            return ResponseEntity.ok(ApiResponse.success("Email sent successfully"));
        } catch (Exception e) {
            log.error("Failed to send simple email to: {}", to, e);
            return ResponseEntity
                    .internalServerError()
                    .body(ApiResponse.error("Failed to send email: " + e.getMessage()));
        }
    }
}
