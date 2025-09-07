
import React from 'react';
import { TranslatedAiProject } from '../types';

interface AiProjectCardProps {
    project: TranslatedAiProject;
    onSelectProject: (project: TranslatedAiProject) => void;
}

const AiProjectCard: React.FC<AiProjectCardProps> = ({ project, onSelectProject }) => {
    return (
        <div 
            className="group cursor-pointer"
            onClick={() => onSelectProject(project)}
        >
            <div className="overflow-hidden rounded-lg bg-[#EAE4D5] shadow-sm mb-4 h-64 md:h-80">
                <img 
                    src={project.coverImageUrl} 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-in-out"
                />
            </div>
            <h3 className="text-xl font-bold text-black">{project.title}</h3>
            <p className="text-neutral-600">Generado con {project.modelUsed}</p>
        </div>
    );
};

export default AiProjectCard;