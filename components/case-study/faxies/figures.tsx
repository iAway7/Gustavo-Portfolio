import Image from "next/image";

import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";

export type BrandPromise = {
  promise: string;
  /** The interface copy that keeps the promise, verbatim and in English. */
  line: string;
  where: string;
};

/** Each promise next to the exact line on screen that keeps it. */
export function PromiseLedger({ items, label }: { items: BrandPromise[]; label: string }) {
  return (
    <ol role="list" aria-label={label} className="border-t border-line">
      {items.map((item, index) => (
        <Reveal key={item.promise} delay={index * 0.05}>
          <li className="flex flex-wrap gap-x-8 gap-y-3 border-b border-line py-7">
            <p className="flex-[0_0_2.5rem] text-sm font-bold tracking-[0.1em] text-muted">
              {String(index + 1).padStart(2, "0")}
            </p>
            <div className="flex-[1_1_20rem]">
              <p className="text-[clamp(1.0625rem,1.2vw,1.25rem)] font-medium leading-[1.35] tracking-[-0.02em] text-text">
                {item.promise}
              </p>
              <p className="mt-4 inline-block rounded-xl border border-line bg-canvas px-4 py-3 text-[0.9375rem] leading-6 text-text">
                {item.line}
              </p>
              <p className="mt-4 text-base leading-[1.75] text-muted">{item.where}</p>
            </div>
          </li>
        </Reveal>
      ))}
    </ol>
  );
}

export type StepStage = { count: string; date: string; steps: string[]; note: string };

/**
 * The progress bar at each version, as a row of step chips. The chips shrink
 * row by row; the current flow, the last row, is in accent.
 */
