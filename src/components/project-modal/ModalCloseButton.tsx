import React from 'react';
import { X } from 'lucide-react';

interface ModalCloseButtonProps {
    onClick: () => void;
}

const ModalCloseButton: React.FC<ModalCloseButtonProps> = ({ onClick }) => (
    <button
        onClick={onClick}
        className="absolute top-4 right-4 text-gray-500 hover:text-black transition-colors z-30 bg-white/50 backdrop-blur-sm rounded-full p-2"
        aria-label="Close project details"
    >
        <X className="h-6 w-6" />
    </button>
);

export default ModalCloseButton;