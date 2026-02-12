import React, { useEffect, useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Plus, Search, Edit, Trash2, MoreVertical, Filter } from 'lucide-react';
import { toast } from 'react-toastify';
import { getProducts, deleteProduct, createProduct, updateProduct, updateProductStatus, uploadProductImage } from '../services/productService';
import { ProductStatus } from '../types';
import type { Product, ProductRequest, Page } from '../types';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Modal } from '../components/Modal';
import { ProductForm } from '../components/ProductForm';
import { GlassCard } from '../components/GlassCard';

const ProductList: React.FC = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [pagination, setPagination] = useState<Page<Product> | null>(null);
    const [loading, setLoading] = useState(false);
    const [searchParams, setSearchParams] = useSearchParams();

    // Modal states
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Filters
    const [searchTerm, setSearchTerm] = useState(searchParams.get('name') || '');
    const [categoryFilter, setCategoryFilter] = useState(searchParams.get('category') || '');
    const [minPrice, setMinPrice] = useState(searchParams.get('minPrice') || '');
    const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '');

    const fetchProducts = useCallback(async (page = 0) => {
        setLoading(true);
        try {
            const filters = {
                name: searchTerm || undefined,
                category: categoryFilter || undefined,
                minPrice: minPrice ? Number(minPrice) : undefined,
                maxPrice: maxPrice ? Number(maxPrice) : undefined,
            };
            const data = await getProducts(page, 10, filters);
            setProducts(data.content);
            setPagination(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }, [searchTerm, categoryFilter, minPrice, maxPrice]);

    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        setSearchParams({
            ...(searchTerm && { name: searchTerm }),
            ...(categoryFilter && { category: categoryFilter }),
            ...(minPrice && { minPrice }),
            ...(maxPrice && { maxPrice }),
        });
        fetchProducts(0);
    };

    const handleDelete = async (id: string) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            try {
                await deleteProduct(id);
                toast.success('Product deleted successfully');
                fetchProducts(pagination?.number || 0);
            } catch (error) {
                console.error(error);
            }
        }
    };

    const handleSubmit = async (data: ProductRequest, imageFile?: File) => {
        setIsSubmitting(true);
        try {
            let productId: string;

            if (editingProduct) {
                await updateProduct(editingProduct.id, data);
                productId = editingProduct.id;
                toast.success('Product updated successfully');
            } else {
                const newProduct = await createProduct(data);
                productId = newProduct.id;
                toast.success('Product created successfully');
            }

            // Upload image if provided
            if (imageFile) {
                await uploadProductImage(productId, imageFile);
                toast.success('Image uploaded successfully');
            }

            setIsModalOpen(false);
            setEditingProduct(null);
            fetchProducts(pagination?.number || 0);
        } catch (error) {
            console.error(error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const openCreateModal = () => {
        setEditingProduct(null);
        setIsModalOpen(true);
    };

    const openEditModal = (product: Product) => {
        setEditingProduct(product);
        setIsModalOpen(true);
    };

    const toggleStatus = async (product: Product) => {
        try {
            const newStatus = product.status === ProductStatus.ACTIVE ? ProductStatus.INACTIVE : ProductStatus.ACTIVE;
            await updateProductStatus(product.id, newStatus);
            toast.success(`Product status updated to ${newStatus}`);
            fetchProducts(pagination?.number || 0);
        } catch (error) {
            console.error(error);
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex sm:flex-row flex-col justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white neon-text">Products</h1>
                    <p className="text-gray-400 mt-1">Manage your inventory with style</p>
                </div>
                <Button onClick={openCreateModal} className="shadow-violet-500/50">
                    <Plus className="mr-2 h-4 w-4" /> Add Product
                </Button>
            </div>

            {/* Filters */}
            <GlassCard className="p-4">
                <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
                    <Input
                        label="Search"
                        placeholder="Search by name..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="md:col-span-2"
                    />
                    <Input
                        label="Category"
                        placeholder="e.g. Electronics"
                        value={categoryFilter}
                        onChange={(e) => setCategoryFilter(e.target.value)}
                    />
                    <div className="flex gap-2">
                        <Input
                            label="Min Price"
                            placeholder="0"
                            type="number"
                            value={minPrice}
                            onChange={(e) => setMinPrice(e.target.value)}
                        />
                        <Input
                            label="Max Price"
                            placeholder="Inf"
                            type="number"
                            value={maxPrice}
                            onChange={(e) => setMaxPrice(e.target.value)}
                        />
                    </div>
                    <Button type="submit" variant="secondary" className="mb-[2px]">
                        <Search className="h-4 w-4 mr-2" /> Filter
                    </Button>
                </form>
            </GlassCard>

            {/* Table */}
            <GlassCard className="p-0 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-white/10">
                        <thead className="bg-white/5">
                            <tr>
                                {['Image', 'Product', 'Category', 'Price', 'Quantity', 'Status', 'Actions'].map((header) => (
                                    <th key={header} scope="col" className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">
                                        {header}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10">
                            {loading ? (
                                <tr>
                                    <td colSpan={7} className="px-6 py-20 text-center text-gray-400">
                                        <div className="flex flex-col items-center justify-center">
                                            <div className="w-8 h-8 border-4 border-violet-500 border-t-transparent rounded-full animate-spin mb-4" />
                                            Loading products...
                                        </div>
                                    </td>
                                </tr>
                            ) : products.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className="px-6 py-20 text-center text-gray-400">
                                        No products found.
                                    </td>
                                </tr>
                            ) : (
                                products.map((product) => (
                                    <tr key={product.id} className="hover:bg-white/5 transition-colors group">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            {product.imageUrl ? (
                                                <img
                                                    src={`http://localhost:8080${product.imageUrl}`}
                                                    alt={product.name}
                                                    className="h-12 w-12 rounded-lg object-cover border border-white/10"
                                                />
                                            ) : (
                                                <div className="h-12 w-12 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                                                    <span className="text-gray-500 text-xs">No image</span>
                                                </div>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-medium text-white">{product.name}</div>
                                            <div className="text-sm text-gray-400 truncate max-w-xs">{product.description}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-white/10 text-white border border-white/10">
                                                {product.category}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-violet-300 font-medium">
                                            ${product.price.toFixed(2)}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                                            {product.quantity}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <button
                                                onClick={() => toggleStatus(product)}
                                                className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full cursor-pointer transition-all ${product.status === 'ACTIVE'
                                                    ? 'bg-green-500/20 text-green-300 border border-green-500/30 hover:bg-green-500/30 shadow-lg shadow-green-500/10'
                                                    : 'bg-red-500/20 text-red-300 border border-red-500/30 hover:bg-red-500/30 shadow-lg shadow-red-500/10'
                                                    }`}
                                            >
                                                {product.status}
                                            </button>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <div className="flex gap-2">
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={() => openEditModal(product)}
                                                    className="text-violet-400 hover:text-white hover:bg-violet-500/20"
                                                >
                                                    <Edit className="h-4 w-4" />
                                                </Button>
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={() => handleDelete(product.id)}
                                                    className="text-red-400 hover:text-white hover:bg-red-500/20"
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                {pagination && pagination.totalPages > 1 && (
                    <div className="px-6 py-4 border-t border-white/10 flex items-center justify-between">
                        <div className="flex-1 flex justify-between sm:hidden">
                            <Button
                                disabled={pagination.first}
                                onClick={() => fetchProducts(pagination.number - 1)}
                                variant="secondary"
                                size="sm"
                            >
                                Previous
                            </Button>
                            <Button
                                disabled={pagination.last}
                                onClick={() => fetchProducts(pagination.number + 1)}
                                variant="secondary"
                                size="sm"
                            >
                                Next
                            </Button>
                        </div>
                        <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                            <div>
                                <p className="text-sm text-gray-400">
                                    Showing page <span className="font-medium text-white">{pagination.number + 1}</span> of <span className="font-medium text-white">{pagination.totalPages}</span>
                                </p>
                            </div>
                            <div className="flex gap-2">
                                <Button
                                    onClick={() => fetchProducts(pagination.number - 1)}
                                    disabled={pagination.first}
                                    variant="secondary"
                                    size="sm"
                                >
                                    Previous
                                </Button>
                                {[...Array(pagination.totalPages)].map((_, i) => (
                                    <Button
                                        key={i}
                                        onClick={() => fetchProducts(i)}
                                        variant={pagination.number === i ? 'primary' : 'secondary'}
                                        size="sm"
                                        className={pagination.number !== i ? 'bg-transparent border-transparent text-gray-400 hover:text-white' : ''}
                                    >
                                        {i + 1}
                                    </Button>
                                ))}
                                <Button
                                    onClick={() => fetchProducts(pagination.number + 1)}
                                    disabled={pagination.last}
                                    variant="secondary"
                                    size="sm"
                                >
                                    Next
                                </Button>
                            </div>
                        </div>
                    </div>
                )}
            </GlassCard>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={editingProduct ? 'Edit Product' : 'Create New Product'}
            >
                <div className="text-gray-100">
                    <ProductForm
                        initialData={editingProduct ? {
                            name: editingProduct.name,
                            category: editingProduct.category,
                            price: editingProduct.price,
                            quantity: editingProduct.quantity,
                            description: editingProduct.description,
                            status: editingProduct.status
                        } : undefined}
                        onSubmit={handleSubmit}
                        isLoading={isSubmitting}
                        onCancel={() => setIsModalOpen(false)}
                    />
                </div>
            </Modal>
        </div>
    );
};

export default ProductList;
