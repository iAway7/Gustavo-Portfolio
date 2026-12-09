import type { ComparisonSide } from "@/components/case-study/installpros-uk/comparison-panel";
import type {
  FailureRow,
  Measure,
  PhoneShot,
  BrandPromise,
  StepStage
} from "@/components/case-study/faxies/figures";
import type { Locale } from "@/lib/i18n";

const IMG = "/projects/faxies";

/**
 * Captures from the test environment, December 2026: test data, a simulated
 * fax line and fictional 555-01xx numbers. Desktop is 1440 × 928 CSS px and
 * phones 390 px wide, both at 2×. The phone figures are faxies.com in a
 * phone's browser; the iPhone app has its own case, faxies-iphone.
 */
export const SHOT = {
  home: { src: `${IMG}/home-desktop.webp`, width: 2200, height: 1418 },
  sendStep: { src: `${IMG}/send-step-desktop.webp`, width: 2200, height: 1418 },
  delivered: { src: `${IMG}/delivered-desktop.webp`, width: 2200, height: 1418 },
  receipt: { src: `${IMG}/receipt-desktop.webp`, width: 2200, height: 1418 },
  dashboard: { src: `${IMG}/dashboard-desktop.webp`, width: 2200, height: 1418 },
  reviewBefore: { src: `${IMG}/review-before-phone.webp`, width: 780, height: 990 },
  reviewAfter: { src: `${IMG}/review-after-phone.webp`, width: 780, height: 990 },
  sending: { src: `${IMG}/sending-phone.webp`, width: 780, height: 1328 },
  retrying: { src: `${IMG}/retrying-phone.webp`, width: 780, height: 1328 }
} as const;

type Frame = { url: string; alt: string; lead: string; body: string };

type Copy = {
  hero: {
    tags: string[];
    title: string;
    subtitle: string;
    /** Label, value and, for a value that is a link, where it goes. */
    meta: [string, string, string?][];
    url: string;
    alt: string;
  };
  part01: {
    part: string;
    label: string;
    title: string;
    body: string[];
    figureLabel: string;
    promises: BrandPromise[];
  };
  part02: {
    part: string;
    label: string;
    title: string;
    intro: string;
    figureLabel: string;
    stages: StepStage[];
    step: Frame;
    pair: [ComparisonSide, ComparisonSide];
    guest: string;
  };
  part03: {
    part: string;
    label: string;
    title: string;
    body: string[];
    figureLabel: string;
    failures: FailureRow[];
    phones: PhoneShot[];
    pull: string;
  };
  part04: {
    part: string;
    label: string;
    title: string;
    body: string[];
    receipt: Frame;
    delivered: Frame;
    dashboard: Frame;
  };
  part05: {
    part: string;
    label: string;
    title: string;
    body: string[];
    measures: Measure[];
    rule: { lead: string; body: string };
  };
  closing: {
    nextProject: string;
    footnote: string;
  };
};

