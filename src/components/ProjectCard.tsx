
import React from 'react';
import { TranslatedProject } from '../types';

interface ProjectCardProps {
    project: TranslatedProject;
    onSelectProject: (project: TranslatedProject) => void;
    isFeatured?: boolean;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelectProject, isFeatured = false }) => {
    return (
        <div 
            className={`group cursor-pointer ${isFeatured ? 'md:col-span-2' : ''}`}
            onClick={() => onSelectProject(project)}
        >
            <div className={`overflow-hidden rounded-lg bg-[#EAE4D5] shadow-sm mb-4 ${isFeatured ? 'h-64 md:h-[500px]' : 'h-64 md:h-80'}`}>
                <img 
                    src={project.coverImageUrl} 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-in-out"
                />
            </div>
            <h3 className={`${isFeatured ? 'text-2xl' : 'text-xl'} font-bold text-black`}>{project.title}</h3>
            <p className="text-neutral-600">{project.category}</p>
        </div>
    );
};

export default ProjectCard;