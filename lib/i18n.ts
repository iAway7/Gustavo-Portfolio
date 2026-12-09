/**
 * Centralized i18n system.
 *
 * Routing: English is unprefixed ("/"), Spanish is under "/es".
 * Content: a single typed dictionary (`dict`) holds every UI string per locale.
 * Components derive the active locale from the pathname, so there is no context
 * provider and no extra client re-renders.
 */

export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/**
 * Master switch for the language system UI. Temporarily disabled until the
 * Spanish translation is finalized. Everything (routes, dictionaries, switcher,
 * resume swap) stays implemented: flip this to `true` to re-enable the toggle
 * and the stored-preference redirect. The /es routes remain reachable directly.
 */
export const ENABLE_LANGUAGE_SWITCHER = true;

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Active locale for a pathname ("/es" or "/es/..." => "es", else "en"). */
export function localeFromPathname(pathname: string): Locale {
  return pathname === "/es" || pathname.startsWith("/es/") ? "es" : "en";
}

/** Canonical (locale-stripped) path: "/es/work" -> "/work", "/es" -> "/". */
export function stripLocale(pathname: string): string {
  if (pathname === "/es") return "/";
  if (pathname.startsWith("/es/")) return pathname.slice(3);
  return pathname || "/";
}

/** Prefix a canonical path for a locale: ("/work","es") -> "/es/work". */
export function localizedPath(path: string, locale: Locale): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (locale === "en") return clean;
  return clean === "/" ? "/es" : `/es${clean}`;
}

/** The same page in the other locale, given the current pathname. */
export function alternatePathname(pathname: string, target: Locale): string {
  return localizedPath(stripLocale(pathname), target);
}

/** Resume label + file per locale (English Resume / Spanish CV). */
export const resumeByLocale: Record<Locale, { label: string; href: string; value: string }> = {
  en: { label: "Resume", value: "Download PDF", href: "/docs/gustavo-polin-product-designer-en-2.pdf" },
  es: { label: "CV", value: "Descargar PDF", href: "/docs/gustavo-polin-product-designer-es-2.pdf" }
};

