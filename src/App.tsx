import React, { useState, useEffect, useMemo } from 'react';
import { Project, ProfileData, TranslatedProfileData, TranslatedProject, TranslatedCodingProject, TranslatedSocialMediaPost, AiProject, TranslatedAiProject } from './types';
import { PROFILE_DATA, PROJECTS_DATA, CODING_PROJECTS_DATA, SOCIAL_MEDIA_POSTS, AI_PROJECTS_DATA, UI_TEXT } from './data';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ProjectsSection from './components/ProjectsSection';
import Footer from './components/Footer';
import ProjectDetailModal from './components/ProjectDetailModal';
import MotionGraphicsSection from './components/MotionGraphicsSection';
import CodingProjectsSection from './components/CodingProjectsSection';
import SocialMediaCarousel from './components/SocialMediaCarousel';
import ContactSection from './components/ContactSection';
import SocialMediaPostModal from './components/SocialMediaPostModal';
import AiProjectsSection from './components/AiProjectsSection';
import AiProjectDetailModal from './components/AiProjectDetailModal';

/**
 * @typedef {'en' | 'es'} Language - Define los idiomas soportados por la aplicación.
 */
type Language = 'en' | 'es';

// --- FUNCIONES DE TRADUCCIÓN ---
// Estas funciones transforman los datos crudos (con objetos para cada idioma)
// a datos listos para mostrar en el idioma seleccionado actualmente.

const getTranslatedProfile = (lang: Language, data: ProfileData): TranslatedProfileData => ({
    ...data,
    title: data.title[lang],
    bio: data.bio[lang],
    interests: data.interests[lang],
});

const getTranslatedProjects = (lang: Language): TranslatedProject[] => 
    PROJECTS_DATA.map(p => ({
        ...p,
        title: p.title[lang],
        category: p.category[lang],
        description: p.description[lang],
        challenge: p.challenge[lang],
        solution: p.solution[lang],
        client: p.client[lang],
    }));

const getTranslatedCodingProjects = (lang: Language): TranslatedCodingProject[] =>
    CODING_PROJECTS_DATA.map(p => ({
        ...p,
        title: p.title[lang],
        description: p.description[lang],
    }));

const getTranslatedAiProjects = (lang: Language): TranslatedAiProject[] =>
    AI_PROJECTS_DATA.map(p => ({
        ...p,
        title: p.title[lang],
        description: p.description[lang],
        challenge: p.challenge[lang],
        solution: p.solution[lang],
        prompt: p.prompt[lang],
    }));

const getTranslatedSocialPosts = (lang: Language): TranslatedSocialMediaPost[] =>
    SOCIAL_MEDIA_POSTS.map(p => ({
        ...p,
        imageUrl: p.imageUrl,
        title: p.title[lang],
    }));


/**
 * Componente principal de la aplicación.
 * Gestiona el estado global como el idioma y los modales abiertos,
 * y renderiza todas las secciones de la página.
 */
