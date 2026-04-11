import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Contact } from "../types";
import LanguageSwitcher from "./LanguageSwitcher";
import { Menu, X, ArrowUpRight } from "lucide-react";

interface HeaderProps {
  contact: Contact;
  name: string;
  uiText: {
    work: string;
    uiUx: string;
    motion: string;
    ai: string;
    code: string;
    about: string;
    contact: string;
  };
  currentLang: "en" | "es";
  toggleLanguage: () => void;
}

const Header: React.FC<HeaderProps> = ({
  contact,
  name,
  uiText,
  currentLang,
  toggleLanguage,
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isMenuOpen]);

  const scrollToSection = (id: string) => {
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          const headerOffset = 80;
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
          window.scrollTo({ top: offsetPosition, behavior: "smooth" });
        }
      }, 100);
    } else {
      const element = document.getElementById(id);
      if (element) {
        const headerOffset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({ top: offsetPosition, behavior: "smooth" });
      }
    }
  };

  const handleMobileLinkClick = (id: string) => {
    scrollToSection(id);
    setIsMenuOpen(false);
  };

  const navigateToUiUx = () => {
    navigate("/ui-ux");
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navLinks = (
    <>
      <button
        onClick={() => handleMobileLinkClick("work")}
        className="text-xl text-neutral-700 hover:text-black transition-colors font-medium w-full text-left py-2"
      >
        {uiText.work}
      </button>
      <button
        onClick={() => handleMobileLinkClick("motion")}
        className="text-xl text-neutral-700 hover:text-black transition-colors font-medium w-full text-left py-2"
      >
        {uiText.motion}
      </button>
      <button
        onClick={() => handleMobileLinkClick("ai")}
        className="text-xl text-neutral-700 hover:text-black transition-colors font-medium w-full text-left py-2"
      >
        {uiText.ai}
      </button>
      <button
        onClick={() => handleMobileLinkClick("code")}
        className="text-xl text-neutral-700 hover:text-black transition-colors font-medium w-full text-left py-2"
      >
        {uiText.code}
      </button>
      <button
        onClick={() => handleMobileLinkClick("about")}
        className="text-xl text-neutral-700 hover:text-black transition-colors font-medium w-full text-left py-2"
      >
        {uiText.about}
      </button>
    </>
  );

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#F2F2F2]/80 backdrop-blur-md">
        <div className="container mx-auto px-6 md:px-10 lg:px-16 h-20 flex justify-between items-center">
          <button
            onClick={() => {
              navigate("/");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="text-xl font-bold tracking-tighter text-black hover:text-[#B6B09F] transition-colors"
          >
            {name}
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-6 lg:space-x-8">
            <div className="flex items-center space-x-6 border-r border-neutral-300 pr-6 mr-2">
                <button
                onClick={() => scrollToSection("work")}
                className="text-neutral-700 hover:text-black transition-colors font-medium"
                >
                {uiText.work}
                </button>
                <button
                onClick={() => scrollToSection("motion")}
                className="text-neutral-700 hover:text-black transition-colors font-medium"
                >
                {uiText.motion}
                </button>
                <button
                onClick={() => scrollToSection("ai")}
                className="text-neutral-700 hover:text-black transition-colors font-medium"
                >
                {uiText.ai}
                </button>
                <button
                onClick={() => scrollToSection("code")}
                className="text-neutral-700 hover:text-black transition-colors font-medium"
                >
                {uiText.code}
                </button>
                <button
                onClick={() => scrollToSection("about")}
                className="text-neutral-700 hover:text-black transition-colors font-medium"
                >
                {uiText.about}
                </button>
            </div>
            
            <button
              onClick={navigateToUiUx}
              className="flex items-center gap-1 px-4 py-2 border border-neutral-400 rounded-full text-neutral-700 hover:border-black hover:text-black transition-all duration-300 font-medium group"
            >
              {uiText.uiUx}
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              onClick={() => scrollToSection("contact")}
              className="bg-black text-white px-5 py-2 rounded-full font-medium hover:bg-[#B6B09F] hover:text-black transition-all duration-300"
            >
              {uiText.contact}
            </button>
            
            <LanguageSwitcher
              currentLang={currentLang}
              toggleLanguage={toggleLanguage}
            />
          </nav>

          {/* Mobile Hamburger Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(true)}
              className="p-2 -mr-2 text-neutral-700 hover:text-black"
              aria-label="Open menu"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Panel */}
      <div
        className={`fixed inset-0 z-50 transition-opacity duration-300 ${
          isMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        aria-hidden={!isMenuOpen}
      >
        <div onClick={() => setIsMenuOpen(false)} className="absolute inset-0 bg-black/50" />

        <div
          className={`absolute top-0 right-0 h-full w-full max-w-xs bg-[#F2F2F2] shadow-xl transition-transform duration-300 ease-in-out ${
            isMenuOpen ? "transform-none" : "translate-x-full"
          }`}
        >
          <div className="flex justify-between items-center p-4 border-b border-[#EAE4D5]">
            <h2 className="font-bold text-black">Menu</h2>
            <button onClick={() => setIsMenuOpen(false)} className="p-2 -mr-2 text-neutral-700 hover:text-black">
              <X className="h-6 w-6" />
            </button>
          </div>
          <nav className="p-6 flex flex-col h-[calc(100%-73px)]">
            <div className="space-y-4">{navLinks}</div>
            <div className="mt-auto space-y-4">
              <button
                onClick={navigateToUiUx}
                className="w-full flex items-center justify-center gap-2 border border-black px-4 py-3 rounded-full font-medium text-black hover:bg-black hover:text-white transition-all duration-300"
              >
                {uiText.uiUx}
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleMobileLinkClick("contact")}
                className="w-full text-center block bg-black text-white px-4 py-3 rounded-full font-medium hover:bg-[#B6B09F] hover:text-black transition-all duration-300"
              >
                {uiText.contact}
              </button>
              <div className="flex justify-center pt-2">
                <LanguageSwitcher currentLang={currentLang} toggleLanguage={toggleLanguage} />
              </div>
            </div>
          </nav>
        </div>
      </div>
    </>
  );
};

export default Header;
