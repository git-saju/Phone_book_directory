package com.scm.entities;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;

import java.util.ArrayList;
import java.util.List;

/**
 * Contact entity for storing user's contacts
 */
@Entity
@Table(name = "contacts")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Contact {

    @Id
    private String id;

    @Column(nullable = false)
    private String name;

    private String email;
    private String phoneNumber;

    @Column(length = 500)
    private String address;

    private String picture;

    @Column(length = 1000)
    private String description;

    @Builder.Default
    private boolean favorite = false;

    private String websiteLink;
    private String linkedInLink;

    // Cloudinary public ID for image management
    private String cloudinaryImagePublicId;

    @ManyToOne
    @JoinColumn(name = "user_id")
    @JsonIgnore
    private User user;

    @OneToMany(mappedBy = "contact", cascade = CascadeType.ALL, fetch = FetchType.EAGER, orphanRemoval = true)
    @Builder.Default
    private List<SocialLink> links = new ArrayList<>();
}
