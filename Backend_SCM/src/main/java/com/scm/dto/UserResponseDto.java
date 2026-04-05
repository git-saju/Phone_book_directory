package com.scm.dto;

import com.scm.entities.Providers;
import lombok.*;

/**
 * DTO for user response (without sensitive data)
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserResponseDto {

    private String userId;
    private String name;
    private String email;
    private String about;
    private String profilePic;
    private String phoneNumber;
    private boolean enabled;
    private boolean emailVerified;
    private boolean phoneVerified;
    private Providers provider;
}