export function StepEvolution({ stages, label }: { stages: StepStage[]; label: string }) {
  return (
    <ol role="list" aria-label={label} className="border-t border-line">
      {stages.map((stage, index) => {
        const current = index === stages.length - 1;

        return (
          <Reveal key={stage.count} delay={index * 0.05}>
            <li className="grid gap-4 border-b border-line py-7 md:grid-cols-[9rem_minmax(0,1fr)] md:gap-8">
              <div className="flex items-baseline gap-3 md:block">
                <p
                  className={cn(
                    "text-[clamp(1.25rem,1.6vw,1.5rem)] font-medium leading-none tracking-[-0.03em]",
                    current ? "text-accent" : "text-text"
                  )}
                >
                  {stage.count}
                </p>
                <p className="text-[0.9375rem] text-muted md:mt-2">{stage.date}</p>
              </div>
              <div>
                <ul role="list" className="flex flex-wrap gap-2">
                  {stage.steps.map((step, stepIndex) => (
                    <li
                      key={step}
                      className={cn(
                        "rounded-full border px-3.5 py-1.5 text-[0.9375rem] leading-5",
                        current
                          ? "border-accent bg-accent text-white"
                          : "border-line bg-canvas text-text"
                      )}
                    >
                      <span className="mr-1.5 text-[0.8125rem] opacity-60">{stepIndex + 1}</span>
                      {step}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 max-w-[40rem] text-base leading-[1.75] text-muted">{stage.note}</p>
              </div>
            </li>
          </Reveal>
        );
      })}
    </ol>
  );
}

export type FailureRow = { when: string; says: string; money: string };

/** Each failure as the status page words it, with the money sentence in accent. */
export function FailureLedger({ rows, label }: { rows: FailureRow[]; label: string }) {
  return (
    <ul role="list" aria-label={label} className="border-t border-line">
      {rows.map((row, index) => (
        <Reveal key={row.when} delay={index * 0.04}>
          <li className="flex flex-wrap gap-x-8 gap-y-2 border-b border-line py-6">
            <p className="flex-[1_1_11rem] text-[0.9375rem] leading-7 text-muted">{row.when}</p>
            <p className="flex-[3_1_20rem] text-[clamp(1rem,1.1vw,1.1875rem)] leading-[1.6] text-text">
              {row.says} <span className="font-medium text-accent">{row.money}</span>
            </p>
          </li>
        </Reveal>
      ))}
    </ul>
  );
}

export type PhoneShot = {
  label: string;
  figure: string;
  lead: string;
  body: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  /** The built screen, in accent, the same coding as the before/after panel. */
  accent?: boolean;
};

const PHONE_HEADER = "font-bold uppercase";
const PHONE_HEADER_SIZE = {
  wide: "text-[0.8125rem] tracking-[0.14em] sm:text-[1rem] sm:tracking-[0.18em]",
  // Three to a row leaves about 17rem a column, so the header steps down a size.
  narrow: "text-[0.8125rem] tracking-[0.14em]"
} as const;

/**
 * Phone captures side by side. Neutral by default: unlike the before/after
 * panel, neither side is the better one. An item marked `accent` takes the
 * panel's "after" colour, for a built screen next to its design.
 */
export function PhoneFigures({
  items,
  columns = 2,
  className
}: {
  items: PhoneShot[];
  columns?: 1 | 2 | 3;
  className?: string;
}) {
  const size = columns === 3 ? PHONE_HEADER_SIZE.narrow : PHONE_HEADER_SIZE.wide;

  return (
    <div
      className={cn(
        "grid gap-8 rounded-[1.6rem] border border-line bg-canvas p-6 sm:p-8 lg:gap-10 lg:p-10",
        columns === 2 && "md:grid-cols-2",
        columns === 3 && "lg:grid-cols-3",
        className
      )}
    >
      {items.map((item, index) => (
        <Reveal key={item.figure} delay={index * 0.06}>
          <figure>
            <div
              className={cn(
                "flex items-baseline justify-between gap-4 border-b pb-3",
                item.accent ? "border-accent" : "border-text"
              )}
            >
              <p className={cn(PHONE_HEADER, size, item.accent ? "text-accent" : "text-text")}>
                {item.label}
              </p>
              <p className={cn(PHONE_HEADER, size, "whitespace-nowrap text-muted")}>{item.figure}</p>
            </div>
            <div className="mx-auto mt-6 w-full max-w-[17rem] overflow-hidden rounded-[1.4rem] border border-line bg-canvas">
              <Image
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                quality={90}
                className="h-auto w-full"
                sizes="(min-width: 768px) 17rem, 100vw"
              />
            </div>
            <figcaption className="mt-5">
              <span
                className={cn(
                  "block text-[1.0625rem] font-medium leading-6",
                  item.accent ? "text-accent" : "text-text"
                )}
              >
                {item.lead}
              </span>
              <span className="mt-2 block text-base leading-[1.75] text-muted">{item.body}</span>
            </figcaption>
          </figure>
        </Reveal>
      ))}
    </div>
  );
}

export type Measure = { promise: string; measure: string };

/**
 * Each promise and the number that would show whether it holds, numbered in
 * the same order as the three promises at the top of the case.
 */
export function MeasureLedger({ items }: { items: Measure[] }) {
  return (
    <ol role="list" className="border-t border-line">
      {items.map((item, index) => (
        <Reveal key={item.promise} delay={index * 0.05}>
          <li className="flex flex-wrap gap-x-8 gap-y-2 border-b border-line py-6">
            <p className="flex-[0_0_2.5rem] text-sm font-bold leading-7 tracking-[0.1em] text-muted">
              {String(index + 1).padStart(2, "0")}
            </p>
            <p className="flex-[1_1_20rem] text-[clamp(1rem,1.1vw,1.1875rem)] leading-7 text-muted">
              <span className="font-medium text-text">{item.promise}:</span> {item.measure}
            </p>
          </li>
        </Reveal>
      ))}
    </ol>
  );
}

export type ScreenRow = { screen: string; web: string; isNew?: boolean };

/** The app's screens against the web page each one mirrors. */
export function ScreenMap({ rows, label }: { rows: ScreenRow[]; label: string }) {
  return (
    <ul role="list" aria-label={label} className="border-t border-line">
      {rows.map((row, index) => (
        <Reveal key={row.screen} delay={index * 0.03}>
          <li className="grid gap-1 border-b border-line py-4 md:grid-cols-[minmax(0,5fr)_2rem_minmax(0,7fr)] md:gap-4">
            <p
              className={cn(
                "text-[1.0625rem] font-medium leading-7",
                row.isNew ? "text-accent" : "text-text"
              )}
            >
              {row.screen}
            </p>
            <p aria-hidden="true" className="hidden leading-7 text-muted md:block">
              {row.isNew ? "" : "→"}
            </p>
            <p className={cn("text-base leading-7", row.isNew ? "text-accent" : "text-muted")}>
              {row.web}
            </p>
          </li>
        </Reveal>
      ))}
    </ul>
  );
}

export type Change = { lead: string; body: string };

/** Numbered changes: the line that changed, then why. */
export function ChangeLedger({ items, label }: { items: Change[]; label: string }) {
  return (
    <ol role="list" aria-label={label} className="border-t border-line">
      {items.map((item, index) => (
        <Reveal key={item.lead} delay={index * 0.05}>
          <li className="flex flex-wrap gap-x-8 gap-y-2 border-b border-line py-6">
            <p className="flex-[0_0_2.5rem] text-sm font-bold tracking-[0.1em] text-muted">
              {String(index + 1).padStart(2, "0")}
            </p>
            <div className="flex-[1_1_20rem]">
              <p className="text-[1.0625rem] font-medium leading-7 text-text">{item.lead}</p>
              <p className="mt-1 text-base leading-[1.75] text-muted">{item.body}</p>
            </div>
          </li>
        </Reveal>
      ))}
    </ol>
  );
}

export type Board = {
  label: string;
  lead: string;
  body: string;
  src: string;
  alt: string;
  width: number;
  height: number;
};

/** A design board of several phones, on its own light grey, with a caption. */
export function BoardFigure({
  board,
  sizes,
  priority = false
}: {
  board: Board;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <figure>
      <p className="border-b border-text pb-3 text-[0.8125rem] font-bold uppercase tracking-[0.14em] text-text sm:text-[1rem] sm:tracking-[0.18em]">
        {board.label}
      </p>
      <div className="mt-6 overflow-hidden rounded-[1.6rem] border border-line bg-[#fafafa] p-4 sm:p-8 lg:p-12">
        <Image
          src={board.src}
          alt={board.alt}
          width={board.width}
          height={board.height}
          quality={90}
          className="h-auto w-full"
          sizes={sizes}
          priority={priority}
        />
      </div>
      <figcaption className="mt-5 max-w-[40rem]">
        <span className="block text-[1.0625rem] font-medium leading-6 text-text">{board.lead}</span>
        <span className="mt-2 block text-base leading-[1.75] text-muted">{board.body}</span>
      </figcaption>
    </figure>
  );
}
