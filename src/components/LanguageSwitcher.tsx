
import React from 'react';

interface LanguageSwitcherProps {
    currentLang: 'en' | 'es';
    toggleLanguage: () => void;
}

const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ currentLang, toggleLanguage }) => {
    const nextLang = currentLang === 'es' ? 'en' : 'es';

    return (
        <button
            onClick={toggleLanguage}
            className="border border-neutral-400 text-neutral-600 font-semibold text-sm w-10 h-10 rounded-full hover:bg-neutral-200 hover:text-black transition-colors"
            aria-label={`Switch to ${nextLang === 'en' ? 'English' : 'Spanish'}`}
        >
            {nextLang.toUpperCase()}
        </button>
    );
};

export default LanguageSwitcher;