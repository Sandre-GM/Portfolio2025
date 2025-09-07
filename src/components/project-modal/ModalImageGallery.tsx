
import React from 'react';

interface ModalImageGalleryProps {
    images: string[];
    altPrefix: string;
}

const ModalImageGallery: React.FC<ModalImageGalleryProps> = ({ images, altPrefix }) => (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {images.map((img, index) => (
            <img key={index} src={img} alt={`${altPrefix} ${index + 1}`} className="w-full rounded-lg object-cover" loading="lazy" />
        ))}
    </div>
);

export default ModalImageGallery;