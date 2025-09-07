import React from 'react';
import { TranslatedCodingProject } from '../types';
import { Github, ExternalLink } from 'lucide-react';

interface CodingProjectCardProps {
    project: TranslatedCodingProject;
    uiText: {
        techStack: string;
        liveDemo: string;
        github: string;
    };
}

const CodingProjectCard: React.FC<CodingProjectCardProps> = ({ project, uiText }) => {
    return (
        <div className="bg-white border border-[#EAE4D5] rounded-lg p-6 flex flex-col hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
            <div className="flex-grow">
                <h3 className="text-xl font-bold text-black mb-2">{project.title}</h3>
                <p className="text-neutral-600 mb-4 text-base">{project.description}</p>
                <div className="mb-4">
                    <h4 className="text-sm font-semibold text-neutral-800 mb-2">{uiText.techStack}</h4>
                    <div className="flex flex-wrap gap-2">
                        {project.techStack.map(tech => (
                            <span key={tech} className="bg-[#F2F2F2] text-neutral-700 rounded-full px-3 py-1 text-xs font-medium">
                                {tech}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
            <div className="mt-auto flex justify-end items-center space-x-4 pt-4">
                {project.liveUrl && (
                    <a 
                        href={project.liveUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center text-sm font-medium text-neutral-600 hover:text-black transition-colors"
                    >
                        <ExternalLink className="w-5 h-5" />
                        <span className="ml-1.5">{uiText.liveDemo}</span>
                    </a>
                )}
                <a 
                    href={project.repoUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center text-sm font-medium text-neutral-600 hover:text-black transition-colors"
                >
                    <Github className="w-5 h-5" />
                    <span className="ml-1.5">{uiText.github}</span>
                </a>
            </div>
        </div>
    );
};

export default CodingProjectCard;