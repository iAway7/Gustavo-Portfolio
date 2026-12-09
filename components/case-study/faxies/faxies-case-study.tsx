import type { ReactNode } from "react";

import { BrowserFrame } from "@/components/case-study/emmvi/browser-frame";
import { COPY, SHOT } from "@/components/case-study/faxies/copy";
import {
  FailureLedger,
  MeasureLedger,
  PhoneFigures,
  PromiseLedger,
  StepEvolution
} from "@/components/case-study/faxies/figures";
import { ComparisonPanel } from "@/components/case-study/installpros-uk/comparison-panel";
import { PartLabel, PullStatement } from "@/components/case-study/installpros-uk/ledgers";
import { MagneticLink } from "@/components/magnetic-link";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/i18n";
import type { ProjectCaseStudy } from "@/lib/site-data";

const PARA = "text-[clamp(1rem,1.05vw,1.125rem)] leading-[1.75] text-muted";
const STANDFIRST = "text-[clamp(1.125rem,1.6vw,1.5rem)] leading-[1.5] text-muted";
/** The desktop captures are a full 1440 × 928 viewport. */
const DESKTOP = "aspect-[1440/928]";
const LINK =
  "inline-flex underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent";

/** Alternating band, the same rhythm as the other case studies. */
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

/** A desktop capture in browser chrome, with a caption under it. */
function DesktopFigure({
  src,
  url,
  alt,
  lead,
  body,
  sizes
}: {
  src: string;
  url: string;
  alt: string;
  lead: string;
  body: string;
  sizes: string;
}) {
  return (
    <figure>
      <BrowserFrame src={src} alt={alt} url={url} aspect={DESKTOP} sizes={sizes} quality={90} />
      <figcaption className="mt-5 max-w-[40rem]">
        <span className="block text-[1.0625rem] font-medium leading-6 text-text">{lead}</span>
        <span className="mt-2 block text-base leading-[1.75] text-muted">{body}</span>
      </figcaption>
    </figure>
  );
}

export function FaxiesCaseStudy({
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
            {/* Four fields, so one row from lg up, as on the design system case. */}
            <dl className="grid gap-y-8 border-y border-line py-8 lg:grid-cols-4">
              {c.hero.meta.map(([label, value, href], index) => (
                <div
                  key={label}
                  className={cn(
                    "lg:px-8",
                    index > 0 && "lg:border-l lg:border-line",
                    index === 0 && "lg:pl-0"
                  )}
                >
                  <dt className="section-label">{label}</dt>
                  <dd className="mt-3 text-base text-text">
                    {href ? (
                      <a href={href} target="_blank" rel="noreferrer" className={LINK}>
                        {value}
                      </a>
                    ) : (
                      value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.1} className="mx-auto mt-12 w-full max-w-[78rem]">
            <BrowserFrame
              src={SHOT.home.src}
              alt={c.hero.alt}
              url={c.hero.url}
              aspect={DESKTOP}
              sizes="(min-width: 1248px) 78rem, 100vw"
              quality={90}
              priority
            />
          </Reveal>
        </div>
      </section>

      {/* Part 01 */}
      <Band tinted>
        <PartLabel part={c.part01.part} label={c.part01.label} />
        <div className="mt-6 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h2 className="section-title">{c.part01.title}</h2>
            {c.part01.body.map((paragraph, index) => (
              <p key={paragraph} className={cn(index === 0 ? "mt-8" : "mt-4", PARA)}>
                {paragraph}
              </p>
            ))}
          </Reveal>

          <div className="lg:pt-2">
            <p className="section-label">{c.part01.figureLabel}</p>
            <div className="mt-6">
              <PromiseLedger items={c.part01.promises} label={c.part01.figureLabel} />
            </div>
          </div>
        </div>
      </Band>

      {/* Part 02 */}
      <Band>
        <PartLabel part={c.part02.part} label={c.part02.label} />
        <Reveal className="mt-6 max-w-[44rem]">
          <h2 className="section-title">{c.part02.title}</h2>
          <p className={cn("mt-6", PARA)}>{c.part02.intro}</p>
        </Reveal>

        <div className="mt-12">
          <p className="section-label">{c.part02.figureLabel}</p>
          <div className="mt-6">
            <StepEvolution stages={c.part02.stages} label={c.part02.figureLabel} />
          </div>
        </div>

        <Reveal className="mx-auto mt-16 w-full max-w-[78rem]">
          <DesktopFigure
            src={SHOT.sendStep.src}
            {...c.part02.step}
            sizes="(min-width: 1248px) 78rem, 100vw"
          />
        </Reveal>

        <ComparisonPanel className="mt-16" portrait before={c.part02.pair[0]} after={c.part02.pair[1]} />

        <Reveal className="mt-12 max-w-[44rem]">
          <p className={PARA}>{c.part02.guest}</p>
        </Reveal>
      </Band>

      {/* Part 03 */}
      <Band tinted>
        <PartLabel part={c.part03.part} label={c.part03.label} />
        <div className="mt-6 grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <Reveal>
            <h2 className="section-title">{c.part03.title}</h2>
            {c.part03.body.map((paragraph, index) => (
              <p key={paragraph} className={cn(index === 0 ? "mt-8" : "mt-4", PARA)}>
                {paragraph}
              </p>
            ))}
          </Reveal>

          <div className="lg:pt-2">
            <p className="section-label">{c.part03.figureLabel}</p>
            <div className="mt-6">
              <FailureLedger rows={c.part03.failures} label={c.part03.figureLabel} />
            </div>
          </div>
        </div>

        <PhoneFigures className="mt-16" items={c.part03.phones} />

        <div className="mt-12">
          <PullStatement lead={c.part03.pull} />
        </div>
      </Band>

      {/* Part 04 */}
      <Band>
        <PartLabel part={c.part04.part} label={c.part04.label} />
        <Reveal className="mt-6 max-w-[44rem]">
          <h2 className="section-title">{c.part04.title}</h2>
          {c.part04.body.map((paragraph, index) => (
            <p key={paragraph} className={cn(index === 0 ? "mt-6" : "mt-4", PARA)}>
              {paragraph}
            </p>
          ))}
        </Reveal>

        <Reveal className="mx-auto mt-12 w-full max-w-[78rem]">
          <DesktopFigure
            src={SHOT.receipt.src}
            {...c.part04.receipt}
            sizes="(min-width: 1248px) 78rem, 100vw"
          />
        </Reveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-10">
          <Reveal>
            <DesktopFigure
              src={SHOT.delivered.src}
              {...c.part04.delivered}
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </Reveal>
          <Reveal delay={0.06}>
            <DesktopFigure
              src={SHOT.dashboard.src}
              {...c.part04.dashboard}
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </Reveal>
        </div>
      </Band>

      {/* Part 05 */}
      <Band tinted>
        <PartLabel part={c.part05.part} label={c.part05.label} />
        <Reveal className="mt-6 max-w-[44rem]">
          <h2 className="section-title">{c.part05.title}</h2>
          {c.part05.body.map((paragraph, index) => (
            <p key={paragraph} className={cn(index === 0 ? "mt-6" : "mt-4", PARA)}>
              {paragraph}
            </p>
          ))}
        </Reveal>

        <div className="mt-8 max-w-[56rem]">
          <MeasureLedger items={c.part05.measures} />
        </div>

        <Reveal className="mt-10 max-w-[44rem]">
          <p className={PARA}>
            <span className="font-medium text-text">{c.part05.rule.lead}</span> {c.part05.rule.body}
          </p>
        </Reveal>
      </Band>

      {/* Closing */}
      <Band>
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