/** Localized project titles + card/meta summaries. Bodies stay English. */
export const projectI18n: Record<string, Record<Locale, { title: string; summary: string }>> = {
  "installpros-technician-app": {
    en: {
      title: "Field Operations Platform",
      summary:
        "An internal product concept, commissioned by Install Pros, for the technician side of a Starlink installation network: accepting jobs, documenting work on site, and getting paid."
    },
    es: {
      title: "Plataforma de Operaciones de Campo",
      summary:
        "Un concepto de producto interno, encargado por Install Pros, para el lado del técnico en una red de instalaciones de Starlink: aceptar trabajos, documentar el trabajo in situ y cobrar."
    }
  },
  "agencyhub-platform": {
    en: {
      title: "AgencyHub",
      summary:
        "A two-sided marketplace where digital agencies buy white-label services from vetted providers and resell them to their own clients."
    },
    es: {
      title: "AgencyHub",
      summary:
        "Un marketplace B2B donde las agencias digitales compran servicios white-label a proveedores verificados y los revenden a sus propios clientes."
    }
  },
  "installpros-website": {
    en: {
      title: "InstallPros · U.S.",
      summary:
        "300+ support conversations turned into design principles, and the U.S. website built to act on them: a conversion-led redesign toward booking an installation."
    },
    es: {
      title: "InstallPros · EE. UU.",
      summary:
        "Más de 300 conversaciones de soporte convertidas en principios de diseño, y la web estadounidense construida para aplicarlos: un rediseño orientado a la reserva de una instalación."
    }
  },
  "installpros-uk-landing": {
    en: {
      title: "InstallPros · U.K.",
      summary:
        "A funnel audit and redesign for InstallPros in the U.K., where two out of three visits left the landing page without typing a character."
    },
    es: {
      title: "InstallPros · Reino Unido",
      summary:
        "Auditoría y rediseño del funnel de InstallPros en Reino Unido, donde dos de cada tres visitas se iban de la landing sin escribir un carácter."
    }
  },
  "installpros-uk-segments": {
    en: {
      title: "InstallPros · U.K. segments",
      summary:
        "Landing pages for businesses, vehicles and home security, each built from what those customers ask in chat, on the parts the residential landing already had."
    },
    es: {
      title: "InstallPros · Segmentos en Reino Unido",
      summary:
        "Landings para empresas, vehículos y seguridad para el hogar, cada una construida a partir de lo que esos clientes preguntan en el chat, sobre las piezas que ya tenía la landing residencial."
    }
  },
  faxies: {
    en: {
      title: "Faxies",
      summary:
        "An online fax service for the US, taken from brief to launch around three promises: the price before anything else, a charge only if the fax arrives, and proof that it did."
    },
    es: {
      title: "Faxies",
      summary:
        "Un servicio de fax online para EE. UU., llevado del brief al lanzamiento alrededor de tres promesas: el precio antes que nada, el cobro solo si el fax llega y la prueba de que llegó."
    }
  },
  "faxies-iphone": {
    en: {
      title: "Faxies for iPhone",
      summary:
        "The Faxies app for iPhone, from a 13-screen design to a working build: the same price, hold and receipt as the web, plus sharing from Photos."
    },
    es: {
      title: "Faxies para iPhone",
      summary:
        "La app de Faxies para iPhone, de un diseño de 13 pantallas a una build que funciona: el mismo precio, la misma retención y el mismo justificante que la web, y además compartir desde Fotos."
    }
  },
  "installpros-design-system": {
    en: {
      title: "InstallPros · Design system",
      summary: "One set of tokens for a UK installer's landing pages and lead dashboard."
    },
    es: {
      title: "InstallPros · Sistema de diseño",
      summary:
        "Un solo juego de tokens para las landings y el panel de leads de un instalador en Reino Unido."
    }
  },
  "emmvi-growth-platform": {
    en: {
      title: "Emmvi",
      summary:
        "Co-founded studio work helping service businesses grow: positioning, web systems, and conversion infrastructure treated as one design problem."
    },
    es: {
      title: "Emmvi",
      summary:
        "Trabajo en un estudio para ayudar a las empresas de servicios a crecer: posicionamiento, sistemas web e infraestructura de conversión abordados como un único problema de diseño."
    }
  }
};

export function projectMeta(slug: string, locale: Locale, fallback: { title: string; summary: string }) {
  return projectI18n[slug]?.[locale] ?? fallback;
}

