import React from 'react';
import { TranslatedProfileData } from '../types';
import { Mail, Linkedin, Phone, } from 'lucide-react';
import { QRIcon } from './icons/SoftwareIcons';
import DownloadCVButton from './DownloadCVButton';

interface AboutSectionProps {
    profile: TranslatedProfileData;
    uiText: {
        aboutMe: string;
        skills: string;
        interests: string;
        cvTitle: string;
        cvText: string;
        cvLink: string;
        cvSubtext: string;
    }
}

const AboutSection: React.FC<AboutSectionProps> = ({ profile, uiText }) => {
    return (
        <section id="about" className="py-20 md:py-28 border-t border-[#EAE4D5]">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
                <div className="md:col-span-1 flex flex-col items-center md:items-start">
                    <img
                        src={profile.profilePictureUrl}
                        alt={profile.name}
                        className="w-48 h-48 rounded-full object-cover mb-6 shadow-lg"
                    />
                     <h3 className="text-2xl font-bold text-black mb-1 text-center md:text-left">{profile.name}</h3>
                     <p className="text-neutral-600 mb-6 text-center md:text-left">{profile.location}</p>
                     <div className="flex space-x-4">
                        <a href={`mailto:${profile.contact.email}`} className="text-neutral-600 hover:text-black transition-colors"><Mail className="w-6 h-6" /></a>
                        <a href={profile.contact.linkedin} target="_blank" rel="noopener noreferrer" className="text-neutral-600 hover:text-black transition-colors"><Linkedin className="w-6 h-6" /></a>
                        <a href={profile.contact.behance} target="_blank" rel="noopener noreferrer" className="text-neutral-600 hover:text-black transition-colors"><Phone className="w-6 h-6" /></a>
                     </div>
                </div>

                <div className="md:col-span-2">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-black mb-6">{uiText.aboutMe}</h2>
                    <p className="text-lg text-neutral-700 mb-8 leading-relaxed">{profile.bio}</p>
                    
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div>
                           <h4 className="text-xl font-semibold text-black mb-4">{uiText.skills}</h4>
                            <div className="flex flex-wrap gap-4">
                                {profile.skills.map(skill => {
                                    const IconComponent = skill.icon;
                                    return (
                                        <div key={skill.name} className="flex items-center bg-white border border-[#EAE4D5] rounded-full px-4 py-2 text-sm font-medium text-neutral-700">
                                            <IconComponent />
                                            <span className="ml-2">{skill.name}</span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                        <div>
                            <h4 className="text-xl font-semibold text-black mb-4">{uiText.interests}</h4>
                            <div className="flex flex-wrap gap-2">
                                {profile.interests.map(interest => (
                                    <span key={interest} className="bg-[#EAE4D5] text-neutral-800 rounded-full px-3 py-1 text-sm font-medium">
                                        {interest}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                     <div className="mt-12 p-6 bg-white rounded-lg border border-[#EAE4D5] flex flex-col md:flex-row items-center text-center md:text-left gap-4 md:gap-6">
                        <QRIcon  />
                        <div>
                            <h4 className="font-bold text-black text-lg mb-2">{uiText.cvTitle}</h4>
                            <div className="flex items-center flex-wrap justify-center md:justify-start gap-x-2 gap-y-2">
                                <span className="text-neutral-600">{uiText.cvText}</span>
                                <DownloadCVButton href={profile.cvUrl} text={uiText.cvLink} />
                                <span className="text-neutral-600">{uiText.cvSubtext}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;