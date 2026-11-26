import type { Hypothesis } from "@/components/case-study/installpros-uk/ledgers";
import type {
  CloneColumn,
  DropoffRow,
  Phone,
  SegmentResult
} from "@/components/case-study/installpros-uk-segments/figures";
import type { Locale } from "@/lib/i18n";

const IMG = "/projects/installpros-uk-segments";

/**
 * Phone captures of the live heroes, 390 × 732 CSS px at 2×. The security
 * capture has the Ajax hero render hidden: its image rights are still open.
 */
export const SHOT = {
  commercial: { src: `${IMG}/hero-commercial-phone.webp`, width: 780, height: 1464 },
  vehicles: { src: `${IMG}/hero-vehicles-phone.webp`, width: 780, height: 1464 },
  security: { src: `${IMG}/hero-security-phone.webp`, width: 780, height: 1464 }
} as const;

type Copy = {
  hero: {
    tags: string[];
    title: string;
    subtitle: string;
    meta: [string, string][];
    phones: Phone[];
  };
  part01: {
    part: string;
    label: string;
    title: string;
    body: string[];
    figureLabel: string;
    legend: [string, string];
    dropoff: DropoffRow[];
    figureNote: string;
  };
  part02: {
    part: string;
    label: string;
    title: string;
    intro: string;
    segments: Hypothesis[];
    leaveOutTitle: string;
    leaveOut: string[];
    figureLabel: string;
    clone: CloneColumn[];
    figureNote: string;
  };
  part03: { part: string; label: string; title: string; body: string[] };
  part04: {
    part: string;
    label: string;
    title: string;
    intro: string;
    legend: [string, string];
    caption: string;
    results: SegmentResult[];
    pull: string;
    pending: string;
    note: string;
  };
  closing: { nextProject: string; footnote: string };
};

