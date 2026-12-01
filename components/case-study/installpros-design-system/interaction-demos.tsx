"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

import { cn } from "@/lib/utils";

import s from "./interaction-demos.module.css";

/*
 * Live versions of the InstallPros system's controls, rebuilt for the case
 * study on the system's own tokens and timings (see the CSS module). The UI
 * text stays in English in both locales, like the screenshots: it is the
 * product's interface, not the case's prose.
 */

type Density = "editorial" | "product";

/** The white preview box, split into one pane per density. */
export function Stage({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "grid rounded-[1.4rem] border border-line bg-canvas sm:grid-cols-2 [&>*+*]:border-t [&>*+*]:border-line sm:[&>*+*]:border-l sm:[&>*+*]:border-t-0",
        className
      )}
    >
      {children}
    </div>
  );
}

export function Pane({
  label,
  density,
  children,
  className
}: {
  label: string;
  density: Density;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("p-6 sm:p-8", className)}>
      <p className="caption">{label}</p>
      <div className={cn(s[density], "mt-6")}>{children}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

export function ButtonDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <button type="button" className={cn(s.button, s.primary)}>
        Get my quote
      </button>
      <button type="button" className={cn(s.button, s.secondary)}>
        Back
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */

const CLOSE_MS = 150;

export function SelectDemo({
  label,
  options,
  defaultIndex = 0
}: {
  label: string;
  options: string[];
  defaultIndex?: number;
}) {
  const id = useId();
  const [value, setValue] = useState(defaultIndex);
  const [state, setState] = useState<"closed" | "open" | "closing">("closed");
  const [active, setActive] = useState(defaultIndex);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const optionRefs = useRef<(HTMLLIElement | null)[]>([]);
  const closeTimer = useRef<number | undefined>(undefined);

  const isOpen = state !== "closed";

  function open() {
    window.clearTimeout(closeTimer.current);
    setActive(value);
    setState("open");
  }

  function close(returnFocus = true) {
    if (state === "closed") return;
    setState("closing");
    closeTimer.current = window.setTimeout(() => setState("closed"), CLOSE_MS);
    if (returnFocus) triggerRef.current?.focus();
  }

  function pick(index: number) {
    setValue(index);
    close();
  }

  // Focus follows the highlighted option, as in Radix Select.
  useEffect(() => {
    if (state === "open") optionRefs.current[active]?.focus();
  }, [state, active]);

  // A press outside closes without stealing focus back.
  useEffect(() => {
    if (state !== "open") return;
    function onPointerDown(event: PointerEvent) {
      if (!boxRef.current?.contains(event.target as Node)) close(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  });

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  function onTriggerKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (["ArrowDown", "ArrowUp", "Enter", " "].includes(event.key)) {
      event.preventDefault();
      open();
    }
  }

  function onListKeyDown(event: KeyboardEvent<HTMLUListElement>) {
    const last = options.length - 1;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((i) => Math.min(i + 1, last));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (event.key === "Home") {
      event.preventDefault();
      setActive(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setActive(last);
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      pick(active);
    } else if (event.key === "Escape") {
      event.preventDefault();
      close();
    } else if (event.key === "Tab") {
      event.preventDefault();
      close();
    }
  }

  return (
    <div ref={boxRef} className={s.select}>
      <span id={`${id}-label`} className={s.label}>
        {label}
      </span>
      <button
        ref={triggerRef}
        type="button"
        className={s.trigger}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={isOpen ? `${id}-list` : undefined}
        aria-labelledby={`${id}-label ${id}-value`}
        onClick={() => (state === "open" ? close() : open())}
        onKeyDown={onTriggerKeyDown}
      >
        <span id={`${id}-value`}>{options[value]}</span>
        <svg className={s.chevron} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {isOpen ? (
        <ul
          id={`${id}-list`}
          role="listbox"
          aria-labelledby={`${id}-label`}
          className={s.content}
          data-state={state === "closing" ? "closed" : "open"}
          onKeyDown={onListKeyDown}
        >
          {options.map((option, index) => (
            <li
              key={option}
              ref={(node) => {
                optionRefs.current[index] = node;
              }}
              role="option"
              aria-selected={index === value}
              tabIndex={-1}
              className={s.item}
              onPointerMove={() => {
                if (active !== index) setActive(index);
              }}
              onClick={() => pick(index)}
            >
              <span className={s.tick} aria-hidden="true">
                {index === value ? (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : null}
              </span>
              {option}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */

function SwitchRow({ label, defaultChecked }: { label: string; defaultChecked: boolean }) {
  const id = useId();
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <div className={s.switchRow}>
      <label htmlFor={id}>{label}</label>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        className={s.switch}
        onClick={() => setChecked((c) => !c)}
      >
        <span className={s.thumb} aria-hidden="true" />
      </button>
    </div>
  );
}

export function SwitchDemo() {
  return (
    <div>
      <SwitchRow label="New lead alerts" defaultChecked />
      <SwitchRow label="Weekly summary" defaultChecked={false} />
    </div>
  );
}

/* ------------------------------------------------------------------ */

export function FieldDemo({
  placeholder,
  errorValue,
  errorMessage
}: {
  placeholder: string;
  errorValue: string;
  errorMessage: string;
}) {
  const id = useId();

  return (
    <div className="grid gap-4">
      <input className={s.field} placeholder={placeholder} aria-label={placeholder} />
      <div>
        <input
          className={s.field}
          defaultValue={errorValue}
          aria-label={placeholder}
          aria-invalid="true"
          aria-describedby={`${id}-error`}
        />
        <p id={`${id}-error`} className={s.error}>
          {errorMessage}
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

export function CurveDemo({ system, browser, play }: { system: string; browser: string; play: string }) {
  const [end, setEnd] = useState(false);

  return (
    <div className="rounded-[1.4rem] border border-line bg-canvas p-6 sm:p-8">
      <div className="grid gap-6">
        <div>
          <p className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-sm text-muted">
            <span className="font-medium text-text">{system}</span>
            <code className="font-mono text-[0.8125rem]">cubic-bezier(0.16, 1, 0.3, 1)</code>
          </p>
          <div className={cn(s.track, "mt-3")}>
            <span className={cn(s.dot, s.dotSystem)} data-end={end} aria-hidden="true" />
          </div>
        </div>
        <div>
          <p className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-sm text-muted">
            <span className="font-medium text-text">{browser}</span>
            <code className="font-mono text-[0.8125rem]">ease-out</code>
          </p>
          <div className={cn(s.track, "mt-3")}>
            <span className={cn(s.dot, s.dotBrowser)} data-end={end} aria-hidden="true" />
          </div>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setEnd((e) => !e)}
        className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-text px-5 text-sm font-medium text-white transition-colors hover:bg-black"
      >
        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
          <path d="M2.5 1.5v9l8-4.5z" fill="currentColor" />
        </svg>
        {play} · 450 ms
      </button>
    </div>
  );
}
