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
  cover: { src: `${IMG}/cover-2.webp`, width: 2400, height: 1500 },
  tokens: { src: `${IMG}/tokens.webp`, width: 2320, height: 1257 },
  stat: { src: `${IMG}/stat.webp`, width: 1904, height: 694 },
  pills: { src: `${IMG}/status-pills.webp`, width: 1174, height: 216 },
  overview: { src: `${IMG}/overview-2.webp`, width: 2400, height: 1500 },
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

/** One interaction demo: the decision in words, the demo itself is live. */
export type InteractionRow = { kicker: string; statement: string; body: string };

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
    /** `**bold**` and `` `code` `` are rendered inline. */
    body: string[];
    /** In order: button, select, switch, field, curve. */
    demos: InteractionRow[];
    stage: { editorial: string; product: string; system: string; browser: string; play: string };
    reducedMotion: string;
  };
  part04: {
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
  part05: {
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
      label: "How it responds",
      title: "Every state is designed, not left to the browser.",
      body: [
        "Hover, keyboard focus, open, selected, error: each state is part of the component, and holds in both densities. Colour changes take `--motion-quick`, 200 ms, with no curve, because a fade that short doesn't show one. In Editorial, anything that moves or resizes takes one curve, `cubic-bezier(0.16, 1, 0.3, 1)`.",
        "Below, the system's components rebuilt on this page with the same tokens and timings. Hover them, click them, or reach them with Tab."
      ],
      demos: [
        {
          kicker: "Fig. 05 · Button",
          statement: "Hover darkens the fill instead of fading it, so the button keeps its weight on any background.",
          body: "The focus ring only shows from the keyboard: solid, set off from the button, in the neutral selection colour, because a red ring on a red button can't be read. Press Tab to see it."
        },
        {
          kicker: "Fig. 06 · Select",
          statement: "The list fades in 4 px below the field, on the one shadow made for dropdowns.",
          body: "Dropdowns are the only layer with no dark backdrop behind them, so the shadow does the separating. The tick has its space kept, so the label never shifts when the value changes. Arrow keys move, Enter picks, and Escape closes and returns focus to the field."
        },
        {
          kicker: "Fig. 07 · Switch",
          statement: "On is the selection colour, never green or brand red.",
          body: "The thumb's position carries the state; the colour only reinforces it. Off is a mid grey, so the track keeps 3:1 contrast against the page. The label says what the switch controls, and the switch itself announces whether it's on, instead of writing the state into its name."
        },
        {
          kicker: "Fig. 08 · Field",
          statement: "Focus darkens the border and adds a soft ring. An error turns both red, and is announced, not only shown.",
          body: "The text stays at 16 px in both densities: below that, iOS zooms the whole page when a field takes focus."
        },
        {
          kicker: "Fig. 09 · The curve",
          statement: "Anything that moves does most of its travel early, then settles gently.",
          body: "Cards on the landing pages lift 5 px over 450 ms on this curve. The browser's own ease-out is flatter and makes the same 450 ms feel slow. Play both to compare."
        }
      ],
      stage: {
        editorial: "Editorial",
        product: "Product",
        system: "The system's curve",
        browser: "The browser's ease-out",
        play: "Play"
      },
      reducedMotion:
        "With reduced motion turned on in the operating system, every transition collapses to 0.01 ms, here and in the system."
    },
    part04: {
      part: "Part 04",
      label: "The system builds the dashboard",
      title: "The main screens are made from the same components, in code and in Figma.",
      overviewAlt:
        "The dashboard Overview: the date range top right, leads, visitors and visitor to lead rate with their change, a chart against the period before, and leads by landing page",
      overviewCaption: {
        lead: "Fig. 10 · Overview.",
        body: "Built almost entirely from the system's components."
      },
      body: "26 of the dashboard's 30 files are built on the system. In Figma, the sidebar, the lead row and the lead panel became components before they became screens, so a new screen is assembled rather than drawn.",
      leadsAlt:
        "The Leads table: a search, filters for status, service and date, and rows with score, name, contact, city, service, date and status",
      panelAlt:
        "A lead's panel open over the Leads table: contact, address, property, photos, property intelligence and attribution",
      pairCaption: { lead: "Fig. 11 and 12 · Leads, and an open lead." }
    },
    part05: {
      part: "Part 05",
      label: "How it stays true",
      title: "A system nobody can read, or one that claims more than it does, stops being used.",
      alt: "The Button page in the documentation: which products it belongs to, where it is in production, and its variants in the dashboard and landing page densities",
      caption: {
        lead: "Fig. 13 · The documentation.",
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
          body: "15 of the system's 42 files do not reach a screen yet. The documentation says so on every page, but the next component is worth less than using the ones that exist."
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
      label: "Cómo responde",
      title: "Cada estado está diseñado, no se deja al navegador.",
      body: [
        "Hover, foco de teclado, abierto, seleccionado, error: cada estado es parte del componente y se mantiene en las dos densidades. Los cambios de color tardan `--motion-quick`, 200 ms, sin curva, porque en un fundido tan corto no se nota. En Editorial, todo lo que se mueve o cambia de tamaño usa una sola curva, `cubic-bezier(0.16, 1, 0.3, 1)`.",
        "Abajo, componentes del sistema reconstruidos en esta página con los mismos tokens y tiempos. Pasa el ratón, haz clic o recórrelos con Tab."
      ],
      demos: [
        {
          kicker: "Fig. 05 · Botón",
          statement: "El hover oscurece el relleno en vez de volverlo transparente, así el botón no pierde peso sobre ningún fondo.",
          body: "El anillo de foco solo aparece con el teclado: sólido, separado del botón y en el color neutro de selección, porque un anillo rojo sobre un botón rojo no se lee. Pulsa Tab para verlo."
        },
        {
          kicker: "Fig. 06 · Select",
          statement: "La lista aparece con un fundido, 4 px por debajo del campo, sobre la única sombra pensada para desplegables.",
          body: "Los desplegables son la única capa sin un fondo oscuro detrás, así que es la sombra la que separa. El check tiene su espacio reservado, así el texto no se mueve cuando cambia el valor. Las flechas mueven, Enter elige y Escape cierra y devuelve el foco al campo."
        },
        {
          kicker: "Fig. 07 · Switch",
          statement: "Encendido usa el color de selección, nunca verde ni rojo de marca.",
          body: "La posición del círculo dice el estado y el color solo lo refuerza. Apagado es un gris medio, para que el riel mantenga un contraste de 3:1 con la página. La etiqueta dice qué controla, y es el propio switch el que anuncia si está encendido, en vez de escribir el estado en su nombre."
        },
        {
          kicker: "Fig. 08 · Campo",
          statement: "El foco oscurece el borde y suma un anillo suave. Un error vuelve rojos los dos, y se anuncia, no solo se ve.",
          body: "El texto se queda en 16 px en las dos densidades: por debajo de eso, iOS hace zoom en toda la página cuando un campo recibe el foco."
        },
        {
          kicker: "Fig. 09 · La curva",
          statement: "Todo lo que se mueve hace casi todo su recorrido al principio y después se asienta despacio.",
          body: "Las tarjetas de las landings suben 5 px en 450 ms con esta curva. El ease-out del navegador es más plano y hace que los mismos 450 ms se sientan lentos. Reprodúcelas para comparar."
        }
      ],
      stage: {
        editorial: "Editorial",
        product: "Product",
        system: "La curva del sistema",
        browser: "El ease-out del navegador",
        play: "Reproducir"
      },
      reducedMotion:
        "Con el movimiento reducido activado en el sistema operativo, cada transición baja a 0,01 ms, aquí y en el sistema."
    },
    part04: {
      part: "Parte 04",
      label: "El sistema construye el panel",
      title: "Las pantallas principales están hechas con los mismos componentes, en código y en Figma.",
      overviewAlt:
        "La Overview del panel: el rango de fechas arriba a la derecha, leads, visitantes y tasa de visitante a lead con su cambio, un gráfico contra el período anterior y los leads por landing",
      overviewCaption: {
        lead: "Fig. 10 · Overview.",
        body: "Hecha casi por completo con componentes del sistema."
      },
      body: "26 de los 30 archivos del panel están construidos con el sistema. En Figma, el menú lateral, la fila de lead y el panel de un lead se hicieron componentes antes que pantallas, así que cada pantalla nueva se arma en vez de dibujarse.",
      leadsAlt:
        "La tabla de Leads: un buscador, filtros por estado, servicio y fecha, y filas con puntuación, nombre, contacto, ciudad, servicio, fecha y estado",
      panelAlt:
        "El panel de un lead abierto sobre la tabla de Leads: contacto, dirección, propiedad, fotos, información de la propiedad y atribución",
      pairCaption: { lead: "Fig. 11 y 12 · Leads, y un lead abierto." }
    },
    part05: {
      part: "Parte 05",
      label: "Cómo se mantiene",
      title: "Un sistema que nadie puede leer, o que dice más de lo que hace, deja de usarse.",
      alt: "La página del botón en la documentación: a qué productos pertenece, dónde está en producción y sus variantes en las densidades del panel y de las landings",
      caption: {
        lead: "Fig. 13 · La documentación.",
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
          body: "15 de los 42 archivos del sistema todavía no llegan a ninguna pantalla. La documentación lo dice en cada página, pero el próximo componente vale menos que usar los que ya existen."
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
