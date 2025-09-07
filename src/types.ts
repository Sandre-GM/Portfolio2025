
import React from 'react';

export type TranslatedString = {
    en: string;
    es: string;
}

export interface Skill {
    name: string;
    icon: React.FC;
}

export interface Contact {
    email: string;
    linkedin: string;
    phone: string;
}

export interface ProfileData {
    name: string;
    title: TranslatedString;
    location: string;
    profilePictureUrl: string;
    bio: TranslatedString;
    interests: { en: string[], es: string[] };
    skills: Skill[];
    contact: Contact;
    cvUrl: string;
    motionGraphicsVideoUrl?: string;
}

export type TranslatedProfileData = Omit<ProfileData, 'title' | 'bio' | 'interests'> & {
    title: string;
    bio: string;
    interests: string[];
};


export interface Project {
    id: number;
    title: TranslatedString;
    category: TranslatedString;
    year: number;
    client: TranslatedString;
    coverImageUrl: string;
    description: TranslatedString;
    challenge: TranslatedString;
    solution: TranslatedString;
    palette: string[];
    processImages: string[];
    finalMockups: string[];
}

export type TranslatedProject = Omit<Project, 'title' | 'category' | 'client' | 'description' | 'challenge' | 'solution'> & {
    title: string;
    category: string;
    client: string;
    description: string;
    challenge: string;
    solution: string;
};

export interface CodingProject {
    id: number;
    title: TranslatedString;
    description: TranslatedString;
    techStack: string[];
    liveUrl?: string;
    repoUrl: string;
}

export type TranslatedCodingProject = Omit<CodingProject, 'title' | 'description'> & {
    title: string;
    description: string;
};

export interface AiProject {
    id: number;
    title: TranslatedString;
    description: TranslatedString;
    challenge: TranslatedString;
    solution: TranslatedString;
    prompt: TranslatedString;
    coverImageUrl: string;
    modelUsed: string;
    processImages: string[];
    finalMockups: string[];
}

export type TranslatedAiProject = Omit<AiProject, 'title' | 'description' | 'prompt' | 'challenge' | 'solution'> & {
    title: string;
    description: string;
    challenge: string;
    solution: string;
    prompt: string;
};

export interface SocialMediaPost {
    id: number;
    title: TranslatedString;
    imageUrl: string;
}

export type TranslatedSocialMediaPost = Omit<SocialMediaPost, 'title'> & {
    title: string;
};