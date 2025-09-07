import React from "react";
import { Contact } from "../types";
import { Mail, Linkedin, LayoutGrid } from "lucide-react";

interface FooterProps {
  contact: Contact;
  name: string;
  uiText: {
    title: string;
    subtitle: string;
    button: string;
    copyright: string;
  };
}

const Footer: React.FC<FooterProps> = ({ contact, name, uiText }) => {
  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      const headerOffset = 80; // height of the header
      const elementPosition = contactSection.getBoundingClientRect().top;
      const offsetPosition =
        elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <footer className="bg-black text-white">
      <div className="container mx-auto px-6 md:px-10 lg:px-16 py-16 md:py-24 text-center">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
          {uiText.title}
        </h2>
        <p className="text-lg text-neutral-300 mb-8 max-w-2xl mx-auto">
          {uiText.subtitle}
        </p>
        <a
          href="#contact"
          onClick={scrollToContact}
          className="inline-block bg-[#B6B09F] text-black px-8 py-3 rounded-full font-bold hover:bg-[#a09a8c] transition-colors text-lg"
        >
          {uiText.button}
        </a>

        <div className="mt-16 flex justify-center space-x-6">
          <a
            href={`mailto:${contact.email}`}
            className="text-neutral-400 hover:text-white transition-colors"
          >
            <Mail className="w-6 h-6" />
          </a>
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-400 hover:text-white transition-colors"
          >
            <Linkedin className="w-6 h-6" />
          </a>
          <a
            href={contact.behance}
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-400 hover:text-white transition-colors"
          >
            <LayoutGrid className="w-6 h-6" />
          </a>
        </div>

        <p className="text-neutral-500 text-sm mt-16">
          &copy; {new Date().getFullYear()} {name}. {uiText.copyright}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
