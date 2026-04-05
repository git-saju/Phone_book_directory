package com.scm.controllers;

import com.scm.dto.ApiResponse;
import com.scm.dto.ContactDto;
import com.scm.entities.Contact;
import com.scm.entities.User;
import com.scm.services.ContactService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

/**
 * Contact controller with full CRUD, pagination, sorting, and search operations
 */
@RestController
@RequestMapping("/api/contacts")
@RequiredArgsConstructor
@Slf4j
@CrossOrigin
public class ContactController {

    private final ContactService contactService;

    /**
     * Create a new contact (without image)
     * POST /api/contacts
     */
    @PostMapping
    public ResponseEntity<ApiResponse<ContactDto>> createContact(
            Authentication authentication,
            @Valid @RequestBody ContactDto contactDto) {

        User user = (User) authentication.getPrincipal();
        log.info("Create contact request from user: {}", user.getEmail());

        Contact contact = contactService.createContact(contactDto, user);
        ContactDto responseDto = contactService.toDto(contact);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success("Contact created successfully", responseDto));
    }

    /**
     * Create a new contact with image
     * POST /api/contacts/with-image
     */
    @PostMapping(value = "/with-image", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ApiResponse<ContactDto>> createContactWithImage(
            Authentication authentication,
            @RequestPart("contact") @Valid ContactDto contactDto,
            @RequestPart(value = "image", required = false) MultipartFile image) {

        User user = (User) authentication.getPrincipal();
        log.info("Create contact with image request from user: {}", user.getEmail());

        Contact contact = contactService.createContactWithImage(contactDto, user, image);
        ContactDto responseDto = contactService.toDto(contact);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success("Contact created successfully", responseDto));
    }

    /**
     * Get all contacts with pagination and sorting
     * GET /api/contacts?page=0&size=10&sortBy=name&sortDir=asc
     */
    @GetMapping
    public ResponseEntity<ApiResponse<Map<String, Object>>> getAllContacts(
            Authentication authentication,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "name") String sortBy,
            @RequestParam(defaultValue = "asc") String sortDir) {

        User user = (User) authentication.getPrincipal();
        log.info("Get contacts request from user: {} (page={}, size={})", user.getEmail(), page, size);

        Sort sort = sortDir.equalsIgnoreCase("desc")
                ? Sort.by(sortBy).descending()
                : Sort.by(sortBy).ascending();

        Pageable pageable = PageRequest.of(page, size, sort);
        Page<Contact> contactPage = contactService.getContactsByUser(user, pageable);

        Map<String, Object> response = buildPageResponse(contactPage);

        return ResponseEntity.ok(ApiResponse.success("Contacts retrieved successfully", response));
    }

    /**
     * Get all contacts without pagination
     * GET /api/contacts/all
     */
    @GetMapping("/all")
    public ResponseEntity<ApiResponse<List<ContactDto>>> getAllContactsList(Authentication authentication) {
        User user = (User) authentication.getPrincipal();
        List<Contact> contacts = contactService.getAllContactsByUser(user);
        List<ContactDto> contactDtos = contacts.stream()
                .map(contactService::toDto)
                .collect(Collectors.toList());
        return ResponseEntity.ok(ApiResponse.success("All contacts retrieved", contactDtos));
    }

    /**
     * Get contact by ID
     * GET /api/contacts/{contactId}
     */
    @GetMapping("/{contactId}")
    public ResponseEntity<ApiResponse<ContactDto>> getContactById(
            Authentication authentication,
            @PathVariable String contactId) {

        User user = (User) authentication.getPrincipal();
        Contact contact = contactService.getContactById(contactId, user);
        ContactDto responseDto = contactService.toDto(contact);

        return ResponseEntity.ok(ApiResponse.success("Contact retrieved successfully", responseDto));
    }

    /**
     * Update a contact
     * PUT /api/contacts/{contactId}
     */
    @PutMapping("/{contactId}")
    public ResponseEntity<ApiResponse<ContactDto>> updateContact(
            Authentication authentication,
            @PathVariable String contactId,
            @Valid @RequestBody ContactDto contactDto) {

        User user = (User) authentication.getPrincipal();
        log.info("Update contact request for contact: {} from user: {}", contactId, user.getEmail());

        Contact contact = contactService.updateContact(contactId, contactDto, user);
        ContactDto responseDto = contactService.toDto(contact);

        return ResponseEntity.ok(ApiResponse.success("Contact updated successfully", responseDto));
    }

    /**
     * Update contact image
     * PUT /api/contacts/{contactId}/image
     */
    @PutMapping(value = "/{contactId}/image", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ApiResponse<ContactDto>> updateContactImage(
            Authentication authentication,
            @PathVariable String contactId,
            @RequestParam("image") MultipartFile image) {

        User user = (User) authentication.getPrincipal();
        log.info("Update contact image request for contact: {} from user: {}", contactId, user.getEmail());

        Contact contact = contactService.updateContactImage(contactId, image, user);
        ContactDto responseDto = contactService.toDto(contact);

        return ResponseEntity.ok(ApiResponse.success("Contact image updated successfully", responseDto));
    }

    /**
     * Delete a contact
     * DELETE /api/contacts/{contactId}
     */
    @DeleteMapping("/{contactId}")
    public ResponseEntity<ApiResponse<Void>> deleteContact(
            Authentication authentication,
            @PathVariable String contactId) {

        User user = (User) authentication.getPrincipal();
        log.info("Delete contact request for contact: {} from user: {}", contactId, user.getEmail());

        contactService.deleteContact(contactId, user);

        return ResponseEntity.ok(ApiResponse.success("Contact deleted successfully"));
    }

    /**
     * Toggle favorite status
     * PUT /api/contacts/{contactId}/favorite
     */
    @PutMapping("/{contactId}/favorite")
    public ResponseEntity<ApiResponse<ContactDto>> toggleFavorite(
            Authentication authentication,
            @PathVariable String contactId) {

        User user = (User) authentication.getPrincipal();
        log.info("Toggle favorite request for contact: {} from user: {}", contactId, user.getEmail());

        Contact contact = contactService.toggleFavorite(contactId, user);
        ContactDto responseDto = contactService.toDto(contact);

        String message = contact.isFavorite() ? "Contact added to favorites" : "Contact removed from favorites";
        return ResponseEntity.ok(ApiResponse.success(message, responseDto));
    }

    /**
     * Get favorite contacts with pagination
     * GET /api/contacts/favorites
     */
    @GetMapping("/favorites")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getFavoriteContacts(
            Authentication authentication,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "name") String sortBy,
            @RequestParam(defaultValue = "asc") String sortDir) {

        User user = (User) authentication.getPrincipal();

        Sort sort = sortDir.equalsIgnoreCase("desc")
                ? Sort.by(sortBy).descending()
                : Sort.by(sortBy).ascending();

        Pageable pageable = PageRequest.of(page, size, sort);
        Page<Contact> contactPage = contactService.getFavoriteContacts(user, pageable);

        Map<String, Object> response = buildPageResponse(contactPage);

        return ResponseEntity.ok(ApiResponse.success("Favorite contacts retrieved successfully", response));
    }

    /**
     * Get all favorite contacts without pagination
     * GET /api/contacts/favorites/all
     */
    @GetMapping("/favorites/all")
    public ResponseEntity<ApiResponse<List<ContactDto>>> getAllFavoriteContacts(Authentication authentication) {
        User user = (User) authentication.getPrincipal();
        List<Contact> contacts = contactService.getAllFavoriteContacts(user);
        List<ContactDto> contactDtos = contacts.stream()
                .map(contactService::toDto)
                .collect(Collectors.toList());
        return ResponseEntity.ok(ApiResponse.success("All favorite contacts retrieved", contactDtos));
    }

    /**
     * Search contacts
     * GET /api/contacts/search?keyword=xxx&field=name
     */
    @GetMapping("/search")
    public ResponseEntity<ApiResponse<Map<String, Object>>> searchContacts(
            Authentication authentication,
            @RequestParam String keyword,
            @RequestParam(defaultValue = "all") String field,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "name") String sortBy,
            @RequestParam(defaultValue = "asc") String sortDir) {

        User user = (User) authentication.getPrincipal();
        log.info("Search contacts request from user: {} with keyword: {}", user.getEmail(), keyword);

        Sort sort = sortDir.equalsIgnoreCase("desc")
                ? Sort.by(sortBy).descending()
                : Sort.by(sortBy).ascending();

        Pageable pageable = PageRequest.of(page, size, sort);
        Page<Contact> contactPage = contactService.searchContacts(user, keyword, field, pageable);

        Map<String, Object> response = buildPageResponse(contactPage);

        return ResponseEntity.ok(ApiResponse.success("Search results retrieved successfully", response));
    }

    /**
     * Get contact statistics
     * GET /api/contacts/stats
     */
    @GetMapping("/stats")
    public ResponseEntity<ApiResponse<Map<String, Long>>> getContactStats(Authentication authentication) {
        User user = (User) authentication.getPrincipal();

        Map<String, Long> stats = new HashMap<>();
        stats.put("totalContacts", contactService.getContactCount(user));
        stats.put("favoriteContacts", contactService.getFavoriteCount(user));

        return ResponseEntity.ok(ApiResponse.success("Contact statistics retrieved", stats));
    }

    /**
     * Helper method to build pagination response
     */
    private Map<String, Object> buildPageResponse(Page<Contact> contactPage) {
        List<ContactDto> contacts = contactPage.getContent().stream()
                .map(contactService::toDto)
                .collect(Collectors.toList());

        Map<String, Object> response = new HashMap<>();
        response.put("contacts", contacts);
        response.put("currentPage", contactPage.getNumber());
        response.put("totalItems", contactPage.getTotalElements());
        response.put("totalPages", contactPage.getTotalPages());
        response.put("size", contactPage.getSize());
        response.put("hasNext", contactPage.hasNext());
        response.put("hasPrevious", contactPage.hasPrevious());

        return response;
    }
}