const en = {
  nav: {
    home: "Home",
    work: "Work",
    experience: "Experience",
    about: "About",
    contact: "Contact"
  },
  language: {
    label: "Language",
    en: "English",
    es: "Spanish",
    switchTo: "Switch to"
  },
  footer: {
    tagline:
      "Product Designer and UX/UI Designer building digital experiences that connect users, business, and technology.",
    pages: "Pages",
    contact: "Contact",
    location: "Based in Valencia, Spain.",
    note: "Product thinking, design systems, and implementation awareness."
  },
  home: {
    pill: "Product Designer",
    availability: "Available for new projects",
    h1a: "Built around people.",
    h1b: "Grounded in reality.",
    intro:
      "Product Designer and UX/UI Designer with 9+ years of experience creating SaaS platforms and web applications, now designing AI-assisted digital experiences.",
    viewWork: "View Work",
    letsTalk: "Let’s Talk",
    workCaption: "Work",
    workHeading: "Selected product, platform, and growth-focused work.",
    processCaption: "The framework",
    processHeading: "How I work.",
    processIntro: "Why before who, who before what, and what before how. The same questions on every project.",
    processLink: "See the full framework",
    credCaption: "Why this work feels different",
    credHeading: "This portfolio is built around product judgment, not just polished screens.",
    testimonials: "Testimonials",
    testimonialsIntro: "Founders, engineers and operators I've shipped products with, in their own words.",
    viewAll: "View all",
    expCaption: "Experience snapshot",
    expHeading: "Designing products that work beyond the screen.",
    expIntro:
      "I’ve worked across product teams, developers, stakeholders, marketing, and support, always balancing product intent with what can actually ship.",
    contactCaption: "Contact",
    contactHeading: "Looking for a designer who understands products, not just screens?",
    contactIntro:
      "I work with teams that need product thinking, UX clarity, and delivery-aware design execution.",
    startConversation: "Start a conversation"
  },
  work: {
    caption: "Work",
    h1: "Product, platform, and growth-focused work shaped by systems thinking.",
    intro:
      "The work is selected to show product judgment, design-system thinking, technical understanding, and business awareness across different contexts.",
    nextStep: "Next step",
    nextHeading: "Need the deeper story behind the featured work?",
    readCaseStudy: "Read the case study"
  },
  experience: {
    caption: "Experience",
    h1: "A product-design career shaped by systems, execution, and business context.",
    intro:
      "9+ years across SaaS, B2B, and operational tools: roles, certifications, and the systems thinking that connects users, business, and technology.",
    earlier: "Earlier",
    coreExpertise: "Core expertise",
    dailyTools: "Daily tools: Figma · ChatGPT · Claude · Codex · Lovable",
    certifications: "Certifications",
    certsSummary: "certifications in UX research, UX writing, and information architecture · Platzi and Google, plus EF SET C1 English",
    viewAll: "View all",
    featuredNext: "Featured next",
    featuredHeading: "See how that background translates into actual product work.",
    browseProjects: "Browse projects"
  },
  approach: {
    caption: "Approach",
    h1: "The challenge isn’t adding functionality. It’s removing friction.",
    intro:
      "My goal is not just to make interfaces look good. It’s to help products work better for users, business stakeholders, and the teams responsible for shipping them.",
    coreExpertise: "Core expertise",
    relevantCertifications: "Relevant certifications",
    frameworkCaption: "The framework",
    frameworkHeading: "The questions I carry into every project.",
    frameworkIntro:
      "A repeatable question sequence I bring to any product problem: why before who, who before what, and what before how. It's what keeps design judgment consistent and transferable from one project to the next.",
    startWork: "Start with the work",
    flagshipHeading: "A closer look at my product design process.",
    viewFeatured: "View featured case study"
  },
  about: {
    caption: "About",
    h1: "Product designer who stays close to the build.",
    intro:
      "I’m Gustavo, a product designer based in Valencia, Spain. Nine years designing SaaS platforms, B2B tools and operational software, most of it for teams where the designer also ships. Today I design AI-assisted products and build with AI in the loop.",
    facts: ["Valencia · Remote", "EN · ES", "9+ years"],
    portraitAlt: "Dithered portrait of Gustavo Polin",
    lookingCaption: "What I’m looking for",
    lookingHeading: "Roles where design and build sit together.",
    looking: [
      {
        label: "Role",
        value: "Product Designer, UX/UI Designer or UX Research. Full-time, contract or freelance."
      },
      {
        label: "Company",
        value: "B2B SaaS, operational tools, early to growth stage. Teams of 5 to 50 where decisions are traceable."
      },
      { label: "Where", value: "Remote, any time zone. Hybrid in Valencia works too." }
    ],
    howCaption: "How I work",
    howHeading: "Four principles, each one with a receipt.",
    contactCaption: "Contact",
    contactHeading: "Let’s talk.",
    getInTouch: "Get in touch",
    viewWork: "View work"
  },
  contact: {
    caption: "Contact",
    h1: "Have a project in mind?",
    intro:
      "Send some details about your product, platform, or service. I work with thoughtful teams building ambitious digital experiences.",
    form: {
      name: "Name",
      email: "Email",
      project: "Company (Optional)",
      message: "Message",
      required: "required",
      send: "Get in Touch",
      sending: "Sending...",
      success: "Thanks. Your message was sent successfully.",
      errorGeneric: "Please correct the highlighted fields and try again.",
      errName: "Please enter your name.",
      errEmail: "Please enter your email address.",
      errEmailValid: "Please enter a valid email address.",
      errMessage: "Please enter a short message.",
      errorSend: "We couldn't send your message right now. Please try again."
    }
  },
  caseStudy: {
    next: "Next project",
    viewPdf: "View Full Case Study (PDF) →"
  }
};

