package com.scm.dto;

import lombok.*;

/**
 * DTO for social link
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SocialLinkDto {

    private Long id;
    private String link;
    private String title;
}
