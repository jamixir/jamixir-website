import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Section, Term } from "./common";
import { chain, terms } from "@/data/site";

const lit = ["fill-petal-1", "fill-petal-2", "fill-petal-3"];

// a slice of the cores: a few busy at any moment, ours in the accent
const Cores = () => (
  <svg viewBox="0 0 160 96" className="h-full w-full" aria-hidden>
    {Array.from({ length: 24 }, (_, i) => {
      const col = i % 8;
      const row = Math.floor(i / 8);
      const busy = [1, 4, 6, 9, 11, 14, 16, 19, 21].indexOf(i);
      return (
        <rect
          key={i}
          x={8 + col * 19}
          y={14 + row * 24}
          width={13}
          height={13}
          rx={3}
          className={cn(
            i === 12 ? "fill-primary" : busy >= 0 ? cn(lit[busy % 3], "core-blink") : "fill-foreground/10",
          )}
          style={busy >= 0 ? { animationDelay: `${-busy * 0.45}s` } : undefined}
        />
      );
    })}
  </svg>
);

// a work report, signed by the validators of its core
const Signed = () => (
  <svg viewBox="0 0 160 96" className="h-full w-full" aria-hidden>
    <rect x={58} y={14} width={44} height={60} rx={5} className="fill-background stroke-foreground/40" strokeWidth={1.5} />
    {[28, 38, 48].map((y, i) => (
      <line key={y} x1={66} x2={i === 2 ? 84 : 94} y1={y} y2={y} className="stroke-foreground/25" strokeWidth={3} strokeLinecap="round" />
    ))}
    <rect x={66} y={58} width={13} height={8} rx={2} className="fill-primary" />
    {[
      [26, 30],
      [26, 66],
      [134, 48],
    ].map(([x, y], i) => (
      <g key={i}>
        <line x1={x < 80 ? x + 11 : x - 11} y1={y} x2={x < 80 ? 58 : 102} y2={y < 50 ? y + 4 : y < 60 ? y : y - 4} className="stroke-foreground/20" strokeWidth={1.5} />
        <circle cx={x} cy={y} r={11} className="fill-petal-2" />
        <path
          d={`M ${x - 4.5} ${y + 0.5} l 3 3 l 6 -6.5`}
          className="fill-none stroke-background"
          strokeWidth={2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    ))}
  </svg>
);

// the data cut into pieces and spread over every validator
const Spread = () => {
  const pieces = Array.from({ length: 6 }, (_, i) => ({ x: 16 + (i % 2) * 15, y: 22 + Math.floor(i / 2) * 18 }));
  const holders = Array.from({ length: 7 }, (_, i) => ({ x: 128 + (i % 2 === 0 ? 0 : 14), y: 12 + i * 12 }));
  return (
    <svg viewBox="0 0 160 96" className="h-full w-full" aria-hidden>
      {holders.map((h, i) => (
        <line key={`l${i}`} x1={50} y1={48} x2={h.x - 6} y2={h.y} className="stroke-foreground/15" strokeWidth={1.25} />
      ))}
      {pieces.map((p, i) => (
        <rect key={`p${i}`} x={p.x} y={p.y} width={13} height={16} rx={2} className={lit[i % 3]} />
      ))}
      {holders.map((h, i) => (
        <g key={`h${i}`}>
          <circle cx={h.x} cy={h.y} r={6} className="fill-background stroke-foreground/40" strokeWidth={1.25} />
          <rect x={h.x - 2.5} y={h.y - 3} width={5} height={6} rx={1} className={lit[i % 3]} />
        </g>
      ))}
    </svg>
  );
};

// the chain grows by a block, and the service's state changes with it
const Chain = () => (
  <svg viewBox="0 0 160 96" className="h-full w-full" aria-hidden>
    {[0, 1, 2].map((i) => (
      <g key={i}>
        {i > 0 && <line x1={14 + i * 42 - 14} x2={14 + i * 42} y1={30} y2={30} className="stroke-foreground/30" strokeWidth={2} />}
        <rect
          x={14 + i * 42}
          y={16}
          width={28}
          height={28}
          rx={5}
          className={i === 2 ? "fill-primary" : "fill-foreground/15"}
        />
      </g>
    ))}
    <line x1={112} x2={112} y1={44} y2={58} className="stroke-primary" strokeWidth={2} />
    <rect x={40} y={58} width={110} height={30} rx={4} className="fill-background stroke-foreground/30" strokeWidth={1.25} />
    {[0, 1].map((r) => (
      <g key={r}>
        <rect x={46} y={63 + r * 12} width={34} height={7} rx={2} className="fill-foreground/15" />
        <rect
          x={86}
          y={63 + r * 12}
          width={58}
          height={7}
          rx={2}
          className={r === 1 ? "fill-petal-3" : "fill-foreground/15"}
        />
      </g>
    ))}
  </svg>
);

const steps: { title: string; where: "in core" | "on chain" | "between"; art: ReactNode; text: ReactNode }[] = [
  {
    title: "Refine",
    where: "in core",
    art: <Cores />,
    text: (
      <>
        You send work for a service. It runs on one of hundreds of cores, side by side with everyone else's. This is
        the heavy part, and it happens off chain.{" "}
        <Term href={terms.refine}>More on refine</Term>
      </>
    ),
  },
  {
    title: "Guarantee",
    where: "between",
    art: <Signed />,
    text: "The validators assigned to that core run the work too, agree on the result and sign it. The signed result goes into a block.",
  },
  {
    title: "Make available",
    where: "between",
    art: <Spread />,
    text: (
      <>
        The work's data is <Term href={terms.erasureCoding}>cut into pieces</Term> and spread across all validators.
        Any third of them can put it back together, so it survives even if most go offline.
      </>
    ),
  },
  {
    title: "Accumulate",
    where: "on chain",
    art: <Chain />,
    text: (
      <>
        On chain, the service takes the result and updates its state, the same on every node. This part is small and
        fast. <Term href={terms.accumulate}>More on accumulate</Term>
      </>
    ),
  },
];

const facts = [
  { value: chain.validators, label: "validators" },
  { value: chain.cores, label: "cores working in parallel" },
  { value: `${chain.slotSeconds} s`, label: "between blocks" },
];

export const HowJamWorks = () => (
  <Section
    id="jam"
    title="What is JAM?"
    intro={
      <>
        A blockchain built like a computer with hundreds of processors. Apps on it are called services, and anyone can
        deploy one. Every piece of work for a service takes the same four steps, and Jamixir runs all of them. It is all
        defined in the <Term href={terms.graypaper}>Gray Paper</Term>, JAM's specification.
      </>
    }
  >
    <ol className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 xl:grid-cols-4">
      {steps.map((s, i) => (
        <li key={s.title} className="flex flex-col bg-background p-6">
          <div className="h-36 rounded-md bg-muted/60 p-3">{s.art}</div>
          <div className="mt-5 flex items-baseline justify-between gap-3">
            <h3 className="text-xl">
              <span className="mr-2 font-serif text-primary">{i + 1}</span>
              {s.title}
            </h3>
            {s.where !== "between" && (
              <span
                className={cn(
                  "whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-medium",
                  s.where === "in core" ? "border-petal-3/60 text-foreground" : "border-primary/60 text-foreground",
                )}
              >
                {s.where}
              </span>
            )}
          </div>
          <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{s.text}</p>
        </li>
      ))}
    </ol>

    <div className="mt-8 flex flex-wrap items-baseline gap-x-10 gap-y-3">
      <p className="text-sm text-muted-foreground">On the full network:</p>
      {facts.map((f) => (
        <p key={f.label} className="flex items-baseline gap-2">
          <span className="text-2xl font-semibold tracking-tight">{f.value}</span>
          <span className="text-muted-foreground">{f.label}</span>
        </p>
      ))}
    </div>
  </Section>
);
