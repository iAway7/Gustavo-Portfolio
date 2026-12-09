export type NavItem = {
  href: string;
  label: string;
};

export type HomeSection = {
  id: string;
  label: string;
};

export type ExperienceEntry = {
  tier: "now" | "before";
  period: string;
  duration?: string;
  company: string;
  role: string;
  summary: string;
  tags?: string[];
  logo?: string;
};

export type ApproachPrinciple = {
  title: string;
  summary: string;
  /** Renders the AI workflow tool stack under this principle. */
  aiTools?: boolean;
};

export type ContactChannel = {
  label: string;
  value: string;
  href: string;
};

export type Certification = {
  title: string;
  href: string;
};

export type TestimonialEntry = {
  name: string;
  role: string;
  company?: string;
  image?: string;
  quote: string;
};

export type ProjectVisual =
  | {
      type: "image";
      src: string;
      alt: string;
      tone?: "paper" | "sage" | "blush";
      imageClassName?: string;
    }
  | {
      type: "installpros";
      alt: string;
    }
  | {
      type: "system";
      alt: string;
    };

export type AnnotatedVisual = {
  caption: string;
  visual: ProjectVisual;
};

export type CaseStudyGlance = {
  challenge: string;
  role: string;
  outcome: string;
};

export type NamedConstraint = {
  label: string;
  body: string;
};

export type DecisionBlock = {
  question: string;
  decision: string;
  rationale: string;
  tradeoff: string;
  visual?: AnnotatedVisual;
};

export type CaseStudyOutcome = {
  results: string[];
  reflection: string;
};

export type HeroSlide = {
  src: string;
  alt: string;
  label: string;
};

type CaseStudyBase = {
  slug: string;
  title: string;
  clientOrBrand: string;
  role: string;
  period: string;
  scope: string;
  summary: string;
  tags: string[];
  featured: boolean;
  href: string;
  cardVisual: ProjectVisual;
  glance: CaseStudyGlance;
  heroSlides?: HeroSlide[];
  outcome: CaseStudyOutcome;
  nextSlug?: string;
  deckUrl?: string;
};

export type ProductCaseStudy = CaseStudyBase & {
  kind: "product";
  context: string[];
  usersLabel?: string;
  operatingConditions: string[];
  usersVisual?: AnnotatedVisual;
  constraints: NamedConstraint[];
  decisions: DecisionBlock[];
  system: {
    body: string[];
    visual?: AnnotatedVisual;
  };
};

export type ExperienceCaseStudy = CaseStudyBase & {
  kind: "experience";
  businessContext: string[];
  audience: string[];
  strategy: string[];
  architecture: {
    body: string[];
    visual?: AnnotatedVisual;
  };
  conversion: DecisionBlock[];
  visualDirection: string;
  finalExperience: AnnotatedVisual[];
};

export type ProjectCaseStudy = ProductCaseStudy | ExperienceCaseStudy;

export const navItems: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/experience", label: "Experience" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" }
];

export const homeSections: HomeSection[] = [
  { id: "home", label: "Home" },
  { id: "work-preview", label: "Work" },
  { id: "credibility", label: "Proof" },
  { id: "testimonials", label: "Testimonials" },
  { id: "experience-snapshot", label: "Experience" },
  { id: "contact-cta", label: "Contact" }
];

export const credibilityPoints = [
  {
    label: "Experience",
    value: "9+ years",
    detail: "Designing SaaS platforms, B2B2C products, web applications, and AI-assisted digital experiences."
  },
  {
    label: "Strength",
    value: "Design + technology",
    detail: "Comfortable at the intersection of product strategy, UI systems, technical constraints, and delivery."
  },
  {
    label: "Focus",
    value: "Products that ship",
    detail: "Work designed to support users, business goals, and technical realities at the same time."
  }
] as const;

export const credibilityPointsEs = [
  {
    label: "Experiencia",
    value: "Más de 9 años",
    detail: "Diseñando plataformas SaaS, productos B2B2C, aplicaciones web y experiencias digitales asistidas por IA."
  },
  {
    label: "Fortaleza",
    value: "Diseño + tecnología",
    detail: "Cómodo en la intersección entre estrategia de producto, sistemas de UI, restricciones técnicas y entrega."
  },
  {
    label: "Enfoque",
    value: "Productos que se lanzan",
    detail: "Trabajo pensado para sostener a la vez a los usuarios, los objetivos de negocio y la realidad técnica."
  }
] as const;

export const capabilityTags = [
  "Product Design",
  "UX/UI Design",
  "Conversion Optimization (CRO)",
  "AI-Assisted Workflows",
  "Information Architecture",
  "Usability Testing",
  "Data-Informed Design",
  "HTML/CSS",
  "SEO & Infrastructure"
] as const;

export const capabilityTagsEs = [
  "Diseño de Producto",
  "Diseño UX/UI",
  "Optimización de conversión (CRO)",
  "Flujos asistidos por IA",
  "Arquitectura de Información",
  "Tests de Usabilidad",
  "Diseño informado por datos",
  "HTML/CSS",
  "SEO e Infraestructura"
] as const;

export type FrameworkStep = { phase: string; goal: string; questions: string[] };

/** The question sequence applied to any product problem (shown on About). */
export const frameworkSteps: FrameworkStep[] = [
  {
    phase: "Why",
    goal: "Understand the goal.",
    questions: [
      "What problem are we trying to solve?",
      "How does this product benefit customers?",
      "What business opportunity does it create?"
    ]
  },
  {
    phase: "Who",
    goal: "Define the audience.",
    questions: [
      "Which groups have significantly different motivations for using this?",
      "What are their pain points and emotions?",
      "What is their high-level motivation for solving the problem?"
    ]
  },
  {
    phase: "When & Where",
    goal: "Map the context of use.",
    questions: [
      "Where does the product meet the user's day?",
      "What has to be true right before and right after each interaction?"
    ]
  },
  {
    phase: "What",
    goal: "List and prioritize ideas.",
    questions: [
      "What could we build to fulfill the customer's needs?",
      "What already exists, and why isn't it enough?",
      "Which idea has the best effort-to-impact ratio?"
    ]
  },
  {
    phase: "Solve",
    goal: "Make it concrete.",
    questions: [
      "What tasks must the customer complete to succeed?",
      "What do four fast sketches teach before high fidelity?"
    ]
  },
  {
    phase: "How",
    goal: "Measure success.",
    questions: [
      "How would we know the solution worked?",
      "Which metric would expose the riskiest assumption first?"
    ]
  }
];

export const frameworkStepsEs: FrameworkStep[] = [
  {
    phase: "Por qué",
    goal: "Entender el objetivo.",
    questions: [
      "¿Qué problema estamos intentando resolver?",
      "¿Cómo beneficia este producto a los clientes?",
      "¿Qué oportunidad de negocio crea?"
    ]
  },
  {
    phase: "Quién",
    goal: "Definir a la audiencia.",
    questions: [
      "¿Qué grupos tienen motivaciones muy distintas para usarlo?",
      "¿Cuáles son sus puntos de dolor y sus emociones?",
      "¿Cuál es su motivación de fondo para resolver el problema?"
    ]
  },
  {
    phase: "Cuándo y dónde",
    goal: "Mapear el contexto de uso.",
    questions: [
      "¿En qué momento del día del usuario aparece el producto?",
      "¿Qué tiene que ser cierto justo antes y justo después de cada interacción?"
    ]
  },
  {
    phase: "Qué",
    goal: "Listar y priorizar ideas.",
    questions: [
      "¿Qué podríamos construir para cubrir las necesidades del cliente?",
      "¿Qué existe ya y por qué no es suficiente?",
      "¿Qué idea tiene la mejor relación entre esfuerzo e impacto?"
    ]
  },
  {
    phase: "Resolver",
    goal: "Hacerlo concreto.",
    questions: [
      "¿Qué tareas debe completar el cliente para tener éxito?",
      "¿Qué enseñan cuatro bocetos rápidos antes de la alta fidelidad?"
    ]
  },
  {
    phase: "Cómo",
    goal: "Medir el éxito.",
    questions: [
      "¿Cómo sabríamos que la solución funcionó?",
      "¿Qué métrica expondría primero la suposición más arriesgada?"
    ]
  }
];

