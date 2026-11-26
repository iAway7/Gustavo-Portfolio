import Image from "next/image";

import type { Hypothesis } from "@/components/case-study/installpros-uk/ledgers";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";

export type Phone = { src: string; width: number; height: number; label: string; alt: string };

/**
 * The three live heroes on a phone, side by side. On a phone the row scrolls
 * sideways instead of shrinking three screenshots to an unreadable width.
 * One Reveal for the whole row: a per-phone Reveal would keep the off-screen
 * phones hidden, and the peeking edge is what tells people the row scrolls.
 */
export function PhoneTrio({ phones }: { phones: readonly Phone[] }) {
  return (
    <Reveal className="rounded-[2rem] bg-panel px-4 py-8 sm:px-10 sm:py-12 lg:px-16 lg:py-16">
      <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:pb-0 lg:gap-10">
        {phones.map((phone, index) => (
          <div key={phone.src} className="w-[72%] shrink-0 snap-center sm:w-auto">
            <figure>
              <div className="overflow-hidden rounded-[1.75rem] border border-line bg-canvas shadow-float">
                <Image
                  src={phone.src}
                  alt={phone.alt}
                  width={phone.width}
                  height={phone.height}
                  quality={90}
                  priority={index === 0}
                  className="h-auto w-full"
                  sizes="(min-width: 1248px) 22rem, (min-width: 640px) 30vw, 72vw"
                />
              </div>
              <figcaption className="mt-4 section-label">{phone.label}</figcaption>
            </figure>
          </div>
        ))}
      </div>
    </Reveal>
  );
}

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

/** What each segment asks, and what its page does about it. */
export function SegmentCards({ items }: { items: Hypothesis[] }) {
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {items.map((item, index) => (
        <Reveal key={item.kicker} delay={index * 0.06} className="editorial-card p-7">
          <p className="text-[1rem] font-bold uppercase tracking-[0.18em] text-muted">{item.kicker}</p>
          <p className="mt-4 text-[clamp(1.2rem,1.8vw,1.5rem)] font-medium leading-[1.25] tracking-[-0.02em] text-text">
            {item.statement}
          </p>
          <p className="mt-4 text-base leading-[1.75] text-muted">{item.body}</p>
        </Reveal>
      ))}
    </div>
  );
}

export type CloneColumn = {
  heading: string;
  tone: "removed" | "kept" | "added";
  items: string[];
};

/** The commercial page, cloned and subtracted: three columns, section by section. */
export function CloneDiff({ columns, label }: { columns: CloneColumn[]; label: string }) {
  return (
    <div role="group" aria-label={label} className="grid gap-10 md:grid-cols-3 md:gap-x-10 lg:gap-x-16">
      {columns.map((column, index) => (
        <Reveal key={column.heading} delay={index * 0.05} className="border-t border-line pt-6">
          <p
            className={cn(
              "text-[1rem] font-bold uppercase tracking-[0.18em]",
              column.tone === "added" ? "text-accent" : "text-muted"
            )}
          >
            {column.heading}
          </p>
          <ul role="list" className="mt-5 grid gap-3">
            {column.items.map((item) => (
              <li
                key={item}
                className={cn(
                  "flex gap-3 text-[clamp(1rem,1.05vw,1.125rem)] leading-[1.5]",
                  column.tone === "removed" ? "text-muted line-through decoration-1" : "text-text"
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full",
                    column.tone === "added" ? "bg-accent" : "bg-barMuted"
                  )}
                />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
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
