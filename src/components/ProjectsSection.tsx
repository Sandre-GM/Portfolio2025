
import React from 'react';
import { TranslatedProject } from '../types';
import ProjectCard from './ProjectCard';

interface ProjectsSectionProps {
    projects: TranslatedProject[];
    onSelectProject: (project: TranslatedProject) => void;
    heading: string;
}

const ProjectsSection: React.FC<ProjectsSectionProps> = ({ projects, onSelectProject, heading }) => {
    // Tomamos el primer proyecto como destacado y el resto para la cuadrícula regular
    const featuredProject = projects.length > 0 ? projects[0] : null;
    const remainingProjects = projects.slice(1);

    return (
        <section id="work" className="py-20 md:py-28 border-t border-[#EAE4D5]">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-black mb-12 text-center">{heading}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
                {featuredProject && (
                    <ProjectCard 
                        project={featuredProject} 
                        onSelectProject={onSelectProject} 
                        isFeatured={true} 
                    />
                )}
                {remainingProjects.map((project) => (
                    <ProjectCard 
                        key={project.id} 
                        project={project} 
                        onSelectProject={onSelectProject} 
                    />
                ))}
            </div>
        </section>
    );
};

export default ProjectsSection;