import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface ModalNavigationProps {
    onPrev: () => void;
    onNext: () => void;
    hasPrev: boolean;
    hasNext: boolean;
    uiText: {
        prevProject: string;
        nextProject: string;
    };
}

const ModalNavigation: React.FC<ModalNavigationProps> = ({ onPrev, onNext, hasPrev, hasNext, uiText }) => (
    <>
        {/* Desktop Navigation */}
        <button
            onClick={onPrev}
            disabled={!hasPrev}
            className={`hidden md:flex absolute top-1/2 -left-4 md:-left-16 transform -translate-y-1/2 bg-white/50 backdrop-blur-sm rounded-full p-2 text-black hover:bg-white transition-opacity z-20 ${!hasPrev ? 'opacity-30 cursor-not-allowed' : 'opacity-80'}`}
            aria-label="Previous project"
        >
            <ChevronLeft className="h-8 w-8" />
        </button>

        <button
            onClick={onNext}
            disabled={!hasNext}
            className={`hidden md:flex absolute top-1/2 -right-4 md:-right-16 transform -translate-y-1/2 bg-white/50 backdrop-blur-sm rounded-full p-2 text-black hover:bg-white transition-opacity z-20 ${!hasNext ? 'opacity-30 cursor-not-allowed' : 'opacity-80'}`}
            aria-label="Next project"
        >
            <ChevronRight className="h-8 w-8" />
        </button>

        {/* Mobile Navigation */}
        <div className="md:hidden sticky bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-[#F2F2F2] via-[#F2F2F2] to-transparent z-10">
            <div className="flex justify-between items-center">
                <button
                    onClick={(e) => { e.stopPropagation(); onPrev(); }}
                    disabled={!hasPrev}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full font-semibold text-sm transition-all duration-300 bg-white/80 backdrop-blur-sm shadow-md ${!hasPrev ? 'text-neutral-400 cursor-not-allowed' : 'text-black hover:bg-white'}`}
                    aria-label={uiText.prevProject}
                >
                    <ChevronLeft className="h-5 w-5" />
                    <span>{uiText.prevProject}</span>
                </button>
                <button
                    onClick={(e) => { e.stopPropagation(); onNext(); }}
                    disabled={!hasNext}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full font-semibold text-sm transition-all duration-300 bg-white/80 backdrop-blur-sm shadow-md ${!hasNext ? 'text-neutral-400 cursor-not-allowed' : 'text-black hover:bg-white'}`}
                    aria-label={uiText.nextProject}
                >
                    <span>{uiText.nextProject}</span>
                    <ChevronRight className="h-5 w-5" />
                </button>
            </div>
        </div>
    </>
);

export default ModalNavigation;