import type { ComparisonSide } from "@/components/case-study/installpros-uk/comparison-panel";
import type {
  Board,
  Change,
  PhoneShot,
  ScreenRow
} from "@/components/case-study/faxies/figures";
import type { Locale } from "@/lib/i18n";

const IMG = "/projects/faxies-iphone";
const WEB = "/projects/faxies";

/**
 * The first design (v0.1) and the build in the iOS simulator, December 2026.
 * Every phone is the 780 × 1688 screen with the bezel cut away and the same
 * corner radius, so each design sits level with its build. The two Delivered
 * screens are shared with the web case's folder.
 */
export const SHOT = {
  boardSend: { src: `${IMG}/design-board-send.webp`, width: 2620, height: 1756 },
  boardPhone: { src: `${IMG}/design-board-phone.webp`, width: 2620, height: 1726 },
  designShare: { src: `${IMG}/design-share.webp`, width: 780, height: 1688 },
  builtSharePhotos: { src: `${IMG}/built-share-photos.webp`, width: 780, height: 1688 },
  builtAdded: { src: `${IMG}/built-added.webp`, width: 780, height: 1688 },
  designPayment: { src: `${IMG}/design-payment.webp`, width: 780, height: 1688 },
  designReview: { src: `${IMG}/design-review.webp`, width: 780, height: 1688 },
  builtReview: { src: `${IMG}/built-review.webp`, width: 780, height: 1688 },
  designSending: { src: `${IMG}/design-sending.webp`, width: 780, height: 1688 },
  builtSending: { src: `${IMG}/built-sending.webp`, width: 780, height: 1688 },
  designDelivered: { src: `${WEB}/ios-design-delivered-2.webp`, width: 780, height: 1688 },
  builtDelivered: { src: `${WEB}/ios-built-delivered-2.webp`, width: 780, height: 1688 }
} as const;

type Lead = { lead: string; body: string };

type Copy = {
  hero: {
    tags: string[];
    title: string;
    subtitle: string;
    status: { label: string; body: string };
    meta: [string, string][];
    board: Board;
  };
  part01: { part: string; label: string; title: string; body: string[] };
  part02: {
    part: string;
    label: string;
    title: string;
    body: string;
    figureLabel: string;
    rows: ScreenRow[];
  };
  part03: {
    part: string;
    label: string;
    title: string;
    sharing: { lead: string; body: string[] };
    shareFigures: PhoneShot[];
    payment: Lead;
    paymentFigure: PhoneShot;
  };
  part04: {
    part: string;
    label: string;
    title: string;
    intro: string;
    figureLabel: string;
    changes: Change[];
    pairs: [ComparisonSide, ComparisonSide][];
    smaller: string;
    navigation: string;
    bug: string;
  };
  part05: { part: string; label: string; title: string; body: string[]; board: Board };
  closing: { nextProject: string; also: string; web: string; footnote: string };
};

