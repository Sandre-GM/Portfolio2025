import React from 'react';
import { usePortfolio } from '../hooks/usePortfolio';
import { PROFILE_DATA, UI_TEXT } from '../data';

// Componentes
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import ProjectsSection from '../components/ProjectsSection';
import Footer from '../components/Footer';
import ProjectDetailModal from '../components/ProjectDetailModal';
import MotionGraphicsSection from '../components/MotionGraphicsSection';
import CodingProjectsSection from '../components/CodingProjectsSection';
import SocialMediaCarousel from '../components/SocialMediaCarousel';
import ContactSection from '../components/ContactSection';
import SocialMediaPostModal from '../components/SocialMediaPostModal';
import AiProjectsSection from '../components/AiProjectsSection';
import AiProjectDetailModal from '../components/AiProjectDetailModal';

/**
 * HomePage: El contenido principal de tu portafolio actual.
 * Delegamos la lógica al hook usePortfolio para mantener el componente limpio.
 */
const HomePage: React.FC = () => {
    const {
        language,
        toggleLanguage,
        profile,
        projects,
        codingProjects,
        aiProjects,
        socialPosts,
        activeProject,
        activeAiProject,
        selectedSocialPost,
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
    } = usePortfolio();

    const ui = {
        header: UI_TEXT.header[language],
        about: UI_TEXT.about[language],
        social: UI_TEXT.socialMedia[language],
        projects: UI_TEXT.projects[language],
        motion: UI_TEXT.motion[language],
        ai: UI_TEXT.ai[language],
        code: UI_TEXT.code[language],
        contact: UI_TEXT.contact[language],
        footer: UI_TEXT.footer[language],
        projectModal: UI_TEXT.projectModal[language],
        aiModal: UI_TEXT.aiModal[language]
    };

    return (
        <div className="bg-[#F2F2F2] min-h-screen">
            <Header 
                name={PROFILE_DATA.name} 
                contact={PROFILE_DATA.contact} 
                uiText={ui.header}
                currentLang={language}
                toggleLanguage={toggleLanguage}
            />
            
            <main className="container mx-auto px-6 md:px-10 lg:px-16">
                <HeroSection 
                    name={PROFILE_DATA.name} 
                    title={profile.title} 
                    heroImageUrl={PROFILE_DATA.heroImageUrl}
                />
                <AboutSection 
                    profile={profile}
                    uiText={ui.about}
                />
            </main>

            <SocialMediaCarousel 
                posts={socialPosts} 
                heading={ui.social.heading}
                onSelectPost={openSocialPost}
            />

            <main className="container mx-auto px-6 md:px-10 lg:px-16">
                <ProjectsSection 
                    projects={projects} 
                    onSelectProject={openProject}
                    heading={ui.projects.heading}
                />
                
                {PROFILE_DATA.motionGraphicsVideoUrl && (
                    <MotionGraphicsSection 
                        videoUrl={PROFILE_DATA.motionGraphicsVideoUrl}
                        heading={ui.motion.heading}
                    />
                )}

                <AiProjectsSection
                    projects={aiProjects}
                    heading={ui.ai.heading}
                    onSelectProject={openAiProject}
                />

                <CodingProjectsSection 
                    projects={codingProjects} 
                    uiText={ui.code}
                />
            </main>

            <ContactSection
                uiText={ui.contact}
                contact={PROFILE_DATA.contact}
            />

            <Footer 
                name={PROFILE_DATA.name} 
                contact={PROFILE_DATA.contact}
                uiText={ui.footer} 
            />

            {/* --- MODALES --- */}
            {activeProject && (
                <ProjectDetailModal 
                    project={activeProject} 
                    onClose={closeProject}
                    uiText={ui.projectModal}
                    onNext={nextProject}
                    onPrev={prevProject}
                    hasNext={hasNext}
                    hasPrev={hasPrev}
                />
            )}

            {activeAiProject && (
                <AiProjectDetailModal 
                    project={activeAiProject} 
                    onClose={closeAiProject}
                    uiText={ui.aiModal}
                    onNext={nextAiProject}
                    onPrev={prevAiProject}
                    hasNext={hasNextAi}
                    hasPrev={hasPrevAi}
                />
            )}

            {selectedSocialPost && (
                <SocialMediaPostModal 
                    post={selectedSocialPost}
                    onClose={closeSocialPost}
                />
            )}
        </div>
    );
};

export default HomePage;
