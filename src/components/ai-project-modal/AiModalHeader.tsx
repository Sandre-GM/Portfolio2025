import React from 'react';
import { TranslatedAiProject } from '../../types';
import { Sparkles } from 'lucide-react';

interface AiModalHeaderProps {
    project: TranslatedAiProject;
}

const AiModalHeader: React.FC<AiModalHeaderProps> = ({ project }) => (
    <div className="mb-8">
        <p className="text-[#B6B09F] font-semibold flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            <span>AI Generated Design</span>
        </p>
        <h2 id="ai-project-title" className="text-4xl md:text-5xl font-bold text-black tracking-tight mt-1 mb-3">{project.title}</h2>
        <div className="flex items-center text-sm text-neutral-600 space-x-4">
            <span>Modelo Utilizado: {project.modelUsed}</span>
        </div>
    </div>
);

export default AiModalHeader;