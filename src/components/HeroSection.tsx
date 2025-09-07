
import React from 'react';

interface HeroSectionProps {
    name: string;
    title: string;
}

const HeroSection: React.FC<HeroSectionProps> = ({ name, title }) => {
    return (
        <section className="py-24 md:py-32 lg:py-40">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div className="text-center md:text-left">
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-black tracking-tighter mb-4">
                        {name}
                    </h1>
                    <p className="text-lg md:text-xl lg:text-2xl text-neutral-700">
                        {title}
                    </p>
                </div>
                <div className="w-full h-[500px] lg:h-[650px] row-start-1 md:row-start-auto">
                    <img 
                        src='/Hero.png'
                        alt="High impact hero image"
                        className="rounded-lg shadow-xl object-cover w-full h-full"
                    />
                </div>
            </div>
        </section>
    );
};

export default HeroSection;