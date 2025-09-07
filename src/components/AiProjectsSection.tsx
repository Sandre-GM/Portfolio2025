
import React from 'react';
import { TranslatedAiProject } from '../types';
import AiProjectCard from './AiProjectCard';

interface AiProjectsSectionProps {
    projects: TranslatedAiProject[];
    heading: string;
    onSelectProject: (project: TranslatedAiProject) => void;
}

const AiProjectsSection: React.FC<AiProjectsSectionProps> = ({ projects, heading, onSelectProject }) => {
    return (
        <section id="ai" className="py-20 md:py-28 border-t border-[#EAE4D5]">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-black mb-12 text-center">{heading}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 max-w-5xl mx-auto">
                {projects.map((project) => (
                    <AiProjectCard key={project.id} project={project} onSelectProject={onSelectProject} />
                ))}
            </div>
        </section>
    );
};

export default AiProjectsSection;