export const COPY: Record<Locale, Copy> = {
  en: {
    hero: {
      tags: ["CRO", "User Research", "Landing Pages"],
      title: "One funnel, many customers.",
      subtitle:
        "After the residential landing, InstallPros wanted pages for businesses, vehicles and home security. I built each one from what those customers actually ask in chat, on the parts the first page already had.",
      meta: [
        ["Role", "Product Designer"],
        ["Timeline", "2026"],
        ["Scope", "Research, UX/UI, front-end & analytics"]
      ],
      phones: [
        {
          ...SHOT.commercial,
          label: "Businesses",
          alt: "The commercial page on a phone: the postcode field sits under the headline, in the first screen"
        },
        {
          ...SHOT.vehicles,
          label: "Vehicles",
          alt: "The vehicle page on a phone: the address field sits under the headline, in the first screen"
        },
        {
          ...SHOT.security,
          label: "Home security",
          alt: "The home security page on a phone: three buttons ask what you need, alarm, cameras or both"
        }
      ]
    },
    part01: {
      part: "Part 01",
      label: "The diagnosis",
      title: "Every funnel died at the first question.",
      body: [
        "The old site had one form per segment. On every one of them, the first question, the postcode, was where most people left: 84% of drop-offs on residential, 78% on commercial, 89% on security.",
        "The narrower the product, the fewer people started, and the more of those who started finished. The lever was getting people to begin, not helping them finish."
      ],
      figureLabel: "Where people left the old forms",
      legend: ["The postcode question", "Every other question"],
      dropoff: [
        { label: "Residential", share: 84, value: "84%" },
        { label: "Commercial", share: 78, value: "78%" },
        { label: "Security", share: 89, value: "89%" }
      ],
      figureNote: "Share of all drop-offs on each segment's old form, by question."
    },
    part02: {
      part: "Part 02",
      label: "Reading the chats",
      title: "Each page answers what its customers ask, in the order they ask it.",
      intro:
        "I read and classified 1,932 customer chats, then sent the client a short list of open questions per segment before drawing anything.",
      segments: [
        {
          kicker: "Businesses",
          statement: "Ask who has to approve the install and what it will run.",
          body: "The commercial page has a pack for whoever has to sign it off, the sectors it serves and client logos. Half its visitors are on a desktop, so it's laid out for both."
        },
        {
          kicker: "Vehicles",
          statement: "Don't leave over price. They stall on process.",
          body: "Only one of twelve quotes was lost on price. Of 30 vehicle and boat chats, 14 were stuck waiting on a roof photo, a fitting proposal or a reply. So the page explains where it's fitted, how it's fixed, permanent or removable, and power, and asks for the photo up front."
        },
        {
          kicker: "Home security",
          statement: "Started from the five questions the sales team asks on every call.",
          body: "The first step asks what you need: an alarm, cameras or both, with a way in for “something stopped working”."
        }
      ],
      leaveOutTitle: "What each page leaves out matters as much.",
      leaveOut: [
        "The vehicle page was cloned from the commercial one and lost the logos, the sectors and the site approval pack, because nobody with a motorhome asked for them. The security page leaves out every claim the client couldn't confirm yet."
      ],
      figureLabel: "Commercial → Vehicles",
      clone: [
        {
          heading: "Taken out",
          tone: "removed",
          items: ["Client logos", "Sectors", "Site approval pack", "The fixed-site speed argument"]
        },
        {
          heading: "Kept",
          tone: "kept",
          items: ["The form in the hero", "Reviews", "Coverage map", "FAQ"]
        },
        {
          heading: "Added from the chats",
          tone: "added",
          items: [
            "A finished install, right under the hero",
            "How it's fixed: no suction cups, hidden cable",
            "Permanent or removable",
            "Power, off grid and on hook-up",
            "Quoted from two photos",
            "The plan on the road"
          ]
        }
      ],
      figureNote:
        "The vehicle page started as a copy of the commercial page. Section by section: what stayed, what went and what the chats added."
    },
    part03: {
      part: "Part 03",
      label: "Start in the hero",
      title: "The first thing a visitor does is begin.",
      body: [
        "Every page puts the first question of the form in the hero, so the first thing a visitor does is begin. On the business and vehicle pages that's the postcode or the address. On security it's one tap: alarm, cameras or both.",
        "They are built on the same parts as the residential page, so a new segment is mostly new content: between 15% and 41% new code per page."
      ]
    },
    part04: {
      part: "Part 04",
      label: "Results",
      title: "Form starts went up on every page.",
      intro:
        "Google Ads traffic, from the day each page started getting paid traffic to 16 November 2026. Old figures come from each segment's form on the old site.",
      legend: ["Old form", "New page"],
      caption: "Each segment page against its own old form, metric by metric.",
      results: [
        {
          segment: "Commercial",
          metrics: [
            { metric: "Form start", gloss: "visitors who touch the first field", before: "24.3%", after: "56.3%" },
            { metric: "Form completion", gloss: "leads ÷ form starts", before: "31.3%", after: "32.8%" },
            { metric: "Visitor → lead", gloss: "the headline number", before: "7.6%", after: "18.4%" }
          ]
        },
        {
          segment: "Vehicles",
          metrics: [
            { metric: "Form start", gloss: "visitors who touch the first field", before: "10.4%", after: "32.3%" },
            { metric: "Visitor → lead", gloss: "the headline number", before: "6.3%", after: "10.2%" }
          ]
        },
        {
          segment: "Home security (Ajax alarms)",
          metrics: [
            { metric: "Form start", gloss: "visitors who touch the first field", before: "17.4%", after: "26.6%" },
            { metric: "Form completion", gloss: "leads ÷ form starts", before: "35.9%", after: "30.3%" },
            { metric: "Visitor → lead", gloss: "the headline number", before: "6.3%", after: "8.0%" }
          ]
        }
      ],
      pull: "The step the diagnosis pointed at is the one that moved: more people start on every page. Commercial more than doubled visitor to lead. Security moved least, and fewer of the people who start it now finish. That is the next thing to fix.",
      pending: "Static caravans, boats and CCTV are built and waiting for traffic.",
      note: "How it's counted. Visitors, starts and leads are the same people: the ones analytics sees after they accept cookies. The commercial baseline is a floor, because some old leads came through a shared contact form that never recorded the page, so the real gain is smaller. The vehicle baseline is small, 96 visits and 6 leads. Security has 23 leads so far."
    },
    closing: {
      nextProject: "Next project",
      footnote:
        "Figures rounded. Screenshots of the live pages, November 2026. The security page's hero image is hidden until its image rights are cleared."
    }
  },
  es: {
    hero: {
      tags: ["CRO", "Investigación de usuarios", "Landing pages"],
      title: "Un funnel, muchos clientes.",
      subtitle:
        "Después de la landing residencial, InstallPros quería páginas para empresas, vehículos y seguridad para el hogar. Construí cada una a partir de lo que esos clientes preguntan de verdad en el chat, sobre las piezas que la primera página ya tenía.",
      meta: [
        ["Rol", "Diseñador de Producto"],
        ["Periodo", "2026"],
        ["Alcance", "Investigación, UX/UI, front-end y analítica"]
      ],
      phones: [
        {
          ...SHOT.commercial,
          label: "Empresas",
          alt: "La página comercial en un móvil: el campo del código postal está bajo el titular, en la primera pantalla"
        },
        {
          ...SHOT.vehicles,
          label: "Vehículos",
          alt: "La página de vehículos en un móvil: el campo de la dirección está bajo el titular, en la primera pantalla"
        },
        {
          ...SHOT.security,
          label: "Seguridad para el hogar",
          alt: "La página de seguridad en un móvil: tres botones preguntan qué necesitas, alarma, cámaras o las dos"
        }
      ]
    },
    part01: {
      part: "Parte 01",
      label: "El diagnóstico",
      title: "Todos los funnels morían en la primera pregunta.",
      body: [
        "La web antigua tenía un formulario por segmento. En todos, la primera pregunta, el código postal, era donde se iba la mayoría: el 84% de los abandonos en residencial, el 78% en comercial y el 89% en seguridad.",
        "Cuanto más específico el producto, menos gente empezaba, y más terminaban de los que empezaban. La palanca era conseguir que la gente empezara, no ayudarla a terminar."
      ],
      figureLabel: "Dónde se iba la gente en los formularios antiguos",
      legend: ["La pregunta del código postal", "Todas las demás preguntas"],
      dropoff: [
        { label: "Residencial", share: 84, value: "84%" },
        { label: "Comercial", share: 78, value: "78%" },
        { label: "Seguridad", share: 89, value: "89%" }
      ],
      figureNote: "Porcentaje de todos los abandonos en el formulario antiguo de cada segmento, por pregunta."
    },
    part02: {
      part: "Parte 02",
      label: "Leer los chats",
      title: "Cada página responde lo que preguntan sus clientes, en el orden en que lo preguntan.",
      intro:
        "Leí y clasifiqué 1.932 chats de clientes, y antes de dibujar nada le mandé al cliente una lista corta de preguntas abiertas por segmento.",
      segments: [
        {
          kicker: "Empresas",
          statement: "Preguntan quién tiene que aprobar la instalación y qué va a funcionar con ella.",
          body: "La página comercial tiene un dossier para quien tenga que dar el visto bueno, los sectores a los que da servicio y logos de clientes. La mitad de sus visitas llegan desde ordenador, así que está pensada para los dos."
        },
        {
          kicker: "Vehículos",
          statement: "No se van por el precio. Se atascan en el proceso.",
          body: "Solo uno de doce presupuestos se perdió por precio. De 30 chats de vehículos y barcos, 14 estaban parados esperando una foto del techo, una propuesta de montaje o una respuesta. Así que la página explica dónde se instala, cómo se fija, si es fija o desmontable y cómo se alimenta, y pide la foto desde el principio."
        },
        {
          kicker: "Seguridad para el hogar",
          statement: "Partió de las cinco preguntas que el equipo de ventas hace en cada llamada.",
          body: "El primer paso pregunta qué necesitas: alarma, cámaras o las dos, con una entrada para “algo dejó de funcionar”."
        }
      ],
      leaveOutTitle: "Lo que cada página deja fuera importa igual.",
      leaveOut: [
        "La página de vehículos se clonó de la comercial y perdió los logos, los sectores y el dossier de aprobación, porque nadie con una autocaravana los pidió. La página de seguridad deja fuera todas las afirmaciones que el cliente todavía no podía confirmar."
      ],
      figureLabel: "Comercial → Vehículos",
      clone: [
        {
          heading: "Se fue",
          tone: "removed",
          items: ["Logos de clientes", "Sectores", "Dossier de aprobación", "El argumento de velocidad para un local fijo"]
        },
        {
          heading: "Se quedó",
          tone: "kept",
          items: ["El formulario en el hero", "Reseñas", "Mapa de cobertura", "Preguntas frecuentes"]
        },
        {
          heading: "Se añadió desde los chats",
          tone: "added",
          items: [
            "Una instalación terminada, justo bajo el hero",
            "Cómo se fija: sin ventosas, cable oculto",
            "Fija o desmontable",
            "Alimentación, sin enchufe y conectado a red",
            "Presupuesto a partir de dos fotos",
            "El plan en la carretera"
          ]
        }
      ],
      figureNote:
        "La página de vehículos empezó como una copia de la comercial. Sección por sección: lo que se quedó, lo que se fue y lo que añadieron los chats."
    },
    part03: {
      part: "Parte 03",
      label: "Empezar en el hero",
      title: "Lo primero que hace una visita es empezar.",
      body: [
        "Cada página pone la primera pregunta del formulario en el hero, para que lo primero que haga una visita sea empezar. En empresas y vehículos es el código postal o la dirección. En seguridad es un toque: alarma, cámaras o las dos.",
        "Están construidas con las mismas piezas que la página residencial, así que un segmento nuevo es sobre todo contenido nuevo: entre un 15% y un 41% de código nuevo por página."
      ]
    },
    part04: {
      part: "Parte 04",
      label: "Resultados",
      title: "El inicio del formulario subió en todas las páginas.",
      intro:
        "Tráfico de Google Ads, desde el día en que cada página empezó a recibir tráfico de pago hasta el 16 de noviembre de 2026. Las cifras antiguas son del formulario de cada segmento en la web antigua.",
      legend: ["Formulario antiguo", "Página nueva"],
      caption: "Cada página de segmento frente a su propio formulario antiguo, métrica por métrica.",
      results: [
        {
          segment: "Comercial",
          metrics: [
            { metric: "Inicio de formulario", gloss: "visitas que tocan el primer campo", before: "24,3%", after: "56,3%" },
            { metric: "Finalización", gloss: "leads ÷ formularios empezados", before: "31,3%", after: "32,8%" },
            { metric: "Visita → lead", gloss: "la cifra principal", before: "7,6%", after: "18,4%" }
          ]
        },
        {
          segment: "Vehículos",
          metrics: [
            { metric: "Inicio de formulario", gloss: "visitas que tocan el primer campo", before: "10,4%", after: "32,3%" },
            { metric: "Visita → lead", gloss: "la cifra principal", before: "6,3%", after: "10,2%" }
          ]
        },
        {
          segment: "Seguridad para el hogar (alarmas Ajax)",
          metrics: [
            { metric: "Inicio de formulario", gloss: "visitas que tocan el primer campo", before: "17,4%", after: "26,6%" },
            { metric: "Finalización", gloss: "leads ÷ formularios empezados", before: "35,9%", after: "30,3%" },
            { metric: "Visita → lead", gloss: "la cifra principal", before: "6,3%", after: "8,0%" }
          ]
        }
      ],
      pull: "El paso que señalaba el diagnóstico es el que se movió: en todas las páginas empieza más gente. Comercial más que duplicó la conversión de visita a lead. Seguridad es la que menos se movió, y ahora termina una parte menor de los que empiezan. Eso es lo siguiente que hay que arreglar.",
      pending: "Las páginas de caravanas estáticas, barcos y CCTV están construidas y esperando tráfico.",
      note: "Cómo se cuenta. Visitas, inicios y leads son las mismas personas: las que ve la analítica después de aceptar cookies. La base de comercial es un mínimo, porque algunos leads antiguos llegaban por un formulario de contacto compartido que nunca registraba la página, así que la mejora real es menor. La base de vehículos es pequeña: 96 visitas y 6 leads. Seguridad lleva 23 leads por ahora."
    },
    closing: {
      nextProject: "Siguiente proyecto",
      footnote:
        "Cifras redondeadas. Capturas de las páginas en vivo, noviembre de 2026. La imagen del hero de seguridad está oculta hasta que se aclaren sus derechos de imagen."
    }
  }
};
