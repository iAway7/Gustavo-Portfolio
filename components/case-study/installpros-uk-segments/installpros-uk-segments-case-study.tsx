import type { ReactNode } from "react";

import { BrowserFrame } from "@/components/case-study/emmvi/browser-frame";
import { ComparisonPanel } from "@/components/case-study/installpros-uk/comparison-panel";
import { PartLabel, PullStatement } from "@/components/case-study/installpros-uk/ledgers";
import { COPY, SHOT } from "@/components/case-study/installpros-uk-segments/copy";
import {
  DropoffBars,
  SegmentResults,
  SegmentShowcase
} from "@/components/case-study/installpros-uk-segments/figures";
import { MagneticLink } from "@/components/magnetic-link";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/i18n";
import type { ProjectCaseStudy } from "@/lib/site-data";

const PARA = "text-[clamp(1rem,1.05vw,1.125rem)] leading-[1.75] text-muted";
const STANDFIRST = "text-[clamp(1.125rem,1.6vw,1.5rem)] leading-[1.5] text-muted";

/** Alternating band, the same rhythm as the U.K. case it follows. */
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

export function InstallProsUkSegmentsCaseStudy({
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
            <dl className="grid gap-y-8 border-y border-line py-8 sm:grid-cols-3">
              {c.hero.meta.map(([label, value], index) => (
                <div
                  key={label}
                  className={cn(
                    "sm:px-8",
                    index > 0 && "sm:border-l sm:border-line",
                    index === 0 && "sm:pl-0"
                  )}
                >
                  <dt className="section-label">{label}</dt>
                  <dd className="mt-3 text-base text-text">{value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.1} className="mx-auto mt-12 w-full max-w-[78rem]">
            <BrowserFrame
              src={SHOT.heroDesktop.src}
              alt={c.hero.alt}
              url={c.hero.url}
              aspect="aspect-[1100/709]"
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
              <DropoffBars rows={c.part01.dropoff} legend={c.part01.legend} label={c.part01.figureLabel} />
            </div>
            <Reveal delay={0.06}>
              <p className="mt-6 text-[0.9375rem] leading-6 text-muted">{c.part01.figureNote}</p>
            </Reveal>
          </div>
        </div>
      </Band>

      {/* Part 02 */}
      <Band>
        <PartLabel part={c.part02.part} label={c.part02.label} />
        <Reveal className="mt-6 max-w-[48rem]">
          <h2 className="section-title">{c.part02.title}</h2>
          <p className={cn("mt-6", PARA)}>{c.part02.intro}</p>
        </Reveal>
        <div className="mt-12">
          <SegmentShowcase items={c.part02.segments} />
        </div>
      </Band>

      {/* Part 03 */}
      <Band tinted>
        <PartLabel part={c.part03.part} label={c.part03.label} />
        <Reveal className="mt-6 max-w-[44rem]">
          <h2 className="section-title">{c.part03.title}</h2>
          {c.part03.body.map((paragraph, index) => (
            <p key={paragraph} className={cn(index === 0 ? "mt-6" : "mt-4", PARA)}>
              {paragraph}
            </p>
          ))}
        </Reveal>

        {c.part03.pairs.map(([before, after], index) => (
          <ComparisonPanel
            key={before.figure}
            // The panel's own fill is the band's tint; white keeps it visible here.
            className={index === 0 ? "mt-12 !bg-canvas" : "mt-8 !bg-canvas"}
            portrait
            before={before}
            after={after}
          />
        ))}

        <Reveal className="mt-12 max-w-[44rem]">
          <p className={PARA}>{c.part03.reuse}</p>
        </Reveal>
      </Band>

      {/* Part 04 */}
      <Band>
        <PartLabel part={c.part04.part} label={c.part04.label} />
        <Reveal className="mt-6 max-w-[44rem]">
          <h2 className="section-title">{c.part04.title}</h2>
          <p className={cn("mt-6", PARA)}>{c.part04.intro}</p>
        </Reveal>

        <div className="mt-10">
          <SegmentResults
            results={c.part04.results}
            legend={c.part04.legend}
            caption={c.part04.caption}
          />
        </div>

        <div className="mt-12">
          <PullStatement lead={c.part04.pull} follow={c.part04.pending} />
        </div>

        <Reveal className="mt-8 max-w-[44rem]">
          <p className="text-[0.9375rem] leading-6 text-muted">{c.part04.note}</p>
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
