import { Link } from "react-router-dom";
import { ArrowRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { HeroNetwork, NodeLegend } from "@/components/site/HeroNetwork";
import { Term } from "@/components/site/common";
import { formulaTags, releasePage, speed, terms, version } from "@/data/site";

const jamixirRank = speed.rows.find((r) => r.name === "Jamixir")!.rank;
const ordinal = (n: number) => ["1st", "2nd", "3rd"][n - 1] ?? `${n}th`;

const highlights = [
  { value: ordinal(jamixirRank), label: `fastest of ${speed.implementations} JAM nodes at importing blocks`, to: "/#speed" },
  { value: "DOOM", label: "runs on a network of Jamixir nodes", to: "/#doom" },
  { value: "SDK", label: "to write your own JAM services in Elixir", to: "/#sdk" },
  { value: formulaTags, label: "Gray Paper equations cited in the code", to: "/#code" },
];

export const Hero = () => (
  <section className="pb-16 pt-28 sm:pb-20 sm:pt-32">
    <div className="container">
      <div className="grid items-center gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div>
          <h1 className="text-[clamp(2.5rem,1.4rem+4.2vw,4.25rem)] leading-[1.04] tracking-[-0.01em]">
            Polkadot’s next chapter is JAM. <span className="text-primary">Run it with Jamixir.</span>
          </h1>
          <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-muted-foreground sm:text-xl sm:leading-relaxed">
            <Term href={terms.jam}>JAM</Term> turns <Term href={terms.polkadot}>Polkadot</Term> into one shared
            supercomputer where anyone can deploy code. Jamixir is a JAM node built in{" "}
            <Term href={terms.elixir}>Elixir</Term>: download it, start a network, and watch it make blocks.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Button asChild size="lg">
              <a href={releasePage} target="_blank" rel="noopener noreferrer">
                <Download /> Download {version.release}
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/run">
                Run a node <ArrowRight />
              </Link>
            </Button>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            {version.platform}, Erlang included, nothing else to install. Released {version.releaseDate}.
          </p>
        </div>

        <figure className="rise mx-auto w-full max-w-[30rem]">
          <HeroNetwork />
          <figcaption className="mt-2">
            <NodeLegend />
          </figcaption>
        </figure>
      </div>

      <ul className="mt-16 grid grid-cols-2 border-y border-border lg:grid-cols-4">
        {highlights.map((h, i) => (
          <li
            key={h.label}
            className={cn("border-border", i % 2 === 1 && "border-l", i >= 2 && "max-lg:border-t", i === 2 && "lg:border-l")}
          >
            <Link
              to={h.to}
              className="group flex h-full flex-col gap-1 px-4 py-6 transition-colors hover:bg-foreground/[0.03] sm:px-6"
            >
              <span className="text-[1.75rem] font-semibold leading-tight tracking-tight text-foreground group-hover:text-primary sm:text-[2rem]">
                {h.value}
              </span>
              <span className="text-[15px] leading-snug text-muted-foreground">{h.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
