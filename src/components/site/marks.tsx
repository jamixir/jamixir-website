import type { ReactNode } from "react";
import type { Mark } from "@/data/site";

// The logo's own colors, the same in both themes, as a logo's would be
const c = {
  tile: "#f3dcf7",
  pink: "#f868f8",
  lilac: "#d090f8",
  violet: "#9870f8",
  blush: "#f8d0f8",
  plum: "#7a4fd0",
  white: "#ffffff",
};

// a petal as the logo draws it: a pointed lens, outlined in white
const Petal = ({ x, y, h, w, angle = 0, fill }: { x: number; y: number; h: number; w: number; angle?: number; fill: string }) => (
  <path
    d={`M0 ${-h / 2} Q ${w} 0 0 ${h / 2} Q ${-w} 0 0 ${-h / 2} Z`}
    transform={`translate(${x} ${y}) rotate(${angle})`}
    fill={fill}
    stroke={c.white}
    strokeWidth={1.2}
    strokeLinejoin="round"
  />
);

// a seedling growing from a block: services grow from the SDK
const Sdk = () => (
  <>
    <path d="M24 31 V14" stroke={c.violet} strokeWidth={2.6} strokeLinecap="round" />
    <Petal x={17.5} y={20} h={16} w={10} angle={-60} fill={c.pink} />
    <Petal x={30.5} y={15.5} h={16} w={10} angle={60} fill={c.lilac} />
    <rect x={12} y={30} width={24} height={9} rx={3} fill={c.violet} stroke={c.white} strokeWidth={1.2} />
  </>
);

// a cog of petals: the PVM, in Rust
const PvmRust = () => (
  <>
    {Array.from({ length: 8 }, (_, i) => (
      <rect
        key={i}
        x={21}
        y={7}
        width={6}
        height={9}
        rx={2}
        transform={`rotate(${i * 45} 24 24)`}
        fill={i % 2 ? c.violet : c.pink}
        stroke={c.white}
        strokeWidth={1.2}
      />
    ))}
    <circle cx={24} cy={24} r={10.5} fill={c.lilac} stroke={c.white} strokeWidth={1.2} />
    <circle cx={24} cy={24} r={4} fill={c.tile} stroke={c.white} strokeWidth={1.2} />
  </>
);

// a chip with an Elixir drop: the PVM, in Elixir
const JamixirVm = () => (
  <>
    {[17, 24, 31].map((p) => (
      <g key={p} fill={c.lilac}>
        <rect x={p - 1.5} y={8} width={3} height={6} rx={1} />
        <rect x={p - 1.5} y={34} width={3} height={6} rx={1} />
        <rect x={8} y={p - 1.5} width={6} height={3} rx={1} />
        <rect x={34} y={p - 1.5} width={6} height={3} rx={1} />
      </g>
    ))}
    <rect x={12} y={12} width={24} height={24} rx={5} fill={c.violet} stroke={c.white} strokeWidth={1.2} />
    <path
      d="M24 15.5 C28.5 21 30 24 30 27 A6 6 0 0 1 18 27 C18 24 19.5 21 24 15.5 Z"
      fill={c.pink}
      stroke={c.white}
      strokeWidth={1.2}
    />
  </>
);

// six nodes around one block: a local network
const Jamboree = () => {
  const nodes = Array.from({ length: 6 }, (_, k) => {
    const a = ((-90 + k * 60) * Math.PI) / 180;
    return { x: 24 + 13.5 * Math.cos(a), y: 24 + 13.5 * Math.sin(a) };
  });
  const fills = [c.pink, c.violet, c.lilac];
  return (
    <>
      <polygon points={nodes.map((n) => `${n.x},${n.y}`).join(" ")} fill="none" stroke={c.violet} strokeOpacity={0.45} strokeWidth={1.6} />
      <rect x={20} y={20} width={8} height={8} rx={2} fill={c.plum} />
      {nodes.map((n, i) => (
        <circle key={i} cx={n.x} cy={n.y} r={4.6} fill={fills[i % 3]} stroke={c.white} strokeWidth={1.2} />
      ))}
    </>
  );
};

// a few services side by side, one in bloom
const Services = () => (
  <>
    <rect x={11} y={11} width={12} height={12} rx={3} fill={c.violet} stroke={c.white} strokeWidth={1.2} />
    <rect x={11} y={25} width={12} height={12} rx={3} fill={c.lilac} stroke={c.white} strokeWidth={1.2} />
    <rect x={25} y={25} width={12} height={12} rx={3} fill={c.pink} stroke={c.white} strokeWidth={1.2} />
    {[0, 90].map((a, i) => (
      <Petal key={a} x={31} y={17} h={13} w={9} angle={a + 45} fill={i ? c.pink : c.lilac} />
    ))}
  </>
);

// two arrows trading places: an exchange
const Jamx = () => (
  <>
    <path d="M13 22 A11 11 0 0 1 33.5 17.5" fill="none" stroke={c.pink} strokeWidth={4} strokeLinecap="round" />
    <path d="M29 14.5 L35.5 16.5 L33.5 23 Z" fill={c.pink} stroke={c.pink} strokeWidth={1.5} strokeLinejoin="round" />
    <path d="M35 26 A11 11 0 0 1 14.5 30.5" fill="none" stroke={c.violet} strokeWidth={4} strokeLinecap="round" />
    <path d="M19 33.5 L12.5 31.5 L14.5 25 Z" fill={c.violet} stroke={c.violet} strokeWidth={1.5} strokeLinejoin="round" />
    <circle cx={24} cy={24} r={3.2} fill={c.lilac} />
  </>
);

const glyphs: Record<Mark, () => ReactNode> = {
  sdk: Sdk,
  pvmRust: PvmRust,
  jamixirVm: JamixirVm,
  jamboree: Jamboree,
  services: Services,
  jamx: Jamx,
};

export const ToolMark = ({ mark, className }: { mark: Mark; className?: string }) => {
  const Glyph = glyphs[mark];
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <rect width={48} height={48} rx={11} fill={c.tile} />
      <Glyph />
    </svg>
  );
};

// the logo's rosette, drawn large for decoration
export const Rosette = ({ className }: { className?: string }) => {
  const fills = [c.violet, c.pink, c.lilac, c.blush, c.plum, c.pink, c.lilac, c.violet];
  return (
    <svg viewBox="-60 -60 120 120" className={className} aria-hidden>
      {fills.map((f, i) => (
        <path
          key={i}
          d="M0 0 Q 22 -26 0 -56 Q -22 -26 0 0 Z"
          transform={`rotate(${i * 45})`}
          fill={f}
          fillOpacity={0.9}
          stroke={c.white}
          strokeWidth={1.6}
          strokeLinejoin="round"
        />
      ))}
      <circle r={3.5} fill={c.white} />
    </svg>
  );
};
