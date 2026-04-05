package com.scm.dto;

import lombok.*;

/**
 * DTO for JWT authentication response
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class JwtResponseDto {

    private String token;
    private String tokenType = "Bearer";
    private UserResponseDto user;

    public JwtResponseDto(String token, UserResponseDto user) {
        this.token = token;
        this.user = user;
    }
}
