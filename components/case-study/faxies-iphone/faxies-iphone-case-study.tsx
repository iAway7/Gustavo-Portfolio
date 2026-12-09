import type { ReactNode } from "react";

import { COPY } from "@/components/case-study/faxies-iphone/copy";
import {
  BoardFigure,
  ChangeLedger,
  PhoneFigures,
  ScreenMap
} from "@/components/case-study/faxies/figures";
import { ComparisonPanel } from "@/components/case-study/installpros-uk/comparison-panel";
import { PartLabel } from "@/components/case-study/installpros-uk/ledgers";
import { MagneticLink } from "@/components/magnetic-link";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";
import { localizedPath, type Locale } from "@/lib/i18n";
import type { ProjectCaseStudy } from "@/lib/site-data";

const PARA = "text-[clamp(1rem,1.05vw,1.125rem)] leading-[1.75] text-muted";
const STANDFIRST = "text-[clamp(1.125rem,1.6vw,1.5rem)] leading-[1.5] text-muted";
const CLOSING_LINK = "mt-4 inline-flex text-2xl font-medium tracking-[-0.04em] text-text";

/** Alternating band, the same rhythm as the web case. */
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

/** A paragraph that opens with a bold run-in, as in "Sharing. The design…". */
function RunIn({ lead, children, className }: { lead: string; children: ReactNode; className?: string }) {
  return (
    <p className={cn(PARA, className)}>
      <span className="font-medium text-text">{lead}</span> {children}
    </p>
  );
}

export function FaxiesIphoneCaseStudy({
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
            <RunIn lead={c.hero.status.label} className="mt-5">
              {c.hero.status.body}
            </RunIn>
          </Reveal>

          <Reveal delay={0.06} className="mt-12">
            <dl className="grid gap-y-8 border-y border-line py-8 lg:grid-cols-4">
              {c.hero.meta.map(([label, value], index) => (
                <div
                  key={label}
                  className={cn(
                    "lg:px-8",
                    index > 0 && "lg:border-l lg:border-line",
                    index === 0 && "lg:pl-0"
                  )}
                >
                  <dt className="section-label">{label}</dt>
                  <dd className="mt-3 text-base text-text">{value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.1} className="mx-auto mt-12 w-full max-w-[78rem]">
            <BoardFigure board={c.hero.board} sizes="(min-width: 1248px) 78rem, 100vw" priority />
          </Reveal>
        </div>
      </section>

      {/* Part 01 */}
      <Band tinted>
        <PartLabel part={c.part01.part} label={c.part01.label} />
        <Reveal className="mt-6 max-w-[44rem]">
          <h2 className="section-title">{c.part01.title}</h2>
          {c.part01.body.map((paragraph, index) => (
            <p key={paragraph} className={cn(index === 0 ? "mt-6" : "mt-4", PARA)}>
              {paragraph}
            </p>
          ))}
        </Reveal>
      </Band>

      {/* Part 02 */}
      <Band>
        <PartLabel part={c.part02.part} label={c.part02.label} />
        <div className="mt-6 grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <Reveal>
            <h2 className="section-title">{c.part02.title}</h2>
            <p className={cn("mt-8", PARA)}>{c.part02.body}</p>
          </Reveal>

          <div className="lg:pt-2">
            <p className="section-label">{c.part02.figureLabel}</p>
            <div className="mt-6">
              <ScreenMap rows={c.part02.rows} label={c.part02.figureLabel} />
            </div>
          </div>
        </div>
      </Band>

      {/* Part 03 */}
      <Band tinted>
        <PartLabel part={c.part03.part} label={c.part03.label} />
        <Reveal className="mt-6 max-w-[44rem]">
          <h2 className="section-title">{c.part03.title}</h2>
          <RunIn lead={c.part03.sharing.lead} className="mt-6">
            {c.part03.sharing.body[0]}
          </RunIn>
          {c.part03.sharing.body.slice(1).map((paragraph) => (
            <p key={paragraph} className={cn("mt-4", PARA)}>
              {paragraph}
            </p>
          ))}
        </Reveal>

        <PhoneFigures className="mt-12" columns={3} items={c.part03.shareFigures} />

        <div className="mt-16 grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="max-w-[44rem]">
            <RunIn lead={c.part03.payment.lead}>{c.part03.payment.body}</RunIn>
          </Reveal>
          <PhoneFigures columns={1} items={[c.part03.paymentFigure]} />
        </div>
      </Band>

      {/* Part 04 */}
      <Band>
        <PartLabel part={c.part04.part} label={c.part04.label} />
        <div className="mt-6 grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <Reveal>
            <h2 className="section-title">{c.part04.title}</h2>
            <p className={cn("mt-8", PARA)}>{c.part04.intro}</p>
          </Reveal>

          <div className="lg:pt-2">
            <p className="section-label">{c.part04.figureLabel}</p>
            <div className="mt-6">
              <ChangeLedger items={c.part04.changes} label={c.part04.figureLabel} />
            </div>
          </div>
        </div>

        {c.part04.pairs.map(([design, built]) => (
          <ComparisonPanel
            key={design.figure}
            className="mt-16"
            portrait
            before={design}
            after={built}
          />
        ))}

        <Reveal className="mt-12 max-w-[44rem]">
          <p className={PARA}>{c.part04.smaller}</p>
          <p className={cn("mt-4", PARA)}>{c.part04.navigation}</p>
          <p className={cn("mt-4", PARA)}>{c.part04.bug}</p>
        </Reveal>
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

        <Reveal className="mx-auto mt-12 w-full max-w-[78rem]">
          <BoardFigure board={c.part05.board} sizes="(min-width: 1248px) 78rem, 100vw" />
        </Reveal>
      </Band>

      {/* Closing */}
      <Band>
        <Reveal className="flex flex-wrap gap-x-20 gap-y-10">
          {nextProject ? (
            <div>
              <p className="section-label">{c.closing.nextProject}</p>
              <MagneticLink href={nextProject.href} className={CLOSING_LINK}>
                {nextProject.title}
              </MagneticLink>
            </div>
          ) : null}
          <div>
            <p className="section-label">{c.closing.also}</p>
            <MagneticLink href={localizedPath("/work/faxies", locale)} className={CLOSING_LINK}>
              {c.closing.web}
            </MagneticLink>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-12 max-w-[44rem] text-sm leading-6 text-muted">{c.closing.footnote}</p>
        </Reveal>
      </Band>
    </main>
  );
}
