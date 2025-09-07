
import React from 'react';

interface ModalSectionProps {
    title: string;
    children: React.ReactNode;
}

const ModalSection: React.FC<ModalSectionProps> = ({ title, children }) => (
    <div className="bg-white p-6 md:p-8 rounded-lg border border-[#EAE4D5]">
        <h3 className="text-2xl font-bold text-black mb-4">{title}</h3>
        {children}
    </div>
);

export default ModalSection;