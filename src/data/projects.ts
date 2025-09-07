import { Project } from '../types';

// --- DATOS DE PROYECTOS DE DISEÑO ---
// Array con los proyectos principales de diseño gráfico y UI/UX.
// Cada objeto representa un proyecto con todos sus detalles.
export const PROJECTS_DATA: Project[] = [
    {
        id: 1,
        title: { es: "Re-Branding Tally", en: "Re-Branding Tally" },
        category: { es: "Branding e Identidad", en: "Branding & Identity" },
        year: 2025,
        client: { es: "Tally Legal", en: "Tally Legal" },
        coverImageUrl: "/TallyReBrandCover.png",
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
        processImages: ["/TallyProcess1.png", "/TallyProcess3.png", "/TallyProcess2.png",],
        finalMockups: ["/TallyMockUp1.png", "/TallyMockUp2.png", "/TallyMockUp3.jpg", "/TallyMockUp4.png"],
    },
    {
        id: 2,
        title: { es: "Salsa Tabasco (https://www.youtube.com/watch?v=dzFdggEnSl4)", en: "Tabasco´s Sausage (https://www.youtube.com/watch?v=dzFdggEnSl4)" },
        category: { es: "Animación 3D", en: "Illustration" },
        year: 2025,
        client: { es: "Proyecto Personal", en: "Personal Project" },
        coverImageUrl: "/TabascoCover.png",
        description: {
            es: "Desarrollé una animación 3D de alta calidad de la salsa Tabasco utilizando Blender, con el objetivo de dominar técnicas avanzadas de animación. Este proyecto personal me permitió aplicar y perfeccionar habilidades profesionales en modelado, texturizado, animación de cámara, tracking e integración de elementos 3D para producir un cortometraje visualmente impactante.",
            en: "I developed a high-quality 3D animation of Tabasco sauce using Blender, with the goal of mastering advanced animation techniques. This personal project allowed me to apply and refine professional skills in modeling, texturing, camera animation, tracking, and 3D element integration to produce a visually striking short film."
        },
        challenge: {
            es: "El desafío principal de este proyecto personal era llevar mis habilidades de animación 3D a un nivel profesional. Esto implicaba dominar un flujo de trabajo complejo, desde la conceptualización hasta la post-producción, para crear una pieza que no solo fuera estéticamente atractiva, sino que también demostrara un entendimiento profundo de los principios de animación y renderizado foto-realista.",
            en: "The main challenge of this personal project was to elevate my 3D animation skills to a professional level. This involved mastering a complex workflow, from conceptualization to post-production, to create a piece that was not only aesthetically appealing but also demonstrated a deep understanding of animation principles and photorealistic rendering."
        },
        solution: {
            es: "A través de una meticulosa aplicación de técnicas avanzadas, logré crear una animación fluida y realista de la salsa Tabasco. Empleé texturizado PBR, iluminación global, animación de cámara cinematográfica y tracking preciso para integrar el producto en un entorno 3D completamente renderizado. Este proyecto sirvió como una master class auto-dirigida, permitiéndome demostrar mi capacidad para producir contenido visual de alta calidad, comparable a los estándares de la industria, y validar mi dominio de Blender 3D y los principios de animación profesional.",
            en: "Through the meticulous application of advanced techniques, I successfully created a fluid and realistic animation of Tabasco sauce. I utilized PBR texturing, global illumination, cinematic camera animation, and precise tracking to integrate the product into a fully rendered 3D environment. This project served as a self-directed masterclass, allowing me to showcase my ability to produce high-quality visual content comparable to industry standards, and validate my mastery of Blender 3D and professional animation principles."
        },
        palette: ["#95342f", "#042a02", "#9d541f", "#b9b5b4"],
        processImages: ["/TabascoProcess1.jpg", "/TabascoProcess2.jpg", "/TabascoProcess3.jpg", "/TabascoProcess4.jpg"],
        finalMockups: ["/TabascoFinal1.png", "/TabascoFinal2.png", "/TabascoFinal3.png", "/TabascoFinal4.png"],
    },
    {
        id: 3,
        title: { es: "Animación de Scocial Media", en: "Tabasco´s Sausage (https://www.youtube.com/watch?v=dzFdggEnSl4)" },
        category: { es: "Motion Graphics", en: "Motion Graphics" },
        year: 2025,
        client: { es: "Tally Legal", en: "Tally Legal" },
        coverImageUrl: "/MotionFinal.jpg",
        description: {
            es: "Diseñé y animé motion graphics para una parrilla de contenido en redes sociales, creando una variante animada de posts estáticos para noticias especiales. Mi rol incluyó la conceptualización y el diseño de la animación de datos con barras de progreso y elementos numéricos en After Effects. El proyecto se adaptó a múltiples formatos (posts e historias) para maximizar el alcance y la interacción.",
            en: "I designed and animated motion graphics for a social media content grid, creating an animated variant of static posts for special news. My role included conceptualizing and designing data-driven animation with progress bars and numerical elements in After Effects. The project was adapted for multiple formats (posts and stories) to maximize reach and engagement."
        },
        challenge: {
            es: "El desafío principal era crear una experiencia de usuario dinámica y atractiva en un formato estático. Los posts de noticias, que a menudo son densos en información, necesitaban un tratamiento visual que captara la atención de manera efectiva. El reto era transformar datos numéricos y noticias en una animación fluida y comprensible, asegurando que el contenido fuera igualmente legible y coherente en diferentes formatos de red social.",
            en: "The primary challenge was to create a dynamic and engaging user experience from a static format. News posts, which are often information-dense, required a visual treatment that could effectively grab attention. The goal was to transform numerical data and news into a fluid and understandable animation, ensuring the content was equally legible and coherent across different social media formats."
        },
        solution: {
            es: "La solución fue un flujo de trabajo integrado donde cada post estático de noticias fue diseñado con la animación en mente. Al conceptualizar las barras de progreso y los elementos numéricos, me aseguré de que su movimiento comunicara la información de manera clara y directa. La animación en After Effects permitió dar vida a estos gráficos de forma dinámica, manteniendo la identidad de la marca. Además, el diseño adaptativo garantizó que la animación se viera y funcionara perfectamente en formatos de historias y publicaciones, aumentando el engagement de la audiencia y mejorando la forma en que se consumían las noticias.",
            en: "The solution was an integrated workflow where each static news post was designed with the animation in mind. By conceptualizing the progress bars and numerical elements, I ensured their motion would communicate information clearly and directly. The animation in After Effects brought these graphics to life dynamically while maintaining brand identity. Furthermore, the adaptive design guaranteed that the animation looked and functioned perfectly in both stories and post formats, increasing audience engagement and improving how the news content was consumed."
        },
        palette: ["#8276d9", "#a8d3ef", "#FFFFFF",],
        processImages: ["/MotionProcess2.jpg", "/MotionProcess3.jpg", "/MotionProcess1.jpg",],
        finalMockups: ["/MotionFinal1.jpg", "/MotionFinal2.jpg", "/MotionFinal3.jpg", "/MotionFinal4.jpg",],
    },
    {
        id: 4,
        title: { es: "Salon de Fiestas-Casa Blanca", en: "Flow Fitness App" },
        category: { es: "Campaña Publicitaria", en: "UI/UX Design" },
        year: 2024,
        client: { es: "Casa Blanca", en: "Casa Blanca" },
        coverImageUrl: "/CasaBlancaCover.jpg",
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
        processImages: ["CBProcess3.png", "CBProcess1.jpg", "CBProcess2.png",],
        finalMockups: ["/CBFinal1.jpg", "/CBFinal2.jpg", "/CBFinal3.jpg", "/CBFinal4.jpg", "/CBFinal5.jpg",],
    },
    {
        id: 5,
        title: { es: "RIEE NAILS", en: "RIEE NAILS" },
        category: { es: "Diseño de Marca", en: "Branding & Identity" },
        year: 2023,
        client: { es: "Aline - RIEE NAILS", en: "Aline - RIEE NAILS" },
        coverImageUrl: "/RieeCover.jpg",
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
        processImages: ["RieeProcess1.jpg", "RieeProcess2.jpg", "RieeProcess3.jpg", "RieeProcess4.jpg"],
        finalMockups: ["RieeFinal1.jpg", "RieeFinal2.jpg", "RieeFinal3.jpg", "RieeFinal4.jpg", "RieeFinal5.jpg", "RieeFinal6.jpg",],
    },
    {
        id: 6,
        title: { es: "MORS", en: "MORS" },
        category: { es: "Modelado y Animación 3D", en: "Model & Animation 3D" },
        year: 2024,
        client: { es: "DevUX Lopez", en: "DevUX Lopez" },
        coverImageUrl: "/MorsCover.jpg",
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
        processImages: ["MorsProcess1.jpg", "MorsProcess2.jpg", "MorsProcess3.jpg",],
        finalMockups: ["MorsFinal1.jpg", "MorsFinal2.jpg", "MorsFinal3.jpg", "MorsFinal4.jpg"],
    },
    {
        id: 7,
        title: { es: "COPECLA", en: "COPECLA" },
        category: { es: "Diseño Web", en: "Web Design" },
        year: 2024,
        client: { es: "Claudia Zamudio", en: "Claudia Zamudio" },
        coverImageUrl: "/CoCover.webp",
        description: {
            es: "Diseñé y programé una página web para el Consejo de Peritos en Clasificación Arancelaria. Trabajando mano a mano con un desarrollador, mi rol se enfocó en crear una experiencia de usuario optimizada, diseñando una interfaz coherente y funcional, además de contribuir a la programación para asegurar que el diseño viviera de manera fluida en la web. La función principal de la página era visualizar y comunicar de manera efectiva los servicios del consejo.",
            en: "I designed and programmed a website for the Council of Experts in Tariff Classification. Working closely with a developer, my role focused on creating an optimized user experience, designing a coherent and functional interface, and contributing to the coding to ensure the design translated smoothly to the web. The main function of the site was to effectively showcase and communicate the council's services."
        },
        challenge: {
            es: "Diseñé y programé una página web para el Consejo de Peritos en Clasificación Arancelaria. Trabajando mano a mano con un desarrollador, mi rol se enfocó en crear una experiencia de usuario optimizada, diseñando una interfaz coherente y funcional, además de contribuir a la programación para asegurar que el diseño viviera de manera fluida en la web. La función principal de la página era visualizar y comunicar de manera efectiva los servicios del consejo.",
            en: "The primary challenge was to translate a technical and specialized service, such as tariff classification expertise, into an accessible and user-friendly digital platform. The website needed to communicate professionalism and trust while guiding users through the available services without overwhelming them with technical jargon. The challenge was to achieve a perfect synergy between the visual design and the code for a seamless user experience."
        },
        solution: {
            es: "Diseñé y programé una página web para el Consejo de Peritos en Clasificación Arancelaria. Trabajando mano a mano con un desarrollador, mi rol se enfocó en crear una experiencia de usuario optimizada, diseñando una interfaz coherente y funcional, además de contribuir a la programación para asegurar que el diseño viviera de manera fluida en la web. La función principal de la página era visualizar y comunicar de manera efectiva los servicios del consejo.",
            en: "The solution was a process of close collaboration with the development team. I designed an interface with the web in mind from the very beginning, focusing on intuitive navigation and a clean layout that highlighted the key services. My involvement was not limited to design; I also contributed to the programming, ensuring that design decisions were implemented with precision. The result was a website that not only represents the council's expertise but also provides a superior user experience, making it easy for potential clients to understand and access their services efficiently."
        },
        palette: ["#1b9dcc", " #908f93", "#22262b", "#020202"],
        processImages: ["CoProcess1.jpg", "CoProcess2.jpg",],
        finalMockups: ["CoFinal1.jpg", "CoFinal2.jpg", "CoFinal3.jpg"],
    }
];