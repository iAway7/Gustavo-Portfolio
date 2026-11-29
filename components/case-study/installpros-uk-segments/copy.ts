import type { ComparisonSide } from "@/components/case-study/installpros-uk/comparison-panel";
import type {
  DropoffRow,
  Segment,
  SegmentResult
} from "@/components/case-study/installpros-uk-segments/figures";
import type { Locale } from "@/lib/i18n";

const IMG = "/projects/installpros-uk-segments";

/**
 * Captures of the live pages, November 2026. Phones are the first screen at
 * 390 × 664 CSS px, 2×; old and new share that size so each pair lines up.
 * The new security capture has the Ajax hero render hidden: its image rights
 * are still open.
 */
export const SHOT = {
  heroDesktop: { src: `${IMG}/hero-commercial-desktop.webp`, width: 2200, height: 1418 },
  oldCommercial: { src: `${IMG}/old-commercial-phone.webp`, width: 780, height: 1328 },
  oldVehicles: { src: `${IMG}/old-vehicles-phone.webp`, width: 780, height: 1328 },
  oldSecurity: { src: `${IMG}/old-security-phone.webp`, width: 780, height: 1328 },
  newCommercial: { src: `${IMG}/hero-commercial-phone.webp`, width: 780, height: 1328 },
  newVehicles: { src: `${IMG}/hero-vehicles-phone.webp`, width: 780, height: 1328 },
  newSecurity: { src: `${IMG}/hero-security-phone.webp`, width: 780, height: 1328 },
  systems: { src: `${IMG}/commercial-systems.webp`, width: 2400, height: 1362 },
  fitted: { src: `${IMG}/vehicles-fitted.webp`, width: 1800, height: 1943 },
  sensors: { src: `${IMG}/security-sensors.webp`, width: 2400, height: 1913 }
} as const;

