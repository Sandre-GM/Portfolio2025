import { ProfileData } from '../types';
import { AdobeXDIcon, AfterEffectsIcon, BlenderIcon, DallEIcon, DaVinciIcon, FigmaIcon, GoogleAiStudioIcon, IllustratorIcon, InDesignIcon, MidJourneyIcon, PhotoshopIcon } from '../components/icons/SoftwareIcons';

// --- DATOS DEL PERFIL ---
// Contiene la información personal, de contacto y habilidades del profesional.
export const PROFILE_DATA: ProfileData = {
    name: "Sandre Mauricio",
    title: {
        es: "Diseñador Gráfico",
        en: "Graphic Designer",
    },
    location: "CDMX, México",
    profilePictureUrl: "/profile/Profile.webp",
    heroImageUrl: "/profile/Hero.png",
    bio: {
        es: "Soy un diseñador versátil con una sólida base técnica, especializándome en la creación de experiencias visuales dinámicas y coherentes. Mi experiencia abarca desde el diseño de marca, la animación 2D y 3D, hasta el diseño web y para redes sociales. Además, combino mi visión creativa con habilidades de programación Front-end en React, lo que me permite no solo conceptualizar diseños, sino también entender y participar activamente en su implementación técnica. Mi enfoque es crear soluciones visuales atractivas y funcionales que conecten de manera efectiva con el público.",
        en: "I'm a versatile designer with a strong technical foundation, specializing in the creation of dynamic and cohesive visual experiences. My expertise spans from brand design, 2D and 3D animation, to web and social media design. I combine my creative vision with Front-end programming skills in React, allowing me to not only conceptualize designs but also actively participate in their technical implementation. My focus is on crafting attractive and functional visual solutions that effectively connect with the audience."
    },
    interests: {
        es: ["Renderizado 3D", "Diseño Web", "Diseños para Redes", "Branding", "UI", "Motion Graphics", "Design Thinking", "Trabajo en equipo", "Creatividad", "Comunicación Efectiva", "Mejora Continua"],
        en: ["3D Rendering", "Web Design", "Social Media designs", "Branding", "UI", "Motion Graphics", "Design Thinking", "Teamwork", "Creativity", "Effective Communication", "Continuous Improvement"],
    },
    skills: [
        { name: 'Illustrator', icon: IllustratorIcon },
        { name: 'Photoshop', icon: PhotoshopIcon },
        { name: 'After Effects', icon: AfterEffectsIcon },
        { name: 'InDesign', icon: InDesignIcon },
        { name: 'Premiere', icon: PhotoshopIcon },
        { name: 'Adobe XD', icon: AdobeXDIcon },
        { name: 'Figma', icon: FigmaIcon },
        { name: 'DaVinci Resolve', icon: DaVinciIcon },
        { name: 'Blender', icon: BlenderIcon },
        { name: 'Dall-E IA', icon: DallEIcon },
        { name: 'MidJourney IA', icon: MidJourneyIcon },
        { name: 'Google AI', icon: GoogleAiStudioIcon }
    ],
    contact: {
        email: "sandre9477@gmail.com",
        linkedin: "https://www.linkedin.com/in/mauricio-gonzalez-marmolejo-sandre-728519280",
        phone: "+52 55 74 04 32 47",
    },
    cvUrl: {
        es: "/profile/Mauricio_Gonzalez_Marmolejo_Sandre_CV_ES.pdf",
        en: "/profile/Mauricio_Gonzalez_Marmolejo_Sandre_CV_EN.pdf",
    },
    motionGraphicsVideoUrl: "https://www.youtube.com/watch?v=dzFdggEnSl4", // URL de video de YouTube para embeber
};