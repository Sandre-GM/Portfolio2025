import { Project } from '../types';

// --- DATOS DE PROYECTOS DE DISEÑO ---
// Array con los proyectos principales de diseño gráfico y UI/UX.
// Cada objeto representa un proyecto con todos sus detalles.
export const PROJECTS_DATA: Project[] = [
    {
        id: 1,
        title: { 
            es: "Dirección de Arte y Adaptación de Marca — Pizza Hut México", 
            en: "Art Direction & Brand Adaptation — Pizza Hut Mexico" 
        },
        category: { 
            es: "Dirección de Arte / Publicidad / Branding", 
            en: "Art Direction / Advertising / Branding" 
        },
        year: 2026,
        client: { 
            es: "Pizza Hut México (a través de HOMELESS Agency)", 
            en: "Pizza Hut Mexico (via HOMELESS Agency)" 
        },
        coverImageUrl: "/projects/pizzahut/PH_COVER.png",
        description: {
            es: "Proyecto de dirección de arte enfocado en la adaptación y desarrollo de materiales visuales para Pizza Hut México. El trabajo consistió en aterrizar lineamientos globales de marca al mercado local, creando piezas consistentes y escalables para múltiples puntos de contacto, incluyendo medios digitales, impresos y entornos físicos dentro de franquicias.",
            en: "Art direction project focused on adapting and developing visual assets for Pizza Hut Mexico. The work involved translating global brand guidelines into the local market, creating consistent and scalable designs across multiple touchpoints, including digital media, print, and in-store environments."
        },
        challenge: {
            es: "El principal reto fue adaptar los materiales globales de Pizza Hut a las necesidades del mercado mexicano sin perder consistencia de marca. Esto implicaba trabajar con múltiples formatos, canales y requerimientos técnicos, asegurando que cada pieza mantuviera coherencia visual mientras se ajustaba a distintos contextos de uso, desde redes sociales hasta materiales físicos en tienda.",
            en: "The main challenge was adapting global Pizza Hut assets to the Mexican market while maintaining strict brand consistency. This required working across multiple formats, channels, and technical constraints, ensuring each piece remained visually cohesive while adapting to different contexts, from social media to in-store physical materials."
        },
        solution: {
            es: "Se desarrollaron y adaptaron master graphics alineados a los lineamientos globales de la marca, creando un sistema visual flexible capaz de escalar a distintos formatos y aplicaciones. Se produjeron piezas para campañas digitales, impresos, displays, kioscos y materiales en punto de venta, asegurando una experiencia de marca consistente en todos los puntos de contacto.",
            en: "Master graphics were developed and adapted in alignment with global brand guidelines, creating a flexible visual system that could scale across multiple formats and applications. Assets were produced for digital campaigns, print, displays, kiosks, and point-of-sale materials, ensuring a consistent brand experience across all touchpoints."
        },
        palette: ["#d42029", "#ed2024", "#e6e7e8", "#ffffff", "#8bd0c1"],
        processImages: ["/projects/pizzahut/PH_PROCESS.png"],
        finalMockups: [
            "/projects/pizzahut/PH_PRODUCT_01.jpg",
            "/projects/pizzahut/PH_PRODUCT_02.jpg",
            "/projects/pizzahut/PH_PRODUCT_03.jpg",
            "/projects/pizzahut/PH_PRODUCT_04.jpg",
            "/projects/pizzahut/PH_PRODUCT_05.png",
            "/projects/pizzahut/PH_PRODUCT_06.jpg",
            "/projects/pizzahut/PH_PRODUCT_07.jpg"
        ],
    },
    {
        id: 2,
        title: { es: "Re-Branding Tally", en: "Re-Branding Tally" },
        category: { es: "Branding e Identidad", en: "Branding & Identity" },
        year: 2025,
        client: { es: "Tally Legal", en: "Tally Legal" },
        coverImageUrl: "/projects/tally/TallyReBrandCover.png",
        description: {
            es: "Participé en el rebranding de Tally Legal, una compañía de servicios legales, con el objetivo de transformar su percepción de ser una marca fría y distante a una más cercana y humana. Mi rol se centró en la creación de las nuevas brand guidelines para 2025, incluyendo el rediseño de la paleta de colores, la estética visual y la comunicación en redes sociales, para conectar de forma más efectiva con su público objetivo.",
            en: "I help with the rebranding of Tally Legal, a legal services company, with the goal of transforming its perception from a cold and distant brand into a more approachable and human one. My role focused on creating the new brand guidelines for 2025, including redesigning the color palette, visual aesthetics, and social media communication, to connect more effectively with its target audience."
        },
        challenge: {
            es: "El principal desafío era cambiar la percepción de la marca Tally Legal. El público objetivo, compuesto por empresas y clientes que buscan establecerse en México, percibía a la marca como demasiado formal y lejana, con una identidad visual (basada en morado, negro y blanco, estilo galaxia) que no generaba confianza ni cercanía. El reto era humanizar la marca y hacerla sentir más accesible para sus clientes.",
            en: "The main challenge was to change the brand perception of Tally Legal. The target audience, composed of companies and individuals looking to establish themselves in Mexico, perceived the brand as overly formal and distant. Its existing visual identity (based on purple, black, and white, with a galaxy style) did not build trust or rapport. The challenge was to humanize the brand and make it feel more accessible to its clients."
        },
        solution: {
            es: "La solución fue un rebranding centrado en el usuario. A través de una nueva paleta de colores y un estilo visual renovado, transformamos la identidad de Tally Legal para que fuera más cálida y confiable. Participé activamente en cada etapa del proceso, desde el diseño de materiales internos y externos hasta la estrategia de social media y la presentación del producto. La culminación de este trabajo fue la creación de las Brand Guidelines 2025, que sirvieron como hoja de ruta para que toda la comunicación de la empresa reflejara esta nueva y más humana personalidad.",
            en: "The solution was a user-centric rebranding. Through a new color palette and a refreshed visual style, we transformed Tally Legal's identity to be warmer and more trustworthy. I actively participated in every stage of the process, from designing internal and external materials to developing the social media strategy and product presentation. The culmination of this work was the creation of the 2025 Brand Guidelines, which served as the roadmap for all the company's communication to reflect this new, more human personality."
        },
        palette: ["#8276DA", "#F9F4EC", "#3F3F3F", "#E77E58", "#24C687", "#6DCDEF"],
        processImages: ["/projects/tally/TallyProcess1.png", "/projects/tally/TallyProcess3.png", "/projects/tally/TallyProcess2.png",],
        finalMockups: ["/projects/tally/TallyMockUp1.png", "/projects/tally/TallyMockUp2.png", "/projects/tally/TallyMockUp3.jpg", "/projects/tally/TallyMockUp4.png"],
    },
    {
        id: 4,
        title: { es: "Salon de Fiestas-Casa Blanca", en: "Flow Fitness App" },
        category: { es: "Campaña Publicitaria", en: "UI/UX Design" },
        year: 2024,
        client: { es: "Casa Blanca", en: "Casa Blanca" },
        coverImageUrl: "/projects/casa-blanca/CasaBlancaCover.jpg",
        description: {
            es: "Formé parte de una campaña publicitaria integral para el Salón de Fiestas Casa Blanca, con el objetivo de aumentar su alcance en redes sociales. Mi rol se centró en la creación de los master graphics para la campaña, la ideación de insights clave y la participación en la guía general del proyecto para asegurar una comunicación visual coherente y efectiva.",
            en: "I was part of a comprehensive advertising campaign for the Casa Blanca Party Hall, with the goal of increasing its social media reach. My role focused on creating the master graphics for the campaign, ideating key insights, and participating in the overall project guidance to ensure a coherent and effective visual communication."
        },
        challenge: {
            es: "El desafío principal era posicionar al Salón de Fiestas Casa Blanca en un mercado competitivo, utilizando las redes sociales como herramienta principal para llegar a un público más amplio. La meta era desarrollar una estrategia visual y de contenido que destacara la identidad del salón y atrajera a nuevos clientes, superando la saturación de mensajes en plataformas como Facebook e Instagram.",
            en: "The main challenge was to position the Casa Blanca Party Hall in a competitive market, using social media as the primary tool to reach a wider audience. The goal was to develop a visual and content strategy that would highlight the hall's identity and attract new clients, overcoming the saturation of messages on platforms like Facebook and Instagram."
        },
        solution: {
            es: "Mi participación fue crucial en la ideación y conceptualización de la campaña. Al crear los master graphics, establecí una estética visual coherente y atractiva que sirvió como base para todas las publicaciones en redes sociales. Al alinear los gráficos con los insights del público objetivo, logramos captar la atención de manera efectiva, aumentando el alcance y la interacción, lo que se tradujo en un mayor interés y visibilidad para el negocio.",
            en: "My participation was crucial in the ideation and conceptualization of the campaign. By creating the master graphics, I established a coherent and attractive visual aesthetic that served as the foundation for all social media posts. By aligning the graphics with the insights of the target audience, we effectively captured their attention, increasing reach and engagement, which led to greater interest and visibility for the business."
        },
        palette: ["#541111", "#eed7c5", "#c9a3a0", "#f9fafb"],
        processImages: ["/projects/casa-blanca/CBProcess3.png", "/projects/casa-blanca/CBProcess1.jpg", "/projects/casa-blanca/CBProcess2.png",],
        finalMockups: ["/projects/casa-blanca/CBFinal1.jpg", "/projects/casa-blanca/CBFinal2.jpg", "/projects/casa-blanca/CBFinal3.jpg", "/projects/casa-blanca/CBFinal4.jpg", "/projects/casa-blanca/CBFinal5.jpg",],
    },
    {
        id: 5,
        title: { es: "RIEE NAILS", en: "RIEE NAILS" },
        category: { es: "Diseño de Marca", en: "Branding & Identity" },
        year: 2023,
        client: { es: "Aline - RIEE NAILS", en: "Aline - RIEE NAILS" },
        coverImageUrl: "/projects/riee/RieeCover.jpg",
        description: {
            es: "Desarrollé la identidad de marca completa para RIEE NAILS, un estudio de uñas. El objetivo principal fue crear una imagen elegante y distintiva que lo diferenciara de la competencia. El proyecto incluyó el diseño de un logotipo y un monograma, el desarrollo de una paleta de colores sofisticada (negro y dorado), y la creación de un manual de marca exhaustivo para guiar su uso en todas las aplicaciones.",
            en: "I designed the complete brand identity for RIEE NAILS, a nail studio. The main goal was to create an elegant and distinctive image to set it apart from the competition. The project included designing a logo and monogram, developing a sophisticated black and gold color palette, and creating a comprehensive brand manual to guide its use across all applications."
        },
        challenge: {
            es: "El principal desafío fue elevar la percepción de RIEE NAILS en un mercado saturado de estudios de uñas. El cliente quería evitar los clichés del sector y posicionar su negocio como una marca de lujo, exclusiva y con un servicio de alta calidad. El reto era traducir esta visión en una identidad visual que comunicara elegancia y profesionalismo desde el primer contacto.",
            en: "The main challenge was to elevate the perception of RIEE NAILS in a saturated market of nail studios. The client wanted to avoid industry clichés and position their business as a luxury, exclusive brand offering high-quality services. The challenge was to translate this vision into a visual identity that communicated elegance and professionalism from the very first impression."
        },
        solution: {
            es: "La solución fue un diseño minimalista pero impactante, centrado en la elegancia. Creamos un logotipo y un monograma que reflejaban sofisticación, utilizando una paleta de colores de negro y dorado para evocar lujo. La entrega del manual de marca fue clave, ya que proporcionó las directrices precisas para el uso del logotipo, la tipografía, los patrones y las aplicaciones en distintos medios (mockups, redes sociales, etc.). Esto aseguró que la marca mantuviera una coherencia visual impecable, estableciéndola como un referente de estilo y calidad en la industria.",
            en: "The solution was a minimalist yet impactful design focused on elegance. We created a logo and monogram that reflected sophistication, using a black and gold color palette to evoke luxury. Delivering the brand manual was crucial, as it provided precise guidelines for the use of the logo, typography, patterns, and applications across various media (mockups, social media, etc.). This ensured the brand would maintain impeccable visual consistency, establishing it as a benchmark for style and quality in the industry."
        },
        palette: ["#231f20", "#dc9426", "#ebcb8e", "#ffffff"],
        processImages: ["/projects/riee/RieeProcess1.jpg", "/projects/riee/RieeProcess2.jpg", "/projects/riee/RieeProcess3.jpg", "/projects/riee/RieeProcess4.jpg"],
        finalMockups: ["/projects/riee/RieeFinal1.jpg", "/projects/riee/RieeFinal2.jpg", "/projects/riee/RieeFinal3.jpg", "/projects/riee/RieeFinal4.jpg", "/projects/riee/RieeFinal5.jpg", "/projects/riee/RieeFinal6.jpg",],
    },
    {
        id: 6,
        title: { es: "MORS", en: "MORS" },
        category: { es: "Modelado y Animación 3D", en: "Model & Animation 3D" },
        year: 2024,
        client: { es: "DevUX Lopez", en: "DevUX Lopez" },
        coverImageUrl: "/projects/mors/MorsCover.jpg",
        description: {
            es: "Concebí, modelé y animé un personaje original en 3D: un pingüino con armadura espartana. Este proyecto personal me permitió dominar un flujo de trabajo completo, desde la conceptualización y el modelado en Blender 3D, hasta la animación, el renderizado final y la post-producción con software de edición profesional como Premiere y DaVinci Resolve.",
            en: "I conceptualized, modeled, and animated an original 3D character: a penguin in Spartan armor. This personal project allowed me to master a complete workflow, from conceptualization and modeling in Blender 3D to animation, final rendering, and post-production with professional editing software like Premiere and DaVinci Resolve."
        },
        challenge: {
            es: "El desafío principal de este proyecto fue llevar una idea creativa y conceptual a una realidad tangible en 3D. Esto implicó enfrentar las complejidades del modelado de personajes inorgánicos (la armadura) y orgánicos (el pingüino), así como el rigging y la animación para dotar al personaje de movimiento. El reto adicional era construir un entorno 3D que complementara la narrativa y el estilo del personaje, asegurando una coherencia visual y de iluminación para un resultado final de calidad cinematográfica.",
            en: "The main challenge of this project was to bring a creative and conceptual idea to a tangible reality in 3D. This involved tackling the complexities of modeling inorganic (the armor) and organic (the penguin) character elements, as well as rigging and animation to give the character movement. The additional challenge was to build a 3D environment that complemented the character's narrative and style, ensuring visual and lighting coherence for a final cinematic-quality result."
        },
        solution: {
            es: "La solución fue un enfoque de producción meticuloso, comenzando con el modelado del personaje y su armadura a partir de referencias detalladas. Una vez modelados, se texturizaron y se prepararon para la animación, donde se aplicaron principios de animación para dar vida al personaje en su escenario. Finalmente, el proceso de renderizado en Blender y la post-producción en Premiere y DaVinci Resolve se utilizaron para pulir los colores, la iluminación y los efectos, resultando en un cortometraje que demuestra un dominio profesional de las herramientas y un alto nivel de habilidad técnica y artística en la creación de personajes 3D.",
            en: "The solution was a meticulous production approach, starting with modeling the character and its armor based on detailed references. Once modeled, they were textured and prepared for animation, where animation principles were applied to bring the character to life in its setting. Finally, the rendering process in Blender and post-production in Premiere and DaVinci Resolve were used to polish the colors, lighting, and effects, resulting in a short film that demonstrates a professional command of the tools and a high level of technical and artistic skill in 3D character creation."
        },
        palette: ["#5e6c7c", " #bfcecf", "#f2e98f ", "#77533c"],
        processImages: ["/projects/mors/MorsProcess1.jpg", "/projects/mors/MorsProcess2.jpg", "/projects/mors/MorsProcess3.jpg",],
        finalMockups: ["/projects/mors/MorsFinal1.jpg", "/projects/mors/MorsFinal2.jpg", "/projects/mors/MorsFinal3.jpg", "/projects/mors/MorsFinal4.jpg"],
    },
    {
        id: 7,
        title: { es: "COPECLA", en: "COPECLA" },
        category: { es: "Diseño Web", en: "Web Design" },
        year: 2024,
        client: { es: "Claudia Zamudio", en: "Claudia Zamudio" },
        coverImageUrl: "/projects/copecla/CoCover.webp",
        description: {
            es: "Diseñé y programé una página web para el Consejo de Peritos en Clasificación Arancelaria. Trabajando mano a mano con un desarrollador, mi rol se enfocó en crear una experiencia de usuario optimizada, diseñando una interfaz coherente y funcional, además de contribuir a la programación para asegurar que el diseño viviera de manera fluida en la web. La función principal de la página era visualizar y comunicar de manera efectiva los servicios del consejo.",
            en: "I designed and programmed a website for the Council of Experts in Tariff Classification. Working closely with a developer, my role focused on creating an optimized user experience, designing a coherent and functional interface, and contributing to the coding to ensure the design translated smoothly to the web. The main function of the site was to effectively showcase and communicate the council's services."
        },
        challenge: {
            es: "El principal desafío fue traducir un servicio técnico y especializado, como el peritaje en clasificación arancelaria, en una plataforma digital accesible y fácil de usar. La página web debía transmitir profesionalismo y confianza, al tiempo que guiaba a los usuarios a través de los servicios disponibles de manera clara y sin abrumarlos con tecnicismos. El reto consistía en lograr una sinergia perfecta entre el diseño visual y el código para una experiencia de usuario fluida.",
            en: "The primary challenge was to translate a technical and specialized service, such as tariff classification expertise, into an accessible and user-friendly digital platform. The website needed to communicate professionalism and trust while guiding users through the available services without overwhelming them with technical jargon. The challenge was to achieve a perfect synergy between the visual design and the code for a seamless user experience."
        },
        solution: {
            es: "La solución fue un proceso de colaboración estrecha con el equipo de desarrollo. Diseñé una interfaz pensando en la web desde el inicio, enfocándome en una navegación intuitiva y un layout limpio que destacara los servicios clave. Mi participación no se limitó al diseño, sino que también contribuí a la programación, asegurando que las decisiones de diseño se implementaran con precisión. El resultado fue una web que no solo representa el expertise del consejo, sino que ofrece una experiencia de usuario superior, facilitando que los clientes potenciales entiendan y accedan a sus servicios de manera eficiente.",
            en: "The solution was a process of close collaboration with the development team. I designed an interface with the web in mind from the very beginning, focusing on intuitive navigation and a clean layout that highlighted the key services. My involvement was not limited to design; I also contributed to the programming, ensuring that design decisions were implemented with precision. The result was a website that not only represents the council's expertise but also provides a superior user experience, making it easy for potential clients to understand and access their services efficiently."
        },
        palette: ["#1b9dcc", " #908f93", "#22262b", "#020202"],
        processImages: ["/projects/copecla/CoProcess1.jpg", "/projects/copecla/CoProcess2.jpg",],
        finalMockups: ["/projects/copecla/CoFinal1.jpg", "/projects/copecla/CoFinal2.jpg", "/projects/copecla/CoFinal3.jpg"],
    }
];