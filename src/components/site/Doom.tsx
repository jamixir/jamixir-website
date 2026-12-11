import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Section } from "./common";
import { doomRun } from "@/data/site";

const steps = [
  { title: "Refine", text: "A few frames of the game are one work package. A core runs it in the PVM." },
  { title: "Guarantee", text: "The core's validators check the result and sign it." },
  { title: "Make available", text: "The frames are spread across the validators, who confirm they hold their pieces." },
  { title: "Accumulate", text: "The game saves its state on chain, and the next package plays on from there." },
];

export const Doom = () => (
  <Section
    id="doom"
    title="DOOM runs on Jamixir"
    intro={
      <>
        DOOM, built to run inside a JAM service, plays on a network of Jamixir nodes. The game moves forward one work
        package at a time, through all <Link to="/#jam" className="underline decoration-muted-foreground/50 decoration-dotted underline-offset-[5px] hover:text-primary">four steps of JAM</Link>.
      </>
    }
  >
    <div className="grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
      <figure className="min-w-0">
        <div className="overflow-hidden rounded-lg border border-border bg-black">
          <img
            src="/images/doom-1.png"
            alt="DOOM mid-fight, as the CoreVM monitor draws it from the chain"
            width={960}
            height={492}
            loading="lazy"
            className="block h-auto w-full [image-rendering:pixelated]"
          />
        </div>
        <dl className="mt-5 grid grid-cols-[auto_minmax(0,1fr)] gap-x-6 gap-y-2 text-[15px]">
          {doomRun.map((r) => (
            <div key={r.term} className="contents">
              <dt className="text-muted-foreground">{r.term}</dt>
              <dd>{r.value}</dd>
            </div>
          ))}
        </dl>
      </figure>

      <div className="min-w-0">
        <ol className="space-y-7">
          {steps.map((s, i) => (
            <li key={s.title} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-3">
              <span aria-hidden className="font-serif text-2xl leading-7 text-primary">
                {i + 1}
              </span>
              <div>
                <p className="font-semibold leading-7">{s.title}</p>
                <p className="mt-1 leading-relaxed text-muted-foreground">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <Link
          to="/run#doom"
          className="group mt-9 inline-flex min-h-11 items-center gap-2 font-medium text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
        >
          Run it yourself
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
        </Link>
      </div>
    </div>
  </Section>
);
