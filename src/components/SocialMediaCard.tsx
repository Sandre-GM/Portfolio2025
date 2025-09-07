
import React from 'react';
import { TranslatedSocialMediaPost } from '../types';

interface SocialMediaCardProps {
    post: TranslatedSocialMediaPost;
    onSelect: (post: TranslatedSocialMediaPost) => void;
}

const SocialMediaCard: React.FC<SocialMediaCardProps> = ({ post, onSelect }) => {
    return (
        <button
            onClick={() => onSelect(post)}
            className="social-card-group w-full text-left relative group cursor-pointer overflow-hidden rounded-lg shadow-lg aspect-square bg-neutral-800"
            aria-label={`View post: ${post.title}`}
        >
            <img 
                src={post.imageUrl} 
                alt={post.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                loading="lazy"
            />
            {/* Overlay with title */}
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
                <h3 className="text-xl font-bold text-center social-card-title-gradient drop-shadow-lg">{post.title}</h3>
            </div>
            {/* Particles for effect */}
            <div className="social-card-particles pointer-events-none">
                {Array.from({ length: 6 }).map((_, i) => <span key={i} />)}
            </div>
        </button>
    );
};

export default SocialMediaCard;