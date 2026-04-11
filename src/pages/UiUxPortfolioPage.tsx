import React from 'react';
import { useNavigate } from 'react-router-dom';

/**
 * Página de Portafolio UI/UX (En Proceso)
 * Diseñada para ser minimalista y profesional.
 */
const UiUxPortfolioPage: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-[#F2F2F2] flex flex-col items-center justify-center p-6 text-center">
            {/* Elemento Decorativo */}
            <div className="w-16 h-1 bg-black mb-12 rounded-full animate-pulse"></div>

            <h1 className="text-5xl md:text-7xl font-bold text-black mb-6 tracking-tighter uppercase italic">
                UI / UX <span className="text-neutral-400">Section</span>
            </h1>
            
            <div className="space-y-4 mb-12">
                <p className="text-2xl md:text-3xl text-neutral-800 font-light tracking-tight">
                    [ En Proceso / <span className="italic">In Progress</span> ]
                </p>
                <p className="text-neutral-500 max-w-lg mx-auto leading-relaxed">
                    Estoy preparando una experiencia inmersiva para mostrar mi proceso de diseño centrado en el usuario, interfaces de alta fidelidad y prototipos interactivos.
                </p>
            </div>

            {/* Spinner Sutil */}
            <div className="relative w-12 h-12 mb-12">
                <div className="absolute inset-0 border-4 border-neutral-200 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-black rounded-full border-t-transparent animate-spin"></div>
            </div>

            <button 
                onClick={() => navigate('/')}
                className="group relative px-10 py-4 overflow-hidden rounded-full bg-black text-white transition-all duration-300 hover:scale-105 active:scale-95"
            >
                <span className="relative z-10 font-bold tracking-widest uppercase text-xs">
                    Volver al Inicio
                </span>
                <div className="absolute inset-0 bg-[#B6B09F] translate-y-full transition-transform duration-300 group-hover:translate-y-0"></div>
            </button>
        </div>
    );
};

export default UiUxPortfolioPage;
