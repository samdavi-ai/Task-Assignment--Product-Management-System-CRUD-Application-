package com.example.pms.service;

import com.example.pms.dto.ProductRequest;
import com.example.pms.dto.ProductResponse;
import com.example.pms.model.ProductStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.UUID;

public interface ProductService {
    ProductResponse createProduct(ProductRequest productRequest);

    ProductResponse updateProduct(UUID id, ProductRequest productRequest);

    void deleteProduct(UUID id);

    ProductResponse getProduct(UUID id);

    Page<ProductResponse> getAllProducts(String name, String category, Double minPrice, Double maxPrice, Pageable pageable);

    ProductResponse updateStatus(UUID id, ProductStatus status);
}
