package com.example.pms.dto;

import com.example.pms.model.ProductStatus;

import java.time.LocalDateTime;
import java.util.UUID;

public record ProductResponse(
        UUID id,
        String name,
        String category,
        Double price,
        Integer quantity,
        String description,
        String imageUrl,
        ProductStatus status,
        LocalDateTime createdAt,
        LocalDateTime updatedAt
) {
}