export const COPY: Record<Locale, Copy> = {
  en: {
    hero: {
      tags: ["iOS", "Product Design", "Design to build"],
      title: "The same promises, from the photo library.",
      subtitle:
        "Faxies for iPhone sends the same fax as faxies.com: the same price, the same hold on the card and the same delivery receipt. It adds what only a phone does well: scanning a paper form, sharing photos from the Photos app and opening a PDF from another app.",
      status: {
        label: "Status:",
        body: "built in SwiftUI. It isn't on the App Store or TestFlight yet."
      },
      meta: [
        ["Role", "Product & design lead"],
        ["Timeline", "Nov – Dec 2026"],
        ["Scope", "iOS app, UX/UI, UX writing"],
        ["Status", "Built, not yet released"]
      ],
      board: {
        label: "Design v0.1 · Send a fax",
        lead: "The first three screens",
        body: "Welcome, the fax list and a new fax: 4 pages, $2.99.",
        alt: "Three iPhone screens from the first design: the welcome screen with “Pay per fax. Proof it landed.”, the fax list grouped by day, and “Your fax” with the number, two documents and a cover page",
        ...SHOT.boardSend
      }
    },
    part01: {
      part: "Part 01",
      label: "Why an app",
      title: "The documents are already on the phone.",
      body: [
        "Faxies is for people who fax now and then, often in a hurry and from a phone. The website already works there: on a phone, the home page card says “Take a photo or choose a file.”",
        "What a website can't do is start from where the document already is. A claim form sits in Files, a signed page is a photo, a PDF arrives in Mail. The first design put the case for an app in one line: get in from other apps, and tell people outside the app when their fax lands."
      ]
    },
    part02: {
      part: "Part 02",
      label: "The map",
      title: "Thirteen screens. Ten already existed on the web.",
      body: "Design v0.1 has 13 screens in three groups: send a fax, know it landed, and what only the phone does. Ten of them are a page the web already has, so the app adds no rules of its own. Prices, page limits, failure messages and the receipt come from the same server as the web, through an API made for the app.",
      figureLabel: "Each screen and its page on the web",
      rows: [
        { screen: "01 Welcome", web: "the home page and sign-in" },
        { screen: "02 Faxes", web: "the dashboard" },
        { screen: "03 Your fax", web: "step 1 and the cover page" },
        { screen: "05 Review and send", web: "step 3" },
        { screen: "06 Payment", web: "the same Stripe page" },
        {
          screen: "07 to 10 Sending, Retrying, Delivered, Failed",
          web: "the fax status page and its receipt"
        },
        { screen: "13 Account", web: "settings and billing" },
        { screen: "New on the phone", web: "04 Scanner, 11 Share, 12 Lock screen", isNew: true }
      ]
    },
    part03: {
      part: "Part 03",
      label: "What iOS decided",
      title: "The platform rewrote two screens.",
      sharing: {
        lead: "Sharing.",
        body: [
          "The design started in Files, with a “Send with Faxies” row that opened the app with the document added. iOS doesn't allow it: a share extension can't open its own app. And when an extension and “Open In” both accept a file, iOS shows only the extension, which would have taken the shortest path away from PDFs.",
          "So the work is split by file type. A PDF, the usual fax, keeps “Open In”, which opens Faxies straight away. Photos, 1 to 10 at a time, go through the share sheet: Faxies keeps them and says “Added to Faxies” with “Open Faxies to add the fax number and send.” When the app opens, they're already on “Your fax”. Several PDFs at once, or a PDF with a photo, are added from Files inside the app."
        ]
      },
      shareFigures: [
        {
          label: "Design · Share",
          figure: "Fig. 01",
          lead: "One row to send",
          body: "The design opened Faxies from the share sheet, which iOS doesn't let an extension do.",
          alt: "The iPhone design of the share sheet for “Claim form.pdf”: Faxies in the row of apps and a “Send with Faxies” action",
          ...SHOT.designShare
        },
        {
          label: "Built · Share from Photos",
          figure: "Fig. 02",
          lead: "From Photos",
          body: "Faxies takes photos from the share sheet. PDFs open in it directly.",
          alt: "The Photos share sheet with one photo selected and Faxies in the row of apps",
          accent: true,
          ...SHOT.builtSharePhotos
        },
        {
          label: "Built · Added",
          figure: "Fig. 03",
          lead: "Added, not sent",
          body: "The number and the payment happen in the app.",
          alt: "The Faxies share sheet: “Added to Faxies”, “Open Faxies to add the fax number and send.” and the shared photo",
          accent: true,
          ...SHOT.builtAdded
        }
      ],
      payment: {
        lead: "Payment.",
        body: "The design paid in a native sheet confirmed with Face ID. The build opens the same Stripe page the web uses, in a sheet inside the app. That keeps the hold, the exact price per page and the promise word for word: “We hold $2.99 now and charge it only if your fax is delivered.”"
      },
      paymentFigure: {
        label: "Design · Payment",
        figure: "Fig. 04",
        lead: "The sheet that wasn't built",
        body: "Payment stayed on Stripe's page, the same one the web uses.",
        alt: "The iPhone design of a native payment sheet: Faxies, a fax of 4 pages, total $2.99, “Confirm with Face ID”",
        ...SHOT.designPayment
      }
    },
    part04: {
      part: "Part 04",
      label: "Design against build",
      title: "Where the design and the product disagreed, the product won.",
      intro:
        "Building the app meant checking every line of the design against what the product can actually say. Four lines changed:",
      figureLabel: "The four lines that changed",
      changes: [
        {
          lead: "The “Paid” step left the timeline.",
          body: "The card is only held until the fax is delivered, so nothing has been paid yet."
        },
        {
          lead: "“It usually takes 1 to 3 minutes” became “Most faxes arrive in a few minutes.”",
          body: "It's the one time promise the product makes everywhere."
        },
        {
          lead: "“Send fax · $2.99” became “Pay $2.99 and send”.",
          body: "It's the web's button, and it says that this tap pays."
        },
        {
          lead: "The receipt card lost its “Charged $2.99” row.",
          body: "A receipt records the delivery. The charge goes under it: “We're charging $2.99 now that it's delivered.”"
        }
      ],
      pairs: [
        [
          {
            label: "Design · Review and send",
            figure: "Fig. 05",
            lead: "“Send fax · $2.99”",
            body: "The design's button.",
            alt: "The iPhone design of Review and send: to and from, page thumbnails, the price and a “Send fax · $2.99” button",
            ...SHOT.designReview
          },
          {
            label: "Built · Review and send",
            figure: "Fig. 06",
            lead: "“Pay $2.99 and send”",
            body: "The same words as the web.",
            alt: "The built Review and send screen: to and from, the cover page as a card, two documents, the price and a “Pay $2.99 and send” button",
            ...SHOT.builtReview
          }
        ],
        [
          {
            label: "Design · Sending",
            figure: "Fig. 07",
            lead: "A “Paid” step",
            body: "The design said the card was charged before the fax went out.",
            alt: "The iPhone design of a fax being sent: “It usually takes 1 to 3 minutes” and a timeline that starts with Paid",
            ...SHOT.designSending
          },
          {
            label: "Built · Sending",
            figure: "Fig. 08",
            lead: "Held, not paid",
            body: "The timeline starts at Queued, and the money line says when the charge happens.",
            alt: "The built Sending screen: “Most faxes arrive in a few minutes.”, a timeline from Queued to Delivered and “We'll charge $2.99 only if it's delivered.”",
            ...SHOT.builtSending
          }
        ],
        [
          {
            label: "Design · Delivered",
            figure: "Fig. 09",
            lead: "Proof on the screen",
            body: "The confirmation, with the receipt right under it.",
            alt: "The iPhone design of a delivered fax: “Your fax landed. All 4 pages.” over a delivery receipt",
            ...SHOT.designDelivered
          },
          {
            label: "Built · Delivered",
            figure: "Fig. 10",
            lead: "“Your fax landed. All 4 pages.”",
            body: "The receipt shows who sent it, from which number and the fax ID, and downloads as a PDF.",
            alt: "The built iPhone app showing a delivered fax and its receipt, with Download receipt and Send again",
            ...SHOT.builtDelivered
          }
        ]
      ],
      smaller:
        "The smaller changes: iOS's round back buttons, a cover page edited in its own sheet, an optional recipient name as on the web, and an empty state for a new account.",
      navigation:
        "The design had a tab bar with only Faxes and Account. Two tabs read as an empty bar, so the build drops it: the fax list is the only home, and Account opens from a button in its title bar.",
      bug: "Checking the build turned up one bug: after paying, “Open Faxies” went back to the fax that was open before, not the new one. SwiftUI kept the old screen in place. One line that gives each fax screen its own identity fixed it."
    },
    part05: {
      part: "Part 05",
      label: "What's left",
      title: "Built, not shipped.",
      body: [
        "Still to come: TestFlight and the App Store, the lock-screen Live Activity and the “Your fax landed” notification (screen 12), and Sign in with Apple."
      ],
      board: {
        label: "Design v0.1 · What only the phone does",
        lead: "Share, lock screen, account",
        body: "The lock screen is the one still to come.",
        alt: "Three iPhone screens from the first design: the share sheet with “Send with Faxies”, a lock screen with a Live Activity and a “Your fax landed” notification, and the Account screen",
        ...SHOT.boardPhone
      }
    },
    closing: {
      nextProject: "Next project",
      also: "Also",
      web: "Faxies on the web",
      footnote:
        "The design uses sample data. The built screens use test data, and their fax numbers are 555-01xx, reserved for fiction. The app isn't on the App Store yet."
    }
  },
  es: {
    hero: {
      tags: ["iOS", "Diseño de producto", "Del diseño a la build"],
      title: "Las mismas promesas, desde la fototeca.",
      subtitle:
        "Faxies para iPhone manda el mismo fax que faxies.com: el mismo precio, la misma retención en la tarjeta y el mismo justificante de entrega. Añade lo que solo un móvil hace bien: escanear un formulario en papel, compartir fotos desde la app Fotos y abrir un PDF desde otra app.",
      status: {
        label: "Estado:",
        body: "construida en SwiftUI. Todavía no está en el App Store ni en TestFlight."
      },
      meta: [
        ["Rol", "Dirección de producto y diseño"],
        ["Fechas", "Nov – dic 2026"],
        ["Alcance", "App de iOS, UX/UI, UX writing"],
        ["Estado", "Construida, aún sin publicar"]
      ],
      board: {
        label: "Diseño v0.1 · Enviar un fax",
        lead: "Las tres primeras pantallas",
        body: "La bienvenida, la lista de faxes y un fax nuevo: 4 páginas, 2,99 $.",
        alt: "Tres pantallas de iPhone del primer diseño: la bienvenida con “Pay per fax. Proof it landed.”, la lista de faxes agrupada por día y “Your fax” con el número, dos documentos y una portada",
        ...SHOT.boardSend
      }
    },
    part01: {
      part: "Parte 01",
      label: "Por qué una app",
      title: "Los documentos ya están en el móvil.",
      body: [
        "Faxies es para quien manda un fax de vez en cuando, muchas veces con prisa y desde el móvil. La web ya funciona ahí: en un móvil, la tarjeta de la home dice “Take a photo or choose a file.”",
        "Lo que una web no puede hacer es empezar desde donde ya está el documento. Un formulario de reclamación está en Archivos, una página firmada es una foto, un PDF llega por Mail. El primer diseño resumió en una línea por qué hacer una app: entrar desde otras apps y avisar fuera de la app cuando el fax llega."
      ]
    },
    part02: {
      part: "Parte 02",
      label: "El mapa",
      title: "Trece pantallas. Diez ya existían en la web.",
      body: "El diseño v0.1 tiene 13 pantallas en tres grupos: enviar un fax, saber que llegó y lo que solo hace el móvil. Diez de ellas son una página que la web ya tiene, así que la app no añade reglas propias. Los precios, los límites de páginas, los mensajes de fallo y el justificante vienen del mismo servidor que la web, a través de una API hecha para la app.",
      figureLabel: "Cada pantalla y su página en la web",
      rows: [
        { screen: "01 Welcome", web: "la home y el inicio de sesión" },
        { screen: "02 Faxes", web: "el panel" },
        { screen: "03 Your fax", web: "el paso 1 y la portada" },
        { screen: "05 Review and send", web: "el paso 3" },
        { screen: "06 Payment", web: "la misma página de Stripe" },
        {
          screen: "07 a 10 Sending, Retrying, Delivered, Failed",
          web: "la página de estado del fax y su justificante"
        },
        { screen: "13 Account", web: "los ajustes y la facturación" },
        { screen: "Nuevo en el móvil", web: "04 Scanner, 11 Share, 12 Lock screen", isNew: true }
      ]
    },
    part03: {
      part: "Parte 03",
      label: "Lo que decidió iOS",
      title: "La plataforma reescribió dos pantallas.",
      sharing: {
        lead: "Compartir.",
        body: [
          "El diseño empezaba en Archivos, con una fila “Send with Faxies” que abría la app con el documento añadido. iOS no lo permite: una extensión para compartir no puede abrir su propia app. Y cuando una extensión y “Open In” aceptan el mismo archivo, iOS muestra solo la extensión, lo que habría dejado a los PDF sin su camino más corto.",
          "Así que el trabajo se reparte por tipo de archivo. Un PDF, el fax habitual, mantiene “Open In”, que abre Faxies directamente. Las fotos, de 1 a 10 a la vez, van por la hoja de compartir: Faxies las guarda y dice “Added to Faxies” con “Open Faxies to add the fax number and send.” Cuando se abre la app, ya están en “Your fax”. Varios PDF a la vez, o un PDF con una foto, se añaden desde Archivos dentro de la app."
        ]
      },
      shareFigures: [
        {
          label: "Diseño · Compartir",
          figure: "Fig. 01",
          lead: "Una fila para enviar",
          body: "El diseño abría Faxies desde la hoja de compartir, algo que iOS no deja hacer a una extensión.",
          alt: "El diseño de iPhone de la hoja de compartir de “Claim form.pdf”: Faxies en la fila de apps y una acción “Send with Faxies”",
          ...SHOT.designShare
        },
        {
          label: "Construida · Compartir desde Fotos",
          figure: "Fig. 02",
          lead: "Desde Fotos",
          body: "Faxies recibe fotos desde la hoja de compartir. Los PDF se abren en ella directamente.",
          alt: "La hoja de compartir de Fotos con una foto seleccionada y Faxies en la fila de apps",
          accent: true,
          ...SHOT.builtSharePhotos
        },
        {
          label: "Construida · Añadido",
          figure: "Fig. 03",
          lead: "Añadido, no enviado",
          body: "El número y el pago se hacen en la app.",
          alt: "La hoja de compartir de Faxies: “Added to Faxies”, “Open Faxies to add the fax number and send.” y la foto compartida",
          accent: true,
          ...SHOT.builtAdded
        }
      ],
      payment: {
        lead: "El pago.",
        body: "El diseño pagaba en una hoja nativa confirmada con Face ID. La build abre la misma página de Stripe que usa la web, en una hoja dentro de la app. Así se mantienen la retención, el precio exacto por página y la promesa palabra por palabra: “We hold $2.99 now and charge it only if your fax is delivered.”"
      },
      paymentFigure: {
        label: "Diseño · Pago",
        figure: "Fig. 04",
        lead: "La hoja que no se construyó",
        body: "El pago se quedó en la página de Stripe, la misma que usa la web.",
        alt: "El diseño de iPhone de una hoja de pago nativa: Faxies, un fax de 4 páginas, total 2,99 $, “Confirm with Face ID”",
        ...SHOT.designPayment
      }
    },
    part04: {
      part: "Parte 04",
      label: "Diseño frente a build",
      title: "Donde el diseño y el producto no coincidían, ganó el producto.",
      intro:
        "Construir la app obligó a comprobar cada línea del diseño contra lo que el producto puede decir de verdad. Cambiaron cuatro líneas:",
      figureLabel: "Las cuatro líneas que cambiaron",
      changes: [
        {
          lead: "El paso “Paid” salió de la línea de tiempo.",
          body: "La tarjeta solo queda retenida hasta que el fax se entrega, así que todavía no se ha pagado nada."
        },
        {
          lead: "“It usually takes 1 to 3 minutes” pasó a ser “Most faxes arrive in a few minutes.”",
          body: "Es la única promesa de tiempo que el producto hace en todas partes."
        },
        {
          lead: "“Send fax · $2.99” pasó a ser “Pay $2.99 and send”.",
          body: "Es el botón de la web, y dice que este toque paga."
        },
        {
          lead: "La tarjeta del justificante perdió su fila “Charged $2.99”.",
          body: "Un justificante registra la entrega. El cobro va debajo: “We're charging $2.99 now that it's delivered.”"
        }
      ],
      pairs: [
        [
          {
            label: "Diseño · Review and send",
            figure: "Fig. 05",
            lead: "“Send fax · $2.99”",
            body: "El botón del diseño.",
            alt: "El diseño de iPhone de Review and send: para y de, miniaturas de las páginas, el precio y un botón “Send fax · $2.99”",
            ...SHOT.designReview
          },
          {
            label: "Construida · Review and send",
            figure: "Fig. 06",
            lead: "“Pay $2.99 and send”",
            body: "Las mismas palabras que la web.",
            alt: "La pantalla Review and send construida: para y de, la portada como tarjeta, dos documentos, el precio y un botón “Pay $2.99 and send”",
            ...SHOT.builtReview
          }
        ],
        [
          {
            label: "Diseño · Enviando",
            figure: "Fig. 07",
            lead: "Un paso “Paid”",
            body: "El diseño decía que la tarjeta se cobraba antes de que saliera el fax.",
            alt: "El diseño de iPhone de un fax enviándose: “It usually takes 1 to 3 minutes” y una línea de tiempo que empieza en Paid",
            ...SHOT.designSending
          },
          {
            label: "Construida · Enviando",
            figure: "Fig. 08",
            lead: "Retenido, no pagado",
            body: "La línea de tiempo empieza en Queued, y la línea del dinero dice cuándo se cobra.",
            alt: "La pantalla Sending construida: “Most faxes arrive in a few minutes.”, una línea de tiempo de Queued a Delivered y “We'll charge $2.99 only if it's delivered.”",
            ...SHOT.builtSending
          }
        ],
        [
          {
            label: "Diseño · Entregado",
            figure: "Fig. 09",
            lead: "La prueba en la pantalla",
            body: "La confirmación, con el justificante justo debajo.",
            alt: "El diseño de iPhone de un fax entregado: “Your fax landed. All 4 pages.” sobre un justificante de entrega",
            ...SHOT.designDelivered
          },
          {
            label: "Construida · Entregado",
            figure: "Fig. 10",
            lead: "“Your fax landed. All 4 pages.”",
            body: "El justificante muestra quién lo mandó, desde qué número y el ID del fax, y se descarga en PDF.",
            alt: "La app de iPhone construida mostrando un fax entregado y su justificante, con Download receipt y Send again",
            ...SHOT.builtDelivered
          }
        ]
      ],
      smaller:
        "Los cambios menores: los botones redondos de volver de iOS, una portada que se edita en su propia hoja, un nombre de destinatario opcional como en la web y un estado vacío para una cuenta nueva.",
      navigation:
        "El diseño tenía una barra de pestañas con solo Faxes y Account. Dos pestañas se leen como una barra vacía, así que la build la quita: la lista de faxes es la única pantalla de inicio, y Account se abre desde un botón en su barra de título.",
      bug: "Al revisar la build apareció un fallo: después de pagar, “Open Faxies” volvía al fax que estaba abierto antes, no al nuevo. SwiftUI mantenía la pantalla anterior en su sitio. Lo arregló una línea que le da a cada pantalla de fax su propia identidad."
    },
    part05: {
      part: "Parte 05",
      label: "Lo que falta",
      title: "Construida, no publicada.",
      body: [
        "Lo que falta: TestFlight y el App Store, la Live Activity de la pantalla de bloqueo y la notificación “Your fax landed” (pantalla 12), e iniciar sesión con Apple."
      ],
      board: {
        label: "Diseño v0.1 · Lo que solo hace el móvil",
        lead: "Compartir, pantalla de bloqueo, cuenta",
        body: "La pantalla de bloqueo es la que todavía falta.",
        alt: "Tres pantallas de iPhone del primer diseño: la hoja de compartir con “Send with Faxies”, una pantalla de bloqueo con una Live Activity y una notificación “Your fax landed”, y la pantalla Account",
        ...SHOT.boardPhone
      }
    },
    closing: {
      nextProject: "Siguiente proyecto",
      also: "También",
      web: "Faxies en la web",
      footnote:
        "El diseño usa datos de ejemplo. Las pantallas construidas usan datos de prueba, y sus números de fax son 555-01xx, reservados para la ficción. La app todavía no está en el App Store."
    }
  }
};