export type Dict = typeof en;

const es: Dict = {
  nav: {
    home: "Inicio",
    work: "Proyectos",
    experience: "Experiencia",
    about: "Sobre mí",
    contact: "Contacto"
  },
  language: {
    label: "Idioma",
    en: "Inglés",
    es: "Español",
    switchTo: "Cambiar a"
  },
  footer: {
    tagline:
      "Diseñador de Producto y UX/UI que crea experiencias digitales para conectar a las personas, el negocio y la tecnología.",
    pages: "Páginas",
    contact: "Contacto",
    location: "Con base en Valencia, España.",
    note: "Pensamiento de producto, sistemas de diseño y comprensión de la implementación."
  },
  home: {
    pill: "Diseñador de Producto",
    availability: "Disponible para nuevos proyectos",
    h1a: "Pensado para las personas.",
    h1b: "Anclado en la realidad.",
    intro:
      "Diseñador de Producto y Diseñador UX/UI con más de 9 años de experiencia creando plataformas SaaS y aplicaciones web, y ahora diseñando experiencias digitales asistidas por IA.",
    viewWork: "Ver proyectos",
    letsTalk: "Hablemos",
    workCaption: "Proyectos",
    workHeading: "Una selección de trabajo de producto, plataforma y crecimiento.",
    processCaption: "El método",
    processHeading: "Cómo trabajo.",
    processIntro:
      "El porqué antes que el quién, el quién antes que el qué, y el qué antes que el cómo. Las mismas preguntas en cada proyecto.",
    processLink: "Ver el método completo",
    credCaption: "Por qué este trabajo se siente diferente",
    credHeading: "Detrás de este portafolio hay criterio de producto, no solo pantallas pulidas.",
    testimonials: "Testimonios",
    testimonialsIntro: "Fundadores, desarrolladores y equipos de operaciones con los que he lanzado producto, con sus palabras.",
    viewAll: "Ver todos",
    expCaption: "Resumen de experiencia",
    expHeading: "Diseñar productos que funcionan más allá de la pantalla.",
    expIntro:
      "He trabajado con equipos de producto, desarrolladores, stakeholders, marketing y soporte, equilibrando siempre la intención de producto con lo que de verdad puede salir a producción.",
    contactCaption: "Contacto",
    contactHeading: "¿Buscas un diseñador que entienda de productos, no solo de pantallas?",
    contactIntro:
      "Trabajo con equipos que necesitan pensamiento de producto, claridad de UX y un diseño que se ejecuta pensando en la entrega.",
    startConversation: "Iniciar una conversación"
  },
  work: {
    caption: "Proyectos",
    h1: "Trabajo de producto, plataforma y crecimiento moldeado por el pensamiento sistémico.",
    intro:
      "El trabajo está seleccionado para mostrar criterio de producto, pensamiento de sistemas de diseño, comprensión técnica y conciencia de negocio en distintos contextos.",
    nextStep: "Siguiente paso",
    nextHeading: "¿Quieres la historia completa detrás del proyecto destacado?",
    readCaseStudy: "Leer el caso de estudio"
  },
  experience: {
    caption: "Experiencia",
    h1: "Una carrera en diseño de producto moldeada por sistemas, ejecución y contexto de negocio.",
    intro:
      "Más de 9 años en SaaS, B2B y herramientas operativas: roles, certificaciones y el pensamiento sistémico que conecta a las personas, el negocio y la tecnología.",
    earlier: "Anteriormente",
    coreExpertise: "Especialidades principales",
    dailyTools: "Herramientas diarias: Figma · ChatGPT · Claude · Codex · Lovable",
    certifications: "Certificaciones",
    certsSummary: "certificaciones en investigación UX, redacción UX y arquitectura de información · Platzi y Google, además del EF SET C1 de inglés",
    viewAll: "Ver todas",
    featuredNext: "A continuación",
    featuredHeading: "Mira cómo esa trayectoria se traduce en trabajo de producto real.",
    browseProjects: "Ver proyectos"
  },
  approach: {
    caption: "Enfoque",
    h1: "El reto no es añadir funcionalidad. Es eliminar fricción.",
    intro:
      "Mi objetivo no es solo que las interfaces se vean bien. Es ayudar a que los productos funcionen mejor para los usuarios, los stakeholders del negocio y los equipos responsables de lanzarlos.",
    coreExpertise: "Especialidades principales",
    relevantCertifications: "Certificaciones relevantes",
    frameworkCaption: "El método",
    frameworkHeading: "Las preguntas que llevo a cada proyecto.",
    frameworkIntro:
      "Una secuencia de preguntas repetible que aplico a cualquier problema de producto: el porqué antes que el quién, el quién antes que el qué, y el qué antes que el cómo. Es lo que mantiene el criterio de diseño consistente y transferible de un proyecto a otro.",
    startWork: "Empieza por el trabajo",
    flagshipHeading: "Una mirada más cercana a mi proceso de diseño de producto.",
    viewFeatured: "Ver caso de estudio destacado"
  },
  about: {
    caption: "Sobre mí",
    h1: "Diseñador de producto que trabaja pegado a la implementación.",
    intro:
      "Soy Gustavo, diseñador de producto con base en Valencia, España. Nueve años diseñando plataformas SaaS, herramientas B2B y software operativo, casi siempre en equipos donde el diseñador también lanza. Hoy diseño productos asistidos por IA y construyo con la IA dentro del proceso.",
    facts: ["Valencia · Remoto", "EN · ES", "+9 años"],
    portraitAlt: "Retrato tramado de Gustavo Polin",
    lookingCaption: "Qué busco",
    lookingHeading: "Roles donde diseño y desarrollo van juntos.",
    looking: [
      {
        label: "Rol",
        value: "Product Designer, UX/UI Designer o UX Research. Indefinido, contrato o freelance."
      },
      {
        label: "Empresa",
        value:
          "SaaS B2B y herramientas operativas, de etapa temprana a crecimiento. Equipos de 5 a 50 personas donde las decisiones son trazables."
      },
      { label: "Dónde", value: "En remoto, cualquier zona horaria. También híbrido en Valencia." }
    ],
    howCaption: "Cómo trabajo",
    howHeading: "Cuatro principios, cada uno con su prueba.",
    contactCaption: "Contacto",
    contactHeading: "Hablemos.",
    getInTouch: "Escríbeme",
    viewWork: "Ver proyectos"
  },
  contact: {
    caption: "Contacto",
    h1: "¿Tienes un proyecto en mente?",
    intro:
      "Envíame algunos detalles sobre tu producto, plataforma o servicio. Trabajo con equipos reflexivos que construyen experiencias digitales ambiciosas.",
    form: {
      name: "Nombre",
      email: "Correo electrónico",
      project: "Empresa (Opcional)",
      message: "Mensaje",
      required: "obligatorio",
      send: "Enviar",
      sending: "Enviando...",
      success: "Gracias. Tu mensaje se envió correctamente.",
      errorGeneric: "Corrige los campos marcados e inténtalo de nuevo.",
      errName: "Introduce tu nombre.",
      errEmail: "Introduce tu correo electrónico.",
      errEmailValid: "Introduce un correo electrónico válido.",
      errMessage: "Escribe un mensaje breve.",
      errorSend: "No pudimos enviar tu mensaje ahora mismo. Inténtalo de nuevo."
    }
  },
  caseStudy: {
    next: "Siguiente proyecto",
    viewPdf: "Ver el caso de estudio completo (PDF) →"
  }
};

export const dict: Record<Locale, Dict> = { en, es };

export function getDict(locale: Locale): Dict {
  return dict[locale];
}