type Copy = {
  hero: {
    tags: string[];
    title: string;
    subtitle: string;
    meta: [string, string][];
    url: string;
    alt: string;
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
    segments: Segment[];
  };
  part03: {
    part: string;
    label: string;
    title: string;
    body: string[];
    pairs: [ComparisonSide, ComparisonSide][];
    reuse: string;
  };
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
      url: "get.installpros.co.uk/commercial-starlink-installation",
      alt: "The commercial landing I built: “What is unreliable internet costing your business?” with the postcode field under it"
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
          body: "The commercial page has a pack for whoever has to sign it off, the sectors it serves and client logos. Half its visitors are on a desktop, so it's laid out for both.",
          shot: {
            ...SHOT.systems,
            lead: "What it will run",
            body: "Six systems a business already runs, from card machines to VPNs, because 51 of 178 business chats asked whether their kit would work.",
            alt: "Commercial page section “Built around the systems you already use”: payments, Wi-Fi, CCTV, phones, VPNs and multiple buildings"
          }
        },
        {
          kicker: "Vehicles",
          statement: "Don't leave over price. They stall on process.",
          body: "Only one of twelve quotes was lost on price. Of 30 vehicle and boat chats, 14 were stuck waiting on a roof photo, a fitting proposal or a reply. So the page explains where it's fitted, how it's fixed, permanent or removable, and power, and asks for the photo up front.",
          added: {
            heading: "Added from the chats",
            items: [
              "A finished install, right under the hero",
              "How it's fixed: no suction cups, hidden cable",
              "Permanent or removable",
              "Power, off grid and on hook-up",
              "Quoted from two photos",
              "The plan on the road"
            ]
          },
          shot: {
            ...SHOT.fitted,
            lead: "How it's fixed, and what powers it",
            body: "Each title answers a fear from the chats, not a part: “No suction cups”, “Hidden cable, no leaks”. Then permanent or removable, with a recommendation.",
            alt: "Vehicle page section “Fitted like it came with the vehicle”: six fitting answers, then permanent or removable side by side"
          }
        },
        {
          kicker: "Home security",
          statement: "Started from the five questions the sales team asks on every call.",
          body: "The first step asks what you need: an alarm, cameras or both, with a way in for “something stopped working”.",
          shot: {
            ...SHOT.sensors,
            lead: "How it protects",
            body: "The first of the five questions. The sensors fire one by one over a night scene, with a card for each under it, and the heading is in the sales lead's words.",
            alt: "Security page section “Know the second someone breaks in”: a living room at night with sensor alerts, over four sensor cards"
          }
        }
      ]
    },
    part03: {
      part: "Part 03",
      label: "Start in the hero",
      title: "The first thing a visitor does is begin.",
      body: [
        "Every page puts the first question of the form in the hero, so the first thing a visitor does is begin. The old pages each put it somewhere different: under the headline, at the bottom of the page, behind a button."
      ],
      pairs: [
        [
          {
            label: "Before · Commercial",
            figure: "Fig. 01",
            lead: "The postcode as a thin line",
            body: "The question was already in the first screen: a Paperform field drawn as a single line under the headline.",
            alt: "The old WordPress commercial page on a phone: the postcode field is a thin line under the headline",
            ...SHOT.oldCommercial
          },
          {
            label: "After · Commercial",
            figure: "Fig. 02",
            lead: "The same question, the page's own form",
            body: "The install type is already set to commercial, so nobody is asked what they want installed.",
            alt: "The new commercial page on a phone: a full postcode field under “Check Availability”",
            ...SHOT.newCommercial
          }
        ],
        [
          {
            label: "Before · Vehicles",
            figure: "Fig. 03",
            lead: "No form in sight",
            body: "A heading and a paragraph. The form was at the bottom of the page, about fourteen screens down.",
            alt: "The old WordPress car page on a phone: a heading and a long paragraph, no form",
            ...SHOT.oldVehicles
          },
          {
            label: "After · Vehicles",
            figure: "Fig. 04",
            lead: "The address under the headline",
            body: "The install type is preset and the service step skipped: they arrived from a vehicle ad on a vehicle page.",
            alt: "The new vehicle page on a phone: the address field under the headline",
            ...SHOT.newVehicles
          }
        ],
        [
          {
            label: "Before · Security",
            figure: "Fig. 05",
            lead: "A button to a pop-up",
            body: "“Get a quote!” opened a pop-up form, and the pop-up started with the postcode.",
            alt: "The old WordPress Ajax page on a phone: a headline and a “Get a quote!” button",
            ...SHOT.oldSecurity
          },
          {
            label: "After · Security",
            figure: "Fig. 06",
            lead: "One tap first",
            body: "Alarm, cameras or both, and the postcode after that. A link sends anyone whose system stopped working down the repair path.",
            alt: "The new security page on a phone: three buttons ask what you need, with a link for an existing system",
            ...SHOT.newSecurity
          }
        ]
      ],
      reuse:
        "They are built on the same parts as the residential page, so a new segment is mostly new content: between 15% and 41% new code per page."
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
        "Figures rounded. Screenshots of the old and new pages, both still live in November 2026. The new security page's hero image is hidden until its image rights are cleared."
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
      url: "get.installpros.co.uk/commercial-starlink-installation",
      alt: "La landing comercial que construí: “What is unreliable internet costing your business?” con el campo del código postal debajo"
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
          body: "La página comercial tiene un dossier para quien tenga que dar el visto bueno, los sectores a los que da servicio y logos de clientes. La mitad de sus visitas llegan desde ordenador, así que está pensada para los dos.",
          shot: {
            ...SHOT.systems,
            lead: "Qué va a funcionar con ella",
            body: "Seis sistemas que una empresa ya tiene, de los datáfonos a las VPN, porque 51 de 178 chats de empresas preguntaban si su equipo iba a funcionar.",
            alt: "Sección de la página comercial “Built around the systems you already use”: pagos, wifi, CCTV, teléfonos, VPN y varios edificios"
          }
        },
        {
          kicker: "Vehículos",
          statement: "No se van por el precio. Se atascan en el proceso.",
          body: "Solo uno de doce presupuestos se perdió por precio. De 30 chats de vehículos y barcos, 14 estaban parados esperando una foto del techo, una propuesta de montaje o una respuesta. Así que la página explica dónde se instala, cómo se fija, si es fija o desmontable y cómo se alimenta, y pide la foto desde el principio.",
          added: {
            heading: "Se añadió desde los chats",
            items: [
              "Una instalación terminada, justo bajo el hero",
              "Cómo se fija: sin ventosas, cable oculto",
              "Fija o desmontable",
              "Alimentación, sin enchufe y conectado a red",
              "Presupuesto a partir de dos fotos",
              "El plan en la carretera"
            ]
          },
          shot: {
            ...SHOT.fitted,
            lead: "Cómo se fija y de dónde saca la corriente",
            body: "Cada título responde a un miedo de los chats, no a una pieza: “No suction cups”, “Hidden cable, no leaks”. Después, fija o desmontable, con una recomendación.",
            alt: "Sección de la página de vehículos “Fitted like it came with the vehicle”: seis respuestas sobre el montaje y, debajo, fija o desmontable lado a lado"
          }
        },
        {
          kicker: "Seguridad para el hogar",
          statement: "Partió de las cinco preguntas que el equipo de ventas hace en cada llamada.",
          body: "El primer paso pregunta qué necesitas: alarma, cámaras o las dos, con una entrada para “algo dejó de funcionar”.",
          shot: {
            ...SHOT.sensors,
            lead: "Cómo protege",
            body: "La primera de las cinco preguntas. Los sensores saltan uno a uno sobre una escena nocturna, con una tarjeta para cada uno debajo, y el titular está en las palabras del responsable de ventas.",
            alt: "Sección de la página de seguridad “Know the second someone breaks in”: un salón de noche con alertas de sensores, sobre cuatro tarjetas"
          }
        }
      ]
    },
    part03: {
      part: "Parte 03",
      label: "Empezar en el hero",
      title: "Lo primero que hace una visita es empezar.",
      body: [
        "Cada página pone la primera pregunta del formulario en el hero, para que lo primero que haga una visita sea empezar. Las páginas antiguas la ponían cada una en un sitio distinto: bajo el titular, al final de la página, detrás de un botón."
      ],
      pairs: [
        [
          {
            label: "Antes · Comercial",
            figure: "Fig. 01",
            lead: "El código postal como una línea fina",
            body: "La pregunta ya estaba en la primera pantalla: un campo de Paperform dibujado como una sola línea bajo el titular.",
            alt: "La página comercial antigua de WordPress en un móvil: el campo del código postal es una línea fina bajo el titular",
            ...SHOT.oldCommercial
          },
          {
            label: "Después · Comercial",
            figure: "Fig. 02",
            lead: "La misma pregunta, en el formulario propio",
            body: "El tipo de instalación ya viene marcado como comercial, así que nadie tiene que decir qué quiere instalar.",
            alt: "La página comercial nueva en un móvil: un campo de código postal completo bajo “Check Availability”",
            ...SHOT.newCommercial
          }
        ],
        [
          {
            label: "Antes · Vehículos",
            figure: "Fig. 03",
            lead: "Ni rastro del formulario",
            body: "Un titular y un párrafo. El formulario estaba al final de la página, unas catorce pantallas más abajo.",
            alt: "La página antigua de WordPress para coches en un móvil: un titular y un párrafo largo, sin formulario",
            ...SHOT.oldVehicles
          },
          {
            label: "Después · Vehículos",
            figure: "Fig. 04",
            lead: "La dirección bajo el titular",
            body: "El tipo de instalación viene marcado y el paso del servicio se salta: llegaron desde un anuncio de vehículos a una página de vehículos.",
            alt: "La página de vehículos nueva en un móvil: el campo de la dirección bajo el titular",
            ...SHOT.newVehicles
          }
        ],
        [
          {
            label: "Antes · Seguridad",
            figure: "Fig. 05",
            lead: "Un botón que abre un pop-up",
            body: "“Get a quote!” abría un formulario en un pop-up, y el pop-up empezaba por el código postal.",
            alt: "La página antigua de WordPress de Ajax en un móvil: un titular y un botón “Get a quote!”",
            ...SHOT.oldSecurity
          },
          {
            label: "Después · Seguridad",
            figure: "Fig. 06",
            lead: "Primero, un toque",
            body: "Alarma, cámaras o las dos, y después el código postal. Un enlace lleva a quien tiene un sistema que dejó de funcionar al camino de reparación.",
            alt: "La página de seguridad nueva en un móvil: tres botones preguntan qué necesitas, con un enlace para un sistema existente",
            ...SHOT.newSecurity
          }
        ]
      ],
      reuse:
        "Están construidas con las mismas piezas que la página residencial, así que un segmento nuevo es sobre todo contenido nuevo: entre un 15% y un 41% de código nuevo por página."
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
        "Cifras redondeadas. Capturas de las páginas antiguas y nuevas, las dos todavía en línea en noviembre de 2026. La imagen del hero de la página de seguridad nueva está oculta hasta que se aclaren sus derechos de imagen."
    }
  }
};
