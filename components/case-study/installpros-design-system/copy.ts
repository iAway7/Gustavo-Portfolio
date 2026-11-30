import type { DecisionRow } from "@/components/case-study/installpros-uk/ledgers";
import type { Locale } from "@/lib/i18n";

const IMG = "/projects/installpros-design-system";

/**
 * Figures exported at 2x from the two design system Figma files, November
 * 2026. The cover is the /install-quote replica next to the dashboard
 * Overview; the docs figure is a capture of get.installpros.co.uk/design.
 * Every name, email, phone and address on the dashboard screens is invented.
 */
export const SHOT = {
  cover: { src: `${IMG}/cover.webp`, width: 2400, height: 1500 },
  tokens: { src: `${IMG}/tokens.webp`, width: 2320, height: 1257 },
  stat: { src: `${IMG}/stat.webp`, width: 1904, height: 694 },
  pills: { src: `${IMG}/status-pills.webp`, width: 1174, height: 216 },
  overview: { src: `${IMG}/overview.webp`, width: 2400, height: 1717 },
  leads: { src: `${IMG}/leads.webp`, width: 2400, height: 1633 },
  leadPanel: { src: `${IMG}/lead-panel.webp`, width: 2400, height: 1633 },
  docs: { src: `${IMG}/docs.webp`, width: 2400, height: 1417 }
} as const;

export const LINKS = {
  docs: "https://get.installpros.co.uk/design",
  figma: "https://www.figma.com/design/Y58ily8bl0ZDoPC2CTzIBu"
} as const;

/** "Fig. 02 · One name, two values." in ink, then the rest of the caption muted. */
export type Caption = { lead: string; body?: string };

/** One component, the decision it makes, and its figure. */
export type ComponentRow = {
  kicker: string;
  statement: string;
  body: string;
  alt: string;
  shot: keyof typeof SHOT;
};

type Copy = {
  openFull: string;
  hero: {
    tags: string[];
    title: string;
    subtitle: string;
    meta: [string, string][];
    links: { label: string; docs: string; figma: string };
    alt: string;
    caption: Caption;
  };
  part01: {
    part: string;
    label: string;
    title: string;
    /** `**bold**` and `` `code` `` are rendered inline. */
    body: string[];
    alt: string;
    caption: Caption;
  };
  part02: {
    part: string;
    label: string;
    title: string;
    components: ComponentRow[];
    emptyState: Caption;
  };
  part03: {
    part: string;
    label: string;
    title: string;
    overviewAlt: string;
    overviewCaption: Caption;
    body: string;
    leadsAlt: string;
    panelAlt: string;
    pairCaption: Caption;
  };
  part04: {
    part: string;
    label: string;
    title: string;
    alt: string;
    caption: Caption;
    rows: DecisionRow[];
  };
  stands: { title: string; body: string };
  differently: { title: string; rows: DecisionRow[] };
  closing: { nextProject: string; footnote: string };
};

