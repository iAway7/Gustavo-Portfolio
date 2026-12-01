import { Be_Vietnam_Pro } from "next/font/google";
import Image from "next/image";
import type { ReactNode } from "react";

import {
  COPY,
  LINKS,
  SHOT,
  type Caption
} from "@/components/case-study/installpros-design-system/copy";
import {
  ButtonDemo,
  CurveDemo,
  FieldDemo,
  Pane,
  SelectDemo,
  Stage,
  SwitchDemo
} from "@/components/case-study/installpros-design-system/interaction-demos";
import { DecisionLedger, PartLabel } from "@/components/case-study/installpros-uk/ledgers";
import { MagneticLink } from "@/components/magnetic-link";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/i18n";
import type { ProjectCaseStudy } from "@/lib/site-data";

/** Editorial's typeface, for the live demos in Part 03 only. */
const beVietnam = Be_Vietnam_Pro({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-be-vietnam",
  display: "swap"
});

const PARA = "text-[clamp(1rem,1.05vw,1.125rem)] leading-[1.75] text-muted";
const STANDFIRST = "text-[clamp(1.125rem,1.6vw,1.5rem)] leading-[1.5] text-muted";
const LINK =
  "text-text underline decoration-line decoration-1 underline-offset-4 transition-colors hover:decoration-text";

/** Alternating band, the same rhythm as the U.K. cases before it. */
function Band({ tinted = false, children }: { tinted?: boolean; children: ReactNode }) {
  return (
    <section
      className={cn(
        "border-t border-line py-12 sm:py-24 lg:py-28",
        tinted ? "bg-panel" : "bg-canvas"
      )}
    >
      <div className="shell">{children}</div>
    </section>
  );
}

/** Renders `**bold**` in ink and `` `code` `` as inline code; the rest is plain. */
function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);

  return (
    <>
      {parts.map((part, index) =>
        part.startsWith("**") ? (
          <strong key={index} className="font-medium text-text">
            {part.slice(2, -2)}
          </strong>
        ) : part.startsWith("`") ? (
          <code
            key={index}
            className="whitespace-nowrap rounded-md border border-line bg-canvas px-1.5 py-0.5 font-mono text-[0.875em] text-text"
          >
            {part.slice(1, -1)}
          </code>
        ) : (
          part
        )
      )}
    </>
  );
}

function FigureCaption({ caption, className }: { caption: Caption; className?: string }) {
  return (
    <figcaption className={cn("max-w-[48rem] text-base leading-[1.75] text-muted", className)}>
      <span className="font-medium text-text">{caption.lead}</span>
      {caption.body ? (
        <>
          {" "}
          <Rich text={caption.body} />
        </>
      ) : null}
    </figcaption>
  );
}

type ShotSize = { src: string; width: number; height: number };

/**
 * A figure that opens full size: the dashboard screens are dense, and a
 * desktop capture is unreadable at phone width.
 */
function Shot({
  shot,
  alt,
  openFull,
  sizes,
  priority = false
}: {
  shot: ShotSize;
  alt: string;
  openFull: string;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <a
      href={shot.src}
      target="_blank"
      rel="noreferrer"
      aria-label={`${alt} (${openFull})`}
      className="relative block cursor-zoom-in overflow-hidden rounded-[1.4rem] border border-line bg-canvas"
    >
      <Image
        src={shot.src}
        alt={alt}
        width={shot.width}
        height={shot.height}
        quality={90}
        priority={priority}
        className="h-auto w-full"
        sizes={sizes}
      />
      <span
        aria-hidden="true"
        className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-text shadow-float sm:hidden"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M9.5 2.5h4v4M6.5 13.5h-4v-4M13.5 2.5 9 7M2.5 13.5 7 9" />
        </svg>
      </span>
    </a>
  );
}

const FULL = "(min-width: 1248px) 78rem, 100vw";
const HALF = "(min-width: 1248px) 39rem, (min-width: 1024px) 50vw, 100vw";
const SEVEN = "(min-width: 1408px) 46rem, (min-width: 1024px) 56vw, 100vw";

type StageCopy = { editorial: string; product: string; system: string; browser: string; play: string };

/** The live demo beside each row of Part 03, in the copy's order. */
function demoFor(index: number, stage: StageCopy) {
  switch (index) {
    case 0:
      return (
        <Stage>
          <Pane label={stage.editorial} density="editorial">
            <ButtonDemo />
          </Pane>
          <Pane label={stage.product} density="product">
            <ButtonDemo />
          </Pane>
        </Stage>
      );
    case 1:
      return (
        <Stage>
          <Pane label={stage.editorial} density="editorial">
            <SelectDemo
              label="Service"
              options={["Starlink installation", "CCTV cameras", "Alarm system", "Cameras and alarm"]}
            />
          </Pane>
          <Pane label={stage.product} density="product">
            <SelectDemo
              label="Status"
              options={["All statuses", "New", "Contacted", "Quoted", "Booked", "Installed", "Lost"]}
            />
          </Pane>
        </Stage>
      );
    case 2:
      return (
        <Stage className="sm:grid-cols-1">
          <Pane label={stage.product} density="product">
            <SwitchDemo />
          </Pane>
        </Stage>
      );
    case 3:
      return (
        <Stage>
          <Pane label={stage.editorial} density="editorial">
            <FieldDemo placeholder="Postcode" errorValue="SW1A" errorMessage="Enter a full postcode, like SW1A 1AA." />
          </Pane>
          <Pane label={stage.product} density="product">
            <FieldDemo placeholder="Email" errorValue="name@" errorMessage="Enter an email address, like name@example.com." />
          </Pane>
        </Stage>
      );
    default:
      return <CurveDemo system={stage.system} browser={stage.browser} play={stage.play} />;
  }
}

