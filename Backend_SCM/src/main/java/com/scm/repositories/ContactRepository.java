package com.scm.repositories;

import com.scm.entities.Contact;
import com.scm.entities.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Repository for Contact entity operations with pagination support
 */
@Repository
public interface ContactRepository extends JpaRepository<Contact, String> {

    // Find all contacts by user
    Page<Contact> findByUser(User user, Pageable pageable);

    List<Contact> findByUser(User user);

    // Find favorite contacts by user
    Page<Contact> findByUserAndFavoriteTrue(User user, Pageable pageable);

    List<Contact> findByUserAndFavoriteTrue(User user);

    // Search contacts by name
    @Query("SELECT c FROM Contact c WHERE c.user = :user AND LOWER(c.name) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    Page<Contact> searchByName(@Param("user") User user, @Param("keyword") String keyword, Pageable pageable);

    // Search contacts by email
    @Query("SELECT c FROM Contact c WHERE c.user = :user AND LOWER(c.email) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    Page<Contact> searchByEmail(@Param("user") User user, @Param("keyword") String keyword, Pageable pageable);

    // Search contacts by phone
    @Query("SELECT c FROM Contact c WHERE c.user = :user AND c.phoneNumber LIKE CONCAT('%', :keyword, '%')")
    Page<Contact> searchByPhone(@Param("user") User user, @Param("keyword") String keyword, Pageable pageable);

    // General search across name, email, phone
    @Query("SELECT c FROM Contact c WHERE c.user = :user AND " +
            "(LOWER(c.name) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
            "LOWER(c.email) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
            "c.phoneNumber LIKE CONCAT('%', :keyword, '%'))")
    Page<Contact> searchContacts(@Param("user") User user, @Param("keyword") String keyword, Pageable pageable);

    // Count contacts by user
    long countByUser(User user);

    // Count favorite contacts by user
    long countByUserAndFavoriteTrue(User user);
}
