import type { ReactNode } from "react";
import {
  Binary,
  Blocks,
  Cpu,
  Database,
  Globe,
  KeyRound,
  LifeBuoy,
  Plug,
  Puzzle,
  Signature,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Section, Term } from "./common";
import { links, terms } from "@/data/site";

type Part = { icon: LucideIcon; title: string; text: ReactNode };

const elixir: Part[] = [
  {
    icon: Globe,
    title: "Network",
    text: (
      <>
        A process for every peer, over <Term href={terms.quic}>QUIC</Term> with JAM's network protocol,{" "}
        <Term href={terms.jamnp}>JAMNP-S</Term>
      </>
    ),
  },
  {
    icon: Blocks,
    title: "Chain",
    text: (
      <>
        Imports and checks blocks, follows the best chain, and makes blocks in turn with{" "}
        <Term href={terms.safrole}>Safrole</Term>
      </>
    ),
  },
  { icon: Workflow, title: "Work", text: "Refines work packages, signs results, keeps and serves its pieces of data" },
  {
    icon: Plug,
    title: "Apps and dashboards",
    text: (
      <>
        <Term href={terms.jip2}>RPC</Term> for wallets and apps, <Term href={terms.jip3}>telemetry</Term> for
        dashboards
      </>
    ),
  },
];

const rust: Part[] = [
  {
    icon: Cpu,
    title: "PVM",
    text: (
      <>
        Runs every service, interpreted or compiled to x86-64: <Term href={links.pvmRust}>pvm-rust</Term>
      </>
    ),
  },
  { icon: KeyRound, title: "Bandersnatch", text: "The ring signatures behind Safrole's anonymous block tickets" },
  {
    icon: Puzzle,
    title: "Erasure coding",
    text: (
      <>
        Cuts data into pieces and <Term href={terms.erasureCoding}>puts it back together</Term>
      </>
    ),
  },
  { icon: Signature, title: "Ed25519", text: "Checks validators' signatures, many at a time" },
];

const Parts = ({ parts }: { parts: Part[] }) => (
  <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
    {parts.map((p) => (
      <li key={p.title} className="rounded-md border border-border bg-background p-4">
        <p className="flex items-center gap-2 font-medium">
          <p.icon className="h-4 w-4 text-primary" aria-hidden />
          {p.title}
        </p>
        <p className="mt-1.5 text-[15px] leading-relaxed text-muted-foreground">{p.text}</p>
      </li>
    ))}
  </ul>
);

const Layer = ({
  name,
  role,
  tone,
  children,
}: {
  name: ReactNode;
  role: string;
  tone: "elixir" | "rust" | "plain";
  children: ReactNode;
}) => (
  <div
    className={cn(
      "rounded-lg border p-4 sm:p-5",
      tone === "elixir" && "border-petal-2/50 bg-petal-2/[0.08]",
      tone === "rust" && "border-petal-3/50 bg-petal-3/[0.07]",
      tone === "plain" && "border-border bg-muted/40",
    )}
  >
    <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
      <h3 className="text-xl">{name}</h3>
      <p className="text-sm text-muted-foreground">{role}</p>
    </div>
    {children}
  </div>
);

// what runs between two layers
const Wire = ({ label }: { label: string }) => (
  <div className="flex items-center gap-3 py-1 pl-8">
    <span aria-hidden className="h-8 w-px bg-foreground/30" />
    <span className="text-xs text-muted-foreground">{label}</span>
  </div>
);

const reasons: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Zap, title: "Nothing blocks the node", text: "Each peer and each request runs in its own lightweight process." },
  { icon: LifeBuoy, title: "Crashes stay small", text: "A supervisor restarts the piece that failed. The node keeps going." },
  { icon: Binary, title: "Bytes read like the spec", text: "Pattern matching on binaries keeps the codec next to the Gray Paper." },
];

export const Architecture = () => (
  <Section
    id="architecture"
    title="Elixir for the protocol, Rust for the heavy math"
    intro={
      <>
        How a Jamixir node is put together, from the network down to the disk. The protocol is{" "}
        <Term href={terms.elixir}>Elixir</Term> on the <Term href={terms.erlang}>Erlang</Term> virtual machine; the
        number crunching is <Term href={terms.rust}>Rust</Term>.
      </>
    }
  >
    <div>
      <Layer name="Other JAM nodes" role="Jamixir or any other implementation" tone="plain">
        <p className="text-[15px] leading-relaxed text-muted-foreground">
          Blocks, votes, work and data travel between validators.
        </p>
      </Layer>
      <Wire label="QUIC, JAMNP-S" />
      <Layer name="Elixir" role="The protocol" tone="elixir">
        <Parts parts={elixir} />
      </Layer>
      <Wire label="direct calls" />
      <Layer name="Rust" role="The heavy math" tone="rust">
        <Parts parts={rust} />
      </Layer>
      <Wire label="reads and writes" />
      <Layer name="Storage" role="On disk" tone="plain">
        <p className="flex items-center gap-2 text-[15px] leading-relaxed text-muted-foreground">
          <Database className="h-4 w-4 flex-none text-primary" aria-hidden />
          <span>
            <Term href="https://rocksdb.org">RocksDB</Term> for the state and blocks, SQLite for work waiting its turn
          </span>
        </p>
      </Layer>
    </div>

    <dl className="mt-12 grid gap-x-10 gap-y-6 md:grid-cols-3">
      {reasons.map((r) => (
        <div key={r.title} className="flex gap-4">
          <span aria-hidden className="flex size-11 flex-none items-center justify-center rounded-full bg-petal-2/15">
            <r.icon className="h-5 w-5 text-primary" />
          </span>
          <div>
            <dt className="font-semibold leading-snug">{r.title}</dt>
            <dd className="mt-1 leading-relaxed text-muted-foreground">{r.text}</dd>
          </div>
        </div>
      ))}
    </dl>
  </Section>
);
