import Image from "next/image";

import type { Hypothesis } from "@/components/case-study/installpros-uk/ledgers";
import { Reveal } from "@/components/reveal";

export type DropoffRow = { label: string; share: number; value: string };

/**
 * One bar per old form. The accent share is the postcode question; the track
 * behind it is every other question on the form.
 */
export function DropoffBars({
  rows,
  legend,
  label
}: {
  rows: DropoffRow[];
  legend: [string, string];
  label: string;
}) {
  return (
    <Reveal>
      <div className="flex flex-wrap gap-x-6 gap-y-2 border-b border-line pb-4" aria-hidden="true">
        <span className="flex items-center gap-2 text-[0.9375rem] text-muted">
          <span className="h-2.5 w-6 rounded-full bg-accent" />
          {legend[0]}
        </span>
        <span className="flex items-center gap-2 text-[0.9375rem] text-muted">
          <span className="h-2.5 w-6 rounded-full bg-line" />
          {legend[1]}
        </span>
      </div>
      <ol role="list" aria-label={label} className="mt-6 grid gap-6">
        {rows.map((row) => (
          <li key={row.label}>
            <div className="flex items-baseline justify-between gap-4">
              <p className="text-xl font-medium tracking-[-0.02em] text-text">{row.label}</p>
              <p className="text-xl font-medium tracking-[-0.02em] text-accent">
                <span className="sr-only">{legend[0]}: </span>
                {row.value}
              </p>
            </div>
            <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-line" aria-hidden="true">
              <div className="h-full rounded-full bg-accent" style={{ width: `${row.share}%` }} />
            </div>
          </li>
        ))}
      </ol>
    </Reveal>
  );
}

export type Segment = Hypothesis & {
  /** What the chats added to this page, listed under the text. */
  added?: { heading: string; items: string[] };
  /** The section of the live page that answers this segment's question. */
  shot: { src: string; width: number; height: number; alt: string; lead: string; body: string };
};

/**
 * One row per segment: what its customers ask on the left, the section of the
 * live page that answers it on the right. The screenshot opens full size,
 * because a desktop section is unreadable at phone width.
 */
export function SegmentShowcase({ items }: { items: Segment[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <div
          key={item.kicker}
          className="grid gap-8 py-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:py-16"
        >
          <Reveal>
            <p className="text-[1rem] font-bold uppercase tracking-[0.18em] text-muted">{item.kicker}</p>
            <p className="mt-4 text-[clamp(1.3rem,2vw,1.7rem)] font-medium leading-[1.2] tracking-[-0.03em] text-text">
              {item.statement}
            </p>
            <p className="mt-5 text-[clamp(1rem,1.05vw,1.125rem)] leading-[1.75] text-muted">{item.body}</p>
            {item.added ? (
              <div className="mt-8 border-t border-line pt-6">
                <p className="text-[1rem] font-bold uppercase tracking-[0.18em] text-accent">
                  {item.added.heading}
                </p>
                <ul role="list" className="mt-5 grid gap-3">
                  {item.added.items.map((line) => (
                    <li
                      key={line}
                      className="flex gap-3 text-[clamp(1rem,1.05vw,1.125rem)] leading-[1.5] text-text"
                    >
                      <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {line}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </Reveal>

          <Reveal delay={0.06}>
            <figure>
              <a
                href={item.shot.src}
                target="_blank"
                rel="noreferrer"
                aria-label={`${item.shot.alt} (open full size)`}
                className="relative block cursor-zoom-in overflow-hidden rounded-[1.4rem] border border-line bg-canvas"
              >
                <Image
                  src={item.shot.src}
                  alt={item.shot.alt}
                  width={item.shot.width}
                  height={item.shot.height}
                  quality={90}
                  className="h-auto w-full"
                  sizes="(min-width: 1408px) 46rem, (min-width: 1024px) 56vw, 100vw"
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
              <figcaption className="mt-5">
                <span className="block text-[1.0625rem] font-medium leading-6 text-text">{item.shot.lead}</span>
                <span className="mt-2 block text-base leading-[1.75] text-muted">{item.shot.body}</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      ))}
    </div>
  );
}


export type SegmentMetric = { metric: string; gloss: string; before: string; after: string };
export type SegmentResult = { segment: string; metrics: SegmentMetric[] };

const pct = (value: string) => Math.min(100, Math.max(0, parseFloat(value.replace(",", ".")) || 0));

/**
 * One card per segment page, each metric as two bars on the same 0 to 100
 * scale: the old form muted, the new page in accent.
 */
export function SegmentResults({
  results,
  legend,
  caption
}: {
  results: SegmentResult[];
  legend: [string, string];
  caption: string;
}) {
  return (
    <Reveal>
      <div className="flex flex-wrap gap-x-6 gap-y-2 pb-6" aria-hidden="true">
        <span className="flex items-center gap-2 text-[0.9375rem] text-muted">
          <span className="h-2.5 w-6 rounded-full bg-barMuted" />
          {legend[0]}
        </span>
        <span className="flex items-center gap-2 text-[0.9375rem] text-muted">
          <span className="h-2.5 w-6 rounded-full bg-accent" />
          {legend[1]}
        </span>
      </div>
      <ul role="list" aria-label={caption} className="grid gap-4 lg:grid-cols-3">
        {results.map((result) => (
          <li key={result.segment} className="rounded-2xl border border-line px-5 py-6 sm:px-6">
            <p className="text-[clamp(1.125rem,1.4vw,1.3rem)] font-medium leading-[1.3] tracking-[-0.02em] text-text">
              {result.segment}
            </p>
            <ul role="list" className="mt-2 divide-y divide-line">
              {result.metrics.map((row) => (
                <li key={row.metric} className="py-5 last:pb-0">
                  <p className="text-[1.0625rem] font-medium leading-6 text-text">{row.metric}</p>
                  <p className="text-[0.9375rem] leading-6 text-muted">{row.gloss}</p>
                  <div className="mt-3 grid gap-2">
                    <div className="flex items-center gap-4">
                      <span className="h-2.5 flex-1" aria-hidden="true">
                        <span
                          className="block h-full min-w-[0.5rem] rounded-full bg-barMuted"
                          style={{ width: `${pct(row.before)}%` }}
                        />
                      </span>
                      <span className="min-w-[3.75rem] text-right text-base font-medium tracking-[-0.02em] text-muted">
                        <span className="sr-only">{legend[0]}: </span>
                        {row.before}
                      </span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="h-2.5 flex-1" aria-hidden="true">
                        <span
                          className="block h-full min-w-[0.5rem] rounded-full bg-accent"
                          style={{ width: `${pct(row.after)}%` }}
                        />
                      </span>
                      <span className="min-w-[3.75rem] text-right text-lg font-medium tracking-[-0.02em] text-accent">
                        <span className="sr-only">{legend[1]}: </span>
                        {row.after}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
