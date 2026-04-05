package com.scm.services.impl;

import com.scm.dto.ContactDto;
import com.scm.dto.SocialLinkDto;
import com.scm.entities.Contact;
import com.scm.entities.SocialLink;
import com.scm.entities.User;
import com.scm.exceptions.ResourceNotFoundException;
import com.scm.repositories.ContactRepository;
import com.scm.services.ContactService;
import com.scm.services.ImageService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.util.ArrayList;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

/**
 * Contact service implementation with CRUD, pagination, and search operations
 */
@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class ContactServiceImpl implements ContactService {

    private final ContactRepository contactRepository;
    private final ImageService imageService;

    @Override
    public Contact createContact(ContactDto contactDto, User user) {
        Contact contact = buildContactFromDto(contactDto, user);
        Contact savedContact = contactRepository.save(contact);
        log.info("Contact created: {} for user: {}", savedContact.getName(), user.getEmail());
        return savedContact;
    }

    @Override
    public Contact createContactWithImage(ContactDto contactDto, User user, MultipartFile image) {
        Contact contact = buildContactFromDto(contactDto, user);

        if (image != null && !image.isEmpty()) {
            String imageUrl = imageService.uploadImage(image, "scm/contacts");
            contact.setPicture(imageUrl);
            contact.setCloudinaryImagePublicId(imageService.getPublicIdFromUrl(imageUrl));
        }

        Contact savedContact = contactRepository.save(contact);
        log.info("Contact created with image: {} for user: {}", savedContact.getName(), user.getEmail());
        return savedContact;
    }

    @Override
    public Contact updateContact(String contactId, ContactDto contactDto, User user) {
        Contact contact = getContactByIdAndUser(contactId, user);

        // Update fields
        if (contactDto.getName() != null) {
            contact.setName(contactDto.getName());
        }
        if (contactDto.getEmail() != null) {
            contact.setEmail(contactDto.getEmail());
        }
        if (contactDto.getPhoneNumber() != null) {
            contact.setPhoneNumber(contactDto.getPhoneNumber());
        }
        if (contactDto.getAddress() != null) {
            contact.setAddress(contactDto.getAddress());
        }
        if (contactDto.getDescription() != null) {
            contact.setDescription(contactDto.getDescription());
        }
        contact.setFavorite(contactDto.isFavorite());
        if (contactDto.getWebsiteLink() != null) {
            contact.setWebsiteLink(contactDto.getWebsiteLink());
        }
        if (contactDto.getLinkedInLink() != null) {
            contact.setLinkedInLink(contactDto.getLinkedInLink());
        }

        // Update social links
        if (contactDto.getLinks() != null) {
            contact.getLinks().clear();
            contactDto.getLinks().forEach(linkDto -> {
                SocialLink link = SocialLink.builder()
                        .link(linkDto.getLink())
                        .title(linkDto.getTitle())
                        .contact(contact)
                        .build();
                contact.getLinks().add(link);
            });
        }

        Contact updatedContact = contactRepository.save(contact);
        log.info("Contact updated: {} for user: {}", updatedContact.getName(), user.getEmail());
        return updatedContact;
    }

    @Override
    public Contact updateContactImage(String contactId, MultipartFile image, User user) {
        Contact contact = getContactByIdAndUser(contactId, user);

        // Delete old image if exists
        if (contact.getCloudinaryImagePublicId() != null) {
            imageService.deleteImage(contact.getCloudinaryImagePublicId());
        }

        // Upload new image
        String imageUrl = imageService.uploadImage(image, "scm/contacts");
        contact.setPicture(imageUrl);
        contact.setCloudinaryImagePublicId(imageService.getPublicIdFromUrl(imageUrl));

        Contact updatedContact = contactRepository.save(contact);
        log.info("Contact image updated: {} for user: {}", updatedContact.getName(), user.getEmail());
        return updatedContact;
    }

    @Override
    public void deleteContact(String contactId, User user) {
        Contact contact = getContactByIdAndUser(contactId, user);

        // Delete image from cloud if exists
        if (contact.getCloudinaryImagePublicId() != null) {
            imageService.deleteImage(contact.getCloudinaryImagePublicId());
        }

        contactRepository.delete(contact);
        log.info("Contact deleted: {} for user: {}", contact.getName(), user.getEmail());
    }

    @Override
    public Contact getContactById(String contactId, User user) {
        return getContactByIdAndUser(contactId, user);
    }

    @Override
    public Page<Contact> getContactsByUser(User user, Pageable pageable) {
        return contactRepository.findByUser(user, pageable);
    }

    @Override
    public List<Contact> getAllContactsByUser(User user) {
        return contactRepository.findByUser(user);
    }

    @Override
    public Page<Contact> getFavoriteContacts(User user, Pageable pageable) {
        return contactRepository.findByUserAndFavoriteTrue(user, pageable);
    }

    @Override
    public List<Contact> getAllFavoriteContacts(User user) {
        return contactRepository.findByUserAndFavoriteTrue(user);
    }

    @Override
    public Contact toggleFavorite(String contactId, User user) {
        Contact contact = getContactByIdAndUser(contactId, user);
        contact.setFavorite(!contact.isFavorite());
        Contact updatedContact = contactRepository.save(contact);
        log.info("Contact favorite toggled: {} is now favorite: {}", updatedContact.getName(),
                updatedContact.isFavorite());
        return updatedContact;
    }

    @Override
    public Page<Contact> searchContacts(User user, String keyword, String field, Pageable pageable) {
        if (keyword == null || keyword.trim().isEmpty()) {
            return contactRepository.findByUser(user, pageable);
        }

        return switch (field != null ? field.toLowerCase() : "all") {
            case "name" -> contactRepository.searchByName(user, keyword, pageable);
            case "email" -> contactRepository.searchByEmail(user, keyword, pageable);
            case "phone" -> contactRepository.searchByPhone(user, keyword, pageable);
            default -> contactRepository.searchContacts(user, keyword, pageable);
        };
    }

    @Override
    public long getContactCount(User user) {
        return contactRepository.countByUser(user);
    }

    @Override
    public long getFavoriteCount(User user) {
        return contactRepository.countByUserAndFavoriteTrue(user);
    }

    @Override
    public ContactDto toDto(Contact contact) {
        List<SocialLinkDto> linkDtos = contact.getLinks().stream()
                .map(link -> SocialLinkDto.builder()
                        .id(link.getId())
                        .link(link.getLink())
                        .title(link.getTitle())
                        .build())
                .collect(Collectors.toList());

        return ContactDto.builder()
                .id(contact.getId())
                .name(contact.getName())
                .email(contact.getEmail())
                .phoneNumber(contact.getPhoneNumber())
                .address(contact.getAddress())
                .picture(contact.getPicture())
                .description(contact.getDescription())
                .favorite(contact.isFavorite())
                .websiteLink(contact.getWebsiteLink())
                .linkedInLink(contact.getLinkedInLink())
                .cloudinaryImagePublicId(contact.getCloudinaryImagePublicId())
                .links(linkDtos)
                .build();
    }

    // Helper methods

    private Contact buildContactFromDto(ContactDto dto, User user) {
        String contactId = dto.getId() != null ? dto.getId() : UUID.randomUUID().toString();

        Contact contact = Contact.builder()
                .id(contactId)
                .name(dto.getName())
                .email(dto.getEmail())
                .phoneNumber(dto.getPhoneNumber())
                .address(dto.getAddress())
                .picture(dto.getPicture())
                .description(dto.getDescription())
                .favorite(dto.isFavorite())
                .websiteLink(dto.getWebsiteLink())
                .linkedInLink(dto.getLinkedInLink())
                .user(user)
                .links(new ArrayList<>())
                .build();

        // Add social links
        if (dto.getLinks() != null) {
            dto.getLinks().forEach(linkDto -> {
                SocialLink link = SocialLink.builder()
                        .link(linkDto.getLink())
                        .title(linkDto.getTitle())
                        .contact(contact)
                        .build();
                contact.getLinks().add(link);
            });
        }

        return contact;
    }

    private Contact getContactByIdAndUser(String contactId, User user) {
        Contact contact = contactRepository.findById(contactId)
                .orElseThrow(() -> new ResourceNotFoundException("Contact", "id", contactId));

        // Verify the contact belongs to the user
        if (!contact.getUser().getUserId().equals(user.getUserId())) {
            throw new ResourceNotFoundException("Contact", "id", contactId);
        }

        return contact;
    }
}
