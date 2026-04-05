package com.scm.services;

import com.scm.dto.ContactDto;
import com.scm.entities.Contact;
import com.scm.entities.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

/**
 * Service interface for Contact operations
 */
public interface ContactService {

    /**
     * Create a new contact
     */
    Contact createContact(ContactDto contactDto, User user);

    /**
     * Create contact with image upload
     */
    Contact createContactWithImage(ContactDto contactDto, User user, MultipartFile image);

    /**
     * Update existing contact
     */
    Contact updateContact(String contactId, ContactDto contactDto, User user);

    /**
     * Update contact image
     */
    Contact updateContactImage(String contactId, MultipartFile image, User user);

    /**
     * Delete a contact
     */
    void deleteContact(String contactId, User user);

    /**
     * Get contact by ID
     */
    Contact getContactById(String contactId, User user);

    /**
     * Get all contacts for a user with pagination
     */
    Page<Contact> getContactsByUser(User user, Pageable pageable);

    /**
     * Get all contacts for a user
     */
    List<Contact> getAllContactsByUser(User user);

    /**
     * Get favorite contacts for a user with pagination
     */
    Page<Contact> getFavoriteContacts(User user, Pageable pageable);

    /**
     * Get all favorite contacts for a user
     */
    List<Contact> getAllFavoriteContacts(User user);

    /**
     * Toggle favorite status of a contact
     */
    Contact toggleFavorite(String contactId, User user);

    /**
     * Search contacts by keyword
     */
    Page<Contact> searchContacts(User user, String keyword, String field, Pageable pageable);

    /**
     * Get contact count for user
     */
    long getContactCount(User user);

    /**
     * Get favorite contact count for user
     */
    long getFavoriteCount(User user);

    /**
     * Convert Contact entity to ContactDto
     */
    ContactDto toDto(Contact contact);
}
