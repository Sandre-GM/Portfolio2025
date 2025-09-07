import React from "react";
import { FileText, Download } from "lucide-react";

interface DownloadCVButtonProps {
  href: string;
  text: string;
}

const DownloadCVButton: React.FC<DownloadCVButtonProps> = ({ href, text }) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="cv-download-button relative inline-block border-0 text-white text-sm font-semibold rounded-md z-10 cursor-pointer transition-shadow duration-300 hover:shadow-xl"
    >
      {/* Visible part */}
      <div
        className="flex items-center gap-2 min-h-[20px] px-3.5 py-1.5 rounded-md z-10 bg-black border border-neutral-700 transition-all duration-500"
        style={{ transitionTimingFunction: "cubic-bezier(0.77, 0, 0.175, 1)" }}
      >
        <FileText className="w-5 h-5" strokeWidth={2} />
        <span>{text}</span>
      </div>

      {/* Hidden part revealed on hover */}
      <div className="download-icon-container absolute inset-0 flex items-center justify-center max-w-[90%] mx-auto -z-10 rounded-md transform-none bg-[#B6B09F] border border-[#B6B09F]/20">
        <Download className="w-6 h-6 text-black" strokeWidth={2} />
      </div>
    </a>
  );
};

export default DownloadCVButton;
