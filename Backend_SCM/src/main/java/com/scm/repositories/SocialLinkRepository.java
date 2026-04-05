package com.scm.repositories;

import com.scm.entities.SocialLink;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Repository for SocialLink entity
 */
@Repository
public interface SocialLinkRepository extends JpaRepository<SocialLink, Long> {
}
