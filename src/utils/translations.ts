import { 
    Language, 
    ProfileData, 
    TranslatedProfileData, 
    TranslatedProject, 
    Project,
    CodingProject,
    TranslatedCodingProject,
    AiProject,
    TranslatedAiProject,
    SocialMediaPost,
    TranslatedSocialMediaPost
} from '../types';

/**
 * Traduce los datos del perfil al idioma seleccionado.
 */
export const getTranslatedProfile = (lang: Language, data: ProfileData): TranslatedProfileData => ({
    ...data,
    title: data.title[lang],
    bio: data.bio[lang],
    interests: data.interests[lang],
    cvUrl: data.cvUrl[lang],
});

/**
 * Traduce el array de proyectos de diseño.
 */
export const getTranslatedProjects = (lang: Language, projects: Project[]): TranslatedProject[] => 
    projects.map(p => ({
        ...p,
        title: p.title[lang],
        category: p.category[lang],
        description: p.description[lang],
        challenge: p.challenge[lang],
        solution: p.solution[lang],
        client: p.client[lang],
    }));

/**
 * Traduce el array de proyectos de código.
 */
export const getTranslatedCodingProjects = (lang: Language, projects: CodingProject[]): TranslatedCodingProject[] =>
    projects.map(p => ({
        ...p,
        title: p.title[lang],
        description: p.description[lang],
    }));

/**
 * Traduce el array de proyectos de IA.
 */
export const getTranslatedAiProjects = (lang: Language, projects: AiProject[]): TranslatedAiProject[] =>
    projects.map(p => ({
        ...p,
        title: p.title[lang],
        description: p.description[lang],
        challenge: p.challenge[lang],
        solution: p.solution[lang],
        prompt: p.prompt[lang],
    }));

/**
 * Traduce las publicaciones de redes sociales.
 */
export const getTranslatedSocialPosts = (lang: Language, posts: SocialMediaPost[]): TranslatedSocialMediaPost[] =>
    posts.map(p => ({
        ...p,
        title: p.title[lang],
    }));