export const COPY: Record<Locale, Copy> = {
  en: {
    openFull: "open full size",
    hero: {
      tags: ["Design System", "Figma", "Front-end"],
      title: "One system, two densities.",
      subtitle:
        "The InstallPros design system: one set of tokens that gives its landing pages and its lead dashboard the look each one needs.",
      meta: [
        ["Role", "Product Designer"],
        ["Timeline", "2026"],
        ["Scope", "Design system, Figma libraries, front-end, documentation"]
      ],
      links: { label: "Links", docs: "Live documentation", figma: "Landing pages Figma library" },
      alt: "An InstallPros landing page with the postcode field in its hero, and the lead dashboard's Overview in front of it",
      caption: {
        lead: "Fig. 01 · Two products, one system.",
        body: "A landing page and the lead dashboard, on the same set of tokens."
      }
    },
    part01: {
      part: "Part 01",
      label: "One name, two values",
      title: "The landing pages sell to strangers on a phone. The dashboard is worked at a desk.",
      body: [
        "InstallPros installs Starlink, cameras and alarms in the UK. In one codebase I designed and built its landing pages, which take the paid traffic, and the dashboard where every lead arrives. Eight in ten landing page visits come from a phone: they need large type, one action and room to breathe. The dashboard needs tables, filters and figures that line up.",
        "Instead of two systems, I made one with two densities. Each token has one name and two values: the landing pages read the **Editorial** density and the dashboard reads **Product**. Components are written once, and the density decides how they look."
      ],
      alt: "Six tokens, each with one name in code and a value per density. Typeface, --font-sans: Be Vietnam Pro on the landing pages, Geist on the dashboard. Body text, --text-body: 16 px and 14 px. Control height, --control: 48 px and 44 px. Corner radius, --radius: 12 px and 10 px. Button label, --button-case: uppercase bold and sentence case semibold. Action colour, --primary: brand red and near-black.",
      caption: {
        lead: "Fig. 02 · One name, two values.",
        body: "Typeface, body text, control height, radius, button and action colour. The code asks for `--control`; the density answers 48 or 44."
      }
    },
    part02: {
      part: "Part 02",
      label: "Each component, one decision",
      title: "The system decides once what nobody should have to decide on every screen.",
      components: [
        {
          kicker: "Fig. 03 · Stat",
          statement: "The colour says whether a change is good, not whether it went up.",
          body: "When less is better, like time to first contact, a drop shows in green. Always with an arrow and words, never colour alone.",
          alt: "Five Stat cards: leads up 12% in green, quote requests on mobile down 8% in red, landing pages live with no change, time to first contact down 18% in green next to “Lower is better”, and a 30-day total with no comparison",
          shot: "stat"
        },
        {
          kicker: "Fig. 04 · Status pills",
          statement: "Every lead status uses one shape: the word in the text colour and a small dot in the status colour.",
          body: "They pass AA, and the word carries the meaning.",
          alt: "Six status pills, each a word with a small coloured dot: New, Contacted, Quoted, Booked, Installed and Lost",
          shot: "pills"
        }
      ],
      emptyState: {
        lead: "Empty state.",
        body: "One component for every view with no data. The full-page version says what will appear there, not just that nothing has yet."
      }
    },
    part03: {
      part: "Part 03",
      label: "The system builds the dashboard",
      title: "The main screens are made from the same components, in code and in Figma.",
      overviewAlt:
        "The dashboard Overview: leads in the last 7 days with a 14-day chart, today and the last 30 days, and a table of leads by landing page",
      overviewCaption: {
        lead: "Fig. 05 · Overview.",
        body: "Built almost entirely from the system's components."
      },
      body: "27 of the dashboard's 30 files are built on the system. In Figma, the sidebar, the lead row and the lead panel became components before they became screens, so a new screen is assembled rather than drawn.",
      leadsAlt:
        "The Leads table: a search, filters for status, service and date, and rows with score, name, contact, city, service, date and status",
      panelAlt:
        "A lead's panel open over the Leads table: contact, address, property, photos, property intelligence and attribution",
      pairCaption: { lead: "Fig. 06 and 07 · Leads, and an open lead." }
    },
    part04: {
      part: "Part 04",
      label: "How it stays true",
      title: "A system nobody can read, or one that claims more than it does, stops being used.",
      alt: "The Button page in the documentation: which products it belongs to, where it is in production, and its variants in the dashboard and landing page densities",
      caption: {
        lead: "Fig. 08 · The documentation.",
        body: "The real Button, the same import production uses, in both densities."
      },
      rows: [
        {
          title: "Documentation that tells the truth.",
          body: "Every component has a page with the real component, when to use it, when not to, and accessibility notes. Under the title, two lines: which product it belongs to and which screens use it today, or that none do yet."
        },
        {
          title: "Two Figma libraries, one per product.",
          body: "Each with its own typeface, on the same names as the code. The code is the source; Figma is how people read it."
        },
        {
          title: "A check before every build.",
          body: "If a type size class can be dropped when it sits next to a colour, a bug that compiles and passes lint but only shows on screen, the build stops and production keeps the last good version."
        }
      ]
    },
    stands: {
      title: "Where it stands",
      body: "The dashboard is built on the system. The landing pages share its foundations: the tokens, the button and the field. The rest of each landing page was copied from the one before on purpose, because the main quote form took paid traffic all day and could not move. Next is bringing those forms into the system."
    },
    differently: {
      title: "What I'd do differently",
      rows: [
        {
          title: "Build for use, not for coverage.",
          body: "16 of the system's 41 files do not reach a screen yet. The documentation says so on every page, but the next component is worth less than using the ones that exist."
        },
        {
          title: "Check contrast on tinted backgrounds from day one.",
          body: "Success and error text on a light tint of its own colour fell short of AA, and I found it late."
        }
      ]
    },
    closing: {
      nextProject: "Next project",
      footnote: "Dashboard screens use invented data. Figures as of November 2026."
    }
  },
  es: {
    openFull: "abrir a tamaño completo",
    hero: {
      tags: ["Sistema de diseño", "Figma", "Front-end"],
      title: "Un sistema, dos densidades.",
      subtitle:
        "El sistema de diseño de InstallPros: un solo juego de tokens que da a sus landings y a su panel de leads el aspecto que cada uno necesita.",
      meta: [
        ["Rol", "Diseñador de Producto"],
        ["Periodo", "2026"],
        ["Alcance", "Sistema de diseño, librerías de Figma, front-end, documentación"]
      ],
      links: { label: "Enlaces", docs: "Documentación en vivo", figma: "Librería de Figma de las landings" },
      alt: "Una landing de InstallPros con el campo del código postal en el hero, y delante la Overview del panel de leads",
      caption: {
        lead: "Fig. 01 · Dos productos, un sistema.",
        body: "Una landing y el panel de leads, sobre el mismo juego de tokens."
      }
    },
    part01: {
      part: "Parte 01",
      label: "Un nombre, dos valores",
      title: "Las landings les venden a desconocidos desde el móvil. El panel se trabaja en un escritorio.",
      body: [
        "InstallPros instala Starlink, cámaras y alarmas en Reino Unido. En un mismo código diseñé y construí sus landings, que reciben el tráfico de pago, y el panel donde llega cada lead. Ocho de cada diez visitas a las landings llegan desde el móvil: necesitan letra grande, una sola acción y aire. El panel necesita tablas, filtros y cifras que se alinean.",
        "En vez de dos sistemas, hice uno con dos densidades. Cada token tiene un nombre y dos valores: las landings leen la densidad **Editorial** y el panel lee **Product**. Los componentes se escriben una vez, y la densidad decide cómo se ven."
      ],
      alt: "Seis tokens, cada uno con un nombre en el código y un valor por densidad. Tipografía, --font-sans: Be Vietnam Pro en las landings, Geist en el panel. Texto base, --text-body: 16 px y 14 px. Alto de los controles, --control: 48 px y 44 px. Radio, --radius: 12 px y 10 px. Texto del botón, --button-case: mayúsculas en negrita y tipo oración en seminegrita. Color de acción, --primary: rojo de marca y casi negro.",
      caption: {
        lead: "Fig. 02 · Un nombre, dos valores.",
        body: "Tipografía, texto base, alto de los controles, radio, botón y color de acción. El código pide `--control`; la densidad responde 48 o 44."
      }
    },
    part02: {
      part: "Parte 02",
      label: "Cada componente, una decisión",
      title: "El sistema decide una vez lo que nadie debería decidir en cada pantalla.",
      components: [
        {
          kicker: "Fig. 03 · Stat",
          statement: "El color dice si el cambio es bueno, no si subió.",
          body: "Cuando menos es mejor, como el tiempo hasta el primer contacto, una bajada se ve en verde. Siempre con flecha y texto, nunca solo color.",
          alt: "Cinco tarjetas Stat: los leads suben un 12% en verde, las solicitudes desde el móvil bajan un 8% en rojo, las landings activas sin cambios, el tiempo hasta el primer contacto baja un 18% en verde junto a “Lower is better”, y un total de 30 días sin comparación",
          shot: "stat"
        },
        {
          kicker: "Fig. 04 · Etiquetas de estado",
          statement: "Todos los estados de un lead usan una sola forma: la palabra en el color del texto y un punto pequeño con el color del estado.",
          body: "Pasan AA, y es la palabra la que lleva el significado.",
          alt: "Seis etiquetas de estado, cada una con una palabra y un punto de color: New, Contacted, Quoted, Booked, Installed y Lost",
          shot: "pills"
        }
      ],
      emptyState: {
        lead: "Estado vacío.",
        body: "Un solo componente para cada vista sin datos. La versión de página completa dice qué va a aparecer ahí, no solo que todavía no hay nada."
      }
    },
    part03: {
      part: "Parte 03",
      label: "El sistema construye el panel",
      title: "Las pantallas principales están hechas con los mismos componentes, en código y en Figma.",
      overviewAlt:
        "La Overview del panel: leads de los últimos 7 días con un gráfico de 14 días, hoy y los últimos 30 días, y una tabla de leads por landing",
      overviewCaption: {
        lead: "Fig. 05 · Overview.",
        body: "Hecha casi por completo con componentes del sistema."
      },
      body: "27 de los 30 archivos del panel están construidos con el sistema. En Figma, el menú lateral, la fila de lead y el panel de un lead se hicieron componentes antes que pantallas, así que cada pantalla nueva se arma en vez de dibujarse.",
      leadsAlt:
        "La tabla de Leads: un buscador, filtros por estado, servicio y fecha, y filas con puntuación, nombre, contacto, ciudad, servicio, fecha y estado",
      panelAlt:
        "El panel de un lead abierto sobre la tabla de Leads: contacto, dirección, propiedad, fotos, información de la propiedad y atribución",
      pairCaption: { lead: "Fig. 06 y 07 · Leads, y un lead abierto." }
    },
    part04: {
      part: "Parte 04",
      label: "Cómo se mantiene",
      title: "Un sistema que nadie puede leer, o que dice más de lo que hace, deja de usarse.",
      alt: "La página del botón en la documentación: a qué productos pertenece, dónde está en producción y sus variantes en las densidades del panel y de las landings",
      caption: {
        lead: "Fig. 08 · La documentación.",
        body: "El botón real, el mismo import que usa producción, en las dos densidades."
      },
      rows: [
        {
          title: "Documentación que dice la verdad.",
          body: "Cada componente tiene una página con el componente real, cuándo usarlo, cuándo no y notas de accesibilidad. Debajo del título, dos líneas: a qué producto pertenece y en qué pantallas está hoy, o que todavía no está en ninguna."
        },
        {
          title: "Dos librerías de Figma, una por producto.",
          body: "Cada una con su tipografía, sobre los mismos nombres que el código. El código manda; Figma es cómo la gente lo lee."
        },
        {
          title: "Una comprobación antes de cada build.",
          body: "Si una clase de tamaño de letra puede perderse al combinarse con un color, un fallo que compila y pasa el lint pero solo se ve en pantalla, el build se detiene y producción se queda con la última versión buena."
        }
      ]
    },
    stands: {
      title: "Dónde está hoy",
      body: "El panel está construido sobre el sistema. Las landings comparten sus fundamentos: los tokens, el botón y el campo. El resto de cada landing se copió de la anterior a propósito, porque el formulario principal recibía tráfico de pago todo el día y no podía moverse. Lo siguiente es llevar esos formularios al sistema."
    },
    differently: {
      title: "Qué haría distinto",
      rows: [
        {
          title: "Construir para que se use, no para cubrirlo todo.",
          body: "16 de los 41 archivos del sistema todavía no llegan a ninguna pantalla. La documentación lo dice en cada página, pero el próximo componente vale menos que usar los que ya existen."
        },
        {
          title: "Revisar el contraste sobre fondos teñidos desde el primer día.",
          body: "El texto de éxito y de error sobre un tinte de su propio color no llegaba a AA, y lo encontré tarde."
        }
      ]
    },
    closing: {
      nextProject: "Siguiente proyecto",
      footnote: "Las pantallas del panel usan datos inventados. Cifras a noviembre de 2026."
    }
  }
};
