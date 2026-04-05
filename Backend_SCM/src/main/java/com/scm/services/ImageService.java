package com.scm.services;

import org.springframework.web.multipart.MultipartFile;

/**
 * Service interface for image upload operations
 */
public interface ImageService {

    /**
     * Upload image and return the URL
     */
    String uploadImage(MultipartFile file, String folder);

    /**
     * Delete image by public ID
     */
    void deleteImage(String publicId);

    /**
     * Get the public ID from the image upload result
     */
    String getPublicIdFromUrl(String url);
}
