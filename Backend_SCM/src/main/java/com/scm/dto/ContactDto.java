package com.scm.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.*;

import java.util.ArrayList;
import java.util.List;

/**
 * DTO for contact creation and update
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ContactDto {

    private String id;

    @NotBlank(message = "Contact name is required")
    private String name;

    private String email;
    private String phoneNumber;
    private String address;
    private String picture;
    private String description;
    private boolean favorite;
    private String websiteLink;
    private String linkedInLink;
    private String cloudinaryImagePublicId;

    @Builder.Default
    private List<SocialLinkDto> links = new ArrayList<>();
}
