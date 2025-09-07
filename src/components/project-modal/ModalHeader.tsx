
import React from 'react';
import { TranslatedProject } from '../../types';

interface ModalHeaderProps {
    project: TranslatedProject;
}

const ModalHeader: React.FC<ModalHeaderProps> = ({ project }) => (
    <div className="mb-8">
        <p className="text-[#B6B09F] font-semibold">{project.category}</p>
        <h2 id="project-title" className="text-4xl md:text-5xl font-bold text-black tracking-tight mt-1 mb-3">{project.title}</h2>
        <div className="flex items-center text-sm text-neutral-600 space-x-4">
            <span>{project.client}</span>
            <span className="w-1 h-1 bg-neutral-400 rounded-full"></span>
            <span>{project.year}</span>
        </div>
    </div>
);

export default ModalHeader;