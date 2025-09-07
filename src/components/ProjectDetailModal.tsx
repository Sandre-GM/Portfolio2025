
import React, { useEffect } from 'react';
import { TranslatedProject } from '../types';

import ModalHeader from './project-modal/ModalHeader';
import ModalSection from './project-modal/ModalSection';
import ModalImageGallery from './project-modal/ModalImageGallery';
import ModalColorPalette from './project-modal/ModalColorPalette';
import ModalNavigation from './project-modal/ModalNavigation';
import ModalCloseButton from './project-modal/ModalCloseButton';

interface ProjectDetailModalProps {
    project: TranslatedProject;
    onClose: () => void;
    uiText: {
        challenge: string;
        solution: string;
        process: string;
        palette: string;
        final: string;
        prevProject: string;
        nextProject: string;
    };
    onNext: () => void;
    onPrev: () => void;
    hasNext: boolean;
    hasPrev: boolean;
}

const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
    project,
    onClose,
    uiText,
    onNext,
    onPrev,
    hasNext,
    hasPrev,
}) => {
    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') onClose();
            if (event.key === 'ArrowRight' && hasNext) onNext();
            if (event.key === 'ArrowLeft' && hasPrev) onPrev();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [onClose, onNext, onPrev, hasNext, hasPrev]);

    return (
        <div
            className="fixed inset-0 bg-black bg-opacity-70 z-50 flex justify-center items-start p-4 overflow-y-auto"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-title"
        >
            <div
                className="bg-[#F2F2F2] rounded-lg shadow-2xl w-full max-w-4xl my-12 relative animate-modal-enter"
                onClick={(e) => e.stopPropagation()}
            >
                <ModalNavigation
                    onPrev={onPrev}
                    onNext={onNext}
                    hasPrev={hasPrev}
                    hasNext={hasNext}
                    uiText={uiText}
                />
                
                <ModalCloseButton onClick={onClose} />

                <div className="max-h-[85vh] overflow-y-auto p-6 md:p-10 lg:p-12">
                    <ModalHeader project={project} />

                    <p className="text-lg text-neutral-700 leading-relaxed mb-12">{project.description}</p>
                    
                    <div className="space-y-12 pb-24 md:pb-0">
                        <img src={project.coverImageUrl} alt={`${project.title} cover`} className="w-full rounded-lg shadow-md" />

                        <ModalSection title={uiText.challenge}>
                            <p className="text-neutral-700 leading-relaxed">{project.challenge}</p>
                        </ModalSection>
                        
                        <ModalSection title={uiText.solution}>
                            <p className="text-neutral-700 leading-relaxed">{project.solution}</p>
                        </ModalSection>

                        {project.processImages.length > 0 && (
                            <ModalSection title={uiText.process}>
                                <ModalImageGallery images={project.processImages} altPrefix="Process" />
                            </ModalSection>
                        )}

                        <ModalSection title={uiText.palette}>
                            <ModalColorPalette palette={project.palette} />
                        </ModalSection>

                        <ModalSection title={uiText.final}>
                            <div className="space-y-4">
                                {project.finalMockups.map((img, index) => (
                                    <img key={index} src={img} alt={`Final Mockup ${index + 1}`} className="w-full rounded-lg shadow-sm" />
                                ))}
                            </div>
                        </ModalSection>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProjectDetailModal;