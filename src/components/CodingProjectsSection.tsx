import React from "react";
import { TranslatedCodingProject } from "../types";
import CodingProjectCard from "./CodingProjectCard";

interface CodingProjectsSectionProps {
  projects: TranslatedCodingProject[];
  uiText: {
    heading: string;
    techStack: string;
    liveDemo: string;
    github: string;
  };
}

const CodingProjectsSection: React.FC<CodingProjectsSectionProps> = ({
  projects,
  uiText,
}) => {
  return (
    <section id="code" className="py-20 md:py-28 border-t border-[#EAE4D5]">
      <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-black mb-12 text-center">
        {uiText.heading}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {projects.map((project) => (
          <CodingProjectCard
            key={project.id}
            project={project}
            uiText={uiText}
          />
        ))}
      </div>
    </section>
  );
};

export default CodingProjectsSection;
