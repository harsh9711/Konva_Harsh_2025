import React, { useState } from 'react';
import { Image, Upload } from 'lucide-react';

interface ImageControlsProps {
    onAddImageFromUrl: (url: string) => Promise<void>;
    onAddImageFromFile: (file: File) => Promise<void>;
    dragOver: boolean;
    onDragOver: (e: React.DragEvent) => void;
    onDragLeave: (e: React.DragEvent) => void;
    onDrop: (e: React.DragEvent) => void;
}

export const ImageControls: React.FC<ImageControlsProps> = ({
    onAddImageFromUrl,
    onAddImageFromFile,
    dragOver,
    onDragOver,
    onDragLeave,
    onDrop,
}) => {
    const [imageUrl, setImageUrl] = useState('');

    const handleAddImage = async () => {
        if (!imageUrl.trim()) return;
        try {
            await onAddImageFromUrl(imageUrl);
            setImageUrl('');
        } catch (error) {
            alert('Failed to load image from URL');
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            onAddImageFromFile(file).catch(() => {
                alert('Failed to load image file');
            });
        }
    };

    return (
        <div className="bg-gray-50 rounded-xl p-4 space-y-3">
            <div className="flex items-center gap-2">
                <Image className="w-4 h-4 text-gray-600" />
                <h3 className="font-medium text-gray-900">Images</h3>
            </div>
            <div className="flex gap-2">
                <input
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    placeholder="Image URL"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAddImage()}
                />
                <button
                    className="px-4 py-2 bg-gray-900 hover:bg-black text-white rounded-lg transition-colors duration-200 font-medium disabled:opacity-50"
                    onClick={handleAddImage}
                    disabled={!imageUrl.trim()}
                >
                    Add
                </button>
            </div>
            <div className="relative">
                <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    onDrop={onDrop}
                    onDragOver={onDragOver}
                    onDragLeave={onDragLeave}
                />
                <div className={`border-2 border-dashed rounded-lg p-3 text-center transition-colors duration-200 ${dragOver ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-gray-400'
                    }`}>
                    <Upload className="w-5 h-5 mx-auto mb-1 text-gray-400" />
                    <div className="text-sm text-gray-600">Drop image or click to upload</div>
                </div>
            </div>
        </div>
    );
};