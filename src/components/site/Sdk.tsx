import { ArrowUpRight, BookOpen, FileCode2, FlaskConical, Github, Package, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CodeBlock, Section, Term, TextLink } from "./common";
import { ToolMark } from "./marks";
import { links, sdkExample, sdkSteps, terms } from "@/data/site";

const icons = [FileCode2, FlaskConical, Package, Rocket];
const tints = ["bg-petal-1/15", "bg-petal-2/15", "bg-petal-3/15", "bg-primary/15"];

const start = `git clone ${links.sdk}
cd jamixir-sdk
mix jam.new my_service`;

// write, test, build, deploy, as one line of steps
const Flow = () => (
  <ol className="relative grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
    <span aria-hidden className="absolute left-[12.5%] right-[12.5%] top-8 hidden h-px bg-border lg:block" />
    {sdkSteps.map((s, i) => {
      const Icon = icons[i];
      return (
        <li key={s.title} className="relative flex flex-col items-center text-center">
          <span
            aria-hidden
            className={`flex size-16 items-center justify-center rounded-full border border-border bg-background`}
          >
            <span className={`flex size-full items-center justify-center rounded-full ${tints[i]}`}>
              <Icon className="h-6 w-6 text-primary" />
            </span>
          </span>
          <h3 className="mt-4 font-sans text-base font-semibold">
            <span className="mr-1.5 font-serif text-primary">{i + 1}</span>
            {s.title}
          </h3>
          <p className="mt-1 text-[15px] leading-snug text-muted-foreground">{s.text}</p>
          <code className="mt-3 rounded bg-muted px-2 py-1 font-mono text-[12.5px] text-foreground">{s.command}</code>
        </li>
      );
    })}
  </ol>
);

export const Sdk = () => (
  <Section
    id="sdk"
    title="Write JAM services in Elixir"
    intro={
      <>
        The <TextLink href={links.sdk}>Jamixir SDK</TextLink> turns an Elixir module into a JAM service, tested with{" "}
        <Term href={terms.exunit}>ExUnit</Term> on your laptop and ready for any JAM node.
      </>
    }
  >
    <Flow />

    <div className="mt-14 grid grid-cols-1 gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
      <div className="min-w-0">
        <CodeBlock code={sdkExample} label="examples/hash_chain_service.ex" />
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          A whole service: <code className="font-mono text-[0.9em] text-foreground">refine</code> works on a core,{" "}
          <code className="font-mono text-[0.9em] text-foreground">accumulate</code> saves the result on chain.{" "}
          <a
            href={links.sdkExamples}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
          >
            Seven more examples
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
          </a>
          , from a counter to a full exchange.
        </p>
      </div>

      <div className="min-w-0 self-start rounded-lg border border-border p-6 lg:sticky lg:top-24">
        <div className="flex items-center gap-4">
          <ToolMark mark="sdk" className="size-16 flex-none" />
          <div>
            <p className="font-mono text-[15px] font-medium">jamixir-sdk</p>
            <p className="text-sm text-muted-foreground">Needs Elixir and Rust</p>
          </div>
        </div>
        <CodeBlock code={start} label="shell" className="mt-5" />
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button asChild>
            <a href={links.sdk} target="_blank" rel="noopener noreferrer">
              <Github /> On GitHub
            </a>
          </Button>
          <Button asChild variant="outline">
            <a href={links.sdkTutorial} target="_blank" rel="noopener noreferrer">
              <BookOpen /> Tutorial
            </a>
          </Button>
        </div>
      </div>
    </div>
  </Section>
);