export const COPY: Record<Locale, Copy> = {
  en: {
    hero: {
      tags: ["0 to 1", "Product Design", "UX Writing"],
      title: "Pay per fax. Proof it landed.",
      subtitle:
        "Faxies is an online fax service for the US. I took it from brief to launch and led product and design around three promises: the price before anything else, a charge only if the fax arrives, and proof that it did.",
      meta: [
        ["Role", "Product & design lead"],
        ["Timeline", "Oct – Nov 2026"],
        ["Scope", "Product, UX/UI, UX writing, brand"],
        ["Live", "faxies.com", "https://faxies.com"]
      ],
      url: "faxies.com",
      alt: "The Faxies home page: “Pay per fax. Proof it landed.” next to a card that asks for the fax number and the document, at $2.99"
    },
    part01: {
      part: "Part 01",
      label: "The brief",
      title: "People who fax once a month don't want a subscription.",
      body: [
        "Faxies is for people who send a fax now and then: to the IRS, a doctor, an insurer or a bank, often in a hurry and from a phone. The starting point was a product brief for an online fax service, and it named what was going wrong: an account before anything else, and a price hidden behind a trial that turned into a subscription.",
        "Reviews of online fax services repeat two complaints: charges nobody expected, and faxes marked as sent that never arrived. So Faxies makes three promises, and every screen has to keep them."
      ],
      figureLabel: "Three promises, and the line on screen that keeps each one",
      promises: [
        {
          promise: "The price before anything else",
          line: "$2.99 for up to 25 pages · No subscription",
          where: "On the home page, before an account or a card. Plans are optional, never required."
        },
        {
          promise: "A charge only if it arrives",
          line: "We hold $2.99 now and charge it only if your fax is delivered.",
          where: "On the card page. If every retry fails, the hold is released, so there is no refund to wait for."
        },
        {
          promise: "Proof that it landed",
          line: "3 of 3 pages delivered.",
          where: "On a delivery receipt, with only what the fax network reports, and as a PDF."
        }
      ]
    },
    part02: {
      part: "Part 02",
      label: "Sending",
      title: "Six steps became three.",
      intro:
        "The first version gave each thing its own screen. Over three weeks, every step that only repeated another was folded into it.",
      figureLabel: "The steps in the progress bar, version by version",
      stages: [
        {
          count: "6 steps",
          date: "7 Oct",
          steps: ["Recipient", "Document", "Cover", "Review", "Send", "Status"],
          note: "One screen for each thing to decide, and one to watch."
        },
        {
          count: "5 steps",
          date: "11 Oct",
          steps: ["Recipient", "Document", "Cover", "Review", "Send"],
          note: "Status leaves the bar: it is the result of the flow, not a step in it."
        },
        {
          count: "4 steps",
          date: "26 Oct",
          steps: ["Recipient", "Document", "Cover", "Review and send"],
          note: "Review and pay become one screen. “Continue · $2.99” looked as if it charged, and the review repeated what you had just typed."
        },
        {
          count: "3 steps",
          date: "28 Oct",
          steps: ["Your fax", "Cover page", "Review and send"],
          note: "The number and the documents share one screen, the same pair the home page card asks for."
        }
      ],
      step: {
        url: "faxies.com/send",
        alt: "Step 1 of 3, “Send a fax”: the fax number already checked, an optional recipient name and the place to add documents",
        lead: "Step 1, “Your fax”",
        body: "The number is checked and read back: “We'll send your fax to (212) 555-0100.” Continue is never disabled. If something is missing, it says what."
      },
      pair: [
        {
          label: "Web on a phone · Before, October",
          figure: "Fig. 01",
          lead: "A price card and a list of promises",
          body: "The old review closed on a total and “What's included”, and one fax covered 5 pages.",
          alt: "The old review screen of faxies.com on a phone: a total card for 2 pages at $2.99 and a “What's included” list",
          ...SHOT.reviewBefore
        },
        {
          label: "Web on a phone · After, now",
          figure: "Fig. 02",
          lead: "Every line can be changed in place",
          body: "Recipient, document and cover page, each with “Change”, then the total: “Charged only if delivered.” One fax now covers 25 pages.",
          alt: "The current review screen of faxies.com on a phone: rows for recipient, document and cover page, each with a Change link, and the total",
          ...SHOT.reviewAfter
        }
      ],
      guest:
        "No account is needed to send. A guest pays with an email address, and the fax is saved to an account with no password, the way a shop lets you check out as a guest."
    },
    part03: {
      part: "Part 03",
      label: "When it fails",
      title: "Every failure says what happened to your money.",
      body: [
        "A fax fails in ways a web form never does: the line is busy, the machine doesn't answer, a person picks up. A busy line or no answer is retried twice, two minutes apart, at no charge.",
        "Every outcome follows the same rule: what happened, what we're doing about it, and what you pay. The last sentence is always about money."
      ],
      figureLabel: "What the status page says, word for word",
      failures: [
        {
          when: "Busy, retrying",
          says: "The line was busy.",
          money: "We'll retry 2 more times at no extra charge."
        },
        {
          when: "Busy three times",
          says: "The line was busy after 3 tries.",
          money: "You weren't charged."
        },
        {
          when: "No answer",
          says: "The fax machine didn't answer after 3 tries.",
          money: "You weren't charged."
        },
        {
          when: "A person picked up",
          says: "The number answered, but it isn't a fax machine.",
          money: "You weren't charged."
        },
        {
          when: "No final word from the network",
          says: "We couldn't confirm that your fax went through, though it may have reached the recipient.",
          money: "You weren't charged."
        }
      ],
      phones: [
        {
          label: "Web on a phone · Sending",
          figure: "Fig. 03",
          lead: "The money line comes first",
          body: "“We'll charge $2.99 only if it's delivered.” Then: you can leave, an email will follow.",
          alt: "A fax being sent, on faxies.com on a phone: a timeline from Queued to Sending, and the line about the $2.99 charge",
          ...SHOT.sending
        },
        {
          label: "Web on a phone · Busy line",
          figure: "Fig. 04",
          lead: "A retry, not an error",
          body: "The timeline shows the next try and its time. The card stays on hold, not charged.",
          alt: "A fax retrying on faxies.com on a phone: “The line was busy. We'll retry 2 more times at no extra charge.”",
          ...SHOT.retrying
        }
      ],
      pull: "Nobody reads a fax failure calmly. So the screen never makes them work out whether they paid."
    },
    part04: {
      part: "Part 04",
      label: "Proof",
      title: "The receipt says only what the fax network reports.",
      body: [
        "Fax networks report totals, not page by page. An early mockup gave every page its own time; it went, because the product would have had to invent it.",
        "The receipt keeps what is real: the pages delivered, when, how long the transmission took and how many attempts it needed. It also says what “Delivered” means: the receiving machine accepted the pages, not that someone read them."
      ],
      receipt: {
        url: "faxies.com/faxes/receipt",
        alt: "A delivery receipt: “Delivered on Dec 3, 2026 at 9:54 AM ET. 3 of 3 pages delivered.” with the fax ID, times, transmission time and attempts",
        lead: "The delivery receipt",
        body: "A page and a PDF. The PDF stays available after the documents are deleted, 30 days after sending."
      },
      delivered: {
        url: "faxies.com/faxes",
        alt: "A delivered fax: the timeline ends on Delivered, “Charged $2.99.”, with buttons for the receipt and the PDF",
        lead: "Delivered, then charged",
        body: "The charge appears only now. A plan is offered here for the first time, after the fax has arrived."
      },
      dashboard: {
        url: "faxies.com/dashboard",
        alt: "The dashboard: the user's fax number under the title, a compact list of sent faxes with their status and the reason for each failure, and received faxes marked New",
        lead: "One row per fax",
        body: "Faxes used to be large cards: ten of them filled about 2,600 pixels. Now each is a row, like a list of payments, with the reason under any failure."
      }
    },
    part05: {
      part: "Part 05",
      label: "Where it stands",
      title: "Live, and ready to be measured against its promises.",
      body: [
        "faxies.com sends to the US and Canada with no account, holds the price on the card and charges it only on delivery, and gives a receipt as a page and a PDF. Plans are there for anyone who wants their own number to receive faxes and fax by email.",
        "It is early, so this page shows the product, not results. When real faxes come in, each promise has a number to watch:"
      ],
      measures: [
        {
          promise: "The price before anything else",
          measure: "how many people who see the price start a fax."
        },
        {
          promise: "A charge only if it arrives",
          measure: "how many holds are released, and whether a charge ever has to be explained to support."
        },
        {
          promise: "Proof that it landed",
          measure: "how many delivered faxes have their receipt opened or downloaded."
        }
      ],
      rule: {
        lead: "One rule I'd keep.",
        body: "The first copy draft, on October 11, held a plainer headline in reserve for as long as there was no receipt. The receipt went in on October 13, and only then did “Proof it landed” become the headline. Promise only what the product can already show."
      }
    },
    closing: {
      nextProject: "Next project",
      footnote:
        "Screens captured in a test environment with test data. The fax numbers are 555-01xx, reserved for fiction. Faxies sends to the US and Canada."
    }
  },
  es: {
    hero: {
      tags: ["De 0 a 1", "Diseño de producto", "UX Writing"],
      title: "Pay per fax. Proof it landed.",
      subtitle:
        "Faxies es un servicio de fax online para EE. UU. Lo llevé del brief al lanzamiento y dirigí el producto y el diseño alrededor de tres promesas: el precio antes que nada, el cobro solo si el fax llega y la prueba de que llegó.",
      meta: [
        ["Rol", "Dirección de producto y diseño"],
        ["Fechas", "Oct – nov 2026"],
        ["Alcance", "Producto, UX/UI, UX writing y marca"],
        ["En línea", "faxies.com", "https://faxies.com"]
      ],
      url: "faxies.com",
      alt: "La home de Faxies: “Pay per fax. Proof it landed.” junto a una tarjeta que pide el número de fax y el documento, por 2,99 $"
    },
    part01: {
      part: "Parte 01",
      label: "El brief",
      title: "Quien manda un fax al mes no quiere una suscripción.",
      body: [
        "Faxies es para quien manda un fax de vez en cuando: al IRS, al médico, al seguro o al banco, muchas veces con prisa y desde el móvil. El punto de partida fue un brief de producto para un servicio de fax online, y decía qué estaba fallando: una cuenta antes que nada y un precio escondido detrás de una prueba que se convertía en suscripción.",
        "Las reseñas de los servicios de fax online repiten dos quejas: cargos que nadie esperaba y faxes marcados como enviados que nunca llegaron. Por eso Faxies hace tres promesas, y cada pantalla tiene que cumplirlas."
      ],
      figureLabel: "Tres promesas, y la línea en pantalla que cumple cada una",
      promises: [
        {
          promise: "El precio antes que nada",
          line: "$2.99 for up to 25 pages · No subscription",
          where: "En la home, antes de una cuenta o una tarjeta. Los planes son opcionales, nunca obligatorios."
        },
        {
          promise: "Cobrar solo si llega",
          line: "We hold $2.99 now and charge it only if your fax is delivered.",
          where: "En la página de la tarjeta. Si fallan todos los reintentos, se libera la retención, así que no hay un reembolso que esperar."
        },
        {
          promise: "La prueba de que llegó",
          line: "3 of 3 pages delivered.",
          where: "En un justificante de entrega, solo con lo que informa la red de fax, y en PDF."
        }
      ]
    },
    part02: {
      part: "Parte 02",
      label: "El envío",
      title: "Seis pasos se convirtieron en tres.",
      intro:
        "La primera versión le daba a cada cosa su propia pantalla. En tres semanas, cada paso que solo repetía a otro se fundió con él.",
      figureLabel: "Los pasos de la barra de progreso, versión a versión",
      stages: [
        {
          count: "6 pasos",
          date: "7 oct",
          steps: ["Recipient", "Document", "Cover", "Review", "Send", "Status"],
          note: "Una pantalla para cada cosa que decidir, y otra para mirar."
        },
        {
          count: "5 pasos",
          date: "11 oct",
          steps: ["Recipient", "Document", "Cover", "Review", "Send"],
          note: "El estado sale de la barra: es el resultado del flujo, no un paso."
        },
        {
          count: "4 pasos",
          date: "26 oct",
          steps: ["Recipient", "Document", "Cover", "Review and send"],
          note: "Revisar y pagar pasan a ser una pantalla. “Continue · $2.99” parecía cobrar, y la revisión repetía lo que acababas de escribir."
        },
        {
          count: "3 pasos",
          date: "28 oct",
          steps: ["Your fax", "Cover page", "Review and send"],
          note: "El número y los documentos comparten pantalla, el mismo par que pide la tarjeta de la home."
        }
      ],
      step: {
        url: "faxies.com/send",
        alt: "Paso 1 de 3, “Send a fax”: el número de fax ya comprobado, un nombre de destinatario opcional y el lugar para añadir documentos",
        lead: "Paso 1, “Your fax”",
        body: "El número se comprueba y se repite: “We'll send your fax to (212) 555-0100.” El botón Continue nunca está desactivado: si falta algo, dice qué."
      },
      pair: [
        {
          label: "Web en el móvil · Antes, octubre",
          figure: "Fig. 01",
          lead: "Una tarjeta de precio y una lista de promesas",
          body: "La revisión antigua cerraba con un total y “What's included”, y un fax cubría 5 páginas.",
          alt: "La pantalla de revisión antigua de faxies.com en un móvil: una tarjeta de total de 2 páginas por 2,99 $ y una lista “What's included”",
          ...SHOT.reviewBefore
        },
        {
          label: "Web en el móvil · Después, ahora",
          figure: "Fig. 02",
          lead: "Cada línea se cambia en el sitio",
          body: "Destinatario, documento y portada, cada uno con “Change”, y después el total: “Charged only if delivered.” Un fax cubre ahora 25 páginas.",
          alt: "La pantalla de revisión actual de faxies.com en un móvil: filas de destinatario, documento y portada, cada una con un enlace Change, y el total",
          ...SHOT.reviewAfter
        }
      ],
      guest:
        "Para enviar no hace falta una cuenta. Un invitado paga con su email, y el fax queda guardado en una cuenta sin contraseña, como cuando una tienda te deja comprar como invitado."
    },
    part03: {
      part: "Parte 03",
      label: "Cuando falla",
      title: "Cada fallo dice qué pasó con tu dinero.",
      body: [
        "Un fax falla de formas en que un formulario web nunca falla: la línea está ocupada, la máquina no contesta, atiende una persona. Una línea ocupada o sin respuesta se reintenta dos veces, con dos minutos entre intentos, sin coste.",
        "Cada resultado sigue la misma regla: qué pasó, qué hacemos y qué pagas. La última frase siempre habla del dinero."
      ],
      figureLabel: "Lo que dice la página de estado, palabra por palabra",
      failures: [
        {
          when: "Ocupado, reintentando",
          says: "The line was busy.",
          money: "We'll retry 2 more times at no extra charge."
        },
        {
          when: "Ocupado tres veces",
          says: "The line was busy after 3 tries.",
          money: "You weren't charged."
        },
        {
          when: "No contesta",
          says: "The fax machine didn't answer after 3 tries.",
          money: "You weren't charged."
        },
        {
          when: "Atendió una persona",
          says: "The number answered, but it isn't a fax machine.",
          money: "You weren't charged."
        },
        {
          when: "La red no da un resultado final",
          says: "We couldn't confirm that your fax went through, though it may have reached the recipient.",
          money: "You weren't charged."
        }
      ],
      phones: [
        {
          label: "Web en el móvil · Enviando",
          figure: "Fig. 03",
          lead: "Primero, el dinero",
          body: "“We'll charge $2.99 only if it's delivered.” Después: puedes irte, llegará un email.",
          alt: "Un fax enviándose en faxies.com en un móvil: una línea de tiempo de Queued a Sending y la frase sobre el cobro de 2,99 $",
          ...SHOT.sending
        },
        {
          label: "Web en el móvil · Línea ocupada",
          figure: "Fig. 04",
          lead: "Un reintento, no un error",
          body: "La línea de tiempo muestra el próximo intento y su hora. La tarjeta sigue retenida, no cobrada.",
          alt: "Un fax reintentando en faxies.com en un móvil: “The line was busy. We'll retry 2 more times at no extra charge.”",
          ...SHOT.retrying
        }
      ],
      pull: "Nadie lee con calma que su fax falló. Por eso la pantalla nunca te hace deducir si pagaste."
    },
    part04: {
      part: "Parte 04",
      label: "La prueba",
      title: "El justificante dice solo lo que informa la red de fax.",
      body: [
        "Las redes de fax informan totales, no página por página. Una maqueta temprana le daba a cada página su hora; se quitó, porque el producto habría tenido que inventarla.",
        "El justificante conserva lo que es real: las páginas entregadas, cuándo, cuánto duró la transmisión y cuántos intentos hicieron falta. También dice qué significa “Delivered”: que la máquina de destino aceptó las páginas, no que alguien las leyó."
      ],
      receipt: {
        url: "faxies.com/faxes/receipt",
        alt: "Un justificante de entrega: “Delivered on Dec 3, 2026 at 9:54 AM ET. 3 of 3 pages delivered.” con el ID del fax, las horas, el tiempo de transmisión y los intentos",
        lead: "El justificante de entrega",
        body: "Una página y un PDF. El PDF sigue disponible después de que se borran los documentos, 30 días después del envío."
      },
      delivered: {
        url: "faxies.com/faxes",
        alt: "Un fax entregado: la línea de tiempo termina en Delivered, “Charged $2.99.”, con botones para el justificante y el PDF",
        lead: "Entregado, y entonces cobrado",
        body: "El cobro aparece solo ahora. Aquí se ofrece un plan por primera vez, cuando el fax ya llegó."
      },
      dashboard: {
        url: "faxies.com/dashboard",
        alt: "El panel: el número de fax del usuario bajo el título, una lista compacta de faxes enviados con su estado y el motivo de cada fallo, y faxes recibidos marcados New",
        lead: "Una fila por fax",
        body: "Antes los faxes eran tarjetas grandes: diez ocupaban unos 2.600 píxeles. Ahora cada uno es una fila, como una lista de pagos, con el motivo debajo de cada fallo."
      }
    },
    part05: {
      part: "Parte 05",
      label: "Dónde está",
      title: "En línea, y listo para medirse con sus promesas.",
      body: [
        "faxies.com manda faxes a EE. UU. y Canadá sin cuenta, retiene el precio en la tarjeta y lo cobra solo con la entrega, y da un justificante como página y en PDF. Los planes están para quien quiera su propio número para recibir faxes y mandar faxes por email.",
        "Es pronto, así que esta página muestra el producto, no resultados. Cuando lleguen faxes reales, cada promesa tiene un número que vigilar:"
      ],
      measures: [
        {
          promise: "El precio antes que nada",
          measure: "cuántas personas que ven el precio empiezan un fax."
        },
        {
          promise: "Cobrar solo si llega",
          measure: "cuántas retenciones se liberan, y si alguna vez hay que explicarle un cobro a soporte."
        },
        {
          promise: "La prueba de que llegó",
          measure: "en cuántos faxes entregados se abre o se descarga el justificante."
        }
      ],
      rule: {
        lead: "Una regla que mantendría.",
        body: "El primer borrador del copy, del 11 de octubre, guardaba en reserva un titular más llano mientras no hubiera justificante. El justificante entró el 13 de octubre, y solo entonces “Proof it landed” pasó a ser el titular. Prometer solo lo que el producto ya puede demostrar."
      }
    },
    closing: {
      nextProject: "Siguiente proyecto",
      footnote:
        "Capturas hechas en un entorno de pruebas, con datos de prueba. Los números de fax son 555-01xx, reservados para la ficción. Faxies manda faxes a EE. UU. y Canadá."
    }
  }
};