export function InstallProsDesignSystemCaseStudy({
  nextProject,
  locale = "en"
}: {
  project: ProjectCaseStudy;
  nextProject?: { href: string; title: string };
  locale?: Locale;
}) {
  const c = COPY[locale];

  return (
    <main id="main-content" tabIndex={-1} className="pb-8 pt-10 sm:pt-16">
      {/* Hero */}
      <section className="pb-12 pt-6 sm:pb-16">
        <div className="shell">
          <Reveal className="max-w-[48rem]">
            <div className="flex flex-wrap gap-2">
              {c.hero.tags.map((tag) => (
                <span key={tag} className="pill">
                  {tag}
                </span>
              ))}
            </div>
            <h1 className="mt-6 page-title">{c.hero.title}</h1>
            <p className={cn("mt-5", STANDFIRST)}>{c.hero.subtitle}</p>
          </Reveal>

          <Reveal delay={0.06} className="mt-12">
            <dl className="grid gap-y-8 border-y border-line py-8 lg:grid-cols-4">
              {c.hero.meta.map(([label, value], index) => (
                <div
                  key={label}
                  className={cn("lg:px-8", index > 0 && "lg:border-l lg:border-line", index === 0 && "lg:pl-0")}
                >
                  <dt className="section-label">{label}</dt>
                  <dd className="mt-3 text-base text-text">{value}</dd>
                </div>
              ))}
              <div className="lg:border-l lg:border-line lg:px-8">
                <dt className="section-label">{c.hero.links.label}</dt>
                <dd className="mt-3 grid gap-1 text-base">
                  <a href={LINKS.docs} target="_blank" rel="noreferrer" className={cn(LINK, "justify-self-start")}>
                    {c.hero.links.docs}
                  </a>
                  <a href={LINKS.figma} target="_blank" rel="noreferrer" className={cn(LINK, "justify-self-start")}>
                    {c.hero.links.figma}
                  </a>
                </dd>
              </div>
            </dl>
          </Reveal>

          <Reveal delay={0.1} className="mx-auto mt-12 w-full max-w-[78rem]">
            <figure>
              <Shot shot={SHOT.cover} alt={c.hero.alt} openFull={c.openFull} sizes={FULL} priority />
              <FigureCaption caption={c.hero.caption} className="mt-5" />
            </figure>
          </Reveal>
        </div>
      </section>

      {/* Part 01 */}
      <Band tinted>
        <PartLabel part={c.part01.part} label={c.part01.label} />
        <Reveal className="mt-6 max-w-[48rem]">
          <h2 className="section-title">{c.part01.title}</h2>
          {c.part01.body.map((paragraph, index) => (
            <p key={paragraph} className={cn(index === 0 ? "mt-8" : "mt-4", PARA)}>
              <Rich text={paragraph} />
            </p>
          ))}
        </Reveal>

        <Reveal delay={0.06} className="mt-12">
          <figure>
            <Shot shot={SHOT.tokens} alt={c.part01.alt} openFull={c.openFull} sizes={FULL} />
            <FigureCaption caption={c.part01.caption} className="mt-5" />
          </figure>
        </Reveal>
      </Band>

      {/* Part 02 */}
      <Band>
        <PartLabel part={c.part02.part} label={c.part02.label} />
        <Reveal className="mt-6 max-w-[48rem]">
          <h2 className="section-title">{c.part02.title}</h2>
        </Reveal>

        <div className="mt-12 divide-y divide-line border-y border-line">
          {c.part02.components.map((item) => (
            <div
              key={item.kicker}
              className="grid gap-8 py-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-16 lg:py-16"
            >
              <Reveal>
                <p className="text-[1rem] font-bold uppercase tracking-[0.18em] text-muted">{item.kicker}</p>
                <p className="mt-4 text-[clamp(1.3rem,2vw,1.7rem)] font-medium leading-[1.2] tracking-[-0.03em] text-text">
                  {item.statement}
                </p>
                <p className={cn("mt-5", PARA)}>{item.body}</p>
              </Reveal>
              <Reveal delay={0.06}>
                <Shot shot={SHOT[item.shot]} alt={item.alt} openFull={c.openFull} sizes={SEVEN} />
              </Reveal>
            </div>
          ))}
        </div>

        <Reveal className="mt-12 max-w-[44rem]">
          <p className={PARA}>
            <strong className="font-medium text-text">{c.part02.emptyState.lead}</strong> {c.part02.emptyState.body}
          </p>
        </Reveal>
      </Band>

      {/* Part 03 · live interaction demos */}
      <Band tinted>
        <div className={beVietnam.variable}>
          <PartLabel part={c.part03.part} label={c.part03.label} />
          <Reveal className="mt-6 max-w-[48rem]">
            <h2 className="section-title">{c.part03.title}</h2>
            {c.part03.body.map((paragraph, index) => (
              <p key={paragraph} className={cn(index === 0 ? "mt-8" : "mt-4", PARA)}>
                <Rich text={paragraph} />
              </p>
            ))}
          </Reveal>

          <div className="mt-12 divide-y divide-line border-y border-line">
            {c.part03.demos.map((item, index) => (
              <div
                key={item.kicker}
                // The Select's list opens over the row below it.
                className={cn(
                  "grid gap-8 py-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-16 lg:py-16",
                  index === 1 && "relative z-10"
                )}
              >
                <Reveal>
                  <p className="text-[1rem] font-bold uppercase tracking-[0.18em] text-muted">{item.kicker}</p>
                  <p className="mt-4 text-[clamp(1.3rem,2vw,1.7rem)] font-medium leading-[1.2] tracking-[-0.03em] text-text">
                    {item.statement}
                  </p>
                  <p className={cn("mt-5", PARA)}>{item.body}</p>
                </Reveal>
                <Reveal delay={0.06}>{demoFor(index, c.part03.stage)}</Reveal>
              </div>
            ))}
          </div>

          <Reveal className="mt-12 max-w-[44rem]">
            <p className={PARA}>{c.part03.reducedMotion}</p>
          </Reveal>
        </div>
      </Band>

      {/* Part 04 */}
      <Band>
        <PartLabel part={c.part04.part} label={c.part04.label} />
        <Reveal className="mt-6 max-w-[48rem]">
          <h2 className="section-title">{c.part04.title}</h2>
        </Reveal>

        <Reveal delay={0.06} className="mt-12">
          <figure>
            <Shot shot={SHOT.overview} alt={c.part04.overviewAlt} openFull={c.openFull} sizes={FULL} />
            <FigureCaption caption={c.part04.overviewCaption} className="mt-5" />
          </figure>
        </Reveal>

        <Reveal className="mt-12 max-w-[44rem]">
          <p className={PARA}>{c.part04.body}</p>
        </Reveal>

        <Reveal delay={0.06} className="mt-12">
          <figure>
            <div className="grid gap-5 lg:grid-cols-2">
              <Shot shot={SHOT.leads} alt={c.part04.leadsAlt} openFull={c.openFull} sizes={HALF} />
              <Shot shot={SHOT.leadPanel} alt={c.part04.panelAlt} openFull={c.openFull} sizes={HALF} />
            </div>
            <FigureCaption caption={c.part04.pairCaption} className="mt-5" />
          </figure>
        </Reveal>
      </Band>

      {/* Part 05 */}
      <Band tinted>
        <PartLabel part={c.part05.part} label={c.part05.label} />
        <Reveal className="mt-6 max-w-[48rem]">
          <h2 className="section-title">{c.part05.title}</h2>
        </Reveal>

        <Reveal delay={0.06} className="mt-12">
          <figure>
            <Shot shot={SHOT.docs} alt={c.part05.alt} openFull={c.openFull} sizes={FULL} />
            <FigureCaption caption={c.part05.caption} className="mt-5" />
          </figure>
        </Reveal>

        <div className="mt-12 border-t border-line">
          <DecisionLedger rows={c.part05.rows} />
        </div>
      </Band>

      {/* Where it stands, and what I'd do differently */}
      <Band>
        <Reveal className="max-w-[44rem]">
          <h2 className="section-title">{c.stands.title}</h2>
          <p className={cn("mt-6", PARA)}>{c.stands.body}</p>
        </Reveal>

        <Reveal className="mt-20 max-w-[44rem] sm:mt-28">
          <h2 className="section-title">{c.differently.title}</h2>
        </Reveal>
        <div className="mt-8 border-t border-line">
          <DecisionLedger rows={c.differently.rows} />
        </div>
      </Band>

      {/* Closing */}
      <Band tinted>
        {nextProject ? (
          <Reveal>
            <p className="section-label">{c.closing.nextProject}</p>
            <MagneticLink
              href={nextProject.href}
              className="mt-4 inline-flex text-2xl font-medium tracking-[-0.04em] text-text"
            >
              {nextProject.title}
            </MagneticLink>
          </Reveal>
        ) : null}

        <Reveal delay={0.1}>
          <p className="mt-12 max-w-[44rem] text-sm leading-6 text-muted">{c.closing.footnote}</p>
        </Reveal>
      </Band>
    </main>
  );
}
