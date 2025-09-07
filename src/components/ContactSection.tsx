
import React from "react";
import { Contact } from "../types";
import { Mail, Linkedin, LayoutGrid, Phone } from "lucide-react";

interface ContactSectionProps {
  uiText: {
    heading: string;
    subheading: string;
    email: string;
    linkedin: string;
    phone: string;
  };
  contact: Contact;
}

const ContactCard: React.FC<{
  href: string;
  icon: React.ReactNode;
  title: string;
  value: string;
}> = ({ href, icon, title, value }) => (
  <a
    href={href}
    target={href.startsWith("mailto:") || href.startsWith("tel:") ? "_self" : "_blank"}
    rel="noopener noreferrer"
    className="group bg-white p-6 rounded-lg border border-[#EAE4D5] flex items-center gap-5 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 hover:border-black/20"
  >
    <div className="flex-shrink-0 bg-[#F2F2F2] p-4 rounded-full text-black group-hover:bg-black group-hover:text-white transition-colors duration-300">
      {icon}
    </div>
    <div className="text-left min-w-0">
      <h4 className="font-bold text-black text-lg">{title}</h4>
      <p className="text-neutral-600 group-hover:text-black transition-colors break-all">
        {value}
      </p>
    </div>
  </a>
);

const ContactSection: React.FC<ContactSectionProps> = ({ uiText, contact }) => {
  return (
    <section
      id="contact"
      className="py-20 md:py-28 border-t border-[#EAE4D5] bg-[#FDFDFC]"
    >
      <div className="container mx-auto px-6 md:px-10 lg:px-16 text-center">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-black mb-4">
          {uiText.heading}
        </h2>
        <p className="text-lg text-neutral-600 mb-12 max-w-3xl mx-auto">
          {uiText.subheading}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <ContactCard
            href={`mailto:${contact.email}`}
            icon={<Mail className="w-6 h-6" />}
            title={uiText.email}
            value={contact.email}
          />
          <ContactCard
            href={contact.linkedin}
            icon={<Linkedin className="w-6 h-6" />}
            title={uiText.linkedin}
            value={contact.linkedin.replace("https://linkedin.com/in/", "")}
          />
          <ContactCard
            href={`tel:${contact.phone}`}
            icon={<Phone className="w-6 h-6" />}
            title={uiText.phone}
            value={contact.phone}
          />
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