export const testimonials: TestimonialEntry[] = [
  {
    name: "Matt Gerchow",
    role: "Founder & CEO, AgencyHub",
    image: "/Matt.jpeg",
    quote:
      "Gus will be an asset to your team. He has a keen eye for design and will make you think about things in a way that you hadn't thought of before. Gus pulled me out of several jams that were monumental, and he pulled all-nighters to get us back online. This guy doesn't know the meaning of the word “quit”!!"
  },
  {
    name: "Luis Arguello Herrera",
    role: ".Net Full-Stack Developer, Project Lead",
    image: "/Luis.jpeg",
    quote:
      "Gus is a talented UI/UX designer who excels at creating user-friendly and visually stunning designs. His creativity and attention to detail make him a key asset to any project. He's highly responsible and always meets deadlines, making him a reliable and valuable team member!"
  },
  {
    name: "Nicolas Mastromarino",
    role: "SEO Analyst / Email Marketing / Automation",
    image: "/Nico.jpeg",
    quote:
      "I've really enjoyed working with Gus at InstallPros. He has a great way of turning ideas into clean, simple, and useful digital experiences, with UI that feels polished and easy to navigate. What I appreciate most is that he thinks beyond just how something looks. He cares about how people actually use it, how it fits into the business, and how it can make things easier for both customers and the team. He's creative, thoughtful, and easy to collaborate with, and he brings a strong mix of UX/UI thinking, fast prototyping, and practical problem-solving. I'd gladly recommend Gus to any team looking for someone who can design experiences that are both beautiful and genuinely useful."
  },
  {
    name: "Edwin Morales Madrigal",
    role: "Analista y Desarrollador de Sistemas",
    image: "/Edwin.jpeg",
    quote:
      "Gustavo is a highly talented and dedicated professional with a strong background in interface design and user experience. His set of technical skills, ability to collaborate, and focus on continuous improvement make him a valuable asset to any digital product development team. I have no doubt that Gustavo will continue to have a positive impact wherever he chooses to apply his skills and knowledge in the future."
  },
  {
    name: "Kelsey Rogers",
    role: "Operations Manager @ InstallPros",
    image: "/Kelsey.jpeg",
    quote:
      "I had the pleasure of working with Gustavo at InstallPros, where he served as our UX/UI Designer. What set Gustavo apart was his ability to take complex, multi-layered processes and distill them into intuitive, user-friendly experiences. He had a deep understanding of not just design, but the operational workflows behind it, which made him an incredibly effective collaborator across teams. He worked closely with developers and stakeholders alike, translating business needs and technical requirements into designs that were both functional and thoughtful. Gustavo approached every project with clarity and intention. He wasn't just focused on how something looked, but on how it worked and how it could work better. His contributions genuinely improved the way our teams operated and made systems easier for everyone to navigate. He is the kind of designer who makes the people around him better at their jobs. Any team would be lucky to have him."
  },
  {
    name: "Miriam Fisher",
    role: "Contract Writer and Editor",
    image: "/Miriam.jpeg",
    quote:
      "I've worked with Gustavo Polin since 2020. We worked together at AgencyHub, and though we were in different areas of the company, our jobs had frequent overlap and collaboration. Gustavo has always been able to move smoothly through the company, working on any need. One day he'd be working on UX/UI design or helping another team solve an issue, and other days he'd be doing overall troubleshooting, web design, HTML development, or customer support. He has always been easy to collaborate with, thorough in his explanations, and generous with his time and knowledge."
  },
  {
    name: "Ezequiel Cenicola",
    role: "Product Designer | Especialista en UX/UI | Innovador en Soluciones Digitales @ICBC",
    image: "/Eze.jpeg",
    quote:
      "En el tiempo que trabaje con Gustavo conocí a un profesional muy responsable, autodidacta y dedicado. Trata de explotar sus aptitudes al máximo y estar en constante capacitación, forjando así, un conocimiento más sólido. Me gustaría volver a trabajar con él en un futuro."
  },
  {
    name: "Jared White",
    role: "JBZ Beats Inc.",
    image: "/Jared.jpeg",
    quote:
      "It has been a privilege to work alongside Gustavo for over half a decade, both at SteadyContent and AgencyHub. In the realm of UI design, I have seldom come across a talent as profound and consistent as his. Over the years, I've been fortunate to witness the hundreds of websites he's meticulously crafted. Each one not only showcases his expertise but is a testament to his innate ability to align design with functionality, ensuring an intuitive and seamless user experience."
  },
  {
    name: "Katrina Robinson, LMSW",
    role: "Clinical Social Worker - Therapist - Professional Writer and Editor",
    image: "/Katrina.jpeg",
    quote:
      "Gustavo is not only knowledgeable in his field, he is a gem and pleasure to work with. He approaches his work with professionalism and much-appreciated kindness and humor. If I have the chance to work with Gus again, I will take it with enthusiasm!"
  },
  {
    name: "Yaseen Chaudhary",
    role: "The Data Guy!",
    image: "/Yaseen.jpeg",
    quote:
      "Gustavo is a determined individual who worked on one of our key projects for the launch of Apartments.com. His detailed and analytical work was highly credited for our launch. It was very impressive that he came on board later than his coworkers, but was synced up and ready to perform. I highly recommend him for any HTML development position and I wish him all the best for his future endeavors."
  }
] as const;

export const testimonialsEs: TestimonialEntry[] = [
  {
    name: "Matt Gerchow",
    role: "Fundador y CEO de AgencyHub",
    image: "/Matt.jpeg",
    quote:
      "Gus será un gran fichaje para tu equipo. Tiene un ojo excelente para el diseño y te hará ver las cosas de una forma en la que no habías pensado antes. Gus me sacó de varios apuros que eran monumentales y se pasó noches enteras en vela para volver a ponernos en marcha. ¡Este tío no conoce el significado de la palabra «rendirse»!"
  },
  {
    name: "Luis Arguello Herrera",
    role: "Desarrollador Full-Stack .NET, Líder de Proyecto",
    image: "/Luis.jpeg",
    quote:
      "Gus es un diseñador UI/UX con mucho talento que destaca creando diseños fáciles de usar y visualmente impactantes. Su creatividad y su atención al detalle lo convierten en una pieza clave de cualquier proyecto. Es muy responsable y siempre cumple los plazos, lo que lo hace un miembro del equipo fiable y valioso."
  },
  {
    name: "Nicolas Mastromarino",
    role: "Analista SEO / Email Marketing / Automatización",
    image: "/Nico.jpeg",
    quote:
      "He disfrutado mucho trabajando con Gus en InstallPros. Tiene una gran capacidad para convertir ideas en experiencias digitales limpias, simples y útiles, con una UI pulida y fácil de navegar. Lo que más valoro es que piensa más allá de cómo se ve algo: le importa cómo lo usa la gente de verdad, cómo encaja en el negocio y cómo puede facilitarle las cosas tanto a los clientes como al equipo. Es creativo, reflexivo y fácil de colaborar con él, y aporta una sólida combinación de pensamiento UX/UI, prototipado rápido y resolución práctica de problemas. Recomendaría a Gus sin dudarlo a cualquier equipo que busque a alguien capaz de diseñar experiencias bonitas y, a la vez, realmente útiles."
  },
  {
    name: "Edwin Morales Madrigal",
    role: "Analista y Desarrollador de Sistemas",
    image: "/Edwin.jpeg",
    quote:
      "Gustavo es un profesional con mucho talento y dedicación, con una sólida base en diseño de interfaces y experiencia de usuario. Su conjunto de habilidades técnicas, su capacidad de colaboración y su enfoque en la mejora continua lo convierten en un gran activo para cualquier equipo de desarrollo de productos digitales. No tengo duda de que Gustavo seguirá teniendo un impacto positivo allá donde decida aplicar sus habilidades y conocimientos en el futuro."
  },
  {
    name: "Kelsey Rogers",
    role: "Operations Manager @ InstallPros",
    image: "/Kelsey.jpeg",
    quote:
      "Tuve el placer de trabajar con Gustavo en InstallPros, donde fue nuestro diseñador UX/UI. Lo que lo distinguía era su capacidad de tomar procesos complejos y de múltiples capas y destilarlos en experiencias intuitivas y fáciles de usar. Tenía una comprensión profunda no solo del diseño, sino también de los flujos de trabajo operativos que hay detrás, lo que lo hacía un colaborador muy eficaz entre equipos. Trabajaba codo con codo tanto con desarrolladores como con stakeholders, traduciendo las necesidades del negocio y los requisitos técnicos en diseños funcionales y bien pensados. Gustavo abordaba cada proyecto con claridad e intención: no se centraba solo en cómo se veía algo, sino en cómo funcionaba y en cómo podía funcionar mejor. Sus aportaciones mejoraron de verdad la forma en que operaban nuestros equipos y facilitaron los sistemas para todos. Es el tipo de diseñador que hace mejores en su trabajo a quienes lo rodean. Cualquier equipo tendría suerte de contar con él."
  },
  {
    name: "Miriam Fisher",
    role: "Redactora y Editora Freelance",
    image: "/Miriam.jpeg",
    quote:
      "He trabajado con Gustavo Polin desde 2020. Coincidimos en AgencyHub y, aunque estábamos en áreas distintas de la empresa, nuestros trabajos se solapaban y colaborábamos a menudo. Gustavo siempre ha sido capaz de moverse con soltura por la empresa, asumiendo cualquier necesidad. Un día estaba con diseño UX/UI o ayudando a otro equipo a resolver un problema, y otros días hacía resolución de incidencias, diseño web, desarrollo HTML o atención al cliente. Siempre ha sido fácil colaborar con él, minucioso en sus explicaciones y generoso con su tiempo y su conocimiento."
  },
  {
    name: "Ezequiel Cenicola",
    role: "Product Designer | Especialista en UX/UI | Innovador en Soluciones Digitales @ICBC",
    image: "/Eze.jpeg",
    quote:
      "En el tiempo que trabaje con Gustavo conocí a un profesional muy responsable, autodidacta y dedicado. Trata de explotar sus aptitudes al máximo y estar en constante capacitación, forjando así, un conocimiento más sólido. Me gustaría volver a trabajar con él en un futuro."
  },
  {
    name: "Jared White",
    role: "JBZ Beats Inc.",
    image: "/Jared.jpeg",
    quote:
      "Ha sido un privilegio trabajar junto a Gustavo durante más de media década, tanto en SteadyContent como en AgencyHub. En el ámbito del diseño de UI, pocas veces me he encontrado con un talento tan profundo y constante como el suyo. A lo largo de los años he tenido la suerte de ver los cientos de sitios web que ha creado con esmero. Cada uno no solo demuestra su experiencia, sino que es una muestra de su capacidad innata para alinear el diseño con la funcionalidad, garantizando una experiencia de usuario intuitiva y fluida."
  },
  {
    name: "Katrina Robinson, LMSW",
    role: "Trabajadora Social Clínica · Terapeuta · Redactora y Editora Profesional",
    image: "/Katrina.jpeg",
    quote:
      "Gustavo no solo sabe mucho de lo suyo, sino que es una joya y un placer trabajar con él. Aborda su trabajo con profesionalidad y con una amabilidad y un humor muy de agradecer. Si tengo la oportunidad de volver a trabajar con Gus, la tomaré con entusiasmo."
  },
  {
    name: "Yaseen Chaudhary",
    role: "The Data Guy!",
    image: "/Yaseen.jpeg",
    quote:
      "Gustavo es una persona muy decidida que trabajó en uno de nuestros proyectos clave para el lanzamiento de Apartments.com. Su trabajo detallado y analítico fue muy valorado para nuestro lanzamiento. Resultó muy impresionante que se incorporara más tarde que sus compañeros y, aun así, se pusiera al día y estuviera listo para rendir. Lo recomiendo encarecidamente para cualquier puesto de desarrollo HTML y le deseo todo lo mejor en sus próximos proyectos."
  }
] as const;

