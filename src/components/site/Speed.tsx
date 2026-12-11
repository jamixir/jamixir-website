import { useState } from "react";
import { cn } from "@/lib/utils";
import { Section, TextLink } from "./common";
import { ToolMark } from "./marks";
import { table } from "./table";
import { links, speed } from "@/data/site";

// log scale, so a node twice as fast is the same step anywhere on the axis
const MIN = 1;
const MAX = 200;
const x = (ms: number) => ((Math.log10(ms) - Math.log10(MIN)) / (Math.log10(MAX) - Math.log10(MIN))) * 100;
const ticks = [
  { ms: 1, major: true },
  { ms: 2, major: false },
  { ms: 5, major: false },
  { ms: 10, major: true },
  { ms: 20, major: false },
  { ms: 50, major: false },
  { ms: 100, major: true },
  { ms: 200, major: false },
];

const SpeedChart = () => {
  const [active, setActive] = useState<number | null>(null);
  return (
    <figure className="rounded-lg border border-border p-5 sm:p-8">
      <figcaption>
        <p className="font-semibold">Block import score</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Weighted import time in milliseconds, log scale. Lower is faster.
        </p>
      </figcaption>

      <div className="relative mt-6 [--label:5.5rem] sm:[--label:7.5rem]">
        <div aria-hidden className="pointer-events-none absolute bottom-7 left-[var(--label)] right-0 top-0">
          {ticks.map((t) => (
            <span
              key={t.ms}
              className={cn("absolute inset-y-0 w-px", t.major ? "bg-border" : "bg-border/50 max-sm:hidden")}
              style={{ left: `${x(t.ms)}%` }}
            />
          ))}
        </div>

        <ul aria-label="Block import score by rank">
          {speed.rows.map((r) => {
            const ours = r.name === "Jamixir";
            return (
              <li
                key={r.rank}
                tabIndex={0}
                aria-label={`${r.rank}. ${r.name ?? "Another JAM node"}: ${r.ms} milliseconds`}
                onMouseEnter={() => setActive(r.rank)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(r.rank)}
                onBlur={() => setActive(null)}
                className="relative grid h-8 grid-cols-[var(--label)_minmax(0,1fr)] items-center rounded-sm outline-none hover:bg-foreground/[0.04] focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="flex items-baseline gap-2 pl-1 text-sm">
                  <span className="tabular w-5 text-right text-muted-foreground">{r.rank}</span>
                  {ours && <span className="font-semibold text-foreground">Jamixir</span>}
                </span>
                <span className="relative h-full">
                  <span
                    className={cn(
                      "absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-background",
                      ours ? "size-3.5 bg-chart-accent" : "size-2.5 bg-chart-muted",
                    )}
                    style={{ left: `${x(r.ms)}%` }}
                  />
                  {ours && (
                    <span
                      className="tabular absolute top-1/2 -translate-y-1/2 whitespace-nowrap pl-3.5 text-sm font-semibold"
                      style={{ left: `${x(r.ms)}%` }}
                    >
                      {r.ms} ms
                    </span>
                  )}
                  {active === r.rank && (
                    <span
                      role="presentation"
                      className="tabular pointer-events-none absolute bottom-[calc(50%+12px)] z-10 -translate-x-1/2 whitespace-nowrap rounded border border-border bg-popover px-2 py-1 text-xs text-popover-foreground"
                      style={{ left: `${Math.min(Math.max(x(r.ms), 12), 88)}%` }}
                    >
                      {r.name ?? `#${r.rank}`}: {r.ms} ms
                    </span>
                  )}
                </span>
              </li>
            );
          })}
        </ul>

        <div aria-hidden className="grid h-7 grid-cols-[var(--label)_minmax(0,1fr)]">
          <span />
          <span className="relative">
            {ticks.map((t) => (
              <span
                key={t.ms}
                className={cn(
                  "tabular absolute top-2 -translate-x-1/2 text-xs text-muted-foreground",
                  !t.major && "max-sm:hidden",
                )}
                style={{ left: `${x(t.ms)}%` }}
              >
                {t.ms}
              </span>
            ))}
          </span>
        </div>
      </div>

      <p className="mt-5 max-w-measure text-sm leading-relaxed text-muted-foreground">
        Score of each of 8 sets of <TextLink href={links.testVectors}>public test blocks</TextLink>: 35% median, 25%
        90th percentile, 20% mean, 10% 99th percentile and 10% standard deviation of the import time. The chart shows
        their geometric mean. One machine, one node at a time: Jamixir's development build with the recompiler on{" "}
        {speed.measured.jamixir}, the others' published fuzzer builds on {speed.measured.others}. Other
        implementations are shown by rank.
      </p>

      <details className="mt-4 text-sm">
        <summary className="inline-flex min-h-11 cursor-pointer items-center font-medium text-primary">
          Show the numbers
        </summary>
        <table className={cn(table.table, "mt-2 max-w-md")}>
          <thead className={table.thead}>
            <tr>
              <th scope="col" className={table.th}>
                Rank
              </th>
              <th scope="col" className={table.th}>
                Node
              </th>
              <th scope="col" className={cn(table.th, "text-right")}>
                Score, ms
              </th>
            </tr>
          </thead>
          <tbody>
            {speed.rows.map((r) => (
              <tr key={r.rank} className="border-b border-border last:border-b-0">
                <td className="tabular py-2 pr-4">{r.rank}</td>
                <td className={cn("py-2 pr-4", r.name ? "font-semibold" : "text-muted-foreground")}>
                  {r.name ?? "Another JAM node"}
                </td>
                <td className="tabular py-2 text-right">{r.ms.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  );
};

export const Speed = () => (
  <Section
    id="speed"
    title="One of the fastest JAM nodes"
    intro="We timed ten JAM nodes on the same machine with the same test blocks: how long each takes to import a block. Jamixir came third, just behind second."
  >
    <div className="grid gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
      <SpeedChart />
      <div className="space-y-4">
        <a
          href={links.pvmRust}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex gap-4 rounded-lg border border-border p-5 transition-colors hover:border-primary/60"
        >
          <ToolMark mark="pvmRust" className="size-14 flex-none" />
          <div>
            <p className="font-semibold group-hover:text-primary">Our own PVM</p>
            <p className="mt-1 leading-relaxed text-muted-foreground">
              Every service runs in pvm-rust, the virtual machine we wrote in Rust. It compiles service code to native
              x86-64.
            </p>
          </div>
        </a>
        <div className="flex gap-4 rounded-lg border border-border p-5">
          <img src="/images/logo-tile.png" alt="" width={56} height={56} loading="lazy" className="size-14 flex-none rounded-[11px]" />
          <div>
            <p className="font-semibold">Elixir and Rust</p>
            <p className="mt-1 leading-relaxed text-muted-foreground">
              Thousands of tasks at once on the Erlang VM. Signatures, erasure coding and the PVM in Rust.
            </p>
          </div>
        </div>
      </div>
    </div>
  </Section>
);