const App: React.FC = () => {
    // --- ESTADO DEL COMPONENTE ---

    // Estado para gestionar el proyecto de diseño seleccionado en el modal.
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    // Estado para gestionar el proyecto de IA seleccionado en el modal.
    const [selectedAiProject, setSelectedAiProject] = useState<AiProject | null>(null);
    // Estado para gestionar la publicación de red social seleccionada en el modal.
    const [selectedSocialPost, setSelectedSocialPost] = useState<TranslatedSocialMediaPost | null>(null);
    // Estado para el idioma actual de la aplicación ('en' o 'es').
    const [language, setLanguage] = useState<Language>('es');

    // --- MANEJADORES DE EVENTOS ---

    /** Cambia el idioma de la aplicación entre español e inglés. */
    const handleToggleLanguage = () => {
        setLanguage(prevLang => prevLang === 'es' ? 'en' : 'es');
    };

    /** Abre el modal con los detalles del proyecto de diseño seleccionado. */
    const handleSelectProject = (project: TranslatedProject) => {
        const originalProject = PROJECTS_DATA.find(p => p.id === project.id);
        setSelectedProject(originalProject || null);
    };
    
    /** Cierra el modal de detalles del proyecto de diseño. */
    const handleCloseModal = () => {
        setSelectedProject(null);
    };
    
    /** Abre el modal con los detalles del proyecto de IA seleccionado. */
    const handleSelectAiProject = (project: TranslatedAiProject) => {
        const originalProject = AI_PROJECTS_DATA.find(p => p.id === project.id);
        setSelectedAiProject(originalProject || null);
    };

    /** Cierra el modal de detalles del proyecto de IA. */
    const handleCloseAiProjectModal = () => {
        setSelectedAiProject(null);
    };

    /** Abre el modal con la imagen de la publicación de red social seleccionada. */
    const handleSelectSocialPost = (post: TranslatedSocialMediaPost) => {
        setSelectedSocialPost(post);
    };

    /** Cierra el modal de la publicación de red social. */
    const handleCloseSocialPostModal = () => {
        setSelectedSocialPost(null);
    };

    // --- LÓGICA DE NAVEGACIÓN DE MODALES ---
    const currentProjectIndex = useMemo(() => selectedProject
        ? PROJECTS_DATA.findIndex(p => p.id === selectedProject.id)
        : -1, [selectedProject]);
    const hasNext = currentProjectIndex !== -1 && currentProjectIndex < PROJECTS_DATA.length - 1;
    const hasPrev = currentProjectIndex > 0;
    const handleNextProject = () => hasNext && setSelectedProject(PROJECTS_DATA[currentProjectIndex + 1]);
    const handlePrevProject = () => hasPrev && setSelectedProject(PROJECTS_DATA[currentProjectIndex - 1]);

    const currentAiProjectIndex = useMemo(() => selectedAiProject
        ? AI_PROJECTS_DATA.findIndex(p => p.id === selectedAiProject.id)
        : -1, [selectedAiProject]);
    const hasNextAi = currentAiProjectIndex !== -1 && currentAiProjectIndex < AI_PROJECTS_DATA.length - 1;
    const hasPrevAi = currentAiProjectIndex > 0;
    const handleNextAiProject = () => hasNextAi && setSelectedAiProject(AI_PROJECTS_DATA[currentAiProjectIndex + 1]);
    const handlePrevAiProject = () => hasPrevAi && setSelectedAiProject(AI_PROJECTS_DATA[currentAiProjectIndex - 1]);


    // --- EFECTOS SECUNDARIOS ---

    // Hook de efecto para bloquear/desbloquear el scroll del body cuando un modal está abierto.
    useEffect(() => {
        const isModalOpen = !!(selectedProject || selectedSocialPost || selectedAiProject);
        document.body.style.overflow = isModalOpen ? 'hidden' : 'auto';
        // Función de limpieza para restaurar el scroll si el componente se desmonta.
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, [selectedProject, selectedSocialPost, selectedAiProject]);
    
    // --- DATOS MEMOIZADOS Y TRADUCIDOS ---
    // Se utiliza `useMemo` para recalcular estos valores solo cuando el idioma cambia,
    // mejorando el rendimiento al evitar recálculos en cada renderizado.

    const translatedProfile = useMemo(() => getTranslatedProfile(language, PROFILE_DATA), [language]);
    const translatedProjects = useMemo(() => getTranslatedProjects(language), [language]);
    const translatedCodingProjects = useMemo(() => getTranslatedCodingProjects(language), [language]);
    const translatedAiProjects = useMemo(() => getTranslatedAiProjects(language), [language]);
    const translatedSocialPosts = useMemo(() => getTranslatedSocialPosts(language), [language]);
    
    const translatedSelectedProject = useMemo(() => {
        if (!selectedProject) return null;
        return getTranslatedProjects(language).find(p => p.id === selectedProject.id) || null;
    }, [selectedProject, language]);

    const translatedSelectedAiProject = useMemo(() => {
        if (!selectedAiProject) return null;
        return getTranslatedAiProjects(language).find(p => p.id === selectedAiProject.id) || null;
    }, [selectedAiProject, language]);

    // --- RENDERIZADO DEL COMPONENTE ---

    return (
        <div className="bg-[#F2F2F2] min-h-screen">
            <Header 
                name={PROFILE_DATA.name} 
                contact={PROFILE_DATA.contact} 
                uiText={UI_TEXT.header[language]}
                currentLang={language}
                toggleLanguage={handleToggleLanguage}
            />
            <main className="container mx-auto px-6 md:px-10 lg:px-16">
                <HeroSection name={PROFILE_DATA.name} title={translatedProfile.title} />
                <AboutSection 
                    profile={translatedProfile}
                    uiText={UI_TEXT.about[language]}
                />
            </main>
            <SocialMediaCarousel 
                posts={translatedSocialPosts} 
                heading={UI_TEXT.socialMedia[language].heading}
                onSelectPost={handleSelectSocialPost}
            />
            <main className="container mx-auto px-6 md:px-10 lg:px-16">
                <ProjectsSection 
                    projects={translatedProjects} 
                    onSelectProject={handleSelectProject}
                    heading={UI_TEXT.projects[language].heading}
                />
                {PROFILE_DATA.motionGraphicsVideoUrl && (
                    <MotionGraphicsSection 
                        videoUrl={PROFILE_DATA.motionGraphicsVideoUrl}
                        heading={UI_TEXT.motion[language].heading}
                    />
                )}
                <AiProjectsSection
                    projects={translatedAiProjects}
                    heading={UI_TEXT.ai[language].heading}
                    onSelectProject={handleSelectAiProject}
                />
                <CodingProjectsSection 
                    projects={translatedCodingProjects} 
                    uiText={UI_TEXT.code[language]}
                />
            </main>
            <ContactSection
                uiText={UI_TEXT.contact[language]}
                contact={PROFILE_DATA.contact}
            />
            <Footer 
                name={PROFILE_DATA.name} 
                contact={PROFILE_DATA.contact}
                uiText={UI_TEXT.footer[language]} 
            />

            {/* --- MODALES --- */}
            {/* Se renderizan condicionalmente basados en el estado. */}

            {translatedSelectedProject && (
                <ProjectDetailModal 
                    project={translatedSelectedProject} 
                    onClose={handleCloseModal}
                    uiText={UI_TEXT.projectModal[language]}
                    onNext={handleNextProject}
                    onPrev={handlePrevProject}
                    hasNext={hasNext}
                    hasPrev={hasPrev}
                />
            )}
            {translatedSelectedAiProject && (
                <AiProjectDetailModal 
                    project={translatedSelectedAiProject} 
                    onClose={handleCloseAiProjectModal}
                    uiText={UI_TEXT.aiModal[language]}
                    onNext={handleNextAiProject}
                    onPrev={handlePrevAiProject}
                    hasNext={hasNextAi}
                    hasPrev={hasPrevAi}
                />
            )}
            {selectedSocialPost && (
                <SocialMediaPostModal 
                    post={selectedSocialPost}
                    onClose={handleCloseSocialPostModal}
                />
            )}
        </div>
    );
};

export default App;