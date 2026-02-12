import React, { useState, useRef } from 'react';
import { Upload, X } from 'lucide-react';

interface ImageUploadProps {
    currentImage?: string;
    onImageSelect: (file: File) => void;
    onImageRemove?: () => void;
}

const ImageUpload: React.FC<ImageUploadProps> = ({ currentImage, onImageSelect, onImageRemove }) => {
    const [preview, setPreview] = useState<string | null>(currentImage || null);
    const [isDragging, setIsDragging] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (file: File) => {
        if (file && file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
            onImageSelect(file);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files[0];
        if (file) handleFileChange(file);
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const handleRemove = () => {
        setPreview(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
        if (onImageRemove) {
            onImageRemove();
        }
    };

    return (
        <div className="space-y-2">
            <label className="block text-sm font-medium text-cyan-300">Product Image</label>

            {preview ? (
                <div className="relative glass-card p-4">
                    <img
                        src={preview}
                        alt="Product preview"
                        className="w-full h-48 object-cover rounded-lg"
                    />
                    <button
                        type="button"
                        onClick={handleRemove}
                        className="absolute top-6 right-6 p-2 bg-red-500/80 hover:bg-red-600 rounded-full transition-colors"
                    >
                        <X className="w-4 h-4 text-white" />
                    </button>
                </div>
            ) : (
                <div
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onClick={() => fileInputRef.current?.click()}
                    className={`glass-card p-8 border-2 border-dashed cursor-pointer transition-all ${isDragging
                        ? 'border-cyan-400 bg-cyan-500/10'
                        : 'border-violet-500/30 hover:border-violet-400'
                        }`}
                >
                    <div className="flex flex-col items-center justify-center space-y-3">
                        <div className="p-4 bg-violet-500/20 rounded-full">
                            <Upload className="w-8 h-8 text-cyan-400" />
                        </div>
                        <div className="text-center">
                            <p className="text-sm text-gray-300">
                                Drag and drop an image, or click to browse
                            </p>
                            <p className="text-xs text-gray-500 mt-1">
                                JPG, PNG, WebP (max 5MB)
                            </p>
                        </div>
                    </div>
                </div>
            )}

            <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/jpg,image/png,image/webp"
                onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleFileChange(file);
                }}
                className="hidden"
            />
        </div>
    );
};

export default ImageUpload;
