package com.example.pms.controller;

import com.example.pms.dto.ProductRequest;
import com.example.pms.dto.ProductResponse;
import com.example.pms.model.ProductStatus;
import com.example.pms.service.ProductService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/v1/products")
public class ProductController {

    private final ProductService productService;
    private final com.example.pms.service.FileStorageService fileStorageService;

    public ProductController(ProductService productService, com.example.pms.service.FileStorageService fileStorageService) {
        this.productService = productService;
        this.fileStorageService = fileStorageService;
    }

    @PostMapping
    public ResponseEntity<ProductResponse> createProduct(@Valid @RequestBody ProductRequest productRequest) {
        ProductResponse createdProduct = productService.createProduct(productRequest);
        return new ResponseEntity<>(createdProduct, HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<ProductResponse> updateProduct(@PathVariable UUID id, @Valid @RequestBody ProductRequest productRequest) {
        ProductResponse updatedProduct = productService.updateProduct(id, productRequest);
        return ResponseEntity.ok(updatedProduct);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProduct(@PathVariable UUID id) {
        productService.deleteProduct(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/{id}")
    public ResponseEntity<ProductResponse> getProduct(@PathVariable UUID id) {
        ProductResponse product = productService.getProduct(id);
        return ResponseEntity.ok(product);
    }

    @GetMapping
    public ResponseEntity<Page<ProductResponse>> getAllProducts(
            @RequestParam(required = false) String name,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) Double minPrice,
            @RequestParam(required = false) Double maxPrice,
            @PageableDefault(sort = "createdAt", direction = Sort.Direction.DESC) Pageable pageable
    ) {
        Page<ProductResponse> products = productService.getAllProducts(name, category, minPrice, maxPrice, pageable);
        return ResponseEntity.ok(products);
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<ProductResponse> updateStatus(@PathVariable UUID id, @RequestParam ProductStatus status) {
        ProductResponse updatedProduct = productService.updateStatus(id, status);
        return ResponseEntity.ok(updatedProduct);
    }

    @PostMapping("/{id}/image")
    public ResponseEntity<ProductResponse> uploadImage(
            @PathVariable UUID id,
            @RequestParam("image") org.springframework.web.multipart.MultipartFile file) {
        try {
            // Get the product first
            ProductResponse product = productService.getProduct(id);
            
            // Delete old image if exists
            if (product.imageUrl() != null && !product.imageUrl().isEmpty()) {
                fileStorageService.deleteFile(product.imageUrl());
            }
            
            // Store new image
            String imageUrl = fileStorageService.storeFile(file, id);
            
            // Update product with new image URL
            ProductRequest updateRequest = new ProductRequest(
                product.name(),
                product.category(),
                product.price(),
                product.quantity(),
                product.description(),
                imageUrl,
                product.status()
            );
            
            ProductResponse updatedProduct = productService.updateProduct(id, updateRequest);
            return ResponseEntity.ok(updatedProduct);
        } catch (IllegalArgumentException e) {
            throw new IllegalArgumentException("Invalid file: " + e.getMessage());
        }
    }

    @DeleteMapping("/{id}/image")
    public ResponseEntity<ProductResponse> deleteImage(@PathVariable UUID id) {
        ProductResponse product = productService.getProduct(id);
        
        if (product.imageUrl() != null && !product.imageUrl().isEmpty()) {
            fileStorageService.deleteFile(product.imageUrl());
            
            // Update product to remove image URL
            ProductRequest updateRequest = new ProductRequest(
                product.name(),
                product.category(),
                product.price(),
                product.quantity(),
                product.description(),
                null,
                product.status()
            );
            
            ProductResponse updatedProduct = productService.updateProduct(id, updateRequest);
            return ResponseEntity.ok(updatedProduct);
        }
        
        return ResponseEntity.ok(product);
    }
}
