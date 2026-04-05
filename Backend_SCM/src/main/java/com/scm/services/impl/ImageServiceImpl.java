package com.scm.services.impl;

import com.scm.services.ImageService;
import jakarta.annotation.PostConstruct;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.UUID;

/**
 * Image service implementation using local file storage
 */
@Service
@Slf4j
public class ImageServiceImpl implements ImageService {

    @Value("${file.upload-dir}")
    private String uploadDir;

    @Value("${file.base-url}")
    private String baseUrl;

    private Path rootLocation;

    @PostConstruct
    public void init() {
        this.rootLocation = Paths.get(uploadDir).toAbsolutePath();
        try {
            Files.createDirectories(rootLocation);
        } catch (IOException e) {
            throw new RuntimeException("Could not initialize storage location", e);
        }
    }

    @Override
    public String uploadImage(MultipartFile file, String folder) {
        try {
            if (file.isEmpty()) {
                throw new RuntimeException("Failed to store empty file");
            }

            // Create folder if not exists
            Path folderPath = rootLocation.resolve(folder);
            if (!Files.exists(folderPath)) {
                Files.createDirectories(folderPath);
            }

            // Generate unique filename
            String originalFilename = file.getOriginalFilename();
            String extension = "";
            if (originalFilename != null && originalFilename.contains(".")) {
                extension = originalFilename.substring(originalFilename.lastIndexOf("."));
            }
            String newFilename = UUID.randomUUID().toString() + extension;

            // Save file
            Path destinationFile = folderPath.resolve(newFilename);
            Files.copy(file.getInputStream(), destinationFile, StandardCopyOption.REPLACE_EXISTING);

            // Return the URL to access the file
            String fileUrl = baseUrl + "/" + folder + "/" + newFilename;
            log.info("Image uploaded successfully: {}", fileUrl);

            return fileUrl;

        } catch (IOException e) {
            log.error("Failed to store file", e);
            throw new RuntimeException("Failed to store file", e);
        }
    }

    @Override
    public void deleteImage(String fileUrl) {
        if (fileUrl == null || fileUrl.isEmpty()) {
            return;
        }

        try {
            // Extract file path from URL
            String relativePath = extractRelativePathFromUrl(fileUrl);
            if (relativePath != null) {
                Path filePath = rootLocation.resolve(relativePath);
                if (Files.exists(filePath)) {
                    Files.delete(filePath);
                    log.info("Image deleted successfully: {}", filePath);
                }
            }
        } catch (IOException e) {
            log.error("Failed to delete file: {}", fileUrl, e);
            throw new RuntimeException("Failed to delete file", e);
        }
    }

    @Override
    public String getPublicIdFromUrl(String url) {
        // For local storage, we return the relative path as the identifier
        return extractRelativePathFromUrl(url);
    }

    /**
     * Extract the relative file path from the file URL
     */
    private String extractRelativePathFromUrl(String url) {
        if (url == null || url.isEmpty()) {
            return null;
        }

        // URL format: http://localhost:8081/api/files/{folder}/{filename}
        if (url.contains("/api/files/")) {
            int index = url.indexOf("/api/files/") + "/api/files/".length();
            return url.substring(index);
        }

        return null;
    }

    /**
     * Get the absolute path for a file
     */
    public Path getFilePath(String folder, String filename) {
        return rootLocation.resolve(folder).resolve(filename);
    }

    /**
     * Check if file exists
     */
    public boolean fileExists(String folder, String filename) {
        Path filePath = getFilePath(folder, filename);
        return Files.exists(filePath);
    }

    /**
     * Get file bytes
     */
    public byte[] getFileBytes(String folder, String filename) throws IOException {
        Path filePath = getFilePath(folder, filename);
        return Files.readAllBytes(filePath);
    }
}
