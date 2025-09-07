
import React from 'react';
import { TranslatedSocialMediaPost } from '../types';
import SocialMediaCard from './SocialMediaCard';

interface SocialMediaCarouselProps {
    posts: TranslatedSocialMediaPost[];
    heading: string;
    onSelectPost: (post: TranslatedSocialMediaPost) => void;
}

const SocialMediaCarousel: React.FC<SocialMediaCarouselProps> = ({ posts, heading, onSelectPost }) => {
    if (!posts || posts.length === 0) {
        return null;
    }
    
    // Duplicate posts for a seamless, infinite loop effect
    const extendedPosts = [...posts, ...posts];

    return (
        <section className="py-20 md:py-28 border-t border-[#EAE4D5] overflow-hidden">
            <div className="container mx-auto px-6 md:px-10 lg:px-16 text-center">
                 <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-black mb-12">{heading}</h2>
            </div>
            <div 
                className="w-full relative group"
                style={{ maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)' }}
            >
                <div className="flex animate-scroll group-hover:[animation-play-state:paused] w-max">
                    {extendedPosts.map((post, index) => (
                        <div key={`${post.id}-${index}`} className="flex-shrink-0 w-72 md:w-80 mx-4">
                           <SocialMediaCard post={post} onSelect={onSelectPost} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SocialMediaCarousel;