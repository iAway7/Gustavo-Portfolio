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
};

/**
 * Phone captures side by side with neutral labels: unlike the before/after
 * panel, neither side is the better one.
 */
export function PhoneFigures({ items, className }: { items: PhoneShot[]; className?: string }) {
  return (
    <div
      className={cn(
        "grid gap-8 rounded-[1.6rem] border border-line bg-canvas p-6 sm:p-8 md:grid-cols-2 lg:gap-10 lg:p-10",
        className
      )}
    >
      {items.map((item, index) => (
        <Reveal key={item.figure} delay={index * 0.06}>
          <figure>
            <div className="flex items-baseline justify-between gap-4 border-b border-text pb-3">
              <p className="text-[0.8125rem] font-bold uppercase tracking-[0.14em] text-text sm:text-[1rem] sm:tracking-[0.18em]">
                {item.label}
              </p>
              <p className="whitespace-nowrap text-[0.8125rem] font-bold uppercase tracking-[0.14em] text-muted sm:text-[1rem] sm:tracking-[0.18em]">
                {item.figure}
              </p>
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
              <span className="block text-[1.0625rem] font-medium leading-6 text-text">{item.lead}</span>
              <span className="mt-2 block text-base leading-[1.75] text-muted">{item.body}</span>
            </figcaption>
          </figure>
        </Reveal>
      ))}
    </div>
  );
}
