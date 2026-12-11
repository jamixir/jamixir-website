import { Flag } from "lucide-react";
import { cn } from "@/lib/utils";
import { Section, StatusLabel, Term } from "./common";
import { roadmap, scale, targets, terms, timeline } from "@/data/site";

// every validator of a full JAM network as a dot, the ones we run today in the accent
const Validators = ({ cols, className }: { cols: number; className?: string }) => {
  const rows = Math.ceil(scale.full / cols);
  const step = 10;
  return (
    <svg viewBox={`0 0 ${cols * step} ${rows * step}`} className={cn("h-auto w-full", className)} aria-hidden>
      {Array.from({ length: scale.full }, (_, i) => {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const today = row < 2 && col < scale.today / 2;
        return (
          <circle
            key={i}
            cx={col * step + step / 2}
            cy={row * step + step / 2}
            r={today ? 3.6 : 2.6}
            className={today ? "fill-primary" : "fill-foreground/20"}
          />
        );
      })}
    </svg>
  );
};

const Columns = () => (
  <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-3">
    {roadmap.map((col) => (
      <div key={col.status} className="flex flex-col bg-background p-6">
        <h3 className="sr-only">{col.when ? `${col.title}, ${col.when}` : col.title}</h3>
        <div aria-hidden className="flex items-baseline justify-between gap-4">
          <StatusLabel status={col.status} label={col.title} />
          {col.when && <span className="tabular text-sm font-semibold">{col.when}</span>}
        </div>
        <ul className="mt-5 space-y-2.5">
          {col.items.map((item) => (
            <li key={item} className="flex gap-3 leading-snug">
              <span
                aria-hidden
                className={cn(
                  "mt-[0.45rem] size-1.5 flex-none rounded-full",
                  col.status === "done" && "bg-done",
                  col.status === "progress" && "bg-progress",
                  col.status === "planned" && "border border-muted-foreground",
                )}
              />
              <span className={col.status === "planned" ? "text-muted-foreground" : undefined}>{item}</span>
            </li>
          ))}
        </ul>
        {col.goal && (
          <div className="mt-auto pt-6">
            <p className="flex items-center gap-2.5 border-t border-border pt-4 font-medium leading-snug">
              <Flag className="h-4 w-4 flex-none text-primary" aria-hidden />
              {col.goal}
            </p>
          </div>
        )}
      </div>
    ))}
  </div>
);

const FullNetwork = () => (
  <div className="mt-6 grid items-center gap-x-10 gap-y-6 rounded-lg border border-border p-6 sm:p-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
    <div>
      <div className="flex items-start gap-4 font-semibold tracking-tight">
        <div>
          <p className="text-4xl text-primary">{scale.today}</p>
          <p className="mt-1 text-sm font-normal text-muted-foreground">today</p>
        </div>
        <span aria-hidden className="mt-1.5 text-2xl text-muted-foreground">
          →
        </span>
        <div>
          <p className="text-4xl">{scale.full.toLocaleString("en")}</p>
          <p className="mt-1 text-sm font-normal text-muted-foreground">{targets.planned}</p>
        </div>
      </div>
      <p className="mt-4 leading-relaxed text-muted-foreground">
        Our test networks run {scale.today} validators. Next, a full JAM network of{" "}
        {scale.full.toLocaleString("en")}, on the <Term href={terms.toaster}>JAM Toaster</Term>.
      </p>
    </div>
    <div>
      <Validators cols={62} className="hidden sm:block" />
      <Validators cols={33} className="mx-auto max-w-[20rem] sm:hidden" />
    </div>
  </div>
);

const Timeline = () => (
  <ol className="relative mt-6 grid gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
    <span aria-hidden className="absolute left-0 right-0 top-[2.15rem] hidden h-px bg-border lg:block" />
    {timeline.map((e, i) => (
      <li key={e.title} className="relative flex gap-4 lg:block lg:pr-4">
        <div className="lg:h-6">
          <span className="tabular whitespace-nowrap text-sm text-muted-foreground">{e.date}</span>
        </div>
        <span
          aria-hidden
          className={cn(
            "relative mt-1.5 block size-3 flex-none rounded-full ring-4 ring-background max-lg:order-first lg:mt-1.5",
            i === timeline.length - 1 ? "bg-primary" : "bg-petal-3",
          )}
        />
        <p className="font-medium leading-snug lg:mt-3">
          {e.href ? (
            <a
              href={e.href}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-foreground/25 underline-offset-4 hover:decoration-foreground"
            >
              {e.title}
            </a>
          ) : (
            e.title
          )}
        </p>
      </li>
    ))}
  </ol>
);

export const Roadmap = () => (
  <Section id="roadmap" title="Where Jamixir is going" intro="What works today, what we are building, and what comes next.">
    <Columns />
    <FullNetwork />
    <h3 className="mt-16 text-2xl">So far</h3>
    <Timeline />
  </Section>
);
