import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Section } from "./common";
import { ToolMark } from "./marks";
import { tools, type Tool } from "@/data/site";

const rows = ["lg:row-start-1", "lg:row-start-2", "lg:row-start-3"];

const Card = ({ tool }: { tool: Tool }) => (
  <a
    href={tool.href}
    target="_blank"
    rel="noopener noreferrer"
    className="group flex h-full items-start gap-4 rounded-lg border border-border bg-background p-4 transition-colors hover:border-primary/60 sm:p-5"
  >
    <ToolMark mark={tool.mark} className="size-14 flex-none transition-transform group-hover:-rotate-3" />
    <div className="min-w-0">
      <p className="flex items-center gap-1.5 font-mono text-[15px] font-medium group-hover:text-primary">
        {tool.name}
        <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-primary" aria-hidden />
      </p>
      <p className="mt-0.5 font-medium">{tool.tagline}</p>
      <p className="mt-1 text-[15px] leading-snug text-muted-foreground">{tool.text}</p>
    </div>
  </a>
);

// the node in the middle, with a spoke to each project around it
const Hub = () => (
  <div className="relative flex items-center gap-4 lg:h-full lg:flex-col lg:justify-center lg:gap-3">
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className="pointer-events-none absolute -inset-x-4 inset-y-0 hidden h-full w-[calc(100%+2rem)] lg:block"
      aria-hidden
    >
      {[16.7, 50, 83.3].flatMap((y) =>
        [0, 100].map((x) => (
          <g key={`${x}-${y}`}>
            <line x1={50} y1={50} x2={x} y2={y} className="stroke-border" strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
            <line
              x1={x}
              y1={y}
              x2={50}
              y2={50}
              className="net-flow stroke-primary/80"
              strokeWidth={3}
              strokeLinecap="round"
              strokeDasharray="1 31"
              vectorEffect="non-scaling-stroke"
              style={{ animationDelay: `${-(x + y) * 0.013}s` }}
            />
          </g>
        )),
      )}
    </svg>
    <img
      src="/images/logo-tile.png"
      alt=""
      width={96}
      height={96}
      loading="lazy"
      className="relative size-16 rounded-2xl ring-8 ring-background lg:size-24"
    />
    <div className="relative lg:rounded-md lg:bg-background lg:px-2 lg:text-center">
      <p className="text-lg font-semibold tracking-tight">jamixir</p>
      <p className="text-sm text-muted-foreground">the node</p>
    </div>
  </div>
);

export const Ecosystem = () => (
  <Section
    id="ecosystem"
    title="The Jamixir ecosystem"
    intro="Around the node: an SDK, two virtual machines, a network launcher and services to run. All on GitHub."
  >
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_13rem_minmax(0,1fr)] lg:grid-rows-3">
      <div className="sm:col-span-2 lg:col-span-1 lg:col-start-2 lg:row-span-3 lg:row-start-1">
        <Hub />
      </div>
      {tools.map((tool, i) => (
        <div key={tool.name} className={cn(i < 3 ? "lg:col-start-1" : "lg:col-start-3", rows[i % 3])}>
          <Card tool={tool} />
        </div>
      ))}
    </div>
  </Section>
);
