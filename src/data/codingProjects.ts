import { CodingProject } from '../types';

// --- DATOS DE PROYECTOS DE CÓDIGO ---
// Proyectos de desarrollo y automatización.
export const CODING_PROJECTS_DATA: CodingProject[] = [
    {
        id: 1,
        title: { es: "Sitio Web de Portafolio 2024", en: "Portfolio Website" },
        description: {
            es: "Este mismo sitio de portafolio, construido desde cero juntando mis habilidades de porgramación y diseño, si quieres ver el codigo completo entra a mi gitHub con gusto puedes copiar la plantilla y si quieres descubrir mi evolución tambien puedes visitar mi antiguo portafolio.",
            en: "This very portfolio site, built from scratch to be a fast, responsive, and visually appealing showcase of my work. Designed with a mobile-first approach."
        },
        techStack: ["React", "TypeScript", "TailwindCSS", "Zustand",],
        liveUrl: "https://bushidoportfolio.netlify.app",
        repoUrl: "https://github.com/Sandre-GM/bushido_Portfolio"
    },
    {
        id: 2,
        title: { es: "N8N Automatización", en: "Design Asset Automation" },
        description: {
            es: "Automatización de proyectos con N8N, utilizando modelos generativos como gemini, chatgpt, cloude",
            en: "A collection of scripts to automate the process of exporting, resizing, and optimizing brand assets from Figma files, saving hours of manual work."
        },
        techStack: ["Dependiendo del proyecto"],
        repoUrl: "https://github.com/Sandre-GM"
    },
];