import React from "react";

interface MotionGraphicsSectionProps {
  videoUrl: string;
  heading: string;
}

const MotionGraphicsSection: React.FC<MotionGraphicsSectionProps> = ({
  videoUrl,
  heading,
}) => {
  // Function to convert YouTube watch URL to embed URL
  const getEmbedUrl = (url: string): string => {
    if (url.includes("youtube.com/watch?v=")) {
      const videoId = url.split("v=")[1]?.split("&")[0];
      return `https://www.youtube.com/embed/${videoId}`;
    }
    if (url.includes("youtu.be/")) {
      const videoId = url.split("youtu.be/")[1]?.split("?")[0];
      return `https://www.youtube.com/embed/${videoId}`;
    }
    return url; // Return original if not a standard YouTube URL
  };

  const embedUrl = getEmbedUrl(videoUrl);

  return (
    <section id="motion" className="py-20 md:py-28 border-t border-[#EAE4D5]">
      <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-black mb-12 text-center">
        {heading}
      </h2>
      <div className="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden shadow-xl max-w-4xl h-96 mx-auto bg-[#EAE4D5]">
        <iframe
          src={embedUrl}
          title="Motion Graphics Showcase"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full h-full"
        ></iframe>
      </div>
    </section>
  );
};

export default MotionGraphicsSection;
