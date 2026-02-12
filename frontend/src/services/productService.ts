import api from './api';
import { ProductStatus } from '../types';
import type { Page, Product, ProductFilters, ProductRequest } from '../types';

export const getProducts = async (page: number = 0, size: number = 10, filters?: ProductFilters) => {
    const params = {
        page,
        size,
        ...filters
    };
    const response = await api.get<Page<Product>>('/products', { params });
    return response.data;
};

export const getProduct = async (id: string) => {
    const response = await api.get<Product>(`/products/${id}`);
    return response.data;
};

export const createProduct = async (product: ProductRequest) => {
    const response = await api.post<Product>('/products', product);
    return response.data;
};

export const updateProduct = async (id: string, product: ProductRequest) => {
    const response = await api.put<Product>(`/products/${id}`, product);
    return response.data;
};

export const deleteProduct = async (id: string) => {
    await api.delete(`/products/${id}`);
};

export const updateProductStatus = async (id: string, status: ProductStatus) => {
    const response = await api.patch<Product>(`/products/${id}/status`, null, {
        params: { status }
    });
    return response.data;
};

export const uploadProductImage = async (id: string, file: File) => {
    const formData = new FormData();
    formData.append('image', file);

    const response = await api.post<Product>(`/products/${id}/image`, formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });
    return response.data;
};

export const deleteProductImage = async (id: string) => {
    const response = await api.delete<Product>(`/products/${id}/image`);
    return response.data;
};
