export enum ProductStatus {
    ACTIVE = 'ACTIVE',
    INACTIVE = 'INACTIVE'
}

export interface Product {
    id: string; // UUID
    name: string;
    category: string;
    price: number;
    quantity: number;
    description: string;
    imageUrl?: string;
    status: ProductStatus;
    createdAt: string;
    updatedAt: string;
}

export interface ProductRequest {
    name: string;
    category: string;
    price: number;
    quantity: number;
    description: string;
    imageUrl?: string;
    status?: ProductStatus;
}

export interface Page<T> {
    content: T[];
    totalPages: number;
    totalElements: number;
    size: number;
    number: number;
    first: boolean;
    last: boolean;
    empty: boolean;
}

export interface ProductFilters {
    name?: string;
    category?: string;
    minPrice?: number;
    maxPrice?: number;
}
