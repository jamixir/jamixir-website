import { Link } from "react-router-dom";
import { ArrowRight, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TextLink } from "./common";
import { Rosette } from "./marks";
import { links } from "@/data/site";

export const Community = () => (
  <section aria-labelledby="community-title" className="relative overflow-hidden border-t-2 border-foreground bg-card">
    <Rosette className="spin-slow pointer-events-none absolute -right-24 top-1/2 hidden size-[30rem] -translate-y-1/2 opacity-90 lg:block" />
    <div className="container relative py-20 sm:py-24">
      <div className="max-w-2xl">
        <Rosette className="spin-slow mb-8 size-20 lg:hidden" />
        <h2 id="community-title" className="text-[clamp(1.875rem,1.35rem+2vw,2.75rem)] leading-[1.1]">
          Run a node. Build a service. Tell us how it goes.
        </h2>
        <p className="mt-5 max-w-measure text-lg leading-relaxed text-muted-foreground">
          Questions or ideas: we are happy to help. The wider JAM community is in the{" "}
          <TextLink href={links.jamChat}>JAM chat</TextLink> on Matrix.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Button size="lg" asChild>
            <Link to="/run">
              Run a node <ArrowRight />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href={links.telegram} target="_blank" rel="noopener noreferrer">
              <Send /> Jamixir on Telegram
            </a>
          </Button>
        </div>
      </div>
    </div>
  </section>
);
