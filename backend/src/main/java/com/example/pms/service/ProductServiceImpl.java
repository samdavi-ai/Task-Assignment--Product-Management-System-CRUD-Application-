package com.example.pms.service;

import com.example.pms.dto.ProductMapper;
import com.example.pms.dto.ProductRequest;
import com.example.pms.dto.ProductResponse;
import com.example.pms.exception.ResourceNotFoundException;
import com.example.pms.model.Product;
import com.example.pms.model.ProductStatus;
import com.example.pms.repository.ProductRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
@Transactional
public class ProductServiceImpl implements ProductService {

    private final ProductRepository productRepository;

    public ProductServiceImpl(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    @Override
    public ProductResponse createProduct(ProductRequest productRequest) {
        Product product = ProductMapper.toEntity(productRequest);
        Product savedProduct = productRepository.saveAndFlush(product);
        return ProductMapper.toResponse(savedProduct);
    }

    @Override
    public ProductResponse updateProduct(UUID id, ProductRequest productRequest) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));

        ProductMapper.updateEntity(product, productRequest);
        Product updatedProduct = productRepository.save(product);
        return ProductMapper.toResponse(updatedProduct);
    }

    @Override
    public void deleteProduct(UUID id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));
        productRepository.delete(product); // Soft delete handled by @SQLDelete
    }

    @Override
    @Transactional(readOnly = true)
    public ProductResponse getProduct(UUID id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));
        return ProductMapper.toResponse(product);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<ProductResponse> getAllProducts(String name, String category, Double minPrice, Double maxPrice, Pageable pageable) {
        Page<Product> products = productRepository.findProducts(name, category, minPrice, maxPrice, pageable);
        return products.map(ProductMapper::toResponse);
    }

    @Override
    public ProductResponse updateStatus(UUID id, ProductStatus status) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));
        product.setStatus(status);
        Product updatedProduct = productRepository.save(product);
        return ProductMapper.toResponse(updatedProduct);
    }
}
