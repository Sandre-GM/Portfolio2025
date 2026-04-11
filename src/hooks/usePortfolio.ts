import { useState, useEffect, useMemo, useCallback } from 'react';
import { 
    Language, 
    Project, 
    AiProject, 
    TranslatedSocialMediaPost, 
    TranslatedProject, 
    TranslatedAiProject 
} from '../types';
import { 
    PROFILE_DATA, 
    PROJECTS_DATA, 
    CODING_PROJECTS_DATA, 
    SOCIAL_MEDIA_POSTS, 
    AI_PROJECTS_DATA 
} from '../data';
import { 
    getTranslatedProfile, 
    getTranslatedProjects, 
    getTranslatedCodingProjects, 
    getTranslatedAiProjects, 
    getTranslatedSocialPosts 
} from '../utils/translations';

export const usePortfolio = () => {
    // --- ESTADO ---
    const [language, setLanguage] = useState<Language>('es');
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const [selectedAiProject, setSelectedAiProject] = useState<AiProject | null>(null);
    const [selectedSocialPost, setSelectedSocialPost] = useState<TranslatedSocialMediaPost | null>(null);

    // --- MANEJADORES ---
    const toggleLanguage = useCallback(() => {
        setLanguage(prev => (prev === 'es' ? 'en' : 'es'));
    }, []);

    const openProject = useCallback((project: TranslatedProject) => {
        const original = PROJECTS_DATA.find(p => p.id === project.id);
        if (original) setSelectedProject(original);
    }, []);

    const closeProject = useCallback(() => setSelectedProject(null), []);

    const openAiProject = useCallback((project: TranslatedAiProject) => {
        const original = AI_PROJECTS_DATA.find(p => p.id === project.id);
        if (original) setSelectedAiProject(original);
    }, []);

    const closeAiProject = useCallback(() => setSelectedAiProject(null), []);

    const openSocialPost = useCallback((post: TranslatedSocialMediaPost) => {
        setSelectedSocialPost(post);
    }, []);

    const closeSocialPost = useCallback(() => setSelectedSocialPost(null), []);

    // --- NAVEGACIÓN PROYECTOS ---
    const currentProjectIndex = useMemo(() => 
        selectedProject ? PROJECTS_DATA.findIndex(p => p.id === selectedProject.id) : -1, 
        [selectedProject]
    );

    const hasNext = currentProjectIndex !== -1 && currentProjectIndex < PROJECTS_DATA.length - 1;
    const hasPrev = currentProjectIndex > 0;

    const nextProject = useCallback(() => {
        if (hasNext) setSelectedProject(PROJECTS_DATA[currentProjectIndex + 1]);
    }, [hasNext, currentProjectIndex]);

    const prevProject = useCallback(() => {
        if (hasPrev) setSelectedProject(PROJECTS_DATA[currentProjectIndex - 1]);
    }, [hasPrev, currentProjectIndex]);

    // --- NAVEGACIÓN IA ---
    const currentAiIndex = useMemo(() => 
        selectedAiProject ? AI_PROJECTS_DATA.findIndex(p => p.id === selectedAiProject.id) : -1, 
        [selectedAiProject]
    );

    const hasNextAi = currentAiIndex !== -1 && currentAiIndex < AI_PROJECTS_DATA.length - 1;
    const hasPrevAi = currentAiIndex > 0;

    const nextAiProject = useCallback(() => {
        if (hasNextAi) setSelectedAiProject(AI_PROJECTS_DATA[currentAiIndex + 1]);
    }, [hasNextAi, currentAiIndex]);

    const prevAiProject = useCallback(() => {
        if (hasPrevAi) setSelectedAiProject(AI_PROJECTS_DATA[currentAiIndex - 1]);
    }, [hasPrevAi, currentAiIndex]);

    // --- BLOQUEO DE SCROLL ---
    useEffect(() => {
        const isModalOpen = !!(selectedProject || selectedSocialPost || selectedAiProject);
        document.body.style.overflow = isModalOpen ? 'hidden' : 'auto';
        return () => { document.body.style.overflow = 'auto'; };
    }, [selectedProject, selectedSocialPost, selectedAiProject]);

    // --- DATOS TRADUCIDOS ---
    const translatedData = useMemo(() => {
        const profile = getTranslatedProfile(language, PROFILE_DATA);
        const projects = getTranslatedProjects(language, PROJECTS_DATA);
        const codingProjects = getTranslatedCodingProjects(language, CODING_PROJECTS_DATA);
        const aiProjects = getTranslatedAiProjects(language, AI_PROJECTS_DATA);
        const socialPosts = getTranslatedSocialPosts(language, SOCIAL_MEDIA_POSTS);

        const activeProject = selectedProject 
            ? projects.find(p => p.id === selectedProject.id) || null 
            : null;

        const activeAiProject = selectedAiProject 
            ? aiProjects.find(p => p.id === selectedAiProject.id) || null 
            : null;

        return {
            profile,
            projects,
            codingProjects,
            aiProjects,
            socialPosts,
            activeProject,
            activeAiProject
        };
    }, [language, selectedProject, selectedAiProject]);

    return {
        language,
        toggleLanguage,
        selectedSocialPost,
        ...translatedData,
        // Handlers
        openProject,
        closeProject,
        nextProject,
        prevProject,
        hasNext,
        hasPrev,
        openAiProject,
        closeAiProject,
        nextAiProject,
        prevAiProject,
        hasNextAi,
        hasPrevAi,
        openSocialPost,
        closeSocialPost
    };
};
