import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Input } from './Input';
import { Button } from './Button';
import ImageUpload from './ImageUpload';
import { ProductStatus } from '../types';
import type { ProductRequest, Product } from '../types';

const schema = yup.object({
    name: yup.string().required('Name is required'),
    category: yup.string().required('Category is required'),
    price: yup.number().typeError('Price must be a number').positive('Price must be positive').required('Price is required'),
    quantity: yup.number().typeError('Quantity must be a number').integer('Quantity must be an integer').min(0, 'Quantity cannot be negative').required('Quantity is required'),
    description: yup.string().required('Description is required'),
    status: yup.mixed<ProductStatus>().oneOf(Object.values(ProductStatus)).optional(),
}).required();

interface ProductFormProps {
    initialData?: Product;
    onSubmit: (data: ProductRequest, imageFile?: File) => Promise<void>;
    isLoading: boolean;
    onCancel: () => void;
}

export const ProductForm: React.FC<ProductFormProps> = ({ initialData, onSubmit, isLoading, onCancel }) => {
    const [selectedImage, setSelectedImage] = useState<File | null>(null);

    const { register, handleSubmit, formState: { errors }, reset } = useForm<ProductRequest>({
        resolver: yupResolver(schema),
        defaultValues: {
            name: '',
            category: '',
            price: 0,
            quantity: 0,
            description: '',
            status: ProductStatus.ACTIVE
        }
    });

    useEffect(() => {
        if (initialData) {
            reset(initialData);
        }
    }, [initialData, reset]);

    const handleFormSubmit = async (data: ProductRequest) => {
        await onSubmit(data, selectedImage || undefined);
    };

    return (
        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
            <Input
                label="Name"
                {...register('name')}
                error={errors.name?.message}
            />
            <Input
                label="Category"
                {...register('category')}
                error={errors.category?.message}
            />
            <div className="grid grid-cols-2 gap-4">
                <Input
                    label="Price"
                    type="number"
                    step="0.01"
                    {...register('price')}
                    error={errors.price?.message}
                />
                <Input
                    label="Quantity"
                    type="number"
                    {...register('quantity')}
                    error={errors.quantity?.message}
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5 ml-1">Description</label>
                <textarea
                    rows={3}
                    className={`glass-input w-full rounded-lg px-4 py-2.5 text-sm outline-none ${errors.description ? 'border-red-500/50 focus:border-red-500/50 focus:ring-red-500/20' : ''}`}
                    {...register('description')}
                />
                {errors.description && <p className="mt-1 text-xs text-red-400 ml-1">{errors.description.message}</p>}
            </div>

            <ImageUpload
                currentImage={initialData?.imageUrl}
                onImageSelect={(file) => setSelectedImage(file)}
                onImageRemove={() => setSelectedImage(null)}
            />

            <div className="flex justify-end space-x-3 pt-4">
                <Button type="button" variant="secondary" onClick={onCancel}>
                    Cancel
                </Button>
                <Button type="submit" isLoading={isLoading}>
                    {initialData ? 'Update Product' : 'Create Product'}
                </Button>
            </div>
        </form>
    );
};