export const experienceEntries: ExperienceEntry[] = [
  {
    tier: "now",
    period: "Feb 2024 - Present",
    duration: "2 yrs 8 mos",
    company: "Install Pros",
    role: "Product Designer",
    logo: "/logos/installpros.svg",
    summary:
      "Designing the web system for a Starlink installation network that has completed 9,163 installs and processed $7.1M+, plus an internal product concept for the technician app.",
    tags: ["Field Ops", "B2C"]
  },
  {
    tier: "now",
    period: "Jul 2023 - Present",
    duration: "3 yrs 3 mos",
    company: "Emmvi",
    role: "Co-Founder · Design & Strategy",
    logo: "/logos/emmvi.svg",
    summary:
      "Co-founded a digital marketing studio for service businesses. Accountable for offer, web system, and revenue, not just deliverables.",
    tags: ["Business growth", "Digital strategy"]
  },
  {
    tier: "before",
    period: "Aug 2020 - Feb 2024",
    duration: "3 yrs 7 mos",
    company: "AgencyHub",
    role: "UX/UI Designer",
    logo: "/logos/agencyhub.svg",
    summary:
      "Designed a two-sided B2B marketplace end to end and turned a fragmented platform into one product language.",
    tags: ["B2B SaaS", "Marketplace"]
  },
  {
    tier: "before",
    period: "Sep 2017 - Aug 2020",
    duration: "3 yrs",
    company: "AgencyHub",
    role: "Web Designer",
    logo: "/logos/agencyhub.svg",
    summary:
      "Built and launched 30+ websites with Elementor, while handling Cloudflare, DNS, migrations, hosting, email authentication, and SSL setup.",
    tags: ["Elementor", "Cloudflare", "DNS", "Migrations", "Email setup", "SSL"]
  },
  {
    tier: "before",
    period: "Jan 2015 - Feb 2016",
    duration: "1 yr 2 mos",
    company: "AccelOne",
    role: "Web Research & HTML Developer",
    logo: "/logos/accelone.png",
    summary: "HTML implementation and web research."
  }
];

export const experienceEntriesEs: ExperienceEntry[] = [
  {
    tier: "now",
    period: "feb 2024 - Actualidad",
    duration: "2 años 8 meses",
    company: "Install Pros",
    role: "Diseñador de Producto",
    logo: "/logos/installpros.svg",
    summary:
      "Diseño del sistema web de una red de instalaciones de Starlink que ha completado 9.163 instalaciones y procesado más de 7,1 M$, además de un concepto de producto interno para la app de técnicos.",
    tags: ["Operaciones de campo", "B2C"]
  },
  {
    tier: "now",
    period: "jul 2023 - Actualidad",
    duration: "3 años 3 meses",
    company: "Emmvi",
    role: "Cofundador · Diseño y Estrategia",
    logo: "/logos/emmvi.svg",
    summary:
      "Cofundé un estudio de marketing digital para empresas de servicios. Responsable de la oferta, el sistema web y los ingresos, no solo de los entregables.",
    tags: ["Crecimiento de negocio", "Estrategia digital"]
  },
  {
    tier: "before",
    period: "ago 2020 - feb 2024",
    duration: "3 años 7 meses",
    company: "AgencyHub",
    role: "Diseñador UX/UI",
    logo: "/logos/agencyhub.svg",
    summary:
      "Diseñé de principio a fin un marketplace B2B y convertí una plataforma fragmentada en un único lenguaje de producto.",
    tags: ["SaaS B2B", "Marketplace"]
  },
  {
    tier: "before",
    period: "sep 2017 - ago 2020",
    duration: "3 años",
    company: "AgencyHub",
    role: "Diseñador Web",
    logo: "/logos/agencyhub.svg",
    summary:
      "Construí y lancé más de 30 sitios web con Elementor, gestionando además Cloudflare, DNS, migraciones, hosting, autenticación de correo y configuración SSL.",
    tags: ["Elementor", "Cloudflare", "DNS", "Migraciones", "Configuración de correo", "SSL"]
  },
  {
    tier: "before",
    period: "ene 2015 - feb 2016",
    duration: "1 año 2 meses",
    company: "AccelOne",
    role: "Investigación web y Desarrollador HTML",
    logo: "/logos/accelone.png",
    summary: "Implementación HTML e investigación web."
  }
];

export const approachPrinciples: ApproachPrinciple[] = [
  {
    title: "Connect user needs, business goals, and technical constraints",
    summary:
      "Every project is framed around product clarity first, so the interface supports real business and delivery decisions."
  },
  {
    title: "Design systems that make products easier to scale",
    summary:
      "Reusable UI logic, shared patterns, and implementation-aware structure help teams move faster without losing coherence."
  },
  {
    title: "Use AI as a workflow advantage, not a shortcut",
    summary:
      "AI-assisted ideation and prototyping are used to accelerate thinking, explore options, and sharpen delivery.",
    aiTools: true
  },
  {
    title: "Stay close to execution",
    summary:
      "Technical context matters. I work comfortably with developers, stakeholders, and operational constraints to keep ideas buildable."
  }
];

export const approachPrinciplesEs: ApproachPrinciple[] = [
  {
    title: "Conectar las necesidades del usuario, los objetivos de negocio y las restricciones técnicas",
    summary:
      "Cada proyecto parte primero de la claridad de producto, de modo que la interfaz apoye decisiones reales de negocio y de entrega."
  },
  {
    title: "Diseñar sistemas que hacen que los productos escalen mejor",
    summary:
      "La lógica de UI reutilizable, los patrones compartidos y una estructura pensada para la implementación ayudan a los equipos a avanzar más rápido sin perder coherencia."
  },
  {
    title: "Usar la IA como ventaja en el flujo de trabajo, no como atajo",
    summary:
      "La ideación y el prototipado asistidos por IA sirven para acelerar el pensamiento, explorar opciones y afinar la entrega.",
    aiTools: true
  },
  {
    title: "Mantenerse cerca de la ejecución",
    summary:
      "El contexto técnico importa. Trabajo con soltura junto a desarrolladores, stakeholders y restricciones operativas para que las ideas sigan siendo construibles."
  }
];

export const contactChannels: ContactChannel[] = [
  {
    label: "LinkedIn",
    value: "linkedin.com/in/gustavo-polin",
    href: "https://www.linkedin.com/in/gustavo-polin/"
  },
  {
    label: "Behance",
    value: "behance.net/gustavopolin",
    href: "https://www.behance.net/gustavopolin"
  },
  {
    label: "Resume",
    value: "Download PDF",
    // English CV is the default download. Spanish version
    // (gustavo-polin-product-designer-es.pdf) is ready for a future ES toggle.
    href: "/docs/gustavo-polin-product-designer-en.pdf"
  }
];

