package com.scm.services.impl;

import com.scm.dto.UserRegisterDto;
import com.scm.dto.UserResponseDto;
import com.scm.dto.UserUpdateDto;
import com.scm.entities.Providers;
import com.scm.entities.User;
import com.scm.exceptions.ResourceNotFoundException;
import com.scm.exceptions.UserAlreadyExistsException;
import com.scm.repositories.UserRepository;
import com.scm.services.EmailService;
import com.scm.services.ImageService;
import com.scm.services.UserService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.net.InetAddress;
import java.net.NetworkInterface;
import java.net.SocketException;
import java.util.Collections;
import java.util.Enumeration;
import java.util.Optional;
import java.util.UUID;

/**
 * User service implementation
 */
@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final EmailService emailService;
    private final ImageService imageService;

    @Value("${server.port}")
    private int serverPort;

    /**
     * Dynamically resolves the current device's LAN IP address
     * so verification links always use the correct IP.
     */
    private String getDynamicBaseUrl() {
        try {
            Enumeration<NetworkInterface> interfaces = NetworkInterface.getNetworkInterfaces();
            while (interfaces.hasMoreElements()) {
                NetworkInterface networkInterface = interfaces.nextElement();
                if (networkInterface.isLoopback() || !networkInterface.isUp()) {
                    continue;
                }
                Enumeration<InetAddress> addresses = networkInterface.getInetAddresses();
                while (addresses.hasMoreElements()) {
                    InetAddress addr = addresses.nextElement();
                    // Pick the first non-loopback IPv4 address
                    if (addr instanceof java.net.Inet4Address && !addr.isLoopbackAddress()) {
                        String ip = addr.getHostAddress();
                        log.info("Detected device IP: {}", ip);
                        return "http://" + ip + ":" + serverPort;
                    }
                }
            }
        } catch (SocketException e) {
            log.error("Failed to detect device IP, falling back to localhost", e);
        }
        return "http://localhost:" + serverPort;
    }

    @Override
    public User registerUser(UserRegisterDto registerDto) {
        // Check if user already exists
        if (userRepository.existsByEmail(registerDto.getEmail())) {
            throw new UserAlreadyExistsException("User already exists with email: " + registerDto.getEmail());
        }

        // Generate unique ID and email verification token
        String userId = UUID.randomUUID().toString();
        String emailToken = UUID.randomUUID().toString();

        // Create user entity
        User user = User.builder()
                .userId(userId)
                .name(registerDto.getName())
                .email(registerDto.getEmail())
                .password(passwordEncoder.encode(registerDto.getPassword()))
                .phoneNumber(registerDto.getPhoneNumber())
                .about(registerDto.getAbout())
                .enabled(false) // Disabled until email verification
                .emailVerified(false)
                .provider(Providers.SELF)
                .roleList(Collections.singletonList("ROLE_USER"))
                .emailToken(emailToken)
                .build();

        User savedUser = userRepository.save(user);
        log.info("User registered successfully: {}", savedUser.getEmail());

        // Send verification email (dynamically resolves current IP)
        String verificationLink = getDynamicBaseUrl() + "/api/auth/verify?token=" + emailToken;
        emailService.sendVerificationEmail(savedUser.getEmail(), savedUser.getName(), verificationLink);

        return savedUser;
    }

    @Override
    public Optional<User> findByEmail(String email) {
        return userRepository.findByEmail(email);
    }

    @Override
    public Optional<User> findById(String userId) {
        return userRepository.findById(userId);
    }

    @Override
    public boolean verifyEmail(String token) {
        Optional<User> userOptional = userRepository.findByEmailToken(token);

        if (userOptional.isEmpty()) {
            log.warn("Invalid or expired verification token: {}", token);
            return false;
        }

        User user = userOptional.get();
        user.setEnabled(true);
        user.setEmailVerified(true);
        user.setEmailToken(null); // Clear the token after verification

        userRepository.save(user);
        log.info("Email verified successfully for user: {}", user.getEmail());

        return true;
    }

    @Override
    public User updateUser(String userId, UserUpdateDto updateDto) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        if (updateDto.getName() != null && !updateDto.getName().isEmpty()) {
            user.setName(updateDto.getName());
        }
        if (updateDto.getPhoneNumber() != null) {
            user.setPhoneNumber(updateDto.getPhoneNumber());
        }
        if (updateDto.getAbout() != null) {
            user.setAbout(updateDto.getAbout());
        }

        User updatedUser = userRepository.save(user);
        log.info("User updated successfully: {}", updatedUser.getEmail());

        return updatedUser;
    }

    @Override
    public User uploadProfilePicture(String userId, MultipartFile file) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        // Delete old profile picture if exists
        if (user.getProfilePic() != null && !user.getProfilePic().isEmpty()) {
            String publicId = imageService.getPublicIdFromUrl(user.getProfilePic());
            if (publicId != null) {
                imageService.deleteImage(publicId);
            }
        }

        // Upload new profile picture
        String imageUrl = imageService.uploadImage(file, "scm/users");
        user.setProfilePic(imageUrl);

        User updatedUser = userRepository.save(user);
        log.info("Profile picture uploaded for user: {}", updatedUser.getEmail());

        return updatedUser;
    }

    @Override
    public UserResponseDto toResponseDto(User user) {
        return UserResponseDto.builder()
                .userId(user.getUserId())
                .name(user.getName())
                .email(user.getEmail())
                .about(user.getAbout())
                .profilePic(user.getProfilePic())
                .phoneNumber(user.getPhoneNumber())
                .enabled(user.isEnabled())
                .emailVerified(user.isEmailVerified())
                .phoneVerified(user.isPhoneVerified())
                .provider(user.getProvider())
                .build();
    }

    @Override
    public boolean existsByEmail(String email) {
        return userRepository.existsByEmail(email);
    }

    @Override
    public void resendVerificationEmail(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User", "email", email));

        if (user.isEmailVerified()) {
            throw new IllegalStateException("Email is already verified");
        }

        // Generate new token
        String newToken = UUID.randomUUID().toString();
        user.setEmailToken(newToken);
        userRepository.save(user);

        // Send verification email (dynamically resolves current IP)
        String verificationLink = getDynamicBaseUrl() + "/api/auth/verify?token=" + newToken;
        emailService.sendVerificationEmail(user.getEmail(), user.getName(), verificationLink);

        log.info("Verification email resent to: {}", email);
    }
}
