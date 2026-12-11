import { cn } from "@/lib/utils";

// Six validators on one chain, as in our mixed runs: Jamixir nodes are the flower, other implementations the ring
const CX = 240;
const CY = 200;
const R = 150;

const nodes = Array.from({ length: 6 }, (_, k) => {
  const angle = ((-90 + k * 60) * Math.PI) / 180;
  return { x: CX + R * Math.cos(angle), y: CY + R * Math.sin(angle), jamixir: k % 2 === 0 };
});

const ring = nodes.map((_, i) => [i, (i + 1) % 6]);
const chords = nodes.map((_, i) => [i, (i + 2) % 6]);

const petals = ["fill-petal-1", "fill-petal-2", "fill-petal-3", "fill-petal-4"];

const Flower = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={32} className="fill-background stroke-border" strokeWidth={1.5} />
    {Array.from({ length: 8 }, (_, i) => (
      <ellipse
        key={i}
        cy={-10.5}
        rx={6.5}
        ry={11}
        transform={`rotate(${i * 45})`}
        className={petals[i % 4]}
        opacity={0.88}
      />
    ))}
    <circle r={3} className="fill-background" />
  </g>
);

const Ring = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={32} className="fill-background stroke-border" strokeWidth={1.5} />
    <circle r={14} className="fill-none stroke-foreground/60" strokeWidth={3.5} />
    <circle r={4.5} className="fill-foreground/60" />
  </g>
);

const BLOCK = 22;
const GAP = 9;
const chainX = CX - (5 * BLOCK + 4 * GAP) / 2;

export const HeroNetwork = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 480 400" className={cn("h-auto w-full", className)} aria-hidden>
    {chords.map(([a, b]) => (
      <line
        key={`c${a}`}
        x1={nodes[a].x}
        y1={nodes[a].y}
        x2={nodes[b].x}
        y2={nodes[b].y}
        className="stroke-foreground/10"
        strokeWidth={1.25}
      />
    ))}
    {ring.map(([a, b]) => (
      <g key={`r${a}`}>
        <line x1={nodes[a].x} y1={nodes[a].y} x2={nodes[b].x} y2={nodes[b].y} className="stroke-foreground/20" strokeWidth={1.5} />
        <line
          x1={nodes[a].x}
          y1={nodes[a].y}
          x2={nodes[b].x}
          y2={nodes[b].y}
          className="net-flow stroke-primary/80"
          strokeWidth={3}
          strokeLinecap="round"
          strokeDasharray="1 31"
          style={{ animationDelay: `${-a * 0.27}s` }}
        />
      </g>
    ))}

    {Array.from({ length: 4 }, (_, i) => (
      <line
        key={`l${i}`}
        x1={chainX + i * (BLOCK + GAP) + BLOCK}
        x2={chainX + (i + 1) * (BLOCK + GAP)}
        y1={CY}
        y2={CY}
        className="stroke-foreground/30"
        strokeWidth={2}
      />
    ))}
    {Array.from({ length: 5 }, (_, i) => (
      <rect
        key={`b${i}`}
        x={chainX + i * (BLOCK + GAP)}
        y={CY - BLOCK / 2}
        width={BLOCK}
        height={BLOCK}
        rx={5}
        className={i === 4 ? "fill-primary" : i >= 2 ? "fill-petal-3/70" : "fill-foreground/15"}
      />
    ))}
    <rect
      x={chainX + 4 * (BLOCK + GAP)}
      y={CY - BLOCK / 2}
      width={BLOCK}
      height={BLOCK}
      rx={5}
      className="net-pulse fill-none stroke-primary"
      strokeWidth={2}
    />

    {nodes.map((n, i) => (n.jamixir ? <Flower key={i} x={n.x} y={n.y} /> : <Ring key={i} x={n.x} y={n.y} />))}
  </svg>
);

export const NodeLegend = () => (
  <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
    <li className="inline-flex items-center gap-2">
      <svg viewBox="-12 -12 24 24" className="h-4 w-4" aria-hidden>
        {Array.from({ length: 8 }, (_, i) => (
          <ellipse key={i} cy={-5} rx={3} ry={5.5} transform={`rotate(${i * 45})`} className={petals[i % 4]} />
        ))}
      </svg>
      Jamixir validator
    </li>
    <li className="inline-flex items-center gap-2">
      <svg viewBox="-12 -12 24 24" className="h-4 w-4" aria-hidden>
        <circle r={7} className="fill-none stroke-foreground/60" strokeWidth={3} />
      </svg>
      Another JAM node
    </li>
    <li className="inline-flex items-center gap-2">
      <span aria-hidden className="h-3.5 w-3.5 rounded-[3px] bg-primary" />
      Newest block, the same on every node
    </li>
  </ul>
);