export const certifications: Certification[] = [
  {
    title: "Foundations of User Experience (UX) Design · Google",
    href: "https://www.coursera.org/account/accomplishments/verify/EUFLA582TXCK"
  },
  {
    title: "UX/UI Designer",
    href: "https://platzi.com/p/gusaway/learning-path/7768-uxui/diploma/detalle/"
  },
  {
    title: "Foundations of UX/UI Interface Design",
    href: "https://platzi.com/p/gusaway/curso/5184-course/diploma/detalle/"
  },
  {
    title: "Dark Patterns",
    href: "https://platzi.com/p/gusaway/curso/2603-darkpatterns-ux/diploma/detalle/"
  },
  {
    title: "Usability",
    href: "https://platzi.com/p/gusaway/curso/1528-course/diploma/detalle/"
  },
  {
    title: "Accessibility",
    href: "https://platzi.com/p/gusaway/curso/1802-course/diploma/detalle/"
  },
  {
    title: "UX Writing",
    href: "https://platzi.com/p/gusaway/curso/1879-ux-writing/diploma/detalle/"
  },
  {
    title: "Advanced UX Writing",
    href: "https://platzi.com/p/gusaway/curso/2171-ux-writing-avanzado/diploma/detalle/"
  },
  {
    title: "Design Thinking",
    href: "https://platzi.com/p/gusaway/curso/1210-course/diploma/detalle/"
  },
  {
    title: "Design Sprint",
    href: "https://platzi.com/p/gusaway/curso/1702-design-sprint/diploma/detalle/"
  },
  {
    title: "Lean UX",
    href: "https://platzi.com/p/gusaway/curso/1429-lean-ux/diploma/detalle/"
  },
  {
    title: "User-Centered Design",
    href: "https://platzi.com/p/gusaway/curso/1562-course/diploma/detalle/"
  },
  {
    title: "Information Architecture",
    href: "https://platzi.com/p/gusaway/curso/1354-arquitectura-informacion/diploma/detalle/"
  },
  {
    title: "Idea Validation: Prototypes",
    href: "https://platzi.com/p/gusaway/curso/1970-prototipos-testing/diploma/detalle/"
  },
  {
    title: "User Research",
    href: "https://platzi.com/p/gusaway/curso/1742-user-research/diploma/detalle/"
  },
  {
    title: "CX Research and UX Testing",
    href: "https://platzi.com/p/gusaway/curso/1659-ux-testing/diploma/detalle/"
  },
  {
    title: "Fundamentals of UI and UX Interface Design",
    href: "https://platzi.com/p/gusaway/curso/1754-diseno-interfaces-ux/diploma/detalle/"
  },
  {
    title: "EF SET English Certificate 65/100 (C1 Advanced)",
    href: "https://cert.efset.org/es/x6m3aK"
  }
] as const;

