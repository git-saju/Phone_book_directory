package com.scm.dto;

import lombok.*;

/**
 * DTO for user profile update
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserUpdateDto {

    private String name;
    private String phoneNumber;
    private String about;
}
