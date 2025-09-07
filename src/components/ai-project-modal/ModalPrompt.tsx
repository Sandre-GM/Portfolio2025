import React from 'react';
import { Sparkles } from 'lucide-react';

interface ModalPromptProps {
    title: string;
    prompt: string;
}

const ModalPrompt: React.FC<ModalPromptProps> = ({ title, prompt }) => (
    <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 md:p-8 text-white shadow-lg">
        <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
            <span className="text-cyan-400">
                <Sparkles className="w-4 h-4" />
            </span>
            {title}
        </h3>
        <div className="bg-black/50 rounded-lg p-4 border border-neutral-700">
             <p className="text-neutral-300 font-mono text-base leading-relaxed">"{prompt}"</p>
        </div>
    </div>
);

export default ModalPrompt;