export const projectCaseStudies: ProjectCaseStudy[] = [
  {
    kind: "product",
    slug: "installpros-technician-app",
    title: "Field Operations Platform",
    clientOrBrand: "Install Pros",
    role: "Product Designer",
    period: "2024",
    scope: "Internal product concept · Technician mobile app: jobs, installs, payments",
    summary:
      "An internal product concept, commissioned by Install Pros, for the technician side of a Starlink installation network: accepting jobs, documenting work on site, and getting paid.",
    tags: ["Field Operations", "Mobile Platform"],
    featured: false,
    href: "/work/installpros-technician-app",
    cardVisual: {
      type: "image",
      src: "/projects/installpros-app/field-operations-cover.png",
      alt: "Field Operations Platform cover showing the technician mobile product",
      tone: "paper",
      imageClassName: "scale-[1.14] object-center"
    },
    glance: {
      challenge:
        "Technicians run installs from memory, paper, and phone calls. Every gap in guidance turns into a longer visit, a callback, or a failed install.",
      role:
        "Product design end to end, from an internal brief: field workflows, mobile UI, and a pattern system built to hand to engineering.",
      outcome:
        "The technician journey designed end to end: one legible next action in every job state, workflows that assume dead zones, and a pattern set a small team could build from. A concept, not a shipped product."
    },
    heroSlides: [
      { src: "/projects/installpros-app/boards/01-overview.webp", alt: "Project overview with role, scope, and key app screens", label: "Overview" },
      { src: "/projects/installpros-app/boards/02-problem-statement.webp", alt: "The problem: job details scattered across emails and chat, with no consistent documentation", label: "Problem Statement" },
      { src: "/projects/installpros-app/boards/03-user-personas.webp", alt: "Technician personas across the digital fluency range", label: "User Personas" },
      { src: "/projects/installpros-app/boards/04-access-security.webp", alt: "Access and security screens for the technician network", label: "Access & Security" },
      { src: "/projects/installpros-app/boards/05-identity-verification.webp", alt: "Identity verification flow for technicians", label: "Identity Verification" },
      { src: "/projects/installpros-app/boards/06-onboarding-personalization.webp", alt: "Onboarding and personalization screens", label: "Onboarding & Personalization" },
      { src: "/projects/installpros-app/boards/07-job-management.webp", alt: "Job management: schedule, job details, and acceptance", label: "Job Management" },
      { src: "/projects/installpros-app/boards/08-decision-address.webp", alt: "Decision: the exact address appears only after the technician accepts the job", label: "Decision: Address" },
      { src: "/projects/installpros-app/boards/09-installation-workflow.webp", alt: "Guided installation workflow with step states", label: "Installation Workflow" },
      { src: "/projects/installpros-app/boards/10-decision-dead-zone.webp", alt: "Decision: every step of the installation works offline first", label: "Decision: Dead Zone" },
      { src: "/projects/installpros-app/boards/11-edge-cases.webp", alt: "Edge cases: no connection, nothing scheduled, and a document the system cannot read", label: "Edge Cases" },
      { src: "/projects/installpros-app/boards/12-payment-flow.webp", alt: "Payment flow: earnings, payout status, Stripe and PayPal", label: "Payment Flow" },
      { src: "/projects/installpros-app/boards/13-decision-on-site-cost.webp", alt: "Decision: the technician can add costs mid-job, inside the workflow", label: "Decision: On-Site Cost" },
      { src: "/projects/installpros-app/boards/14-completion-feedback.webp", alt: "Job completion with photo evidence and customer feedback", label: "Completion & Feedback" },
      { src: "/projects/installpros-app/boards/15-decision-photo-proof.webp", alt: "Decision: a job is not complete until the work is photographed, item by item", label: "Decision: Photo Proof" },
      { src: "/projects/installpros-app/boards/16-operational-context.webp", alt: "Operational context: 9,163 installations and over 7 million dollars processed across the network", label: "Operational Context" },
      { src: "/projects/installpros-app/boards/17-final-reflection.webp", alt: "Final reflection on balancing operational complexity with simplicity and trust", label: "Final Reflection" }
    ],
    context: [
      "Install Pros runs Starlink internet installations across residential, commercial, and mobile sectors. The unit economics are unforgiving: a truck roll costs the same whether the install succeeds or fails, and every clarification call routes through a small dispatch team.",
      "The business needed technicians to complete more installs per day with fewer escalations. Not a portal, but an operating tool that holds the job's state so the technician doesn't have to."
    ],
    operatingConditions: [
      "The interface is used standing, outdoors, often one-handed, in direct sunlight, between a ladder and a customer conversation. Sessions last seconds, not minutes: a technician checks the next action, then puts the phone away.",
      "Connectivity is unreliable by definition: the customer is buying satellite internet because coverage there is poor. The product has to assume a dead zone at the exact moment of work."
    ],
    constraints: [
      {
        label: "Connectivity",
        body: "Workflows had to survive offline moments without losing state or trust. A spinner in a dead zone reads as a broken product."
      },
      {
        label: "Attention",
        body: "Field attention is the scarcest resource in the system. Anything that requires reading a paragraph on-site is a design failure."
      },
      {
        label: "Delivery",
        body: "To be worth proposing, the concept had to be buildable by a small engineering team. Bespoke screens are a budget this business doesn't have, so every pattern had to be reusable."
      }
    ],
    decisions: [
      {
        question: "What does the home screen owe a technician?",
        decision: "One next action, not a dashboard.",
        rationale:
          "Early layouts surfaced everything: schedule, job list, statuses, messages. Walking the flows against real install scenarios showed none of it mattered at the moment of use; the only question in the field is \"what now?\". The home surface was rebuilt around the current job and its single next step, with everything else one level down.",
        tradeoff:
          "Managers wanted richer overview data on the first screen. That visibility moved into the job list, accepting an extra tap for the office in exchange for zero ambiguity in the field.",
        visual: {
          caption:
            "The home surface answers one question. Status, schedule, and history exist, but nothing competes with the current job's next action.",
          visual: {
            type: "image",
            src: "/projects/installpros-app/overview.png",
            alt: "Field Operations Platform home and overview screens"
          }
        }
      },
      {
        question: "How should an installation flow handle reality going off-script?",
        decision: "A step sequence with explicit, recoverable states.",
        rationale:
          "Installs rarely fail at step one; they fail in the middle: a blocked roof, a missing part, no signal. The workflow models progress as discrete states a technician can pause, annotate, and resume, so a deviation becomes structured data instead of a phone call to dispatch.",
        tradeoff:
          "Modeled states cost more design and engineering than a free-form checklist, and they constrain edge cases the team hasn't mapped yet. We accepted that rigidity because recoverability was worth more than flexibility.",
        visual: {
          caption:
            "Installation as a state machine: each step can be completed, paused, or flagged, and the flow knows how to resume from any of them.",
          visual: {
            type: "image",
            src: "/projects/installpros-app/installation-workflow.png",
            alt: "Installation workflow screens showing step states"
          }
        }
      },
      {
        question: "How much job management belongs in a technician's pocket?",
        decision: "Status, schedule, and proof of work. Nothing that belongs to dispatch.",
        rationale:
          "Job views were stripped to what a technician acts on: today's sequence, each job's state, and completion evidence. Assignment logic and exception handling stayed with dispatch, which kept the mobile scope shippable by a small team.",
        tradeoff:
          "Some technician autonomy, like reordering jobs and self-assignment, was deliberately scoped out to protect operational consistency.",
        visual: {
          caption:
            "Job management reduced to action: today's sequence and each job's state, scannable between tasks without re-reading.",
          visual: {
            type: "image",
            src: "/projects/installpros-app/job-management.png",
            alt: "Job management screens with status hierarchy"
          }
        }
      }
    ],
    system: {
      body: [
        "Screen patterns like status chips, action rows, and step headers were defined once and reused across scheduling, installation, and job views. The intent was economic: engineering would build from rules rather than mockups, and a technician never has to relearn what a color or a position means.",
        "Designing with implementation in mind is what makes the concept buildable rather than aspirational: new surfaces assemble from the existing pattern set instead of getting designed from scratch."
      ]
    },
    outcome: {
      results: [
        "Every job state resolves to one legible next action, moving the scanning effort out of the technician's head and into the product.",
        "Off-script situations are modeled as structured, recoverable states instead of dispatch calls, which is the difference between a tool and a phone tree.",
        "The pattern set is as much the deliverable as the screens: a small team could add surfaces without a design cycle for each one."
      ],
      reflection:
        "No results yet, which is the honest place to end. I'd instrument three things: job completion time, callback rate, and time to first payout. Callback rate matters most. It tests whether guided workflows prevent failures or only speed them up."
    },
    nextSlug: "agencyhub-platform",
    deckUrl: "/docs/installpros-technician-app-case-study.pdf"
  },
  {
    kind: "product",
    slug: "agencyhub-platform",
    title: "AgencyHub",
    clientOrBrand: "AgencyHub",
    role: "UX/UI Designer",
    period: "2020 - 2024",
    scope: "Marketplace, checkout, orders, provider tools",
    summary:
      "A two-sided marketplace where digital agencies buy white-label services from vetted providers and resell them to their own clients.",
    tags: ["B2B SaaS", "Marketplace"],
    featured: true,
    href: "/work/agencyhub-platform",
    cardVisual: {
      type: "image",
      src: "/projects/agencyhub/Cover - Agencyhub Website.png",
      alt: "AgencyHub marketplace cover",
      tone: "paper",
      imageClassName: "scale-[1.12] object-center"
    },
    glance: {
      challenge:
        "Agencies wanted to offer more services without hiring. But finding reliable vendors was slow, and a bad vendor costs an agency its client.",
      role:
        "Product design end to end: research, flows, information architecture, UI, and the component system, for both sides of the marketplace.",
      outcome:
        "A marketplace where an agency can find a vetted provider, buy a service, charge its own client, and manage delivery, all in one system."
    },
    heroSlides: [
      { src: "/projects/agencyhub/cs/boards/01-overview.webp", alt: "Project overview board with the marketplace summary, role, and duration", label: "Overview" },
      { src: "/projects/agencyhub/cs/boards/02-problem-statement.webp", alt: "Problem statement and solution board", label: "Problem Statement" },
      { src: "/projects/agencyhub/cs/boards/03-how-might-we.webp", alt: "How Might We questions and their categorization", label: "How Might We" },
      { src: "/projects/agencyhub/cs/boards/04-design-process.png", alt: "Design Sprint process board mapping the five phases", label: "Design Process" },
      { src: "/projects/agencyhub/cs/boards/05-user-personas.webp", alt: "User personas for the agency owner and the service provider", label: "User Personas" },
      { src: "/projects/agencyhub/cs/boards/06-user-flow.webp", alt: "Provider and agency user flows, including approval and payment link paths", label: "User Flow" },
      { src: "/projects/agencyhub/cs/boards/07-lightning-demos.webp", alt: "Lightning demos board with marketplace references", label: "Lightning Demos" },
      { src: "/projects/agencyhub/cs/boards/08-paper-sketches.webp", alt: "Paper sketches of marketplace, cart, and checkout concepts", label: "Paper Sketches" },
      { src: "/projects/agencyhub/cs/boards/09-high-fidelity-wireframes.webp", alt: "High-fidelity wireframes of marketplace, cart, and checkout", label: "High-Fidelity Wireframes" },
      { src: "/projects/agencyhub/cs/boards/10-typography.webp", alt: "Typography board showing the Inter type system", label: "Typography" },
      { src: "/projects/agencyhub/cs/boards/11-components.webp", alt: "Component states board for inputs and controls", label: "Components" },
      { src: "/projects/agencyhub/cs/boards/12-ui-colors.webp", alt: "UI color system board with accessibility ratings", label: "UI Colors" },
      { src: "/projects/agencyhub/cs/boards/13-ui-showcase.webp", alt: "Final UI showcase across marketplace, cart, and checkout", label: "UI Showcase" },
      { src: "/projects/agencyhub/cs/boards/14-key-takeaway.webp", alt: "Key takeaway board: good marketplace experiences are built on trust", label: "Key Takeaway" }
    ],
    context: [
      "Digital agencies grow by saying yes. When a client asks for SEO and the agency only does ads, the agency either hires, refuses, or finds a white-label partner. Most choose partners, and most find them by trial and error. Every failed partnership costs money twice: the wasted spend, and the client who leaves.",
      "AgencyHub's bet was that vetting could be a platform feature instead of a private struggle. For that to work, the product had to serve two sides with opposite needs: providers want to list fast, agencies want to trust what they find."
    ],
    usersLabel: "Two sides, three parties",
    operatingConditions: [
      "On paper this is a standard two-sided marketplace: providers list and fulfill services, agencies browse and buy. The flows looked normal until one detail changed everything: the agency is not the end customer. It buys a service, marks it up, and delivers it to its own client.",
      "That third party never logs in. But they pay, they provide requirements, and they judge the result. Most of the hardest design decisions came from this triangle, not from the marketplace itself."
    ],
    usersVisual: {
      caption:
        "The two-sided system map: a provider path that ends in an approval gate, and an agency path where checkout can detour through the client before fulfillment begins.",
      visual: {
        type: "image",
        src: "/projects/agencyhub/cs/user-flow.webp",
        alt: "AgencyHub provider and agency user flows"
      }
    },
    constraints: [
      {
        label: "Trust is the product",
        body: "The entire value proposition is that agencies stop vetting vendors themselves. Every catalog and listing decision had to defend that promise, even at the cost of growth."
      },
      {
        label: "Three parties, one transaction",
        body: "Payment can come from someone who isn't the buyer and never logs in. Orders, notifications, and checkout all inherit that complexity."
      },
      {
        label: "One designer, four surfaces",
        body: "Marketplace, cart, orders, and provider tools had to ship together, which made a shared component system a necessity, not a preference."
      }
    ],
    decisions: [
      {
        question: "Who pays at checkout?",
        decision: "Checkout can end with a payment link instead of a payment.",
        rationale:
          "A normal checkout assumes the buyer pays. Here, the agency often needs its client to pay first. So checkout offers two endings: pay now, or create a payment link and send it to the client. The order starts when the client pays, and the agency never fronts money for work it has already sold.",
        tradeoff:
          "An order can now exist in a \"waiting for client\" state. That made status logic more complex for every other part of the system: orders, notifications, and fulfillment all had to understand a purchase that isn't paid yet.",
        visual: {
          caption:
            "The decision in one screen: card, balance, or a payment link sent to the client. Selecting Payment Link turns the primary action into \"Create A Payment Link\".",
          visual: {
            type: "image",
            src: "/projects/agencyhub/shots/checkout.webp",
            alt: "AgencyHub checkout with card, payment link, and account balance options"
          }
        }
      },
      {
        question: "How does trust get into the catalog?",
        decision: "No service goes live without approval.",
        rationale:
          "Providers can create a listing in minutes, but publishing requires review. This is slower for providers and adds operational work for the platform. We accepted both costs, because a marketplace that lists everyone is just another search problem, and the one thing agencies were promised is that what they find is already vetted.",
        tradeoff:
          "Slower catalog growth, accepted in exchange for the one claim competitors couldn't make.",
        visual: {
          caption:
            "What an agency browses is already approved: curated categories with scope and starting prices up front, because the vetting happened before the listing went live.",
          visual: {
            type: "image",
            src: "/projects/agencyhub/shots/marketplace.webp",
            alt: "AgencyHub marketplace with curated service listings"
          }
        }
      },
      {
        question: "Where does the client fit in delivery?",
        decision: "Communication lives inside the order, with room for three parties.",
        rationale:
          "Requirements, revisions, and updates flow through a shared space attached to the order, shared by agency, provider, and the client when needed, instead of email threads the platform can't see. The platform can only resolve disputes about work it can observe, and the order is the only object all three parties share.",
        tradeoff:
          "Building communication into the product is expensive, and asking users to leave email is a real adoption risk. The bet was that order-anchored context is worth the switching cost.",
        visual: {
          caption:
            "The order as the shared object: plan, setup fee, quantity, and totals carried from cart through fulfillment, so every conversation has the same source of truth.",
          visual: {
            type: "image",
            src: "/projects/agencyhub/shots/cart.webp",
            alt: "AgencyHub cart with order details and totals"
          }
        }
      }
    ],
    system: {
      body: [
        "Marketplace, cart, orders, and the provider's store were built from one set of components and layout rules. For a solo designer this wasn't aesthetic discipline; it was the only way to ship four coherent surfaces at once.",
        "The same system absorbed the project's odd states, like orders waiting on a client and listings waiting on approval, without inventing new patterns for each."
      ]
    },
    outcome: {
      results: [
        "The design made a new behavior possible: an agency can sell a service it doesn't deliver, with payment, requirements, and fulfillment handled by the platform instead of spreadsheets and email.",
        "Vetting moved from a private, per-agency struggle to a platform feature. The approval gate is the product's trust claim, enforced by design.",
        "Four surfaces shipped from one component system, by one designer."
      ],
      reflection:
        "If I continued this work, I would instrument the two riskiest decisions: how many checkouts end in a payment link, which shows whether the third-party flow is real demand, and how long provider approval takes, because trust is only a feature if it doesn't strangle supply."
    },
    nextSlug: "installpros-website",
    deckUrl: "/docs/agencyhub-case-study.pdf"
  },
  {
    kind: "experience",
    slug: "installpros-website",
    title: "InstallPros · U.S.",
    clientOrBrand: "Install Pros",
    role: "UX/UI Designer",
    period: "2024 - Present",
    scope: "Web system: homepage, service pages, campaign landings",
    summary:
      "A conversion-led redesign of Install Pros' web presence, turning a list of services into a credible system that moves visitors from search to booked install.",
    tags: ["Service Business", "Conversion"],
    featured: false,
    href: "/work/installpros-website",
    cardVisual: {
      type: "image",
      src: "/projects/installpros-website/cover-website-01.webp",
      alt: "InstallPros website cover",
      tone: "paper"
    },
    glance: {
      challenge:
        "Install Pros sells trust: a stranger entering your home. The old site listed services but didn't carry credibility or direct intent; visitors arrived from search and stalled.",
      role:
        "Strategy through execution: positioning, information architecture, conversion design, UI, and SEO-aware implementation.",
      outcome:
        "A scalable web system of homepage, service pages, and campaign landings, built around intent paths and proof, extensible to new offers like Amazon LEO without redesign."
    },
    businessContext: [
      "Install Pros competes in local-service search, where the buying decision is fast and trust-driven: customers compare a handful of providers and choose the one that looks most credibly professional. The website isn't a brochure; it's the storefront where that comparison happens.",
      "The service mix was also widening, with Starlink, home automation, and the upcoming Amazon LEO offer, which the old structure could not present without burying each offer."
    ],
    audience: [
      "Two intent states drive nearly all traffic. The urgent buyer (\"I need Starlink installed this week\") needs the fastest path to coverage confirmation and contact. The comparison shopper needs proof: who you are, what you've installed, why you're the safe choice.",
      "Designing for both means one structure with two speeds, immediate action paths layered over deeper credibility content, instead of one homepage trying to do both jobs in a single scroll."
    ],
    strategy: [
      "Message hierarchy was settled before layout: lead with what the company does and where (service plus coverage), prove it (installs, reviews, certifications), then ask (booking). Each page makes one claim and supports it, rather than every page repeating the whole pitch.",
      "Positioning leaned into specialization, the installation professionals rather than generic handyman breadth, because in trust businesses the specialist premium is the conversion strategy."
    ],
    architecture: {
      body: [
        "The site was restructured from one stretched homepage into a system of page roles: the homepage routes intent, service pages own their offer and its search terms, and campaign landings run product-specific stories without disturbing the core structure. Grouping follows how customers name the need: by service, not by internal business unit. This is also where SEO stops being a separate project: page roles and search intent are the same map."
      ],
      visual: {
        caption:
          "A service page owning its offer end to end: one claim, its proof, and its conversion path, mapped to the search intent that lands there.",
        visual: {
          type: "image",
          src: "/projects/installpros-website/starlink-installs.png",
          alt: "Starlink installation service page"
        }
      }
    },
    conversion: [
      {
        question: "Where does the primary CTA earn its place?",
        decision: "After proof, then repeated at decision points, not stacked at every scroll stop.",
        rationale:
          "In a trust purchase, a contact form ahead of credibility converts nobody and signals pushiness. Calls to action follow trust moments: after coverage confirmation, after proof sections, and on exit paths.",
        tradeoff:
          "Fewer CTA instances means some impatient visitors scroll past a conversion moment. The bet is that qualified leads outweigh raw clicks.",
        visual: {
          caption:
            "The homepage sequence: claim, coverage, proof, ask. Conversion moments arrive after credibility is established, not before.",
          visual: {
            type: "image",
            src: "/projects/installpros-website/homepage-new.png",
            alt: "Install Pros homepage redesign"
          }
        }
      },
      {
        question: "How does a new offer launch without rebuilding the site?",
        decision: "A campaign-landing pattern with its own narrative arc inside the shared system.",
        rationale:
          "Amazon LEO needed a product-specific story for a product nobody knows yet: education before conversion. The landing pattern allows a tailored message hierarchy while reusing the system's components, so new offers launch without new design cycles.",
        tradeoff:
          "A constrained landing pattern limits how exotic a campaign can look. We traded maximal campaign creativity for launch speed and coherence.",
        visual: {
          caption:
            "The Amazon LEO landing: an education-first narrative for an unknown product, built entirely from the shared system.",
          visual: {
            type: "image",
            src: "/projects/installpros-website/amazon-leo.png",
            alt: "Amazon LEO campaign landing page"
          }
        }
      }
    ],
    visualDirection:
      "The visual language borrows from product companies rather than local-service sites: restrained palette, structured layout, real work over stock metaphors. Looking like a serious operation is the trust signal. One rule governed every screen: nothing decorative that doesn't support credibility.",
    finalExperience: [
      {
        caption:
          "Contact keeps lead capture short: the form asks only what dispatch needs to qualify a job, because every extra field is measurable friction in local services.",
        visual: {
          type: "image",
          src: "/projects/installpros-website/contact-us-new.png",
          alt: "Install Pros contact page redesign"
        }
      }
    ],
    outcome: {
      results: [
        "Service communication now scales: new offers get a launch-ready landing pattern instead of a fight for homepage space.",
        "Each service page owns its search intent, aligning information architecture with SEO instead of treating them as separate projects.",
        "The brand reads like a professional operation at the moment of comparison, which is the conversion event in this market."
      ],
      reflection:
        "The system is built to be measured: paths, CTAs, and pages map to funnel stages. The next step is closing the loop with analytics on booked installs per intent path, not just traffic."
    },
    nextSlug: "installpros-uk-landing"
  },
  {
    kind: "experience",
    slug: "installpros-uk-landing",
    title: "InstallPros · U.K.",
    clientOrBrand: "Install Pros U.K.",
    role: "Product Designer",
    period: "2026",
    scope: "Funnel audit, UX/UI, front-end & analytics",
    summary:
      "A funnel audit and redesign for InstallPros in the U.K., where two out of three visits left the landing page without typing a character.",
    tags: ["CRO", "Funnel Redesign", "Analytics"],
    featured: false,
    href: "/work/installpros-uk-landing",
    cardVisual: {
      type: "image",
      // Cropped to 16:11, the card frame's own ratio, so object-cover has
      // nothing to trim off the sides.
      src: "/projects/installpros-uk/card-cover.webp",
      alt: "InstallPros U.K. landing page returning the district name after a postcode lookup",
      tone: "paper"
    },
    glance: {
      challenge:
        "InstallPros spent £19,000 a month on Google Ads and had no way of telling where that money stopped working. The conversion figures the account reported were inflated by a single thank-you page serving 61 unrelated pages.",
      role: "Sole designer. I ran the audit across four data sources, isolated the leak to one step, specified the redesign inside WordPress, and built a separate landing page end to end once the existing layer proved impossible to measure.",
      outcome:
        "The leak was at the first field, not spread across the form. The fix shipped on WordPress, and a purpose-built landing, tested first as a variant, now receives all of the paid traffic."
    },
    businessContext: [
      "InstallPros installs Starlink in homes and businesses across the United Kingdom, buying 87% of its traffic through Google Ads and receiving 80% of visits on mobile. The ads performed; the problem started after the click.",
      "Nobody could say where, because a single thank-you page served 61 different pages. With a WhatsApp click set as the primary conversion, automated bidding optimised toward an audience that clicks links rather than one that books installations."
    ],
    audience: [
      "Paid visitors arriving on mobile with one question ahead of every other: is my address covered? The coverage map was the third most-clicked element on the page despite not being a button.",
      "The funnel treated that question as a formality. It asked for a postcode, answered with fixed text identical for every postcode, and requested a phone number in the same movement."
    ],
    strategy: [
      "Diagnosis before design. Heatmaps, form analytics and web analytics each pointed somewhere different; the finding came from the contradiction between them, and it moved the whole effort to the first screenful.",
      "Fix the measurement before claiming any improvement: thank-you pages per service, so conversion figures mean something."
    ],
    architecture: {
      body: [
        "The work shipped inside the existing WordPress template rather than as a full rebuild: a reduced header on the conversion landing, a menu cut from 40-plus items to four, unified call-to-action labels, and conversion paths added to the blog, the location pages and the speed-test page that had none."
      ]
    },
    conversion: [
      {
        question: "Where exactly does the funnel lose people?",
        decision:
          "Read continuation rate per step rather than the distribution of abandonment, which always over-indexes the first field.",
        rationale:
          "The drop-off report put 76% of abandonment at the postcode field, but that field is the only one everybody passes through. Measured against its own population it retained 49%, while the next three steps retained 78%, 91% and 96%.",
        tradeoff:
          "The one-question-per-screen form can't separate abandoning while typing the postcode from leaving on the screen after it. The diagnosis converges either way, but the exact split stays unknown."
      },
      {
        question: "Why rebuild the form instead of rewriting it?",
        decision:
          "A purpose-built landing page, designed and deployed end to end, tested as a measurable variant against the current one before taking over the paid traffic.",
        rationale:
          "The original form is a third-party widget in an iframe: no field-level measurement, and no way to query anything on postcode entry. The availability message had to be fixed text because that layer allowed nothing else.",
        tradeoff:
          "Two surfaces to maintain while the comparison ran, and a WordPress quote page that still exists for organic visitors."
      }
    ],
    visualDirection:
      "Everything above the fold earns its place against a data point: one field, one answer, one button. Trust signals move up because the mobile scroll map showed the bottom three quarters of the page was never seen.",
    finalExperience: [
      {
        caption:
          "The postcode lookup runs against a real service and returns the district name, so the answer reads as a confirmation rather than a sign.",
        visual: {
          type: "image",
          src: "/projects/installpros-uk/after-desktop-westminster.webp",
          alt: "New landing: the lookup returns the real district name, Westminster"
        }
      }
    ],
    outcome: {
      results: [
        "The leak was located at one step: two out of three visits never started the form, while completion once started was never the problem.",
        "Attribution repaired at the root, replacing one thank-you page shared by 61 pages with a page per service.",
        "A measurable landing page now exists where the previous layer allowed neither measurement nor a real coverage lookup."
      ],
      reflection:
        "The temptation was to redesign the mobile form, which is what web analytics alone would have justified. Crossing it with form data killed that plan and saved weeks of work on something that already worked."
    },
    nextSlug: "installpros-uk-segments"
  },
  {
    kind: "experience",
    slug: "installpros-uk-segments",
    title: "InstallPros · U.K. segments",
    clientOrBrand: "Install Pros U.K.",
    role: "Product Designer",
    period: "2026",
    scope: "Research, UX/UI, front-end & analytics",
    summary:
      "Landing pages for businesses, vehicles and home security, each built from what those customers ask in chat, on the parts the residential landing already had.",
    tags: ["CRO", "User Research", "Landing Pages"],
    featured: false,
    href: "/work/installpros-uk-segments",
    cardVisual: {
      type: "image",
      // The three live heroes on a phone, composed at 16:11, the card frame's ratio.
      src: "/projects/installpros-uk-segments/card-cover.webp",
      alt: "The commercial, vehicle and home security landing pages on a phone, each with the first form question in the hero",
      tone: "paper"
    },
    glance: {
      challenge:
        "Every old segment form lost most of its people at the first question, the postcode: 84% of drop-offs on residential, 78% on commercial, 89% on security.",
      role: "Sole designer. I read and classified 1,932 customer chats, sent the client open questions per segment, and designed and built each page on the residential landing's components.",
      outcome:
        "Form starts went up on every page with paid traffic. Commercial went from 7.6% to 18.4% visitor to lead."
    },
    businessContext: [
      "After the residential landing, InstallPros wanted pages for businesses, vehicles and home security, each sold through Google Ads to its own form on the old site."
    ],
    audience: [
      "Businesses ask who has to approve the install and what it will run. Vehicle owners stall on process, not price. Home security buyers start from what they need: an alarm, cameras or both."
    ],
    strategy: [
      "Answer what each segment asks, in the order it asks it, and leave out what it never asks for. Put the first question of the form in the hero, so the first thing a visitor does is begin."
    ],
    architecture: {
      body: [
        "Each page is built on the residential landing's parts, so a new segment is mostly new content: between 15% and 41% new code per page."
      ]
    },
    conversion: [
      {
        question: "Why does every segment page start the form in the hero?",
        decision: "The first question of the form sits in the hero on every page.",
        rationale:
          "On every old form the first question was where most people left, and the narrower the product, the fewer people started.",
        tradeoff:
          "Security, the one page that starts with a tap instead of typing, lifted starts least, and fewer of the people who start it now finish."
      }
    ],
    visualDirection:
      "The same parts as the residential landing, so each new page differs only where its customers ask something different.",
    finalExperience: [
      {
        caption: "The commercial page on a phone: the postcode field sits under the headline, in the first screen.",
        visual: {
          type: "image",
          src: "/projects/installpros-uk-segments/hero-commercial-phone.webp",
          alt: "The commercial landing page on a phone"
        }
      }
    ],
    outcome: {
      results: [
        "Form start went up on every page: commercial 24.3% to 56.3%, vehicles 10.4% to 32.3%, home security 17.4% to 26.6%.",
        "Commercial more than doubled visitor to lead, from 7.6% to 18.4%.",
        "Static caravans, boats and CCTV are built and waiting for traffic."
      ],
      reflection:
        "Security moved least, and fewer of the people who start it now finish. That is the next thing to fix."
    },
    nextSlug: "installpros-design-system"
  },
  {
    kind: "experience",
    slug: "installpros-design-system",
    title: "InstallPros · Design system",
    clientOrBrand: "Install Pros U.K.",
    role: "Product Designer",
    period: "2026",
    scope: "Design system, Figma libraries, front-end, documentation",
    summary: "One set of tokens for a UK installer's landing pages and lead dashboard.",
    tags: ["Design System", "Figma", "Front-end"],
    featured: false,
    href: "/work/installpros-design-system",
    cardVisual: {
      type: "image",
      // The system as three stacked layers (tokens, components, pages),
      // composed at 16:11, the card frame's ratio.
      src: "/projects/installpros-design-system/card-cover-2.webp",
      alt: "The design system as three stacked layers: tokens (colours and both typefaces), components (a stat, buttons at both densities, status pills) and pages (a landing page and the lead dashboard)",
      tone: "paper"
    },
    glance: {
      challenge:
        "Landing pages that sell to strangers on a phone and a dashboard worked at a desk, in one codebase, each needing its own look.",
      role: "I designed and built the landing pages and the lead dashboard, and the system under both: tokens, components, two Figma libraries and the documentation.",
      outcome:
        "26 of the dashboard's 30 files are built on the system. The landing pages share its tokens, button and field."
    },
    businessContext: [
      "InstallPros installs Starlink, cameras and alarms in the UK. Its landing pages take the paid traffic, and every lead arrives in one dashboard."
    ],
    audience: [
      "Eight in ten landing page visits come from a phone. The dashboard is worked at a desk, with tables, filters and figures that line up."
    ],
    strategy: [
      "One system with two densities instead of two systems: each token has one name and two values, Editorial for the landing pages and Product for the dashboard."
    ],
    architecture: {
      body: [
        "Components are written once and the density decides how they look. The documentation renders the real components, and two Figma libraries sit on the same names as the code."
      ]
    },
    conversion: [
      {
        question: "Why one system and not two?",
        decision: "One set of token names, with a value per density.",
        rationale:
          "The landing pages and the dashboard need different type, control heights and action colours, but the same components. The code asks for --control; the density answers 48 or 44.",
        tradeoff:
          "The landing pages only share the foundations so far: the main quote form took paid traffic all day and could not move."
      }
    ],
    visualDirection:
      "Large type, one action and room to breathe on the landing pages; tables, filters and figures that line up on the dashboard.",
    finalExperience: [
      {
        caption: "The dashboard Overview, built almost entirely from the system's components.",
        visual: {
          type: "image",
          src: "/projects/installpros-design-system/overview-2.webp",
          alt: "The dashboard Overview"
        }
      }
    ],
    outcome: {
      results: [
        "26 of the dashboard's 30 files are built on the system.",
        "The landing pages share its foundations: the tokens, the button and the field.",
        "Documentation for every component, with the screens that use it today."
      ],
      reflection:
        "15 of the system's 42 files do not reach a screen yet. The next component is worth less than using the ones that exist."
    },
    nextSlug: "emmvi-growth-platform"
  },
  {
    kind: "experience",
    slug: "emmvi-growth-platform",
    title: "Emmvi",
    clientOrBrand: "Emmvi",
    role: "Co-Founder · Design & Strategy",
    period: "2023 - Present",
    scope: "Positioning, web system, conversion funnel",
    summary:
      "Co-founded studio work helping service businesses grow: positioning, web systems, and conversion infrastructure treated as one design problem.",
    tags: ["Business Growth", "Digital Strategy"],
    featured: false,
    href: "/work/emmvi-growth-platform",
    cardVisual: {
      type: "image",
      src: "/projects/emmvi/cover-awe.png",
      alt: "Emmvi growth studio cover",
      tone: "paper"
    },
    glance: {
      challenge:
        "Service businesses don't fail for lack of a website; they fail for lack of a clear offer. Emmvi exists to fix positioning first and let design execute it.",
      role:
        "Co-founder: offer design, digital strategy, UX/UI, and delivery, accountable for the business result, not the mockup.",
      outcome:
        "A repeatable growth system, from positioning to message to site to funnel, applied end to end, with founder-level accountability for what it produces."
    },
    businessContext: [
      "Emmvi is a venture, not a client brief: I co-own the offer, the pipeline, and the consequences of every design decision. When a page underperforms there is no handoff to blame; the strategy gets revised.",
      "The clients are service businesses whose growth ceiling is usually communicative: capable operators with an unclear offer, generic messaging, and websites built as brochures rather than as sales infrastructure."
    ],
    audience: [
      "Buyers are owner-operators who distrust marketing spend because they've bought websites before and seen nothing change. The audience question isn't what they like. It's what would make them believe this time is different. That's why the practice leads with offer clarity, not design portfolios."
    ],
    strategy: [
      "Every engagement runs the same sequence: clarify the offer, then the message, then the structure, then the interface. Skipping to screens is the failure mode of the entire category: an attractive site amplifying a vague offer just makes the vagueness load faster.",
      "Design, marketing, and funnel mechanics are treated as one system with one job: convert attention into qualified conversations. That framing is the product Emmvi sells."
    ],
    architecture: {
      body: [
        "Emmvi's own site practices the method it sells: services framed as business outcomes rather than deliverables, proof placed next to every claim, and a single conversion path toward a qualified conversation."
      ],
      visual: {
        caption:
          "Services framed as outcomes, not deliverables: the page sells what changes for the business, with the method as supporting evidence.",
        visual: {
          type: "image",
          src: "/projects/emmvi/services-website-design.png",
          alt: "Emmvi services page"
        }
      }
    },
    conversion: [
      {
        question: "What does the site optimize for: volume or qualification?",
        decision: "Qualified conversations over raw leads.",
        rationale:
          "A small practice drowns in unqualified leads faster than it starves from few ones. The messaging filters deliberately: outcome-led framing attracts businesses ready to invest in growth and repels brief-shoppers.",
        tradeoff:
          "A smaller top of funnel, accepted on purpose. The cost of a bad-fit engagement to a two-person studio is larger than the value of three extra inquiries.",
        visual: {
          caption:
            "The conversion path ends in a conversation, not a form dump. Qualification starts in the copy before the first reply is ever written.",
          visual: {
            type: "image",
            src: "/projects/emmvi/contact-us.png",
            alt: "Emmvi contact and conversion page"
          }
        }
      }
    ],
    visualDirection:
      "Confident and restrained: the site has to look like the advice it sells. Editorial typography and disciplined layout signal strategy work; anything trend-driven would undercut the positioning.",
    finalExperience: [
      {
        caption:
          "The homepage makes the offer legible in one screen: who it's for, what changes, and what to do next.",
        visual: {
          type: "image",
          src: "/projects/emmvi/homepage.png",
          alt: "Emmvi homepage"
        }
      }
    ],
    outcome: {
      results: [
        "A working method that connects positioning to interface decisions, the same system applied in the website work shown elsewhere in this portfolio.",
        "Founder-level accountability keeps design choices tethered to scope, delivery cost, and revenue rather than to deliverables.",
        "Demonstrated range across the full growth stack: brand, message, web system, funnel."
      ],
      reflection:
        "Emmvi is the project where I hold every corner of the triangle (users, business, technology) with no one to hand a problem to. The discipline it forces, deciding what not to build, is the most transferable thing it has taught me."
    },
    nextSlug: "faxies",
    deckUrl: "/docs/emmvi-case-study.pdf"
  },
  {
    kind: "experience",
    slug: "faxies",
    title: "Faxies",
    clientOrBrand: "Faxies",
    role: "Product & design lead",
    period: "2026",
    scope: "Product, UX/UI, UX writing, brand",
    summary:
      "An online fax service for the US, taken from brief to launch around three promises: the price before anything else, a charge only if the fax arrives, and proof that it did.",
    tags: ["0 to 1", "Product Design", "UX Writing"],
    featured: false,
    href: "/work/faxies",
    cardVisual: {
      type: "image",
      // The live home page, cropped to 16:11, the card frame's ratio.
      src: "/projects/faxies/card-cover.webp",
      alt: "The Faxies home page: “Pay per fax. Proof it landed.” next to the card that asks for the fax number and the document",
      tone: "paper"
    },
    glance: {
      challenge:
        "People who send a fax now and then meet services that ask for an account first and hide the price behind a trial that turns into a subscription.",
      role: "I took Faxies from brief to launch and led product and design: the flow, the pricing, every line of interface copy, the brand and the iPhone app.",
      outcome:
        "A three-step send, a charge only on delivery, and a receipt as proof."
    },
    businessContext: [
      "Faxies is an online fax service for the US. It sends to the US and Canada, at $2.99 a fax for up to 25 pages, with optional plans for a fax number of your own."
    ],
    audience: [
      "People who fax now and then: to the IRS, a doctor, an insurer or a bank, often in a hurry and from a phone."
    ],
    strategy: [
      "Three promises every screen has to keep: the price before anything else, a charge only if the fax arrives, and proof that it did."
    ],
    architecture: {
      body: [
        "The send flow went from six steps to three in three weeks, folding every step that only repeated another into it."
      ]
    },
    conversion: [
      {
        question: "Why hold the card instead of charging and refunding?",
        decision: "The card is held when you pay and charged only when the fax is delivered.",
        rationale:
          "A refund takes days and reads as a broken promise. A released hold means nothing was ever charged.",
        tradeoff:
          "Every status and every failure has to say where the money stands, so each one ends with a fixed sentence about it."
      }
    ],
    visualDirection:
      "Plain and exact: the interface quotes the price, the status and the money in the same words everywhere.",
    finalExperience: [
      {
        caption: "The home page: the price and the first step of the fax, before an account or a card.",
        visual: {
          type: "image",
          src: "/projects/faxies/home-desktop.webp",
          alt: "The Faxies home page"
        }
      }
    ],
    outcome: {
      results: [
        "A three-step send, a hold on the card released if the fax fails, and a delivery receipt as a page and a PDF.",
        "An iPhone app built on the same flow, not yet on the App Store."
      ],
      reflection: "The product keeps its three promises."
    },
    nextSlug: "faxies-iphone"
  },
  {
    kind: "experience",
    slug: "faxies-iphone",
    title: "Faxies for iPhone",
    clientOrBrand: "Faxies",
    role: "Product & design lead",
    period: "2026",
    scope: "iOS app, UX/UI, UX writing",
    summary:
      "The Faxies app for iPhone, from a 13-screen design to a working build: the same price, hold and receipt as the web, plus sharing from Photos.",
    tags: ["iOS", "Product Design", "Design to build"],
    featured: false,
    href: "/work/faxies-iphone",
    cardVisual: {
      type: "image",
      // The first three screens of design v0.1, on the board's own grey, at 16:11.
      src: "/projects/faxies-iphone/card-cover.webp",
      alt: "Three iPhone screens from the first Faxies design: the welcome screen, the fax list and a new fax of 4 pages at $2.99",
      tone: "paper"
    },
    // The page renders its own copy (components/case-study/faxies-iphone); these
    // fields satisfy the shared type and repeat the draft's own sentences.
    glance: {
      challenge:
        "The documents are already on the phone: a claim form in Files, a signed page as a photo, a PDF in Mail.",
      role: "Product & design lead.",
      outcome:
        "Built in SwiftUI. It isn't on the App Store or TestFlight yet."
    },
    businessContext: [
      "Faxies for iPhone sends the same fax as faxies.com: the same price, the same hold on the card and the same delivery receipt."
    ],
    audience: [
      "Faxies is for people who fax now and then, often in a hurry and from a phone."
    ],
    strategy: [
      "Design v0.1 has 13 screens in three groups: send a fax, know it landed, and what only the phone does."
    ],
    architecture: {
      body: [
        "Prices, page limits, failure messages and the receipt come from the same server as the web, through an API made for the app."
      ]
    },
    conversion: [],
    visualDirection: "Where the design and the product disagreed, the product won.",
    finalExperience: [
      {
        caption: "The first three screens.",
        visual: {
          type: "image",
          src: "/projects/faxies-iphone/design-board-send.webp",
          alt: "Three iPhone screens from the first design"
        }
      }
    ],
    outcome: {
      results: ["Built, not shipped."],
      reflection: "Where the design and the product disagreed, the product won."
    },
    nextSlug: "installpros-technician-app"
  }
];

export const projectIndex = projectCaseStudies.map((project) => ({
  slug: project.slug,
  title: project.title,
  clientOrBrand: project.clientOrBrand,
  role: project.role,
  period: project.period,
  summary: project.summary,
  tags: project.tags,
  featured: project.featured,
  href: project.href,
  cardVisual: project.cardVisual
}));

export function getProjectBySlug(slug: string) {
  return projectCaseStudies.find((project) => project.slug === slug);
}
