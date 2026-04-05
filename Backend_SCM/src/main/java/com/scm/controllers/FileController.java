package com.scm.controllers;

import com.scm.services.impl.ImageServiceImpl;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;
import java.net.MalformedURLException;
import java.nio.file.Path;

/**
 * Controller for serving uploaded files
 */
@RestController
@RequestMapping("/api/files")
@RequiredArgsConstructor
@Slf4j
@CrossOrigin
public class FileController {

    private final ImageServiceImpl imageService;

    /**
     * Serve files from the users folder
     * GET /api/files/users/{filename}
     */
    @GetMapping("/users/{filename}")
    public ResponseEntity<Resource> serveUserFile(@PathVariable String filename) {
        return serveFile("users", filename);
    }

    /**
     * Serve files from the contacts folder
     * GET /api/files/contacts/{filename}
     */
    @GetMapping("/contacts/{filename}")
    public ResponseEntity<Resource> serveContactFile(@PathVariable String filename) {
        return serveFile("contacts", filename);
    }

    /**
     * Serve files from any subfolder
     * GET /api/files/{folder}/{filename}
     */
    @GetMapping("/{folder}/{filename}")
    public ResponseEntity<Resource> serveFileGeneral(
            @PathVariable String folder,
            @PathVariable String filename) {
        return serveFile(folder, filename);
    }

    /**
     * Helper method to serve file as resource
     */
    private ResponseEntity<Resource> serveFile(String folder, String filename) {
        try {
            Path filePath = imageService.getFilePath(folder, filename);
            Resource resource = new UrlResource(filePath.toUri());

            if (resource.exists() && resource.isReadable()) {
                // Determine content type
                String contentType = determineContentType(filename);

                return ResponseEntity.ok()
                        .contentType(MediaType.parseMediaType(contentType))
                        .header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename=\"" + filename + "\"")
                        .body(resource);
            } else {
                log.warn("File not found: {}/{}", folder, filename);
                return ResponseEntity.notFound().build();
            }
        } catch (MalformedURLException e) {
            log.error("Error loading file: {}/{}", folder, filename, e);
            return ResponseEntity.badRequest().build();
        }
    }

    /**
     * Determine content type based on file extension
     */
    private String determineContentType(String filename) {
        String extension = "";
        int lastDot = filename.lastIndexOf('.');
        if (lastDot > 0) {
            extension = filename.substring(lastDot + 1).toLowerCase();
        }

        return switch (extension) {
            case "jpg", "jpeg" -> "image/jpeg";
            case "png" -> "image/png";
            case "gif" -> "image/gif";
            case "webp" -> "image/webp";
            case "svg" -> "image/svg+xml";
            case "bmp" -> "image/bmp";
            case "ico" -> "image/x-icon";
            default -> "application/octet-stream";
        };
    }
}
